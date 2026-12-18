---
kind: mdbase.type
name: design-document
version: 1
match:
  path_glob: "dev-docs/design/**/*.md"
schema:
  dialect: json-schema-2020-12
  value:
    type: object
    additionalProperties: true
    # 0.10.95 (a fix of 0.10.94; j-health's refresh finding): a note whose `type` names another kind of record (a reader's
    # research report under dev-docs/design/research/, a glossary reference table) is not held to the design status;
    # a design document, a concept page, a booklet, or a note with no `type` is
    if:
      required: [type]
      properties: { type: { not: { enum: [design, concept, booklet] } } }
    else:
      required: [status]
      properties:
        status: { enum: [draft, proposed, accepted, superseded, archived] }
    properties:
      type: { type: string }
      title: { type: [string, "null"] }
      system: { type: [string, "null"] }
      status: { type: [string, "null"] }
      review: { enum: [whole, delta, card, null] }
      version: { type: [integer, "null"], minimum: 1 }
      concept: { type: [string, "null"] }
      set: { type: [string, "null"] }
      diagram: { type: [string, "null"] }
      diagram_revision: { type: [integer, string, "null"] }
      track_changes: { type: [string, "null"] }
      supersedes: { type: [string, "null"] }
      superseded_by: { type: [string, "null"] }
      archived_to: { type: [string, "null"] }
      proposed_by: { type: [string, "null"] }
      proposed_at: { type: [string, "null"] }
      approved_by: { type: [string, "null"] }
      approved_at: { type: [string, "null"] }
      approved_via: { type: [string, "null"] }
      approved_sha: { type: [string, "null"] }
      approved_hash: { type: [string, "null"] }
      approved_whole_sha: { type: [string, "null"] }
      amended: { type: [array, string, "null"] }
      otc_approved_by: { type: [string, "null"] }
      otc_approved_at: { type: [string, "null"] }
      otc_approved_via: { type: [string, "null"] }
      otc_approved_sha: { type: [string, "null"] }
      otc_approved_hash: { type: [string, "null"] }
      otc_approved_whole_sha: { type: [string, "null"] }
      otc_amended: { type: [array, string, "null"] }
      otc_mode: { enum: [ignore, tracked, null] }
      otc_show: { type: [array, string, "null"] }
x-watchbill: {}
---
<!-- watchbill: the plugin's text, rewritten whole by `systems init --refresh-bases`; write your own below the end line -->
# design-document

Every Markdown file under `dev-docs/design/`, at any depth, so the design documents and the concept pages in `dev-docs/design/14-concepts/` are checked by the commit check like any other record a tool reads (D6 section 3, "Every folder holding records that a tool reads has a type"). Shipped by the watchbill plugin; `systems init` installs it when `dev-docs/design/` exists, and `--refresh-bases` rewrites it, keeping a system's own added properties.

The properties are the ones the tools read. `status` is `draft`, `proposed`, `accepted`, `superseded`, or `archived`, and required, on a design document, a concept page, a booklet, or a note with no `type`; a note whose `type` names another kind of record (a reader's research report under `dev-docs/design/research/`, `status: filed`; a glossary reference table) keeps its own status (0.10.95). `review` is `whole`, `delta`, or `card`. `approved_by`, `approved_at`, `approved_via`, `approved_sha`, `approved_hash`, `approved_whole_sha`, and `amended` are written only by the approval step. `set` and `diagram_revision` name the diagram set and revision a stamp belongs to. `track_changes: ignore` keeps the Track Changes tool from reading a note's marks. Under otc format 2 (0.10.104) the Track Changes tools write the same keys prefixed `otc_` (`otc_approved_by` … `otc_amended`), `otc_mode: ignore` in place of `track_changes: ignore`, `otc_mode: tracked` once a document is approved, and `otc_show`; the type admits both sets, and watchbill reads each key from its `otc_` form first. The type is open (`additionalProperties: true`), so it never refuses a document for a key no tool reads; the narrower `design` type beside it keeps the closed list of the approval keys.
<!-- watchbill: end of the plugin's text -->
