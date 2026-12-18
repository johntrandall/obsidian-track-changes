# part-6-release, numbered: every element with its number

One line per element, in number order. Numbers are stable: an element keeps its number when its text changes, a new element takes the next unused number, and a removed element's number is retired and never reused.

## Groups

- **G2** · SESSION: the lead designer’s
- **G3** · EXTERNAL
- **G4** · INSTANCE: one per open vault

## Nodes

- **N1** · PART 6 · How does a fork release reach the human’s vaults?
- **N2** · 👤 the human (John)
- **N8** · 📁 each vault’s .obsidian/plugins/track-changes/
- **N17** · 🌐 the fork’s releases on GitHub (main.js, manifest.json, styles.css)
- **N18** · 📁 screenshots: dev-docs/runs/#lt;date#gt;-test-vault/
- **N21** · 💲🤖 💤 the lead designer, trackchg-architect-ho2 · opus · high
- **N24** · Obsidian: loads each vault’s plugins [logo]
- **N29** · 🏠⚙️ test-vault.sh: a /private/tmp vault in its own window
- **N30** · 🏠⚙️ update-open-vaults.sh: no window raised
- **N31** · 🏠⚙️ the Track Changes plugin, jtr.11 (the project’s fork)
- **N34** · ⚙️ BRAT, a third party’s plugin (on in some vaults)

## Lines

- **E1** · N24 → N31 · 🚀 STARTS · the plugin, when the vault opens or the plugin reloads
- **E43** · N21 → N29 · ▶️ RUNS · test-vault.sh up, open, shot
- **E44** · N29 → N18 · ✎ WRITES · a screenshot per note
- **E45** · N18 → N21 · 📖 READS the screenshots: looks at them
- **E52** · N21 → N17 · ✎ WRITES · gh release create (the fork’s release, 2.3.0-jtr.N)
- **E53** · N21 → N30 · ▶️ RUNS · update-open-vaults.sh, each open vault
- **E54** · N30 → N8 · ✎ WRITES · main.js, manifest.json, styles.css
- **E55** · N17 → N34 · 📖 READS the latest fork release [BRAT on in this vault]
- **E56** · N34 → N8 · ✎ WRITES · the release’s files
- **E57** · N8 → N24 · 📖 READS the plugin’s files
- **E58** · N21 → N2 · [claude]📣 NOTIFIES · PushNotification [a probe failed, nobody in its tab]
- **E59** · N21 → N2 · 📣 NOTIFIES · in its tab: shipped, with the release notes
