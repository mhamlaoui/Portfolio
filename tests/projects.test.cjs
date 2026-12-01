// Project data invariants (council design: project-cards-readme).
// Loads the ESM data files with import(); no extra dependencies.
const { test, before } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');
let P, content;
before(async () => {
  P = await import(path.join(root, 'src/data/projects.js'));
  ({ content } = await import(path.join(root, 'src/data/content.js')));
});

const REPO_URL = /^https:\/\/github\.com\/mhamlaoui\/[A-Za-z0-9._-]+$/;
const SAFE_PATH = /^(?!\/)(?!.*\.\.)(?![a-z]+:)[^\s<>"'`]+$/i;
const LANGS = ['fr', 'en'];

test('ids agree across PROJECTS, fr and en', () => {
  const ids = P.PROJECTS.map(p => p.id).sort();
  for (const lang of LANGS) assert.deepEqual(Object.keys(content[lang].projects.items).sort(), ids, lang);
});

test('ids and repos are unique; exactly one featured project', () => {
  const ids = P.PROJECTS.map(p => p.id), repos = P.PROJECTS.map(p => p.repo);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(new Set(repos).size, repos.length);
  assert.equal(P.PROJECTS.filter(p => p.featured).length, 1);
  assert.equal(P.FEATURED.id, 'pqc-harness');
});

test('repo slugs are pinned (the pqc-harness repo really is named pcq-harness)', () => {
  assert.deepEqual(P.PROJECTS.map(p => p.repo).sort(),
    ['CocoLaRochelle', 'CyberSecurity360', 'immersion', 'pcq-harness', 'virus-compagnon'].sort());
});

test('neutral record shape', () => {
  for (const p of P.PROJECTS) {
    assert.ok(p.name && p.repo, p.id);
    assert.match(p.repo, /^[A-Za-z0-9._-]+$/);
    assert.ok(Array.isArray(p.stack) && p.stack.length > 0, `${p.id} stack`);
    assert.equal(typeof p.readme, 'boolean');
    assert.ok(Array.isArray(p.evidence) && p.evidence.length >= 1, `${p.id} evidence`);
    if (p.img !== null) {
      assert.match(p.img.src, /^\/img\/[a-z0-9-]+\.webp$/);
      assert.ok(Number.isInteger(p.img.w) && Number.isInteger(p.img.h));
      assert.ok(fs.existsSync(path.join(root, 'static', p.img.src)), `${p.img.src} exists`);
    }
  }
});

test('readme:false only where the repo has no README (virus-compagnon)', () => {
  assert.deepEqual(P.PROJECTS.filter(p => !p.readme).map(p => p.id), ['virus']);
  const local = '/home/claude/repos'; // dev-container clones; skipped in CI
  for (const p of P.PROJECTS) {
    const dir = path.join(local, p.repo);
    if (!fs.existsSync(dir)) continue;
    const has = fs.readdirSync(dir).some(f => /^readme/i.test(f));
    assert.equal(p.readme, has, `${p.id} readme flag`);
    for (const e of p.evidence) assert.ok(fs.existsSync(path.join(dir, e)), `${p.id}: ${e} exists`);
  }
});

test('evidence paths are safe, relative paths', () => {
  for (const p of P.PROJECTS) for (const e of p.evidence) assert.match(e, SAFE_PATH, `${p.id}: ${e}`);
});

test('URL helpers only ever point at github.com/mhamlaoui', () => {
  for (const p of P.PROJECTS) {
    assert.match(P.repoUrl(p.repo), REPO_URL);
    assert.equal(P.readmeUrl(p.repo), `${P.repoUrl(p.repo)}#readme`);
    for (const e of p.evidence) assert.ok(P.blobUrl(p.repo, e).startsWith(`${P.repoUrl(p.repo)}/blob/HEAD/`));
  }
  assert.equal(P.repoUrl('../evil'), 'https://github.com/mhamlaoui/..%2Fevil');
});

test('localized text: shape, FR/EN parity and length budgets', () => {
  for (const p of P.PROJECTS) {
    const [fr, en] = LANGS.map(l => content[l].projects.items[p.id]);
    for (const [lang, t] of [['fr', fr], ['en', en]]) {
      for (const k of ['cat', 'metric', 'desc']) assert.ok(typeof t[k] === 'string' && t[k].trim(), `${lang}.${p.id}.${k}`);
      assert.equal(Boolean(t.alt), p.img !== null, `${lang}.${p.id}: alt iff image`);
      for (const k of ['problem', 'built', 'role']) {
        assert.ok(typeof t.study[k] === 'string' && t.study[k].trim(), `${lang}.${p.id}.study.${k}`);
        assert.ok(t.study[k].length <= 400, `${lang}.${p.id}.study.${k} too long`);
      }
      assert.ok(t.study.outcome.length >= 1 && t.study.outcome.length <= 4);
      for (const o of [...t.study.outcome, ...(t.study.limits || [])]) assert.ok(o.trim() && o.length <= 200, o);
      assert.ok(t.desc.split(/\s+/).length <= 24, `${lang}.${p.id}.desc too long`);
    }
    assert.equal(fr.study.outcome.length, en.study.outcome.length, `${p.id} outcome count`);
    assert.equal((fr.study.limits || []).length, (en.study.limits || []).length, `${p.id} limits count`);
    assert.equal(Boolean(fr.suites), Boolean(en.suites), `${p.id} suites`);
  }
});

test('no markup in any project string (React renders text only)', () => {
  const walk = v => (typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(walk) : v && typeof v === 'object' ? Object.values(v).flatMap(walk) : []);
  for (const lang of LANGS) for (const s of walk(content[lang].projects)) {
    assert.ok(!/[<>`]|&[a-z]+;|\]\(/i.test(s), `${lang}: markup in "${s}"`);
  }
});

test('src/data/projects.js is the only place that builds GitHub repo URLs', () => {
  const walk = dir => fs.readdirSync(path.join(root, dir), { withFileTypes: true })
    .flatMap(e => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
  for (const f of walk('src').filter(f => /\.(jsx?|mjs)$/.test(f))) {
    if (f.endsWith(path.join('data', 'projects.js'))) continue;
    assert.ok(!/github\.com\/mhamlaoui\/[A-Za-z]/.test(read(f)), `${f} hardcodes a repo URL`);
  }
});

test('cards: image links to the repo; case study uses details/summary without React state', () => {
  const card = read('src/components/ProjectCard.jsx');
  assert.match(card, /className="proj-img" href=\{href\}/);
  assert.match(card, /const href = repoUrl\(project\.repo\)/);
  const study = read('src/components/CaseStudy.jsx');
  assert.equal((study.match(/<details/g) || []).length, (study.match(/<summary/g) || []).length);
  for (const f of [card, study]) assert.ok(!/useState|aria-expanded/.test(f));
  assert.match(study, /project\.readme &&/);
});
