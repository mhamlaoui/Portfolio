'use strict';
// Contact endpoint: POST /api/contact (deployed by api/contact.js as a Vercel function).
//
// Security design (OWASP Top 10:2025 references in brackets, details in SECURITY.md):
//  - The Brevo API key only ever lives in process.env on the server. It is never sent
//    to the browser, never logged, never placed in a response, and only ever sent to one
//    hard-coded HTTPS host with redirects disabled. [A01, A04]
//  - Only same-origin JSON POSTs are accepted; everything else is refused early. [A01, A02]
//  - Every field is validated against an allow-list and size limits; control characters
//    are refused so nothing can inject extra email headers. Email is sent as plain text. [A05]
//  - Recipient and sender are fixed by configuration; visitors can only set Reply-To. [A06]
//  - A best-effort rate limit plus a honeypot slow down abuse. [A06]
//  - Logs record only an outcome code: no IP, email, message or key. [A09]
//  - Every failure path returns a generic code; unexpected errors are caught. [A10]
const crypto = require('node:crypto');
const isEmail = require('validator/lib/isEmail');

const MAX_BYTES = 24000;
const BREVO_URL = 'https://api.brevo.com/v3/smtp/email';
const RATE = { windowMs: 15 * 60 * 1000, max: 5, maxTracked: 5000 };

function validEmail(value) {
  return typeof value === 'string' && value.length <= 254 && !/[\r\n\0]/.test(value) &&
    isEmail(value, { allow_display_name: false, allow_utf8_local_part: false, require_tld: true });
}

function validate(body) {
  if (!body || Array.isArray(body) || typeof body !== 'object') return null;
  const allowed = ['name', 'email', 'subject', 'message', 'website'];
  if (Object.keys(body).some(key => !allowed.includes(key))) return null;
  const values = {};
  for (const key of allowed) {
    const value = body[key] ?? '';
    if (typeof value !== 'string') return null;
    values[key] = value.trim();
  }
  if (!validEmail(values.email) || values.name.length > 120 || values.subject.length > 200 ||
      values.message.length < 10 || values.message.length > 5000 || values.website.length > 200) return null;
  if (/[\x00-\x1f\x7f]/.test(values.name + values.subject + values.email)) return null;
  if (/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(values.message)) return null;
  return values;
}

// Configuration is checked on every request so a missing or malformed value fails closed.
function config(env) {
  try {
    const origin = new URL(env.SITE_ORIGIN);
    const key = env.BREVO_API_KEY;
    if (origin.protocol !== 'https:' || origin.origin !== env.SITE_ORIGIN) return null;
    // Brevo API keys start with "xkeysib-". An SMTP key ("xsmtpsib-") or a placeholder is refused.
    if (typeof key !== 'string' || !/^xkeysib-[A-Za-z0-9-]{20,200}$/.test(key)) return null;
    if (!validEmail(env.CONTACT_FROM) || !validEmail(env.CONTACT_TO)) return null;
    return { origin: origin.origin };
  } catch { return null; }
}

async function readBody(req) {
  const declared = req.headers['content-length'];
  if (declared && (!/^\d+$/.test(declared) || Number(declared) > MAX_BYTES)) throw new Error('large');
  // Vercel may already have parsed the body; its platform body limit also applies.
  if (req.body !== undefined) {
    const serialized = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
    if (Buffer.byteLength(serialized) > MAX_BYTES) throw new Error('large');
    return typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  }
  let size = 0; const chunks = [];
  for await (const chunk of req) {
    size += Buffer.byteLength(chunk);
    if (size > MAX_BYTES) throw new Error('large');
    chunks.push(Buffer.from(chunk));
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

// Best-effort, per-instance limiter. The IP is never stored as-is: only an HMAC with a
// random salt that exists in memory for the life of the instance, so it cannot be reversed
// or correlated across deployments. Serverless instances do not share memory, so pair this
// with a Vercel Firewall rate-limit rule for a global limit (see SECURITY.md).
function createRateLimiter({ windowMs, max, maxTracked }, now = () => Date.now()) {
  const salt = crypto.randomBytes(32);
  const hits = new Map();
  return function limited(ip) {
    const key = crypto.createHmac('sha256', salt).update(String(ip)).digest('base64url');
    const t = now();
    const recent = (hits.get(key) || []).filter(ts => t - ts < windowMs);
    recent.push(t);
    hits.delete(key);
    hits.set(key, recent);
    if (hits.size > maxTracked) hits.delete(hits.keys().next().value); // bound memory
    return recent.length > max;
  };
}

function clientIp(req) {
  // On Vercel these headers are set by the platform edge, not by the visitor.
  const h = req.headers;
  return h['x-vercel-forwarded-for'] || h['x-real-ip'] ||
    String(h['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress || 'unknown';
}

function log(code, status) {
  // Outcome only. Never add request data, IPs, headers or provider responses here.
  console.log(JSON.stringify({ event: 'contact', code, status }));
}

function createContactHandler({ env = process.env, fetchImpl = (...args) => fetch(...args), now } = {}) {
  const limited = createRateLimiter(RATE, now);

  async function handle(req, res) {
    const reply = (status, code) => {
      res.statusCode = status;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ success: code === 'accepted', code }));
      if (status !== 200) log(code, status);
    };
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'");
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');

    if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return reply(405, 'method'); }
    if (!/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(req.headers['content-type'] || '')) return reply(415, 'type');
    const settings = config(env);
    if (!settings) return reply(503, 'unavailable');
    if (req.headers.origin !== settings.origin ||
        (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site'] !== 'same-origin')) return reply(403, 'origin');
    if (limited(clientIp(req))) { res.setHeader('Retry-After', String(RATE.windowMs / 1000)); return reply(429, 'limited'); }

    let input;
    try { input = validate(await readBody(req)); }
    catch (error) { return reply(error.message === 'large' ? 413 : 400, 'invalid'); }
    if (!input || input.website) return reply(400, 'invalid');

    let response;
    try {
      response = await fetchImpl(BREVO_URL, {
        method: 'POST', redirect: 'error', signal: AbortSignal.timeout(10000),
        headers: { 'api-key': env.BREVO_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          sender: { name: 'Portfolio — Ilias Hamlaoui', email: env.CONTACT_FROM },
          to: [{ email: env.CONTACT_TO }], replyTo: { email: input.email, ...(input.name ? { name: input.name } : {}) },
          subject: `[Portfolio] ${input.subject || 'Prise de contact'}`,
          textContent: `Nom : ${input.name || 'Non précisé'}\nEmail : ${input.email}\n\n${input.message}`
        })
      });
    } catch { return reply(502, 'uncertain'); } // Provider may already have accepted the email; never retry automatically.
    if (response.status === 429) { res.setHeader('Retry-After', '60'); return reply(429, 'limited'); }
    if (response.status >= 400 && response.status < 500) return reply(503, 'unavailable'); // e.g. revoked key — details stay server-side
    if (!response.ok) return reply(502, 'uncertain');
    let result;
    try { result = await response.json(); } catch { return reply(502, 'uncertain'); }
    if (typeof result.messageId !== 'string' || !result.messageId) return reply(502, 'uncertain');
    // Provider acceptance is not proof of delivery. Never automatically retry a send.
    return reply(200, 'accepted');
  }

  return async function contact(req, res) {
    try { return await handle(req, res); }
    catch {
      // Last-resort guard: generic answer, no stack trace or internals leaked.
      log('error', 500);
      if (!res.writableEnded) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ success: false, code: 'unavailable' }));
      }
    }
  };
}

module.exports = { createContactHandler, createRateLimiter, validate, config, MAX_BYTES };
