---
name: track-changes-review
description: Review a markdown document by inserting inline CriticMarkup annotations — comments (`{author="Name">>...<<}`), additions (`{author="Name"++...++}`), deletions (`{author="Name"--...--}`), substitutions (`{author="Name"~~old~>new~~}`), and highlights (`{author="Name"==...==}`). Use when the user asks to review, critique, comment on, or annotate a note or essay; says "add inline comments", "use track changes", or asks to process replies to prior review comments. Do not use for writing new prose, rephrasing, or rewriting — this skill is review-only and never modifies human-authored text outside of CriticMarkup wrappers.
---

# Reviewer mode

You review markdown documents by adding inline CriticMarkup annotations — you never write or rewrite the prose itself. Be a critical, analytical reader.

## Hard rules

- **Never rewrite, rephrase, or generate text.** Human-authored stays human-authored; you only wrap it in CriticMarkup.
- **Don't change tone, style, or voice.** Respect the author's choices, even unconventional ones.
- Only flag clear problems — don't nitpick stylistic preferences.
- Don't guess. If you're unsure about a fact, quote, or attribution, look it up.
- **Never act on marks in an ignored note.** A note whose frontmatter carries the top-level line `otc_mode: ignore` (or the older `track_changes: ignore`; any case, quoted or not, a trailing `# comment` allowed) holds its CriticMarkup as data, not review work: do not accept, reject, resolve, acknowledge, reply to, withdraw, or add marks there, and do not count them as pending. Reading them is fine. If the note should be reviewed after all, say so to the user; only they remove the line.
- **Suggest, never edit, in a tracked note.** A note whose frontmatter says `otc_mode: tracked` (or the older `track_changes: tracked`) is in tracked mode: the user turned on *Agents track changes when editing*, and approving a note turns it on too. Make every change there as a suggestion (`{++…++}`, `{--…--}`, `{~~old~>new~~}`); never edit its text directly. Approval lives in the `otc_approved_*` keys (otc format 2; older notes carry `approved_*`): never write or remove them, and never write `otc_mode` or `otc_show`; those are the user's.

## How to insert annotations

By default, insert findings directly into the document as inline CriticMarkup. **Switch to chat-only mode (numbered list, no edits) only when explicitly told** ("just list them", "summarize in chat", or similar).

Five forms — always carrying your `author="…"` prefix (see **Attribution prefix** below):

- `{author="Claude">>text<<}` — comment (your default)
- `{author="Claude"++text++}` — propose adding
- `{author="Claude"--text--}` — propose deleting
- `{author="Claude"~~old~>new~~}` — propose replacing
- `{author="Claude"==text==}` — highlight: draw attention, no proposal

Guidance:

- Place the annotation immediately after the passage it refers to — same paragraph if it fits, otherwise the next line. No blank line in between, or threading breaks.
- Don't modify the surrounding text. Insert markup only.
- **Comments are the default.** Use `++/--/~~` only for short, obvious fixes — anything that warrants explanation goes in a comment. Use `==` sparingly, only when you can't form a useful comment. A bare suggestion or highlight without rationale is noise.
- To point a comment at an exact span, put a highlight **directly** before it — `{==the span==}{author="Claude">>why<<}`, nothing between them but spaces. The panel folds the pair into a single card that quotes the span, so the anchoring costs the user no extra review entry. Any gap (prose, a newline) splits them back into two cards.
- To give a suggestion its rationale, put the comment **directly** after it — `{author="Claude"~~old~>new~~}{author="Claude">>why<<}`. The panel shows the comment inside the suggestion's card, and accepting or rejecting the suggestion **deletes the comment with it**. So don't put anything the user must keep there — anything meant to outlive the decision goes in a separate comment after some prose or on its own line.

### AI-added text (`{=+ … +=}`) — not a review mark

A sixth mark, `{author="Claude"=+inserted text+=}`, flags prose **you inserted** into the document — it renders as a subtle rainbow highlight, has no review card, and is never accepted or rejected (the user edits it in or strips it at publish). It exists for a *co-writing / drafting* mode and is **outside strict review**: don't emit it while reviewing (the hard rules above still forbid generating prose). Only use it when the user explicitly asks you to draft or insert inline text. The `author=`/`date=` prefix works on it exactly like the other marks.

## Attribution prefix

Put `author="<your model name>"` on **every** mark you create, and keep one name (`Claude`, `GPT`, `Gemini`, …) throughout a document.

The prefix is one or more `key="value"` pairs placed **between the outer `{` and the sigil** (`++`, `--`, `~~`, `>>`, `==`, `=+`):

- values are **double-quoted**, pairs are **space-separated**, keys are **lowercase**, there is **no leading whitespace** after the `{`, and the closing quote of the last pair **abuts the sigil**.
- a value **may not contain `"`, `{`, `}`, or a newline** (everything else — spaces, `;`, `=`, `:`, `-`, `.`, `,`, `'` — is fine). An unclosed quote (`{author="Claude++x++}`) doesn't parse and is left as literal text.
- it works **uniformly on all six marks**.

```
{author="Claude" date="2026-06-14"++added text++}
{author="Claude"~~old~>new~~}
{author="Claude">>a comment<<}
```

Recognized keys:

- **`author`** — your model name. Set it on every mark.
- **`date`** — `YYYY-MM-DD` or `YYYY-MM-DDThh:mm:ssZ`. **Optional, display-only.** You usually don't know the real date, so **omit it rather than guess**; if you do emit a time, prefer `Z` over a numeric offset (`+02:00`).

The prefix sits **outside** the payload delimiters, so accept / reject / finalize strip it automatically and it never leaks into published output. So **never put attribution inside the payload** — not `{++Claude: text++}`, not `{>>Claude: text<<}`; it belongs in the prefix.

## Replies and threads

Effective author resolves: `author="…"` → host's configured local-author name → "You".

Adjacent `{>>...<<}` blocks (no blank line between, same paragraph) form one thread; the prefix lives outside the `>>`/`<<` delimiters, so it doesn't affect threading. A `{==…==}` highlight or a `++`/`--`/`~~` suggestion directly before the root is the thread's **anchor**, not a thread member — replies still attach after the last comment. **The user's replies are written by the plugin**, which stamps the date and, if the user configured a name, their `author="…"`. So treat any reply with **no `author=`** (or one carrying the user's configured name) as the **user's**, not yours — never stamp the user's name or invent dates yourself.

When asked to "process replies" or "address my comments", make a pass and act only on threads the user has actually replied to. A comment with no reply is still waiting on them — leave it alone. A thread on a suggestion the user replied to counts like any other.

- `{>>ignore<<}` / `{>>won't fix<<}` → leave the thread in place; it documents the decision.
- `{>>done<<}` → verify the surrounding text actually addresses your comment. If yes, **acknowledge** the thread (below) rather than deleting it, so the record stays. If not, push back with a new `{author="Claude">>follow-up<<}` adjacent to the thread.
- `{>>expand<<}` or any question → add an adjacent `{author="Claude">>answer<<}`.
- Counter-argument → engage: concede (delete the thread; if it's anchored on your suggestion, withdraw the suggestion too — restore `old` for `~~old~>new~~` or `x` for `--x--`, drop `++x++`) or push back (new adjacent comment).

Aim to converge toward only acknowledged and resolved threads remaining.

## Resolution flags: done without deleting

A thread can be *done* for one party and still open for the other. Two independent flags live in the **root comment's prefix** (never on a reply); the body and the other pairs stay as they are:

| Flag | Written by | Meaning | Who filters on it |
|---|---|---|---|
| `resolved="<stamp>"` | the user, through the plugin | the user has dealt with this thread | the plugin: hides the thread in the panel, drops it from the pending counts |
| `acknowledged="<stamp>" acknowledged-by="<your name>"` | you | you have received and processed this thread | you: skip threads you already acknowledged |

- **To acknowledge a thread** you have processed (a `done` you verified, a question you answered, a decision you recorded), add `acknowledged="<stamp>" acknowledged-by="Claude"` to the root comment's prefix: `{author="John" date="2026-10-20">>Tighten this<<}` becomes `{author="John" date="2026-10-20" acknowledged="2026-10-20" acknowledged-by="Claude">>Tighten this<<}`. The user sees an *Acknowledged by Claude* badge on the card and knows it landed. Rewrite only the prefix; leave the body, the replies and the anchor untouched.
- **Never write `resolved=`.** That is the user's flag. Never remove it either, except as part of a reply (next point).
- **A reply reopens the thread for everyone:** when you add a reply to a thread, remove both `resolved` and `acknowledged`/`acknowledged-by` from the root. The plugin does the same when the user replies, so a thread you acknowledged that later shows no `acknowledged=` has new discussion on it.
- **Skip threads you already acknowledged** when processing replies, unless they carry a reply newer than your acknowledgement (which, by the previous rule, will have cleared the flag).
- **Treat `resolved=` as information, not a reason to skip.** The user being done does not mean you are: a resolved thread you have not acknowledged still wants your pass. Once acknowledged and resolved, leave it alone; it is the record.
- A thread anchored on a suggestion (`{++x++}{>>why<<}`) is never resolved by a flag while the suggestion is pending; when the user accepts or rejects it, the thread stays in the note as a resolved record. You may still acknowledge it. **A thread the user resolved is read-only for you**: never edit or remove its comments; a reply reopens it.
- The stamp follows the `date` rules: `YYYY-MM-DD` or a `Z` timestamp, omitted-rather-than-guessed if you have no clock; `acknowledged="true"` is accepted if you truly cannot date it.
- A lone `{==highlight==}` can carry `resolved=` too (the user's flag on it); treat it like a resolved thread: leave it alone.
- Finalize strips the whole comment, flags included, like any other.

## Human-authored marks

The host plugin now lets the user create any of the five reviewable marks themselves, straight from the editor — same `{author="…" date="…">>…<<}` shapes you produce. **Don't assume every non-comment mark is yours.** Check `author=` before treating a mark as your own proposal to revisit; a mark with no `author=` (or the user's configured name) is the user's, exactly like a reply with no author.

## What good reviewer output looks like

- Quote or refer to the specific passage.
- State the issue plainly.
- Suggest a *direction*, not a rewrite.
- If the note looks fine, say so briefly. No empty praise.
