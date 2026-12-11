// Document approval: the base text, its hash, and the anchor the panel's
// Approve button writes. Mirrors the agent tool's `base_text` / `text_hash`
// (design: claude-plugin-obsidian-track-changes-agent
// dev-docs/design/approval-anchor-and-drift.md, 2026-10-22). The shared
// vectors in test/fixtures/approval/ pin both implementations to the same
// bytes. Pure module except `textHash`, which uses WebCrypto.
//
// Marks inside code (inline backtick spans, ``` and ~~~ fences, indented code
// blocks) are text here, and in the agent tool from 0.4.4 on, so both sides
// hash the same; the tool refuses to write a mark into code. The shared cases
// are the tool's tests/fixtures/format/code-is-text/ (the divergence this
// comment used to warn of closed 2026-12-11; intake 2026-12-11-a-whole-document-
// re-approve-after-a-change-keeps).

import { parse, type CriticNode } from "./parser";
import { countReviewItems } from "./pending";
import { applyEdits, rebaseEdits, type SourceEdit } from "./operations";
import { sha256Hex } from "./sha256";
import {
  BOM,
  approvalPatch,
  noteModeOf,
  patchFrontmatter,
  readApprovalKeys,
  splitFrontmatter,
} from "./otc-format";
const STATUS_LINE_RE = /\b(Status|Approved|approved|Accepted)\b/;

/**
 * Body after the frontmatter block, or the whole text when there is none
 * (otc format 2's rule: `frontmatterSpan`); a leading byte order mark is not
 * text, so it is dropped either way.
 */
export function stripFrontmatter(text: string): string {
  const body = splitFrontmatter(text).body;
  return body.startsWith(BOM) ? body.slice(1) : body;
}

/**
 * Remove the status blockquote that directly follows the first H1 (only
 * blank lines between) when its first line starts `> ` and names Status,
 * Approved or Accepted.
 */
export function stripStatusLine(body: string): string {
  const lines = body.split("\n");
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].startsWith("# ")) continue;
    let j = i + 1;
    while (j < lines.length && lines[j].trim() === "") j++;
    if (j < lines.length && lines[j].startsWith("> ") && STATUS_LINE_RE.test(lines[j])) {
      let k = j;
      while (k < lines.length && lines[k].startsWith(">")) k++;
      lines.splice(j, k - j);
    }
    break;
  }
  return lines.join("\n");
}

function resolved(n: CriticNode, accept: boolean): string {
  switch (n.kind) {
    case "addition":
      return accept ? n.text : "";
    case "deletion":
      return accept ? "" : n.text;
    case "substitution":
      return accept ? n.newText : n.oldText;
    case "comment":
      return "";
    case "highlight":
    case "aitext":
      return n.text;
  }
}

const Q_LABEL = /\[\^q[0-9a-f]{6,10}\]/g;

/**
 * Drop q-references, as the agent tool's `strip_q_references` does
 * (test/fixtures/approval/q-references.json pins both): a footnote label `q`
 * plus 6 to 10 lowercase hex digits after a sentence, and its definition line
 * (`[^q…]: …` at the start of the text or right after a line feed, with the
 * rest of that line and its line feed). A label with a backtick immediately on
 * both sides is an example in inline code and stays; ordinary footnotes stay.
 * Only `\n` starts or ends a line (never `.` or a multiline `^`, which differ
 * from Python on U+2028/U+2029), and no lookbehind (older WebKit lacks it):
 * one left-to-right scan, as the tool's single regex pass.
 */
export function stripQReferences(s: string): string {
  let out = "";
  let i = 0;
  Q_LABEL.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = Q_LABEL.exec(s)) !== null) {
    const p = m.index;
    const e = p + m[0].length;
    out += s.slice(i, p);
    if ((p === 0 || s[p - 1] === "\n") && s[e] === ":") {
      // A definition line: the label, the rest of the line, and its line feed.
      const nl = s.indexOf("\n", e);
      i = nl === -1 ? s.length : nl + 1;
      Q_LABEL.lastIndex = i;
      continue;
    }
    if (p > 0 && s[p - 1] === "`" && s[e] === "`") out += m[0];
    i = e;
  }
  return out + s.slice(i);
}

/**
 * The document as approved (every mark rejected) or, with `accept`, as
 * proposed (every mark accepted): no frontmatter, no status line, LF endings,
 * blank runs collapsed, trailing whitespace stripped, outer blank lines gone.
 */
export function baseText(text: string, accept = false): string {
  const body = stripStatusLine(stripFrontmatter(text));
  const parsed = parse(body);
  let out = "";
  let i = 0;
  for (const n of parsed.nodes) {
    out += body.slice(i, n.from) + resolved(n, accept);
    i = n.to;
  }
  out += body.slice(i);
  out = out.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  out = stripQReferences(out); // history references leave before the hash (agent tool 0.4.0)
  out = out.replace(/\n[ \t]*\n(?:[ \t]*\n)+/g, "\n\n");
  const lines = out.split("\n").map((l) => l.replace(/\s+$/, ""));
  while (lines.length && lines[0] === "") lines.shift();
  while (lines.length && lines[lines.length - 1] === "") lines.pop();
  return lines.join("\n");
}

/** `sha256:` plus the first 16 hex digits of the SHA-256 of the UTF-8 text (synchronous; usable inside `vault.process`). */
export function textHashSync(text: string): string {
  return "sha256:" + sha256Hex(text).slice(0, 16);
}

/** The same as `textHashSync`, kept async for callers written against WebCrypto. */
export async function textHash(text: string): Promise<string> {
  return textHashSync(text);
}

/**
 * What keeps a note from being approved: pending suggestions, and comment
 * threads the user has not resolved. A resolved thread stays in the note as
 * the review's record and never blocks (defect 2026-10-23); an agent's
 * `acknowledged=` alone does not close a thread; highlights and AI text never
 * block; a comment attached to a suggestion counts with it (one item; otc
 * format 2 defines the open count this way, and the agent tool agrees,
 * test/fixtures/format/otc-format-2/open-count/). The same count as the panel
 * header (`countReviewItems`).
 */
export function openReviewCounts(text: string): { suggestions: number; comments: number } {
  const c = countReviewItems(parse(stripFrontmatter(text)));
  return { suggestions: c.suggestions, comments: c.comments };
}

/** Suggestions plus unresolved comment threads; 0 means the note may be approved. */
export function openMarkCount(text: string): number {
  const c = openReviewCounts(text);
  return c.suggestions + c.comments;
}

/** Local time with seconds and a numeric offset, e.g. 2026-10-22T13:20:00-04:00. */
export function approvalStamp(now: Date = new Date()): string {
  const pad = (n: number): string => String(n).padStart(2, "0");
  const off = -now.getTimezoneOffset();
  const sign = off >= 0 ? "+" : "-";
  const oh = pad(Math.floor(Math.abs(off) / 60));
  const om = pad(Math.abs(off) % 60);
  return (
    `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}` +
    `T${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}${sign}${oh}:${om}`
  );
}

/** "Resolve 1 comment; decide 2 suggestions. Highlights don't block." (null when nothing blocks). */
export function blockReason(open: { suggestions: number; comments: number }): string | null {
  const parts: string[] = [];
  if (open.comments > 0) parts.push(`resolve ${open.comments} ${open.comments === 1 ? "comment" : "comments"}`);
  if (open.suggestions > 0) parts.push(`decide ${open.suggestions} ${open.suggestions === 1 ? "suggestion" : "suggestions"}`);
  if (parts.length === 0) return null;
  const s = parts.join("; ");
  return s[0].toUpperCase() + s.slice(1) + ". Highlights don't block.";
}

export interface ApproveOptions {
  by: string;
  via: string;
  now?: Date;
}

export type ApproveResult =
  | { ok: true; text: string; hash: string }
  | { ok: false; reason: string; suggestions: number; comments: number };

/**
 * Approve (and Approve again): the whole read-modify-write of one approval,
 * as a pure function of the note's text, so main runs it inside one
 * `vault.process` and nothing typed between the count and the write is
 * approved unseen (council, review panel v2). Recounts open work and refuses
 * if any; hashes the base text; writes the otc format 2 anchor and
 * `otc_mode: tracked`; removes `review`. The body is untouched.
 */
export function approveText(text: string, o: ApproveOptions): ApproveResult {
  const open = openReviewCounts(text);
  const reason = blockReason(open);
  if (reason !== null) return { ok: false, reason, ...open };
  const hash = textHashSync(baseText(text));
  const { fm } = splitFrontmatter(text);
  const patch = approvalPatch(fm, { by: o.by || "You", at: approvalStamp(o.now), via: o.via, hash });
  return { ok: true, text: patchFrontmatter(text, patch), hash };
}

export type AcceptKeepResult = { ok: true; text: string; hash: string } | { ok: false; reason: string };

/**
 * Accept and keep approved: on a note approved and unchanged since (states
 * clean and delta-open), apply the accept edits and re-stamp the approval
 * with the new fingerprint, `otc_approved_at` now and `otc_approved_via:
 * accept-keep`, in one write. Refused when the note carries no approval, the
 * base text no longer matches it (approve again instead), or the edits
 * cannot be placed (the note moved under them).
 */
export function acceptKeepText(text: string, edits: SourceEdit[], o: { by: string; now?: Date }): AcceptKeepResult {
  const keys = readApprovalKeys(text);
  if (!keys.approvedHash) return { ok: false, reason: "The note is not approved, so there is no approval to keep. Use Accept." };
  if (textHashSync(baseText(text)) !== keys.approvedHash) {
    return { ok: false, reason: "The note changed since it was approved, so the approval cannot be kept. Accept, then approve again." };
  }
  const { edits: rebased, dropped } = rebaseEdits(text, edits);
  if (dropped > 0 || rebased.length === 0) {
    return { ok: false, reason: "The note changed under this suggestion; nothing was written. Try again." };
  }
  const next = applyEdits(text, rebased);
  const hash = textHashSync(baseText(next));
  const { fm } = splitFrontmatter(next);
  const patch = approvalPatch(fm, { by: o.by || "You", at: approvalStamp(o.now), via: "accept-keep", hash });
  return { ok: true, text: patchFrontmatter(next, patch), hash };
}

/** The approval anchor as read back from a note's frontmatter (either format version; version 2 wins per key). */
export interface ApprovalRead {
  approvedBy: string | null;
  approvedAt: string | null;
  approvedHash: string | null;
  approvedSha: string | null;
  review: string | null;
}

export function readApprovalFrontmatter(text: string): ApprovalRead {
  const k = readApprovalKeys(text);
  return { approvedBy: k.approvedBy, approvedAt: k.approvedAt, approvedHash: k.approvedHash, approvedSha: k.approvedSha, review: k.review };
}

/**
 * The note's approval state, the same names and order as the agent tool's
 * `drift`: `unapproved` (no anchor), `needs-review` (`review: whole` is set),
 * `dirty` (the base text no longer hashes to the approved hash), `delta-open`
 * (unchanged, but suggestions or unresolved comments are open since),
 * `clean`. Reads only; writes nothing.
 */
export type ApprovalStateName = "unapproved" | "needs-review" | "dirty" | "delta-open" | "clean";

export interface ApprovalState extends ApprovalRead {
  state: ApprovalStateName;
  openMarks: number;
  /** Open suggestions and comments (what blocks Approve). */
  open: { suggestions: number; comments: number };
  /** The base text's fingerprint now. */
  currentHash: string;
  /** True when the note carries an anchor whose hash matches the text now. */
  unchanged: boolean;
}

export function approvalStateSync(text: string): ApprovalState {
  const a = readApprovalFrontmatter(text);
  const open = openReviewCounts(text);
  const openMarks = open.suggestions + open.comments;
  const currentHash = textHashSync(baseText(text));
  const unchanged = a.approvedHash !== null && currentHash === a.approvedHash;
  let state: ApprovalStateName;
  if (!a.approvedHash) state = "unapproved";
  else if (a.review === "whole") state = "needs-review";
  else if (!unchanged) state = "dirty";
  else if (openMarks > 0) state = "delta-open";
  else state = "clean";
  return { ...a, state, openMarks, open, currentHash, unchanged };
}

export async function approvalState(text: string): Promise<ApprovalState> {
  return approvalStateSync(text);
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-12-11T14:25:00-05:00" → "11 Dec 2026, 14:25" (the time as written); anything else unchanged. */
export function displayStamp(s: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}:\d{2}))?/.exec(s);
  if (!m) return s;
  const date = `${Number(m[3])} ${MONTHS[Number(m[2]) - 1] ?? m[2]} ${m[1]}`;
  return m[4] ? `${date}, ${m[4]}` : date;
}

/** The approval box's look: which bar colour, which icon, what it says. */
export type BoxTone = "none" | "requested" | "approved" | "changed";

export interface ApprovalBox {
  tone: BoxTone;
  icon: string;
  title: string;
  /** The status line's second part, or null. */
  sub: string | null;
  /** Left slot of the button row: Approve, Approve again, or nothing. */
  primary: "approve" | "approve-again" | null;
  /** "See what changed" beside Approve again. */
  seeWhatChanged: boolean;
  /** "Withdraw approval" at the right. */
  withdraw: boolean;
  /** Suggestion cards offer "Accept and keep approved". */
  acceptKeep: boolean;
}

/**
 * The approval box of review panel v2 (spec section 2.1) for a note's state:
 * the bar colour, the status line, and which buttons the fixed row holds.
 */
export function approvalBox(s: ApprovalState): ApprovalBox {
  const approved = s.approvedHash !== null;
  const when = s.approvedAt ? displayStamp(s.approvedAt) : "at an unknown time";
  const who = s.approvedBy ?? "someone";
  if (s.review === "whole") {
    return {
      tone: "requested",
      icon: "flag",
      title: "Review requested",
      sub: approved
        ? `Read the whole note, then approve · last approved ${when}, by ${who}`
        : "Read the whole note, then approve",
      primary: approved && !s.unchanged ? "approve-again" : "approve",
      seeWhatChanged: approved && !s.unchanged,
      withdraw: approved,
      acceptKeep: false,
    };
  }
  if (!approved) {
    return { tone: "none", icon: "circle", title: "Not approved", sub: null, primary: "approve", seeWhatChanged: false, withdraw: false, acceptKeep: false };
  }
  if (!s.unchanged) {
    return {
      tone: "changed",
      icon: "triangle-alert",
      title: "Changed since approval",
      sub: `Approved ${when}, by ${who}; the text differs now`,
      primary: "approve-again",
      seeWhatChanged: true,
      withdraw: true,
      acceptKeep: false,
    };
  }
  let sub = `${when}, by ${who} · unchanged`;
  if (s.open.suggestions > 0) {
    const n = s.open.suggestions;
    sub = `${when}, by ${who} · ${n} ${n === 1 ? "suggestion" : "suggestions"} waiting; the approval holds until you accept one`;
  } else if (s.open.comments > 0) {
    const n = s.open.comments;
    sub = `${when}, by ${who} · unchanged, ${n} ${n === 1 ? "comment" : "comments"} open`;
  }
  return { tone: "approved", icon: "circle-check", title: "Approved", sub, primary: null, seeWhatChanged: false, withdraw: true, acceptKeep: true };
}

/** The box's status line as one string ("Approved · 11 Dec 2026, 14:25, by Pat · unchanged"), or null when the note carries no approval. */
export function describeApproval(s: ApprovalState): string | null {
  if (s.state === "unapproved") return null;
  const b = approvalBox(s);
  return b.sub ? `${b.title} · ${b.sub}` : b.title;
}

/** The mode keys, re-exported for the panel. */
export { noteModeOf };
