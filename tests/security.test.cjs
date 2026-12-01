// Static security checks: run with `npm test`, locally and in CI.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');
const walk = dir => fs.readdirSync(path.join(root, dir), { withFileTypes: true })
  .flatMap(e => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const frontend = [...walk('src'), 'static/theme.js'].filter(f => /\.(jsx?|mjs)$/.test(f));

test('A05 injection: no raw-HTML or code-evaluation sinks in frontend code', () => {
  const sinks = [/dangerouslySetInnerHTML/, /\.innerHTML\s*=/, /\.outerHTML\s*=/, /insertAdjacentHTML/, /document\.write/, /\beval\s*\(/, /new Function\s*\(/, /setTimeout\(\s*['"`]/];
  for (const file of frontend) for (const sink of sinks) assert.ok(!sink.test(read(file)), `${file} uses ${sink}`);
});

test('A04/A02 secrets: frontend never reads environment variables', () => {
  for (const file of frontend) {
    const text = read(file);
    assert.ok(!/import\.meta\.env|process\.env/.test(text), `${file} reads env`);
    assert.ok(!/BREVO|api-key|xkeysib/i.test(text), `${file} mentions the provider key`);
  }
  assert.match(read('vite.config.mjs'), /envPrefix:\s*'PUBLIC_SAFE_'/);
});

test('A04 secrets: env files are git-ignored and none are committed', () => {
  const ignore = read('.gitignore');
  assert.match(ignore, /^\.env$/m);
  assert.match(ignore, /^\.env\.\*$/m);
  const committed = fs.readdirSync(root).filter(f => /^\.env(\.|$)/.test(f) && f !== '.env.example');
  assert.deepEqual(committed, []);
});

test('A01 tabnabbing: every target="_blank" link sets rel=noopener noreferrer', () => {
  for (const file of frontend.filter(f => f.endsWith('.jsx'))) {
    for (const tag of read(file).match(/<a\b[^>]*target=["{][^>]*>/g) || []) {
      assert.match(tag, /rel=["'][^"']*noopener/, `${file}: ${tag}`);
      assert.match(tag, /rel=["'][^"']*noreferrer/, `${file}: ${tag}`);
    }
  }
});

test('A02 misconfiguration: strict security headers on every route', () => {
  const config = JSON.parse(read('vercel.json'));
  const all = config.headers.find(h => h.source === '/(.*)').headers;
  const get = k => all.find(h => h.key === k)?.value || '';
  const csp = get('Content-Security-Policy');
  for (const d of ["default-src 'none'", "script-src 'self'", "style-src 'self'", "frame-ancestors 'none'", "object-src 'none'", "base-uri 'none'", "form-action 'self'", "require-trusted-types-for 'script'"]) {
    assert.ok(csp.includes(d), `CSP missing ${d}`);
  }
  assert.ok(!/unsafe-inline|unsafe-eval|\*|https:|data:/.test(csp), 'CSP must not allow inline, eval, wildcards or remote origins');
  assert.match(get('Strict-Transport-Security'), /max-age=\d{8,}/);
  assert.equal(get('X-Content-Type-Options'), 'nosniff');
  assert.equal(get('X-Frame-Options'), 'DENY');
  assert.equal(get('Referrer-Policy'), 'no-referrer');
  assert.equal(get('Cross-Origin-Opener-Policy'), 'same-origin');
  assert.equal(config.outputDirectory, 'dist');
});

test('A01 attack surface: the only server endpoint is api/contact.js', () => {
  assert.deepEqual(fs.readdirSync(path.join(root, 'api')), ['contact.js']);
});

test('A03 supply chain: exact dependency versions and a committed lockfile', () => {
  const pkg = JSON.parse(read('package.json'));
  for (const [name, version] of Object.entries({ ...pkg.dependencies, ...pkg.devDependencies })) {
    assert.match(version, /^\d+\.\d+\.\d+$/, `${name} must be pinned, got ${version}`);
  }
  assert.ok(fs.existsSync(path.join(root, 'package-lock.json')));
});

test('A02/A05: no inline style props and no markdown/HTML-parser packages in the frontend', () => {
  for (const file of frontend) {
    const text = read(file);
    assert.ok(!/style=\{/.test(text), `${file} uses an inline style prop`);
    assert.ok(!/from ['"](marked|markdown-it|remark|rehype|react-markdown|dompurify|html-react-parser|showdown)/.test(text), `${file} imports a markdown/HTML parser`);
  }
});
