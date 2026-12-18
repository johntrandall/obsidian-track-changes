// Review panel v2, round 2 (cold verifier D1-D4, D6, D7): frontmatter detection, BOM and CRLF,
// the switch never removing a legacy ignore line, Show toggles merging on the latest choice,
// and the focus request after Approve.
import { strict as assert } from "node:assert";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { build } from "esbuild";

const __dirname = dirname(fileURLToPath(import.meta.url));
async function loadTs(rel) {
  const out = await build({ entryPoints: [resolve(__dirname, rel)], bundle: true, format: "esm", target: "es2018", write: false, platform: "neutral" });
  return await import("data:text/javascript;base64," + Buffer.from(out.outputFiles[0].text).toString("base64"));
}
const F = await loadTs("../src/otc-format.ts");
const A = await loadTs("../src/approval.ts");
const { FocusIntent } = await loadTs("../src/panel/focus-intent.ts");

let failed = 0;
function test(name, fn) {
  try { fn(); console.log(`  ok  - ${name}`); } catch (e) { failed++; console.log(`  FAIL - ${name}`); console.log(e); }
}

test("D1: a leading rule with prose before the next --- is not frontmatter", () => {
  const note = "---\nSome prose here.\n\n---\n# T\n";
  assert.equal(F.frontmatterSpan(note), null);
  assert.equal(F.splitFrontmatter(note).had, false);
  const out = F.patchFrontmatter(note, [["otc_mode", "tracked"]]);
  assert.equal(out, "---\notc_mode: tracked\n---\n" + note);
});

test("D1: YAML-ish lines make a block; ---/--- is an empty block", () => {
  assert.ok(F.frontmatterSpan("---\ntitle: X\n# a comment\ntags:\n  - a\n- b\n\n---\nbody"));
  const empty = F.frontmatterSpan("---\n---\nbody");
  assert.ok(empty);
  assert.equal(empty.contentStart, empty.contentEnd);
  assert.equal(F.splitFrontmatter("---\n---\nbody").body, "body");
});

test("D2: a BOM stays first, is never a second block, and is not in the base text", () => {
  const bom = "﻿";
  const withBlock = bom + "---\ntitle: X\n---\n# T\n\nBody.\n";
  const out = F.patchFrontmatter(withBlock, [["otc_mode", "tracked"]]);
  assert.ok(out.startsWith(bom + "---\ntitle: X\notc_mode: tracked\n---\n"));
  assert.equal(out.indexOf(bom, 1), -1);
  const noBlock = bom + "# T\n\nBody.\n";
  assert.equal(F.patchFrontmatter(noBlock, [["otc_mode", "tracked"]]), bom + "---\notc_mode: tracked\n---\n# T\n\nBody.\n");
  assert.equal(A.baseText(noBlock), A.baseText("# T\n\nBody.\n"));
  assert.equal(A.baseText(withBlock), A.baseText("# T\n\nBody.\n"));
});

test("D3: the patched block keeps CRLF; a new block uses the note's first line break", () => {
  assert.equal(F.patchFrontmatter("---\r\ntitle: X\r\n---\r\nBody\r\n", [["otc_mode", "tracked"]]), "---\r\ntitle: X\r\notc_mode: tracked\r\n---\r\nBody\r\n");
  assert.equal(F.patchFrontmatter("# T\r\nBody\r\n", [["otc_mode", "tracked"]]), "---\r\notc_mode: tracked\r\n---\r\n# T\r\nBody\r\n");
  const w = F.withdrawText("---\r\nkeep: 1\r\notc_approved_hash: \"sha256:0000000000000000\"\r\n---\r\nBody\r\n");
  assert.equal(w.text, "---\r\nkeep: 1\r\n---\r\nBody\r\n");
});

test("D4: the switch never removes a legacy track_changes: ignore, even beside otc_mode", () => {
  const fm = F.splitFrontmatter("---\notc_mode: tracked\ntrack_changes: ignore\n---\nx").fm;
  const off = F.modePatch(fm, false);
  assert.deepEqual(off, [["otc_mode", null]]);
  assert.ok(!off.some(([k]) => k === "track_changes"));
  assert.deepEqual(F.modePatch(fm, true), [["otc_mode", "tracked"]]);
  // A legacy tracked line goes with the switch, as before.
  assert.deepEqual(F.modePatch(F.splitFrontmatter("---\ntrack_changes: Tracked\n---\nx").fm, false), [["track_changes", null], ["otc_mode", null]]);
  // An ignored note (either key) is never switched.
  assert.equal(F.modePatch(F.splitFrontmatter("---\ntrack_changes: ignore\n---\nx").fm, true), null);
  // Approve leaves the ignore line too.
  const r = A.approveText("---\notc_mode: tracked\ntrack_changes: ignore\n---\n# T\n", { by: "J", via: "v" });
  assert.ok(r.ok);
  assert.match(r.text, /track_changes: ignore/);
});

test("D7: two quick Show toggles both stick (each merges on the note's latest choice)", () => {
  const def = { resolved: false, highlights: true };
  let note = "---\ntitle: X\n---\nbody";
  // Both clicks were rendered from the same state; each write reads the latest note.
  note = F.patchFrontmatter(note, F.showSetPatch(F.splitFrontmatter(note).fm, "resolved", true, def));
  note = F.patchFrontmatter(note, F.showSetPatch(F.splitFrontmatter(note).fm, "highlights", false, def));
  assert.deepEqual(F.readShow(F.splitFrontmatter(note).fm), { resolved: true, highlights: false });
  // Back to the default removes the key.
  note = F.patchFrontmatter(note, F.showSetPatch(F.splitFrontmatter(note).fm, "resolved", false, def));
  note = F.patchFrontmatter(note, F.showSetPatch(F.splitFrontmatter(note).fm, "highlights", true, def));
  assert.equal(note, "---\ntitle: X\n---\nbody");
  assert.deepEqual(F.readShow(F.splitFrontmatter(F.patchFrontmatter(note, F.showSetPatch({}, "both", true, def))).fm), { resolved: true, highlights: true });
});

test("D6: the focus request waits for the render that shows Withdraw, and expires", () => {
  const f = new FocusIntent(5000);
  f.arm(1000);
  assert.equal(f.take(false, 1100), false); // a stale render (not approved yet) does not consume it
  assert.equal(f.armed, true);
  assert.equal(f.take(true, 1200), true);   // the approved render takes it
  assert.equal(f.take(true, 1300), false);  // once only
  f.arm(0);
  assert.equal(f.take(true, 6001), false);  // expired: never steals focus later
  assert.equal(f.armed, false);
  f.arm(0);
  f.cancel();
  assert.equal(f.take(true, 10), false);
});

if (failed > 0) { console.log(`panel-v2.test.mjs: ${failed} failed`); process.exit(1); }
console.log("panel-v2.test.mjs: ok");
