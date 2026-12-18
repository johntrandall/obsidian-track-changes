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
  const code = out.outputFiles[0].text;
  return await import("data:text/javascript;base64," + Buffer.from(code).toString("base64"));
}

const { baseText, textHash, stripStatusLine, openMarkCount, openReviewCounts, approvalStamp, approveText, acceptKeepText, approvalState, approvalBox, describeApproval, displayStamp, blockReason, readApprovalFrontmatter } =
  await loadTs("../src/approval.ts");

let failed = 0;
function test(name, fn) {
  return Promise.resolve()
    .then(fn)
    .then(() => console.log(`  ok  - ${name}`))
    .catch((e) => {
      failed++;
      console.log(`  FAIL - ${name}`);
      console.log(e);
    });
}

// The shared vectors: written by the agent tool (Python), checked here (TypeScript).
// If this fails, one implementation of the base text drifted from the other.
const fixtureDir = resolve(__dirname, "fixtures/approval");
const sample = readFileSync(resolve(fixtureDir, "sample.md"), "utf8");
const expected = JSON.parse(readFileSync(resolve(fixtureDir, "sample.expected.json"), "utf8"));

await test("base text matches the agent tool's vector byte for byte", () => {
  assert.equal(baseText(sample), expected.base_text);
  assert.equal(baseText(sample, true), expected.proposed_text);
});

await test("hashes match the agent tool's vector", async () => {
  assert.equal(await textHash(baseText(sample)), expected.base_hash);
  assert.equal(await textHash(baseText(sample, true)), expected.proposed_hash);
  assert.match(expected.base_hash, /^sha256:[0-9a-f]{16}$/);
});

await test("status line is dropped only right after the first H1", () => {
  // The blank-line collapse happens later, in baseText, as in the tool.
  assert.equal(stripStatusLine("# T\n\n> Approved by J\n> second line\n\nprose"), "# T\n\n\nprose");
  assert.equal(baseText("# T\n\n> Approved by J\n> second line\n\nprose"), "# T\n\nprose");
  assert.equal(stripStatusLine("# T\n\nprose\n\n> Approved later"), "# T\n\nprose\n\n> Approved later");
  assert.equal(stripStatusLine("# T\n\n> A plain quote\n\nprose"), "# T\n\n> A plain quote\n\nprose");
});

await test("open marks are suggestions and comments, not highlights or AI text", () => {
  assert.equal(openMarkCount("---\nreview: whole\n---\n{++a++}\n\n{>>c<<} {==h==} {=+ai+=}"), 2);
  // A comment right after a suggestion is that suggestion's thread: one item to decide.
  assert.equal(openMarkCount("{++a++} {>>c<<}"), 1);
  assert.equal(openMarkCount("clean {==h==}"), 0);
});

await test("resolved comments never block approval; unresolved and agent-acknowledged ones do", () => {
  // Defect 2026-10-23 (watchbill intake): Approve refused a note whose only marks were resolved comments.
  const resolved = '# T\n\nProse {resolved="2026-10-23" author="Claude (editor)">>why<<}{author="R">>a reply<<} here.\n\nMore {resolved="2026-10-23">>done<<} text.\n';
  assert.equal(openMarkCount(resolved), 0);
  assert.deepEqual(openReviewCounts(resolved), { suggestions: 0, comments: 0 });
  assert.equal(openMarkCount(resolved + "\nAsk {>>open question<<}\n"), 1);
  assert.equal(openMarkCount(resolved + '\nSeen {acknowledged="2026-10-23" acknowledged-by="Claude (editor)">>seen<<}\n'), 1);
  assert.deepEqual(openReviewCounts(resolved.replace("Prose", "Prose {++new++}")), { suggestions: 1, comments: 0 });
  // A resolved flag on a change-anchored thread does not close the change.
  assert.equal(openMarkCount('x {++a++}{resolved="2026-10-23">>why<<} y'), 1);
});

await test("the stamp has seconds and a numeric offset; Approve writes otc format 2 and no status", async () => {
  assert.match(approvalStamp(new Date(2026, 9, 22, 13, 20, 0)), /^2026-10-22T13:20:00[+-]\d{2}:\d{2}$/);
  const r = approveText("---\nreview: whole\nstatus: draft\n---\n# T\n\nbody", { by: "John", via: "track-changes panel" });
  assert.ok(r.ok);
  assert.equal(r.hash, await textHash("# T\n\nbody"));
  assert.match(r.text, /^---\nstatus: draft\notc_approved_by: John\notc_approved_at: "[^"]+"\notc_approved_via: track-changes panel\notc_approved_hash: "sha256:[0-9a-f]{16}"\notc_mode: tracked\n---\n# T\n\nbody$/);
  assert.ok(!/otc_approved_sha|review:|status: accepted/.test(r.text));
  assert.match(approveText("x", { by: "", via: "v" }).text, /otc_approved_by: You/);
  // A note with no frontmatter gets one; ignore and unknown modes stay as they are.
  assert.match(approveText("plain", { by: "J", via: "v" }).text, /^---\notc_approved_by: J\n[\s\S]*otc_mode: tracked\n---\nplain$/);
  assert.match(approveText("---\notc_mode: Frozen\n---\nx", { by: "J", via: "v" }).text, /otc_mode: Frozen\n/);
  assert.ok(!/tracked/.test(approveText("---\notc_mode: Frozen\n---\nx", { by: "J", via: "v" }).text));
  // Refused while work is open; the reason names what blocks.
  const refused = approveText("a {++b++} {>>c<<}\n\nq {>>open<<} {==h==}", { by: "J", via: "v" });
  assert.equal(refused.ok, false);
  assert.equal(refused.reason, "Resolve 1 comment; decide 1 suggestion. Highlights don't block.");
  assert.equal(blockReason({ suggestions: 0, comments: 0 }), null);
  assert.equal(blockReason({ suggestions: 2, comments: 0 }), "Decide 2 suggestions. Highlights don't block.");
});

await test("Accept and keep approved: accept plus re-stamp in one write, refused when the base changed", async () => {
  const note = approveText("# T\n\nPlain text.", { by: "J", via: "track-changes panel" }).text;
  const withSugg = note.replace("Plain text.", "Plain text{++, more++}.");
  const from = withSugg.indexOf("{++");
  const edit = { from, to: from + "{++, more++}".length, insert: ", more", expected: "{++, more++}" };
  const r = acceptKeepText(withSugg, [edit], { by: "J" });
  assert.ok(r.ok);
  assert.match(r.text, /Plain text, more\.$/);
  assert.match(r.text, /otc_approved_via: accept-keep/);
  assert.equal(r.hash, await textHash("# T\n\nPlain text, more."));
  const st = await approvalState(r.text);
  assert.equal(st.state, "clean");
  // The base changed since approval: refused, nothing written.
  const dirty = withSugg.replace("# T", "# T2");
  assert.equal(acceptKeepText(dirty, [{ ...edit, from: edit.from + 1, to: edit.to + 1 }], { by: "J" }).ok, false);
  // No approval: refused.
  assert.equal(acceptKeepText("a {++b++}", [{ from: 2, to: 9, insert: "b", expected: "{++b++}" }], { by: "J" }).ok, false);
});

await test("approval states and the box: unapproved, requested, clean, delta-open, dirty", async () => {
  const body = "# T\n\nThe body {resolved=\"2026-10-23\">>done<<} text.\n";
  const hash = await textHash(baseText(body));
  const fm = (extra = "") =>
    `---\ntitle: X\notc_approved_by: John Randall\notc_approved_at: "2026-10-23T15:42:51-04:00"\notc_approved_via: track-changes panel\notc_approved_hash: "${hash}"\n${extra}---\n`;
  let st = await approvalState(body);
  assert.equal(st.state, "unapproved"); assert.equal(describeApproval(st), null);
  let box = approvalBox(st);
  assert.deepEqual([box.tone, box.title, box.primary, box.withdraw], ["none", "Not approved", "approve", false]);
  st = await approvalState("---\nreview: whole\n---\n" + body);
  box = approvalBox(st);
  assert.deepEqual([box.tone, box.title, box.sub, box.primary], ["requested", "Review requested", "Read the whole note, then approve", "approve"]);
  st = await approvalState(fm() + body);
  assert.equal(st.state, "clean");
  box = approvalBox(st);
  assert.deepEqual([box.tone, box.primary, box.withdraw, box.acceptKeep], ["approved", null, true, true]);
  assert.equal(box.sub, "23 Oct 2026, 15:42, by John Randall · unchanged");
  st = await approvalState(fm() + body.replace("The body", "The body{++ more++}"));
  assert.equal(st.state, "delta-open"); assert.equal(st.openMarks, 1);
  assert.match(approvalBox(st).sub, /1 suggestion waiting; the approval holds until you accept one$/);
  st = await approvalState(fm() + body.replace("text.", "text, edited."));
  assert.equal(st.state, "dirty");
  box = approvalBox(st);
  assert.deepEqual([box.tone, box.title, box.primary, box.seeWhatChanged, box.acceptKeep], ["changed", "Changed since approval", "approve-again", true, false]);
  assert.equal(box.sub, "Approved 23 Oct 2026, 15:42, by John Randall; the text differs now");
  st = await approvalState(fm("review: whole\n") + body);
  assert.equal(st.state, "needs-review");
  assert.equal(approvalBox(st).tone, "requested");
  // Version 1 keys still read; version 2 wins per key.
  const v1 = `---\napproved_by: Old\napproved_at: 2026-10-01\napproved_hash: ${hash}\notc_approved_by: New\n---\n` + body;
  assert.equal(readApprovalFrontmatter(v1).approvedBy, "New");
  assert.equal((await approvalState(v1)).state, "clean");
  assert.equal(readApprovalFrontmatter('---\napproved_by: "John Randall"   # who\n---\nx').approvedBy, "John Randall");
  assert.equal(displayStamp("2026-12-11T14:25:00-05:00"), "11 Dec 2026, 14:25");
  assert.equal(displayStamp("2026-12-11"), "11 Dec 2026");
});

// q-references: the agent tool's 14 shared vectors (tests/fixtures/approval/q-references.json, copied verbatim).
const qref = JSON.parse(readFileSync(resolve(fixtureDir, "q-references.json"), "utf8"));
await test(`q-references: all ${qref.vectors.length} vectors match the tool's base text and hashes`, async () => {
  assert.equal(qref.vectors.length, 14);
  for (const v of qref.vectors) {
    assert.equal(baseText(v.input), v.base_text, `${v.name}: base_text`);
    assert.equal(await textHash(baseText(v.input)), v.base_hash, `${v.name}: base_hash`);
    assert.equal(baseText(v.input, true), v.proposed_text, `${v.name}: proposed_text`);
    assert.equal(await textHash(baseText(v.input, true)), v.proposed_hash, `${v.name}: proposed_hash`);
    if (v.without_references !== undefined) {
      assert.equal(baseText(v.without_references), v.base_text, `${v.name}: hash-neutral`);
      assert.equal(baseText(v.without_references, true), v.proposed_text, `${v.name}: hash-neutral (proposed)`);
    }
  }
});

if (failed > 0) {
  console.log(`approval.test.mjs: ${failed} failed`);
  process.exit(1);
}
console.log("approval.test.mjs: ok");
