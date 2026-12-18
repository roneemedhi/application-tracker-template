# Application Tracker Template (private repo: application-tracker-template)

Static, self-contained `index.html` — no build step, no dependencies, ₹0 hosting.

## Privacy (critical)
- Public demo contains **fictional SAMPLE data only**, clearly labelled.
- No real applications, companies, contacts or tracker data are in this repo. The real tracker stays private in Muse and must never be exported into this project.
- Buyer entries live only in their browser localStorage; nothing is sent to a server.

## Deploy (parent/Ronee only — not done yet)
- Private GitHub repo: `application-tracker-template`
- Cloudflare Pages: connect repo (or direct-upload this folder/zip), framework preset **None**, no build command, output directory `/` (root).
- Custom domain: `tracker.productbyronee.me`
- Cost: ₹0 on Cloudflare Pages free tier.

## Product
- Free demo: sample rows, add/edit locally, statuses, follow-up dates, search/filter/sort, up to 10 rows.
- Full template: **₹499, enquiry only (payments paused)**. Do not pay yet; enquire by email, LinkedIn or productbyronee.me. Existing buyers keep their activation code, which unlocks unlimited rows + CSV export.
- Activation code is verified against a SHA-256 hash in `index.html`
  (`UNLOCK_HASH`). The code itself is **not** stored in this repo — existing buyers only; do not issue new codes until fixed payment links are verified, and rotate it (new code → new hash) if leaked.
  Note: client-side unlock is a convenience gate, not DRM.

## Files
- `index.html` — entire app (UI, styles, JS, SEO, policies).
- `README.md` — this file.

## Payments paused — enquiry only (fail-closed, 18 Dec 2026)

Do not pay for Application Tracker Template (₹499 full template) right now and do not deploy any old zip containing a payment link.
Paid options are enquiry only until fixed payment links are verified:
- Email: mailto:ronee@productbyronee.me (subject: Enquiry: Application Tracker Template — ₹499 full template)
- LinkedIn: https://www.linkedin.com/in/roneemedhi
- Portfolio: https://productbyronee.me

Free mode is unchanged. Existing buyers keep their existing entitlement / activation code where the app has one; do not delete entitlements.
Local patch only: not deployed, committed or pushed.
