// "See what changed": the line and word diff of the base text against the approved base text.
import { strict as assert } from "node:assert";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { build } from "esbuild";

const __dirname = dirname(fileURLToPath(import.meta.url));
const out = await build({ entryPoints: [resolve(__dirname, "../src/text-diff.ts")], bundle: true, format: "esm", target: "es2018", write: false, platform: "neutral" });
const { diffLines, diffWords, summarizeDiff } = await import("data:text/javascript;base64," + Buffer.from(out.outputFiles[0].text).toString("base64"));

// Unchanged text: every line the same.
assert.deepEqual(diffLines("a\nb", "a\nb").map((l) => l.kind), ["same", "same"]);
assert.equal(summarizeDiff(diffLines("a\nb", "a\nb")), "No difference");

// A line added and one removed.
assert.deepEqual(diffLines("a\nb\nc", "a\nc\nd").map((l) => [l.kind, l.text]), [["same", "a"], ["removed", "b"], ["same", "c"], ["added", "d"]]);

// A changed line pairs up and is diffed by word; joining the runs gives each line back.
const d = diffLines("# T\n\nThe quick fox.", "# T\n\nThe fast fox.");
assert.deepEqual(d.map((l) => l.kind), ["same", "same", "changed"]);
assert.equal(d[2].oldRuns.map((r) => r.text).join(""), "The quick fox.");
assert.equal(d[2].newRuns.map((r) => r.text).join(""), "The fast fox.");
assert.deepEqual(d[2].oldRuns.filter((r) => r.kind !== "same").map((r) => r.text), ["quick"]);
assert.deepEqual(d[2].newRuns.filter((r) => r.kind !== "same").map((r) => r.text), ["fast"]);
assert.equal(summarizeDiff(d), "1 line changed");

// Words appended to a line.
const w = diffWords("Plain text, approved.", "Plain text, edited later, approved.");
assert.equal(w.newRuns.filter((r) => r.kind === "added").map((r) => r.text).join(""), "edited later, ");

// More removed than added: the extra lines are plain removals.
assert.deepEqual(diffLines("x\ny\nz", "x\nY").map((l) => l.kind), ["same", "changed", "removed"]);
console.log("text-diff.test.mjs: ok");
