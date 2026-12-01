# Security

This site is a static React app (Vite) plus one serverless function, `POST /api/contact`, which forwards messages to Brevo. This file maps each OWASP Top 10:2025 category to what the code does, where to find it, and what is **not** covered.

Reporting a problem: email im.hamlaoui@gmail.com.

## Architecture in one picture

```
browser ──HTTPS──▶ Vercel CDN ──▶ dist/ (HTML, JS, CSS, images — no secrets)
   │
   └─ POST /api/contact (JSON) ──▶ api/contact.js ──▶ server/contact.js ──HTTPS──▶ api.brevo.com
                                                       reads BREVO_API_KEY from process.env
```

The browser never sees the Brevo key and never talks to Brevo. The only thing it can do is send a JSON message to our own function.

## How the API key is protected

| Risk | Control | Where |
|---|---|---|
| Key ends up in the JS bundle | Vite only exposes variables prefixed `PUBLIC_SAFE_`; the key has no prefix and the frontend never reads env vars | `vite.config.mjs`, `tests/security.test.cjs` |
| Key shipped by mistake anyway | Post-build scan fails the deploy if `dist/` contains a Brevo key pattern, the real key value, or server variable names | `scripts/check-dist.mjs` |
| Key committed to git | `.env*` ignored; only `.env.example` (no values) is tracked; history checked | `.gitignore` |
| Key leaked in logs or errors | Logs hold an outcome code only; responses are fixed codes; a catch-all hides stack traces | `server/contact.js` |
| Key sent to the wrong host | Hard-coded `https://api.brevo.com` URL, `redirect: 'error'` so a redirect can't forward the header | `server/contact.js` |
| Wrong kind of key pasted | Config must match `xkeysib-…`; otherwise the form fails closed (503) | `config()` in `server/contact.js` |
| Stolen key | Create it with only transactional-email rights; rotate in Brevo then update Vercel and redeploy | Brevo dashboard |

## OWASP Top 10:2025 mapping

**A01 Broken Access Control.** One endpoint; only `POST`, only `application/json`, only from `SITE_ORIGIN` (checked with `Origin` and `Sec-Fetch-Site`). No CORS headers, so other sites can't read responses. Recipient is fixed in config; visitors only set Reply-To. Outbound requests go to one fixed URL (no SSRF). External links use `rel="noopener noreferrer"`.

**A02 Security Misconfiguration.** Headers on every route (`vercel.json`): strict CSP (`default-src 'none'`, `script-src 'self'`, no `unsafe-inline`/`unsafe-eval`, Trusted Types enforced), HSTS 2 years with subdomains, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy: no-referrer`, COOP/CORP same-origin, restrictive Permissions-Policy. No source maps in production. Only `dist/` is served. Tests fail if a header is weakened.

**A03 Software Supply Chain Failures.** Four runtime/build dependencies (react, react-dom, vite, validator) plus the React plugin, all pinned to exact versions with a committed lockfile and `npm ci`. CI runs `npm audit`. GitHub Actions are pinned to commit SHAs. Dependabot opens weekly update PRs. No third-party scripts, fonts or CDNs at runtime.

**A04 Cryptographic Failures.** HTTPS only (HSTS, `upgrade-insecure-requests`). The secret stays server-side (above). The rate limiter stores only an HMAC-SHA256 of the IP with a random per-instance salt, never the raw IP.

**A05 Injection.** React escapes all text; tests forbid `dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function` and `document.write` in frontend code, and Trusted Types blocks DOM-XSS sinks at runtime. Terminal input is shown as text (try typing `<img src=x onerror=alert(1)>`). The server allow-lists fields, limits sizes, rejects control characters (no email header injection) and sends plain text only.

**A06 Insecure Design.** Abuse controls: honeypot field, 24 KB body cap, per-IP limit of 5 messages per 15 minutes per instance, provider 429 passed through, no automatic retries (no duplicate emails). The client shows only messages it wrote itself, never server text.

**A07 Authentication Failures.** No accounts, logins or sessions exist, so there is nothing to brute-force. Requests are sent with `credentials: 'omit'`.

**A08 Software or Data Integrity Failures.** Everything executes from our own origin (CSP `script-src 'self'`). Builds are reproducible from the lockfile; CI must pass build + dist scan; Actions pinned by SHA.

**A09 Logging & Alerting Failures.** Every refused or failed request logs `{"event":"contact","code":…,"status":…}` to Vercel logs. No personal data or secrets in logs (tested). Not covered: alerting. Watch Vercel logs for spikes of `limited`/`origin`, and Brevo's sending stats.

**A10 Mishandling of Exceptional Conditions.** Missing or invalid config fails closed (503). Provider timeouts (10 s) and malformed responses return `uncertain` rather than a false success. A catch-all returns a generic 500. The client keeps the visitor's text on any failure.

## Known limits (honest list)

- **Per-instance rate limit.** Serverless instances don't share memory, so the limit is best effort. Add a Vercel Firewall rule for a global limit: Project → Firewall → Configure → **Add Rule** → If *Request Path* equals `/api/contact` → **Rate Limit**, e.g. 10 requests / 60 s per IP → Deny.
- **Origin can be spoofed** by non-browser clients (curl). Origin checks stop cross-site browser abuse, not scripts; the rate limit and honeypot are what slow scripts down.
- **No CAPTCHA**, by choice (privacy, no third-party script). Revisit if spam appears.
- **Success means Brevo accepted the email**, not that it arrived.

## Checks you can run

```bash
npm ci
npm test          # API behaviour + static security tests
npm run build     # Vite build + dist secret/inline-code scan
npm run serve     # local production preview with the real headers on http://127.0.0.1:8765
npm audit
```
