// Line and word diff for "See what changed" (review panel v2, section 4): the
// note's base text now against its base text at approval. Lines are matched
// by a longest-common-subsequence; a run of removed lines directly followed
// by a run of added ones is paired line by line and diffed word by word, so a
// small edit shows as a few marked words rather than a whole line swapped.
// Pure module.

export type DiffLineKind = "same" | "added" | "removed" | "changed";

export interface WordRun {
  text: string;
  /** "same", or "added"/"removed" for the words that differ. */
  kind: "same" | "added" | "removed";
}

export interface DiffLine {
  kind: DiffLineKind;
  /** The line's text (for "changed", the new line). */
  text: string;
  /** For "changed": the old line's runs and the new line's runs. */
  oldRuns?: WordRun[];
  newRuns?: WordRun[];
}

/** LCS table walk over two token lists: the edit script as (op, token) pairs. */
function lcsScript<T>(a: T[], b: T[]): Array<["=" | "-" | "+", T]> {
  const n = a.length;
  const m = b.length;
  // Trim the common prefix and suffix first: the usual case is a small edit.
  let pre = 0;
  while (pre < n && pre < m && a[pre] === b[pre]) pre++;
  let suf = 0;
  while (suf < n - pre && suf < m - pre && a[n - 1 - suf] === b[m - 1 - suf]) suf++;
  const A = a.slice(pre, n - suf);
  const B = b.slice(pre, m - suf);
  const rows = A.length + 1;
  const cols = B.length + 1;
  const t = new Uint32Array(rows * cols);
  for (let i = A.length - 1; i >= 0; i--) {
    for (let j = B.length - 1; j >= 0; j--) {
      t[i * cols + j] = A[i] === B[j] ? t[(i + 1) * cols + j + 1] + 1 : Math.max(t[(i + 1) * cols + j], t[i * cols + j + 1]);
    }
  }
  const out: Array<["=" | "-" | "+", T]> = [];
  for (let k = 0; k < pre; k++) out.push(["=", a[k]]);
  let i = 0;
  let j = 0;
  while (i < A.length && j < B.length) {
    if (A[i] === B[j]) {
      out.push(["=", A[i]]);
      i++;
      j++;
    } else if (t[(i + 1) * cols + j] >= t[i * cols + j + 1]) {
      out.push(["-", A[i++]]);
    } else {
      out.push(["+", B[j++]]);
    }
  }
  while (i < A.length) out.push(["-", A[i++]]);
  while (j < B.length) out.push(["+", B[j++]]);
  for (let k = n - suf; k < n; k++) out.push(["=", a[k]]);
  return out;
}

/** Words and the whitespace between them, so joining the runs gives the line back. */
function words(line: string): string[] {
  return line.match(/\s+|[^\s]+/g) ?? [];
}

function pushRun(runs: WordRun[], text: string, kind: WordRun["kind"]): void {
  const last = runs[runs.length - 1];
  if (last && last.kind === kind) last.text += text;
  else runs.push({ text, kind });
}

/** Word runs of one changed line: what the old line lost and what the new one gained. */
export function diffWords(oldLine: string, newLine: string): { oldRuns: WordRun[]; newRuns: WordRun[] } {
  const oldRuns: WordRun[] = [];
  const newRuns: WordRun[] = [];
  for (const [op, w] of lcsScript(words(oldLine), words(newLine))) {
    if (op === "=") {
      pushRun(oldRuns, w, "same");
      pushRun(newRuns, w, "same");
    } else if (op === "-") pushRun(oldRuns, w, "removed");
    else pushRun(newRuns, w, "added");
  }
  return { oldRuns, newRuns };
}

/** The line diff of `oldText` → `newText`, with paired changed lines diffed by word. */
export function diffLines(oldText: string, newText: string): DiffLine[] {
  const script = lcsScript(oldText.split("\n"), newText.split("\n"));
  const out: DiffLine[] = [];
  let k = 0;
  while (k < script.length) {
    if (script[k][0] === "=") {
      out.push({ kind: "same", text: script[k][1] });
      k++;
      continue;
    }
    const removed: string[] = [];
    const added: string[] = [];
    while (k < script.length && script[k][0] !== "=") {
      if (script[k][0] === "-") removed.push(script[k][1]);
      else added.push(script[k][1]);
      k++;
    }
    const pairs = Math.min(removed.length, added.length);
    for (let p = 0; p < pairs; p++) {
      const { oldRuns, newRuns } = diffWords(removed[p], added[p]);
      out.push({ kind: "changed", text: added[p], oldRuns, newRuns });
    }
    for (let p = pairs; p < removed.length; p++) out.push({ kind: "removed", text: removed[p] });
    for (let p = pairs; p < added.length; p++) out.push({ kind: "added", text: added[p] });
  }
  return out;
}

/** "2 lines changed, 1 added, 1 removed", or "No difference". */
export function summarizeDiff(lines: DiffLine[]): string {
  const c = { changed: 0, added: 0, removed: 0 };
  for (const l of lines) if (l.kind !== "same") c[l.kind]++;
  const parts: string[] = [];
  if (c.changed) parts.push(`${c.changed} ${c.changed === 1 ? "line" : "lines"} changed`);
  if (c.added) parts.push(`${c.added} added`);
  if (c.removed) parts.push(`${c.removed} removed`);
  return parts.length ? parts.join(", ") : "No difference";
}
