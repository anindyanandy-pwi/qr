# Jhatpat — versions

Every release has its own branch on GitHub (`release-vX.Y`). To roll back, publish that branch's files.

## 1.1.0 — 6 Dec 2026 (branch `release-v1.1`)
- Many files are routed to the direct way instead of refused (no 30-file block); messages appear where you tapped.
- Big batches: one summary card ("200 files · 5.1 GB"), folded list drawn in parts, time estimates.
- Quick send: one progress panel (total %, files done, speed, time left, keep screen on).
- Drops no longer fail: reconnects by itself for a minute and continues mid-file; same person is let back in without asking again.
- Clear endings: the receive QR stays alive; summary with "Receive again" / "Back to start"; scanner gets "Send more" / "Scan another QR" / "Back to start".
- iPhone: "Save all" opens the share sheet (photos can go to Photos).
- No-internet strip on every page; warning before leaving mid-transfer.
- Version number shown on the credit pill (hover/long-press).

## 1.0.0 — before 6 Dec 2026 (branch `release-v1.0`)
- Single link, language picker, self-explanatory screens, approval with matching numbers, encrypted links, live links for big files, credit on every page.
