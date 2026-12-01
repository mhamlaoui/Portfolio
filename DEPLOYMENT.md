# Contact form deployment

The portfolio uses Vercel and Brevo, with Gmail as the receiving mailbox. No Redis account, database, rate-limit secret or activation flags are required.

## Vercel settings

In your existing project's Settings > Environment Variables, set these for Production:

| Name | Value |
| --- | --- |
| BREVO_API_KEY | Your Brevo API key with transactional email sending permission |
| CONTACT_FROM | iliesetudes@gmail.com |
| CONTACT_TO | im.hamlaoui@gmail.com |
| SITE_ORIGIN | Your exact public HTTPS website origin, for example https://www.ilias-hamlaoui.com |

SITE_ORIGIN must match the URL visitors use, with no trailing slash or path. Use your custom domain if that is the public address. Other origins, including preview URLs, are rejected. Keep the key server-side; do not give it a public frontend prefix or commit it.

Tick **Production** only and mark BREVO_API_KEY as **Sensitive** so its value can't be read back from the dashboard. Never prefix any of these with `PUBLIC_SAFE_`: that prefix is the only way a variable could reach the browser bundle. The key must be a Brevo **API** key (`xkeysib-…`), not an SMTP key; anything else makes the form fail closed.

After saving the variables, redeploy. The build runs `scripts/check-dist.mjs`, which fails the deploy if the key value or any Brevo key pattern appears in `dist/`.

## Global rate limit (recommended)

The function limits each IP to 5 messages per 15 minutes per instance. For a limit shared across instances, add a Vercel Firewall rule: Project → Firewall → Configure → Add Rule → *Request Path* equals `/api/contact` → Rate Limit (e.g. 10 per 60 s per IP) → Deny.

The supplied screenshot showed iliesetudes@gmail.com as a verified Brevo sender. Account verification and permission to send transactional email should also be active. The recipient does not need a Brevo account. The website always sends to im.hamlaoui@gmail.com; the visitor's address is used only as Reply-To.

After deployment, submit one test through the public website. Check the receiving inbox and spam folder, and confirm Reply replies to the visitor. A success message means Brevo accepted the message, not proof it arrived. No live delivery was tested during this code change.

## Protection and limits

The endpoint accepts only same-origin JSON POST requests, validates allowed fields and sizes, rejects header injection and filled honeypots, and sends plain text to a fixed recipient. Keys, message bodies and provider errors are not logged by application code. The browser disables submission while a request is pending and never automatically retries.

The application rate limit is per instance (see SECURITY.md); there is no persistent duplicate lock. A direct client can spoof Origin and bypass the honeypot. Vercel firewall rules can add shared abuse protection separately; none were configured in this update. This does not block email setup. A provider 429 is reported as limited. Timeouts and ambiguous responses preserve the visitor's text and warn against immediately resending, because delivery may already have occurred. Manual retries can send duplicates.

## Privacy settings

The privacy page describes Vercel, Brevo and Gmail, with no Redis storage. Confirm provider log retention and disable unnecessary email tracking/content retention in the account settings. The six-month correspondence deletion policy requires manual mailbox management. The function's Paris region does not guarantee that every provider operation remains within the EU. Removing activation flags does not certify legal compliance.

## Local verification

Use Node 24. Run `npm ci`, `npm test`, and `npm run build`. `npm run serve` serves dist/ with the production headers at http://127.0.0.1:8765. The production HTTPS origin intentionally prevents local preview submissions from sending email. The API deploys separately from api/contact.js; never expose environment files as static assets.

Automated tests mock Brevo and cover configuration, method/origin/content restrictions, validation, fixed sender/recipient, honeypot rejection, provider errors, timeouts, and provider rate limits. Real account permissions, deployed settings and inbox delivery require the live test above.
