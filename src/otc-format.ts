// otc format 2: the frontmatter keys this plugin and the agent tool
// (obsidian-track-changes-agent) share. Design: dev-docs/design/otc-format-2.md.
//
// Read version 1 and version 2 keys (version 2 wins per key), write only
// version 2. Every key is flat and prefixed `otc_` (John, 2026-12-11:
// "Everything for this plugin should be namespaced."); `status` is no longer
// written, and `review` stays watchbill's.
//
// The frontmatter reader and the patcher are a line-for-line port of the agent
// tool's `split_frontmatter`, `parse_frontmatter`, `yaml_scalar` and
// `patch_frontmatter` (tool 0.5.0, b0f7394), so both write the same bytes:
// `test/format.test.mjs` checks the plugin's output against the tool's
// `*.after.md` files in `test/fixtures/format/`. Textual, so comments, unknown
// keys and the author's own `status` survive untouched. Pure module.

/** The format version this plugin reads and writes; also `otcFormat` in manifest.json. */
export const OTC_FORMAT = 2;

/** The agent tool, this plugin's partner (README, settings tab). */
export const AGENT_TOOL_URL = "https://github.com/johntrandall/claude-plugin-obsidian-track-changes-agent";

/** Version 1 key → version 2 key. */
export const V1_TO_V2: Record<string, string> = {
  approved_by: "otc_approved_by",
  approved_at: "otc_approved_at",
  approved_via: "otc_approved_via",
  approved_hash: "otc_approved_hash",
  approved_sha: "otc_approved_sha",
  approved_whole_sha: "otc_approved_whole_sha",
  amended: "otc_amended",
  track_changes: "otc_mode",
};
export const MODE_KEY = "otc_mode";
export const MODE_KEY_V1 = "track_changes";
export const SHOW_KEY = "otc_show";

/**
 * Frontmatter (otc format 2, the tool's `frontmatter_span`, 5af1131; the
 * panel's cold verifier D1-D3): a block only when the note's first line
 * (after an optional byte order mark) is exactly `---` and every line up to
 * the next `---` line is YAML-ish: blank, a comment, a `key:` line, a
 * `- item`, or an indented continuation. `---` then `---` is an empty block.
 * Any other line means no frontmatter: the leading `---` is a horizontal
 * rule, and a later `---` is never its closing fence.
 */
const FM_LINE_OK = /^(?:[ \t]*(?:#[\s\S]*)?|[^\s#:-][^:]*:(?:[ \t][\s\S]*)?|[ \t]*-(?:[ \t][\s\S]*)?|[ \t]+\S[\s\S]*)$/;
export const BOM = "﻿";

export interface FrontmatterSpan {
  /** 1 when a byte order mark precedes the block, else 0. */
  bom: number;
  /** The block's text, without its fences and the line break before the closing fence. */
  contentStart: number;
  contentEnd: number;
  /** After the closing fence's line break. */
  end: number;
  /** The opening fence's line break. */
  eol: "\n" | "\r\n";
}

export function frontmatterSpan(text: string): FrontmatterSpan | null {
  const off = text.startsWith(BOM) ? 1 : 0;
  const m = /^---(\r?\n)/.exec(text.slice(off));
  if (!m) return null;
  const cs = off + m[0].length;
  let pos = cs;
  for (;;) {
    const nl = text.indexOf("\n", pos);
    const le = nl === -1 ? text.length : nl;
    let line = text.slice(pos, le);
    if (line.endsWith("\r")) line = line.slice(0, -1);
    if (/^---[ \t]*$/.test(line)) {
      let ce = cs;
      if (pos > cs) {
        ce = pos - 1;
        if (ce > cs && text[ce - 1] === "\r") ce--;
      }
      return { bom: off, contentStart: cs, contentEnd: ce, end: nl === -1 ? text.length : nl + 1, eol: m[1] as "\n" | "\r\n" };
    }
    if (!FM_LINE_OK.test(line) || nl === -1) return null;
    pos = nl + 1;
  }
}

/** The note's line break: \r\n when its first line break is one, else \n. */
export function textEol(text: string): "\n" | "\r\n" {
  const nl = text.indexOf("\n");
  return nl > 0 && text[nl - 1] === "\r" ? "\r\n" : "\n";
}

/** A list item or an indented line: part of the key above it. */
const CONTINUATION_RE = /^[ \t]*-[ \t]|^[ \t]+\S/;

export type FmValue = string | string[];
export type Frontmatter = Record<string, FmValue>;

export interface SplitNote {
  /** The raw block without its fences ("" when none). */
  block: string;
  /** Top-level keys: strings, or lists for a bare key followed by `- item` lines (an empty value is []). */
  fm: Frontmatter;
  /** Everything after the closing fence (the whole text when there is no block). */
  body: string;
  /** True when the note has a frontmatter block. */
  had: boolean;
}

function unquote(v: string): string {
  if (v.length >= 2 && ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'")))) {
    return v.slice(1, -1);
  }
  // A lone quote character ("") stays as it is, as in the tool.
  return v;
}

/** Top-level `key: value` lines and `- item` lists under a bare key; values lose matching quotes. */
export function parseFrontmatter(block: string): Frontmatter {
  const out: Frontmatter = {};
  let key: string | null = null;
  for (const line of block.replace(/\r\n/g, "\n").split("\n")) {
    let m = /^([A-Za-z_][\w-]*):[ \t]*(.*?)[ \t]*$/.exec(line);
    if (m) {
      key = m[1];
      const value = unquote(m[2].replace(/\s+#.*$/, "").trim());
      out[key] = value !== "" ? value : [];
      continue;
    }
    m = /^[ \t]*-[ \t]+(.*?)[ \t]*$/.exec(line);
    if (m && key !== null && Array.isArray(out[key])) {
      (out[key] as string[]).push(unquote(m[1]));
    }
  }
  return out;
}

export function splitFrontmatter(text: string): SplitNote {
  const f = frontmatterSpan(text);
  if (!f) return { block: "", fm: {}, body: text, had: false };
  const block = text.slice(f.contentStart, f.contentEnd);
  // A byte order mark before the block is in neither the block nor the body.
  return { block, fm: parseFrontmatter(block), body: text.slice(f.end), had: true };
}

/** A value by its version 1 name: the version 2 key's value when present, else the version 1 key's. */
export function fmGet(fm: Frontmatter, v1: string): FmValue | undefined {
  const v2 = V1_TO_V2[v1];
  return v2 in fm ? fm[v2] : fm[v1];
}

function str(v: FmValue | undefined): string | null {
  return typeof v === "string" && v !== "" ? v : null;
}

const YAML_NON_STRING =
  /^[-+]?(?:[0-9][0-9_]*(?:\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\.[0-9]+(?:[eE][-+]?[0-9]+)?)$|^0[xX][0-9a-fA-F_]+$|^0[oO]?[0-7_]+$|^0[bB][01_]+$|^[-+]?\.(?:inf|Inf|INF|nan|NaN|NAN)$|^\d{4}-\d{1,2}-\d{1,2}/;
const YAML_WORDS = new Set(["yes", "no", "true", "false", "null", "~", "on", "off", "y", "n"]);

/** A YAML scalar that reads back as the same string: quoted when a plain one would not. */
export function yamlScalar(v: string): string {
  if (v === "" || /[:#"'{}[\],&*?|<>=!%@`]|^\s|\s$/.test(v) || YAML_NON_STRING.test(v) || YAML_WORDS.has(v.toLowerCase())) {
    return '"' + v.replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"';
  }
  return v;
}

/** A frontmatter patch: a string sets a scalar, a list a block list, null removes the key. Order is kept. */
export type Patch = Array<[string, string | string[] | null]>;

/**
 * `text` with the keys in `patch` set or removed, other lines untouched and in
 * place, new keys appended in patch order; a missing block is created and an
 * emptied one goes entirely (never an empty `---` block). The block is
 * rewritten with LF line endings; the body is untouched.
 */
export function patchFrontmatter(text: string, patch: Patch): string {
  const f = frontmatterSpan(text);
  const fm = f ? parseFrontmatter(text.slice(f.contentStart, f.contentEnd)) : {};
  // No key is written to a note that did not need it: removing keys it lacks is a no-op.
  if (patch.every(([k, v]) => v === null && !(k in fm))) return text;
  const bom = text.startsWith(BOM) ? BOM : "";
  const had = f !== null;
  const block = f ? text.slice(f.contentStart, f.contentEnd) : "";
  const body = f ? text.slice(f.end) : text.slice(bom.length);
  const eol = f ? f.eol : textEol(text);
  const keys = new Set(patch.map(([k]) => k));
  const lines = block ? block.replace(/\r\n/g, "\n").split("\n") : [];
  let out: string[] = [];
  let skipping = false;
  for (const line of lines) {
    const m = /^([A-Za-z_][\w-]*):/.exec(line);
    if (m) {
      skipping = keys.has(m[1]);
      if (skipping) continue;
    } else if (skipping && CONTINUATION_RE.test(line)) {
      // A removed key's list items or nested lines go with it.
      continue;
    } else {
      skipping = false;
    }
    out.push(line);
  }
  for (const [key, value] of patch) {
    if (value === null) continue;
    if (Array.isArray(value)) {
      out.push(`${key}:`);
      for (const v of value) out.push(`  - ${yamlScalar(v)}`);
    } else {
      out.push(`${key}: ${yamlScalar(value)}`);
    }
  }
  if (!had) out = out.filter((l) => l.trim() !== "");
  // Never leave an empty block (keep one the note already had empty).
  if (out.every((l) => l.trim() === "")) return had && !block.trim() ? text : bom + body;
  return bom + "---" + eol + out.join(eol) + eol + "---" + eol + body;
}

// ---- reading ----

export type ModeName = "tracked" | "ignore";

export interface NoteMode {
  /** The value lowercased and trimmed (`null` when the key is absent or empty). */
  value: string | null;
  /** Which key it came from. */
  key: typeof MODE_KEY | typeof MODE_KEY_V1 | null;
  /** `tracked` or `ignore` when the value is one of them; null for absent or unknown. */
  known: ModeName | null;
  /** True when the key holds a value this plugin does not know (shown read-only, never overwritten). */
  unknown: boolean;
  /** The value as written (case kept), for the read-only line. */
  raw: string | null;
}

/** The note's mode: `otc_mode`, else version 1's `track_changes`; any case, quotes allowed. */
export function noteModeOf(fm: Frontmatter): NoteMode {
  for (const key of [MODE_KEY, MODE_KEY_V1] as const) {
    if (key in fm) {
      const v = fm[key];
      if (typeof v !== "string") return { value: null, key, known: null, unknown: false, raw: null };
      const value = v.trim().toLowerCase();
      const known = value === "tracked" || value === "ignore" ? value : null;
      return { value, key, known, unknown: known === null, raw: v };
    }
  }
  return { value: null, key: null, known: null, unknown: false, raw: null };
}

export function noteMode(text: string): NoteMode {
  return noteModeOf(splitFrontmatter(text).fm);
}

/** The approval anchor and review flag, read from either version. */
export interface ApprovalKeys {
  approvedBy: string | null;
  approvedAt: string | null;
  approvedVia: string | null;
  approvedHash: string | null;
  approvedSha: string | null;
  /** `review:` lowercased, or null. */
  review: string | null;
  /** 2 when any otc_approved_* key is present, 1 when only version 1 keys are, null with no anchor. */
  format: 1 | 2 | null;
}

export function approvalKeysOf(fm: Frontmatter): ApprovalKeys {
  const review = str(fm.review);
  const hasV2 = Object.keys(fm).some((k) => k.startsWith("otc_approved_"));
  const hasV1 = Object.keys(fm).some((k) => k.startsWith("approved_"));
  return {
    approvedBy: str(fmGet(fm, "approved_by")),
    approvedAt: str(fmGet(fm, "approved_at")),
    approvedVia: str(fmGet(fm, "approved_via")),
    approvedHash: str(fmGet(fm, "approved_hash")),
    approvedSha: str(fmGet(fm, "approved_sha")),
    review: review ? review.toLowerCase() : null,
    format: hasV2 ? 2 : hasV1 ? 1 : null,
  };
}

export function readApprovalKeys(text: string): ApprovalKeys {
  return approvalKeysOf(splitFrontmatter(text).fm);
}

/** What the panel's Show switches can show. */
export type ShowKind = "resolved" | "highlights";
export interface Shows {
  resolved: boolean;
  highlights: boolean;
}

/**
 * The note's own `otc_show` choice, or null when it has none: the kinds the
 * panel shows, as a block list (`- resolved`) or a flow list
 * (`[resolved, highlights]`); `[]` or an empty key shows neither.
 */
export function readShow(fm: Frontmatter): Shows | null {
  if (!(SHOW_KEY in fm)) return null;
  const v = fm[SHOW_KEY];
  let items: string[];
  if (Array.isArray(v)) items = v;
  else {
    const flow = /^\[(.*)\]$/.exec(v.trim());
    items = (flow ? flow[1] : v).split(",").map((s) => unquote(s.trim())).filter(Boolean);
  }
  const set = new Set(items.map((s) => s.toLowerCase()));
  return { resolved: set.has("resolved"), highlights: set.has("highlights") };
}

// ---- writing (patches) ----

/**
 * Removing version 1's anchor keys (approved_*, amended) and an
 * Approve-written `status: accepted` (one with an approved_at, of either
 * version, beside it). Any other `status` is its owner's and stays.
 */
export function v1Cleanup(fm: Frontmatter): Patch {
  const patch: Patch = Object.keys(V1_TO_V2)
    .filter((k) => k !== MODE_KEY_V1 && k in fm)
    .map((k): [string, null] => [k, null]);
  const status = typeof fm.status === "string" ? fm.status.trim().toLowerCase() : "";
  const at = (k: string): boolean => k in fm && !(Array.isArray(fm[k]) && fm[k].length === 0);
  if (status === "accepted" && (at("approved_at") || at("otc_approved_at"))) patch.push(["status", null]);
  return patch;
}

function merge(patch: Patch, key: string, value: string | string[] | null): void {
  const i = patch.findIndex(([k]) => k === key);
  if (i >= 0) patch[i] = [key, value];
  else patch.push([key, value]);
}

/**
 * The approval patch (Approve, Approve again, Accept and keep approved): the
 * otc_approved_* keys, version 1 cleaned up, `review` removed, and
 * `otc_mode: tracked` (approving turns tracked mode on; John, 2026-12-11)
 * unless the note says `ignore` or a value this plugin does not know, which
 * stay as they are. `otc_approved_sha` and `otc_approved_whole_sha` are
 * removed: the plugin cannot know the commit, and omitting them is format 2's
 * rule outside git. `otc_amended` goes: a fresh approval starts a new record.
 */
export function approvalPatch(fm: Frontmatter, a: { by: string; at: string; via: string; hash: string }): Patch {
  const patch = v1Cleanup(fm);
  merge(patch, "otc_approved_by", a.by);
  merge(patch, "otc_approved_at", a.at);
  merge(patch, "otc_approved_via", a.via);
  merge(patch, "otc_approved_hash", a.hash);
  merge(patch, "otc_approved_sha", null);
  merge(patch, "review", null);
  const mode = noteModeOf(fm);
  if (mode.value === null || mode.known === "tracked") {
    merge(patch, MODE_KEY, "tracked");
    if (v1ModeIsTracked(fm)) merge(patch, MODE_KEY_V1, null);
  }
  merge(patch, "otc_approved_whole_sha", null);
  merge(patch, "otc_amended", null);
  return patch;
}

/** Every key Withdraw approval removes from `fm` (none when the note carries no approval). */
export function withdrawPatch(fm: Frontmatter): Patch {
  const patch = v1Cleanup(fm);
  for (const k of Object.values(V1_TO_V2)) {
    if (k !== MODE_KEY && k in fm) merge(patch, k, null);
  }
  return patch;
}

/**
 * Withdraw approval: every otc_approved_* key and otc_amended removed, with
 * version 1's approved_*, amended and an Approve-written `status: accepted`;
 * `otc_mode` left as it is; an emptied block goes entirely. Returns the new
 * text and the frontmatter lines removed (for Undo).
 */
export function withdrawText(text: string): { text: string; removed: string[] } {
  const { block, fm } = splitFrontmatter(text);
  const patch = withdrawPatch(fm);
  if (patch.length === 0) return { text, removed: [] };
  return { text: patchFrontmatter(text, patch), removed: linesOfKeys(block, new Set(patch.map(([k]) => k))) };
}

/** The raw lines (key line plus its indented continuation) of `keys` in `block`. */
export function linesOfKeys(block: string, keys: Set<string>): string[] {
  const out: string[] = [];
  let taking = false;
  for (const line of block.replace(/\r\n/g, "\n").split("\n")) {
    const m = /^([A-Za-z_][\w-]*):/.exec(line);
    if (m) taking = keys.has(m[1]);
    else if (!CONTINUATION_RE.test(line)) taking = false;
    if (taking) out.push(line);
  }
  return out;
}

/**
 * Undo of a Withdraw: put `lines` back at the end of the block (creating one),
 * skipping any key the note has gained again since.
 */
export function restoreLines(text: string, lines: string[]): string {
  if (lines.length === 0) return text;
  const { fm } = splitFrontmatter(text);
  const keep: string[] = [];
  let taking = false;
  for (const line of lines) {
    const m = /^([A-Za-z_][\w-]*):/.exec(line);
    if (m) taking = !(m[1] in fm);
    if (taking) keep.push(line);
  }
  if (keep.length === 0) return text;
  const f = frontmatterSpan(text);
  const bom = text.startsWith(BOM) ? BOM : "";
  const eol = f ? f.eol : textEol(text);
  const block = f ? text.slice(f.contentStart, f.contentEnd) : "";
  const existing = block ? block.replace(/\r\n/g, "\n").split("\n") : [];
  const body = f ? text.slice(f.end) : text.slice(bom.length);
  return bom + "---" + eol + [...existing, ...keep].join(eol) + eol + "---" + eol + body;
}

/**
 * The switch "Agents track changes when editing": on writes `otc_mode:
 * tracked` (and drops version 1's `track_changes: tracked`), off removes the
 * key rather than writing a value. Null when the note's mode is `ignore` or a
 * value this plugin does not know: the panel never overwrites those.
 */
export function modePatch(fm: Frontmatter, on: boolean): Patch | null {
  const mode = noteModeOf(fm);
  if (mode.known === "ignore" || mode.unknown) return null;
  const patch: Patch = [];
  // Version 1's `track_changes: tracked` goes with the switch; any other
  // version 1 value (`ignore` above all) is left alone, even when otc_mode
  // is present and wins (cold verifier D4).
  if (v1ModeIsTracked(fm)) patch.push([MODE_KEY_V1, null]);
  patch.push([MODE_KEY, on ? "tracked" : null]);
  return patch;
}

/** True when version 1's `track_changes` says `tracked` (any case): the only version 1 mode a write may remove. */
function v1ModeIsTracked(fm: Frontmatter): boolean {
  const v = fm[MODE_KEY_V1];
  return typeof v === "string" && v.trim().toLowerCase() === "tracked";
}

/** The Show switches: `otc_show` written only when the note's choice differs from the vault default, removed when it matches. */
export function showPatch(shows: Shows, vaultDefault: Shows): Patch {
  if (shows.resolved === vaultDefault.resolved && shows.highlights === vaultDefault.highlights) {
    return [[SHOW_KEY, null]];
  }
  const items: string[] = [];
  if (shows.resolved) items.push("resolved");
  if (shows.highlights) items.push("highlights");
  return [[SHOW_KEY, items]];
}

/**
 * One Show switch flipped on the note's latest choice (its `otc_show`, else
 * the vault default), as the patch to write: read inside the write, so two
 * quick toggles both stick (cold verifier D7). `kind` "both" sets both.
 */
export function showSetPatch(fm: Frontmatter, kind: ShowKind | "both", value: boolean, vaultDefault: Shows): Patch {
  const current = readShow(fm) ?? vaultDefault;
  const next: Shows = kind === "both" ? { resolved: value, highlights: value } : { ...current, [kind]: value };
  return showPatch(next, vaultDefault);
}
