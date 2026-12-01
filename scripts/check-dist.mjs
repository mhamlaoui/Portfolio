// Post-build gate: the deploy fails if anything sensitive or CSP-breaking ends up in dist/.
// Runs as part of `npm run build`, locally and on Vercel.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const problems = [];
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    statSync(full).isDirectory() ? walk(full) : files.push(full);
  }
})(DIST);

// Real secret values, if present in the build environment (they are on Vercel), must never be in output.
const secretValues = ['BREVO_API_KEY'].map(k => process.env[k]).filter(v => v && v.length >= 8);
const forbiddenText = [
  /xkeysib-[A-Za-z0-9-]{10,}/,          // a Brevo API key
  /xsmtpsib-[A-Za-z0-9-]{10,}/,         // a Brevo SMTP key
  /BREVO_API_KEY|CONTACT_FROM|CONTACT_TO/, // server-only variable names
  /api\.brevo\.com/,                    // the browser never talks to Brevo directly
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/
];
const allowedExt = new Set(['.html', '.js', '.css', '.png', '.jpg', '.webp', '.svg', '.woff2', '.pdf', '.txt', '.ico']);

for (const file of files) {
  const rel = relative(DIST, file);
  const ext = extname(file);
  if (!allowedExt.has(ext)) problems.push(`unexpected file type: ${rel}`);
  if (ext === '.map') problems.push(`source map shipped: ${rel}`);
  if (/(^|\/)\.env/.test(rel)) problems.push(`env file shipped: ${rel}`);
  if (!['.html', '.js', '.css', '.txt', '.svg'].includes(ext)) continue;
  const text = readFileSync(file, 'utf8');
  for (const pattern of forbiddenText) if (pattern.test(text)) problems.push(`${rel} matches ${pattern}`);
  for (const value of secretValues) if (text.includes(value)) problems.push(`${rel} contains a secret value`);
  if (ext === '.html') {
    // The CSP forbids inline code; catch it here instead of in a visitor's console.
    if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(text)) problems.push(`${rel}: inline <script> (blocked by CSP)`);
    if (/\sstyle\s*=/i.test(text)) problems.push(`${rel}: inline style attribute (blocked by CSP)`);
    if (/\son[a-z]+\s*=/i.test(text)) problems.push(`${rel}: inline event handler (blocked by CSP)`);
  }
}

if (problems.length) {
  console.error('✗ dist check failed:\n  ' + problems.join('\n  '));
  process.exit(1);
}
console.log(`✓ dist check passed: ${files.length} files, no secrets, no source maps, no inline code.`);
