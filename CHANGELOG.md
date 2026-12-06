# Jhatpat — versions

Every release has its own branch on GitHub (`release-vX.Y`). To roll back, publish that branch's files.

## 1.4.0 — 6 Dec 2026 (branch `release-v1.4`)
- New home: **https://app.tadit.workers.dev/** (Cloudflare). The GitHub address keeps working and is updated together with it.
- The server moved to `jhatpat-drop.tadit.workers.dev` (the Cloudflare account address was renamed from "jhatpat-drop" to "tadit").
- The scannable logo now opens the new address directly.
- Bengali and Hindi on the Send, shop/desk, meeting and offline pages: stiff phrases replaced with everyday words.
- Tests no longer add to the public counter.

How to publish a release: push to GitHub `main`, then run `site-worker/build.sh` and `npx wrangler deploy` inside `site-worker/`.

## 1.3.0 — 6 Dec 2026 (branch `release-v1.3`)
- New colours on every page, matching the logo: black and yellow for actions, red only for warnings and errors.
- The maker's name now sits under the app name in every page header.
- "Add to home screen" is offered on the start screen (with the two steps for iPhone), and can be dismissed.
- Bengali and Hindi on the main page rewritten in everyday language.
- A private inbox page for the maker (`inbox.html`); it works once an ADMIN_KEY secret is set on the server.
- When receiving, the share-only options no longer show on the transfer screen.

## 1.2.1 — 6 Dec 2026 (branch `release-v1.2.1`)
- Start and receive screens fit one phone screen; the QR screen is tighter; an approval request now slides up over the page instead of sitting below it.
- Receive approvals use the right words ("wants to send you files" / "Accept").
- Direct WhatsApp contact is back, on the About page.
- Meeting screen: the presenter can lock the room against new viewers.
- Server: open-once links and daily limits are now checked and counted in one step.
- "View only" wording now says screenshots can't be stopped. Scanning your own desk QR says it is yours.
- When a direct connection fails, the page offers the link route.

## 1.2.0 — 6 Dec 2026 (branch `release-v1.2`)
Name and look
- The app is now **Tadit · তড়িৎ · तड़ित**, with a new icon (a file in flight, trailing QR squares). The web address is unchanged.
- New About page: who made it, plain-words privacy, safety tips, a thank-you form and a problem/security report form. The maker's name links there (no phone number anywhere).
- Counter: the number of files delivered is counted (nothing else) and shown publicly once it passes 1,000.
- One-tap "Say thanks", offered once after a successful transfer.
- Stored links now hold up to 10 MB and last at most 24 hours; anything bigger goes directly, phone to phone.
- A permanent address for printed QR codes (`…workers.dev/go`) and a scannable logo (`tadit-qr-logo.svg`).

Security (from the December audit)
- PDF previews no longer allow a crafted PDF to run code.
- The shop page checks what a file really is before printing; a disguised web page can no longer run.
- "Link this device" addresses ask for confirmation and can no longer silently replace a desk.
- Customers' phones now make a shop prove it holds the desk's key; if it can't, files go to the encrypted drop box instead.
- App/program files show a red warning and are never saved automatically; trick characters are removed from file names.
- The receive QR now asks the owner to approve each person, with matching numbers.
- A sender can no longer push more data than it announced; shops have limits on jobs and file sizes.
- Server: real upload size is counted, daily limits per person and overall, only real notification services accepted, plain error messages.
- All script libraries are now served from the app itself, with a browser security policy; pages refuse to run inside another site's frame.
- The meeting screen's download button only accepts links on this site. The UPI ID is shown before paying.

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
