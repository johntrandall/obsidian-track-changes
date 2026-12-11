// otc format 2: the shared cases (test/fixtures/format/, a pinned copy of the
// agent tool's tests/fixtures/format/; README there names the commit). Every
// case the plugin computes is checked: open counts, fingerprints, marks inside
// code (CRLF included), Approve and Withdraw output, and the mode reader.
import { strict as assert } from "node:assert";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { readFileSync } from "node:fs";
import { build } from "esbuild";

const __dirname = dirname(fileURLToPath(import.meta.url));

async function loadTs(rel) {
  const out = await build({
    entryPoints: [resolve(__dirname, rel)],
    bundle: true,
    format: "esm",
    target: "es2018",
    write: false,
    platform: "neutral",
  });
  return await import("data:text/javascript;base64," + Buffer.from(out.outputFiles[0].text).toString("base64"));
}

const { parse } = await loadTs("../src/parser.ts");
const { baseText, textHashSync, textHash, openReviewCounts, openMarkCount, approveText } = await loadTs("../src/approval.ts");
const { withdrawText, noteMode, readApprovalKeys, splitFrontmatter, OTC_FORMAT } = await loadTs("../src/otc-format.ts");

let failed = 0;
async function test(name, fn) {
  try {
    await fn();
    console.log(`  ok  - ${name}`);
  } catch (e) {
    failed++;
    console.log(`  FAIL - ${name}`);
    console.log(e);
  }
}

const dir = resolve(__dirname, "fixtures/format");
const read = (rel) => readFileSync(resolve(dir, rel), "utf8");

// ---- code-is-text: marks inside code are text, also on CRLF notes ----
const code = JSON.parse(read("code-is-text/expected.json"));
for (const [name, exp] of Object.entries(code.notes)) {
  await test(`code-is-text ${name}: marks, base text, fingerprints, open count`, async () => {
    const text = read(`code-is-text/${name}`);
    const marks = parse(text).nodes.map((n) => ({ kind: n.kind, from: n.from, to: n.to }));
    assert.deepEqual(marks, exp.marks);
    assert.equal(baseText(text), exp.base_text);
    assert.equal(textHashSync(baseText(text)), exp.base_hash);
    assert.equal(textHashSync(baseText(text, true)), exp.proposed_hash);
    assert.equal(openMarkCount(text), exp.open_marks);
  });
}

// ---- otc-format-2 ----
const f2 = JSON.parse(read("otc-format-2/expected.json"));
assert.equal(f2.otc_format, OTC_FORMAT);
const PLACEHOLDER = f2.approved_at_placeholder;

/** Keys as the shared cases spell them: the frontmatter parsed by the shared reader. */
function keysOf(text) {
  return splitFrontmatter(text).fm;
}
// The body without a leading byte order mark: with no frontmatter the mark leads the body before
// a new block is written above it, and after it, ahead of the block.
function bodyOf(text) {
  return splitFrontmatter(text).body.replace(/^\uFEFF/, "");
}
function checkCounts(text, exp) {
  assert.equal(textHashSync(baseText(text)), exp.base_hash, "base_hash");
  assert.equal(textHashSync(baseText(text, true)), exp.proposed_hash, "proposed_hash");
  const c = openReviewCounts(text);
  assert.equal(c.suggestions, exp.open_suggestions, "open_suggestions");
  assert.equal(c.comments, exp.open_threads, "open_threads");
  assert.equal(c.suggestions + c.comments, exp.open, "open");
}

for (const [name, exp] of Object.entries(f2.approve)) {
  await test(`approve ${name}: keys, body, fingerprint, and the tool's bytes`, () => {
    const before = read(`otc-format-2/${exp.before}`);
    const after = read(`otc-format-2/${exp.after}`);
    checkCounts(before, exp);
    const r = approveText(before, { by: "Pat Example", via: "track-changes panel" });
    assert.equal(!r.ok, exp.refused);
    if (!r.ok) {
      assert.equal(after, before);
      return;
    }
    assert.equal(r.hash, exp.otc_approved_hash);
    const out = r.text.replace(/^otc_approved_at: .*$/m, `otc_approved_at: "${PLACEHOLDER}"`);
    const keys = keysOf(out);
    for (const [k, v] of Object.entries(exp.keys_after)) assert.deepEqual(keys[k], v, k);
    for (const k of exp.keys_absent) assert.ok(!(k in keys), `${k} should be gone`);
    for (const k of ["status", "approved_by", "approved_at", "approved_hash", "review", "track_changes", "otc_mode", "otc_approved_sha"]) {
      if (!(k in exp.keys_after)) assert.ok(!(k in keys), `${k} should not be written`);
    }
    if (exp.body_unchanged) assert.equal(bodyOf(out), bodyOf(before));
    // Not required by the format (Obsidian may serialize differently), but the plugin writes textually, as the tool does.
    assert.equal(out, after);
  });
}

for (const [name, exp] of Object.entries(f2.withdraw)) {
  await test(`withdraw ${name}: keys, body, and the tool's bytes`, () => {
    const before = read(`otc-format-2/${exp.before}`);
    const after = read(`otc-format-2/${exp.after}`);
    checkCounts(before, exp);
    const out = withdrawText(before).text;
    // keys_after names the otc_*, version 1, status and review keys only.
    const family = /^(otc_|approved_|amended$|track_changes$|status$|review$)/;
    const keys = Object.fromEntries(Object.entries(keysOf(out)).filter(([k]) => family.test(k)));
    assert.deepEqual(keys, exp.keys_after);
    if (exp.body_unchanged) assert.equal(bodyOf(out), bodyOf(before));
    // Withdraw never leaves an empty block (an empty block the note already had stays).
    if (!/^\uFEFF?---\r?\n---/.test(before)) assert.ok(!/^\uFEFF?---\r?\n---/.test(out), "no empty frontmatter block");
    assert.equal(out, after);
  });
}

for (const [name, exp] of Object.entries(f2.migrate)) {
  await test(`migrate ${name}: the plugin reads version 1 and version 2 alike`, () => {
    const before = read(`otc-format-2/${exp.before}`);
    const after = read(`otc-format-2/${exp.after}`);
    checkCounts(before, exp);
    // The plugin does not migrate; it must read the note before and after migration the same way.
    const a = readApprovalKeys(before);
    const b = readApprovalKeys(after);
    for (const k of ["approvedBy", "approvedAt", "approvedVia", "approvedHash", "approvedSha", "review"]) assert.equal(a[k], b[k], k);
    assert.equal(noteMode(before).value, noteMode(after).value);
    assert.equal(noteMode(before).known, noteMode(after).known);
  });
}

for (const [name, exp] of Object.entries(f2.tracked)) {
  await test(`tracked ${name}: mode and key`, () => {
    const text = read(`otc-format-2/${exp.path}`);
    checkCounts(text, exp);
    const m = noteMode(text);
    assert.equal(m.value, exp.mode);
    assert.equal(m.key, exp.mode_key);
  });
}

for (const [name, exp] of Object.entries(f2.open_count)) {
  await test(`open count ${name}: a suggestion with its thread is one item`, () => {
    checkCounts(read(`otc-format-2/${exp.path}`), exp);
  });
}

await test("the synchronous SHA-256 agrees with WebCrypto", async () => {
  for (const s of ["", "a", "abc", "é ✓ 漢字", "x".repeat(55), "x".repeat(56), "x".repeat(64), "y".repeat(1000)]) {
    const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
    const hex = Array.from(new Uint8Array(d), (b) => b.toString(16).padStart(2, "0")).join("");
    assert.equal(textHashSync(s), "sha256:" + hex.slice(0, 16));
    assert.equal(await textHash(s), "sha256:" + hex.slice(0, 16));
  }
});

if (failed > 0) {
  console.log(`format.test.mjs: ${failed} failed`);
  process.exit(1);
}
console.log("format.test.mjs: ok");
