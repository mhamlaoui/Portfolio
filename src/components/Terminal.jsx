import { useEffect, useMemo, useRef, useState } from 'react';
import { useLang } from '../lang.jsx';
import { LINKS } from '../data/content.js';
import { FEATURED, repoUrl } from '../data/projects.js';

const MAX_INPUT = 120;   // hard cap on what a visitor can type
const MAX_LINES = 200;   // keep the log from growing forever

const scrollTo = id => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }), 350);
};

// Each command returns lines: { text } | { k, v } | { link, label } | { text, cls }.
// Output is rendered as React text nodes, so user input is never interpreted as HTML.
function buildCommands(lang, setLang) {
  const t = (fr, en) => (lang === 'fr' ? fr : en);
  const cmds = {
    '/help': { desc: t('liste des commandes', 'list commands'),
      run: () => [{ text: t('Commandes disponibles :', 'Available commands:') }, ...Object.entries(cmds).map(([k, c]) => ({ k, v: c.desc }))] },
    '/whoami': { desc: t('qui je suis, en une ligne', 'who I am, in one line'),
      run: () => [{ text: t('ilias — M1 CRYPTIS @ Université de Limoges (3 ans d’informatique à La Rochelle avant).',
                            'ilias — M1 CRYPTIS @ University of Limoges (3 years of CS at La Rochelle before).') }] },
    '/about': { desc: t('profil et parcours', 'profile and background'),
      run: () => { scrollTo('profile'); return [{ cls: 'ok', text: t('→ ouverture de mcp://profile', '→ opening mcp://profile') }]; } },
    '/projects': { desc: t('projets sélectionnés', 'selected projects'),
      run: () => { scrollTo('projects'); return [
        { k: 'pqc-harness', v: t('matrice de conformité ML-KEM (10 implémentations)', 'ML-KEM conformance matrix (10 implementations)') },
        { k: 'virus', v: t('détecteur de virus compagnon en C/GTK', 'C/GTK companion-virus detector') },
        { k: 'cyber360', v: t('dashboard de cyberattaques, équipe de 5 (données + modèle)', 'cyber-attack dashboard, team of 5 (data + model)') },
        { k: 'cocovoit', v: t('covoiturage PHP/PostgreSQL, full-stack en équipe', 'PHP/PostgreSQL carpooling, full-stack in a team') },
        { k: 'immersion', v: t('jeu 2D Unity, lead dev', '2D Unity game, lead dev') }]; } },
    '/pqc': { desc: t('résultats de pqc-harness', 'pqc-harness results'),
      run: () => [
        { text: 'pqc-harness · ML-KEM-512/768/1024 · snapshot 2026-11-30' },
        { k: 'A · NIST', v: t('PQClean : 30 échecs de vecteurs (2 contrôles de clé)', 'PQClean: 30 vector failures (2 key checks)') },
        { k: 'B · interop', v: t('183 100 / 183 100 secrets partagés identiques', '183,100 / 183,100 shared secrets matched') },
        { k: 'C · validation', v: t('3 failles connues re-détectées', '3 known gaps re-detected') },
        { link: repoUrl(FEATURED.repo), label: `github.com/mhamlaoui/${FEATURED.repo}` }] },
    '/experience': { desc: t('expérience professionnelle', 'work experience'),
      run: () => { scrollTo('profile'); return [{ k: '2026', v: t('Ingénieur Full Stack — Doumassi, Paris (avr.–juin)', 'Full-Stack Engineer — Doumassi, Paris (Apr–Jun)') }]; } },
    '/education': { desc: t('formation', 'education'),
      run: () => [
        { k: '2026—2028', v: t('Master SIC, parcours CRYPTIS — Univ. Limoges', 'MSc Information Security & Cryptology (CRYPTIS) — Univ. Limoges') },
        { k: '2023—2026', v: t('Informatique — La Rochelle Université', 'Computer Science — La Rochelle University') }] },
    '/skills': { desc: t('stack technique', 'tech stack'),
      run: () => [
        { k: 'crypto', v: 'ML-KEM · FIPS 203 · NIST ACVP' },
        { k: t('langages', 'languages'), v: 'Python · C · C# · Java · JavaScript · PHP · SQL' },
        { k: 'web', v: 'React · React Native · Flask' },
        { k: t('outils', 'tooling'), v: 'Docker · Git · Linux · Bash · Wireshark' }] },
    '/security': { desc: t('comment ce site est protégé', 'how this site is protected'),
      run: () => [
        { k: 'CSP', v: t('scripts et styles du site uniquement, aucun tiers', 'own scripts and styles only, no third parties') },
        { k: 'API', v: t('même origine, validation stricte, limite de débit', 'same-origin, strict validation, rate limited') },
        { k: t('secrets', 'secrets'), v: t('clé API côté serveur uniquement, jamais dans le bundle', 'API key server-side only, never in the bundle') },
        { k: 'CI', v: t('tests, audit npm et scan de secrets à chaque push', 'tests, npm audit and secret scan on every push') }] },
    '/contact': { desc: t('me contacter', 'get in touch'),
      run: () => { scrollTo('contact'); return [{ k: 'email', v: LINKS.email }, { link: LINKS.linkedin, label: 'linkedin' }]; } },
    '/cv': { desc: t('ouvrir le profil PDF', 'open the PDF profile'), run: () => [{ link: LINKS.cv, label: 'Profile-Ilias-Hamlaoui.pdf' }] },
    '/github': { desc: 'github.com/mhamlaoui', run: () => [{ link: LINKS.github, label: 'github.com/mhamlaoui' }] },
    '/theme': { desc: t('basculer nuit / jour', 'toggle night / day'),
      run: () => {
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        window.portfolioTheme?.set(next);
        return [{ cls: 'ok', text: `theme → ${next === 'dark' ? 'tokyo night' : 'tokyo day'}` }];
      } },
    '/lang': { desc: '/lang fr | /lang en',
      run: arg => {
        const next = (arg || (lang === 'fr' ? 'en' : 'fr')).toLowerCase();
        if (next !== 'fr' && next !== 'en') return [{ cls: 'err', text: 'usage: /lang fr | /lang en' }];
        setLang(next);
        return [{ cls: 'ok', text: `lang → ${next}` }];
      } },
    '/clear': { desc: t('effacer le terminal', 'clear the terminal'), run: () => null }
  };

  // Offline keyword matcher — no LLM, no network request.
  const freeText = q => {
    const s = q.toLowerCase();
    const has = (...w) => w.some(x => s.includes(x));
    if (has('sudo', 'rm -rf')) return [{ cls: 'err', text: t('permission refusée. Bien essayé.', 'permission denied. Nice try.') }];
    if (has('alternance', 'work-study', 'apprenti', 'hire', 'recrut', 'internship', 'stage', 'dispo', 'available'))
      return [{ text: t('Je cherche une alternance à partir de septembre 2027 — crypto appliquée, PKI, sécurité applicative. Mobile en France. Tape /contact.',
                        'I’m looking for a work-study (alternance) from September 2027 — applied crypto, PKI, application security. Mobile across France. Run /contact.') }];
    if (has('pqc', 'ml-kem', 'kyber', 'quantum', 'quantique', 'harness')) return cmds['/pqc'].run();
    if (has('secur', 'sécur', 'owasp', 'csp')) return cmds['/security'].run();
    if (has('skill', 'stack', 'compétence', 'langage', 'language')) return cmds['/skills'].run();
    if (has('contact', 'email', 'mail', 'linkedin', 'phone', 'téléphone')) return cmds['/contact'].run();
    if (has('cv', 'resume', 'résumé', 'pdf')) return cmds['/cv'].run();
    if (has('project', 'projet')) return cmds['/projects'].run();
    if (has('who', 'qui', 'about', 'propos')) return cmds['/whoami'].run();
    if (s === 'ls') return [{ text: 'about/  projects/  pqc-harness/  contact/  Profile.pdf' }];
    return [{ cls: 'err', text: t(`commande introuvable : ${q} — ici pas de LLM, juste du JS. Essaie /help.`,
                                  `command not found: ${q} — no LLM here, just JS. Try /help.`) }];
  };
  return { cmds, freeText };
}

function Line({ line }) {
  if (line.echo) return <p className="line cmd-echo">{line.echo}</p>;
  if (line.k) return <p className="line out"><span className="k">{line.k}</span>{line.v}</p>;
  if (line.link) {
    const external = /^https:\/\//.test(line.link);
    return <p className="line out"><a href={line.link} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>↗ {line.label}</a></p>;
  }
  return <p className={`line ${line.cls || 'out'}`}>{line.text}</p>;
}

export default function Terminal() {
  const { t, lang, setLang } = useLang();
  const [lines, setLines] = useState([]);
  const [value, setValue] = useState('');
  const [selected, setSelected] = useState(-1);
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const nextId = useRef(0);
  const { cmds, freeText } = useMemo(() => buildCommands(lang, setLang), [lang, setLang]);

  const matches = useMemo(() => {
    const v = value.trim().toLowerCase();
    if (!v.startsWith('/') || /\s/.test(v)) return [];
    return Object.keys(cmds).filter(c => c.startsWith(v));
  }, [value, cmds]);
  const paletteOpen = open && matches.length > 0;

  useEffect(() => { if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight; }, [lines]);

  // "/" anywhere on the page focuses the terminal, like a real CLI.
  useEffect(() => {
    const onKey = e => {
      if (e.key !== '/' || /^(input|textarea|select)$/i.test(document.activeElement?.tagName || '')) return;
      e.preventDefault();
      inputRef.current?.focus({ preventScroll: true });
      setValue('/'); setSelected(0); setOpen(true);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  function run(raw) {
    const q = raw.trim().slice(0, MAX_INPUT);
    if (!q) return;
    const [name, arg] = q.split(/\s+/);
    const cmd = Object.prototype.hasOwnProperty.call(cmds, name.toLowerCase()) ? cmds[name.toLowerCase()] : null;
    const output = cmd ? cmd.run(arg) : freeText(q);
    if (output === null) { setLines([]); return; }
    setLines(prev => [...prev, { echo: q }, ...output].slice(-MAX_LINES).map(l => (l.id ? l : { ...l, id: ++nextId.current })));
  }

  function submit(e) {
    e.preventDefault();
    run(paletteOpen && selected >= 0 ? matches[selected] : value);
    setValue(''); setOpen(false); setSelected(-1);
  }

  function onKeyDown(e) {
    if (!paletteOpen) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(i => (i + 1) % matches.length); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSelected(i => (i - 1 + matches.length) % matches.length); }
    else if (e.key === 'Tab') { e.preventDefault(); setValue(matches[Math.max(selected, 0)]); }
    else if (e.key === 'Escape') setOpen(false);
  }

  return (
    <section id="terminal" className="wrap term-section" aria-label="Terminal">
      <div className="term-window">
        <div className="term-titlebar">
          <span className="lights" aria-hidden="true"><i className="l-red" /><i className="l-yellow" /><i className="l-green" /></span>
          <span className="term-path"><span className="dim">zsh · tmux ·</span> ilias@limoges:~/cryptis <span className="c-magenta">(git:main*)</span></span>
          <span className="term-chips">
            <span className="chip chip-green">● 3 suites</span>
            <button type="button" className="chip chip-btn" onClick={() => run('/help')}>/help</button>
            <button type="button" className="chip chip-btn" onClick={() => run('/clear')}>/clear</button>
          </span>
        </div>

        <div className="term-body" ref={bodyRef}>
          <div className="term-intro">
            <pre className="ascii" aria-label="ILIAS">{`██╗██╗     ██╗ █████╗ ███████╗
██║██║     ██║██╔══██╗██╔════╝
██║██║     ██║███████║███████╗
██║██║     ██║██╔══██║╚════██║
██║███████╗██║██║  ██║███████║
╚═╝╚══════╝╚═╝╚═╝  ╚═╝╚══════╝`}</pre>
            <p className="ascii-sub">.sec — crypto · pqc · appsec</p>
            <p className="term-who"><span className="c-blue">ilias@limoges</span> — {t.term.subtitle}</p>
            <dl className="info-grid">
              {t.term.rows.map(([k, v, tag, status]) => (
                <div className="info-row" key={k}>
                  <dt>{k}</dt>
                  <dd>{status && <span className="tag tag-green">{status}</span>}{v}{tag && <span className="tag tag-orange">{tag}</span>}</dd>
                </div>
              ))}
            </dl>
            <div className="swatches" aria-hidden="true">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <i key={n} className={`sw sw${n}`} />)}
              <span className="dim"><span className="theme-night">tokyo night</span><span className="theme-day">tokyo day</span></span>
            </div>
            <p className="term-ready"><span className="c-yellow">$</span> {t.term.ready[0]}<kbd>{t.term.ready[1]}</kbd>{t.term.ready[2]}<kbd>{t.term.ready[3]}</kbd>{t.term.ready[4]}</p>
          </div>
          <div className="term-out" role="log" aria-live="polite">
            {lines.map(line => <Line key={line.id} line={line} />)}
          </div>
        </div>

        <div className="term-hint">
          <span className="c-yellow">HINT:</span>
          <span>{t.term.hint[0]}<kbd>{t.term.hint[1]}</kbd>{t.term.hint[2]}<kbd>{t.term.hint[3]}</kbd></span>
          <span className="hint-count">/ commands ({Object.keys(cmds).length})</span>
        </div>

        <form className="term-input" onSubmit={submit} autoComplete="off">
          <span className="crumbs" aria-hidden="true"><span className="crumb crumb-1">Pages</span><span className="crumb crumb-2">ilias</span><span className="crumb crumb-3">main</span></span>
          <label htmlFor="term-cmd" className="visually-hidden">{t.term.label}</label>
          <input
            id="term-cmd" ref={inputRef} type="text" spellCheck="false" maxLength={MAX_INPUT}
            placeholder={t.term.placeholder} value={value}
            role="combobox" aria-expanded={paletteOpen} aria-controls="palette" aria-autocomplete="list"
            aria-activedescendant={paletteOpen && selected >= 0 ? `opt-${selected}` : undefined}
            onChange={e => { setValue(e.target.value); setSelected(0); setOpen(true); }}
            onKeyDown={onKeyDown}
            onBlur={() => setTimeout(() => setOpen(false), 120)}
          />
          <span className="ready dim">ready</span>
          <button type="submit" className="run-btn">RUN</button>
          {paletteOpen && (
            <ul id="palette" className="palette" role="listbox">
              {matches.map((c, i) => (
                <li key={c} id={`opt-${i}`} role="option" aria-selected={i === selected}
                    onMouseDown={e => { e.preventDefault(); run(c); setValue(''); setOpen(false); }}>
                  <span className="p-cmd">{c}</span><span className="p-desc">{cmds[c].desc}</span>
                </li>
              ))}
            </ul>
          )}
        </form>
      </div>
    </section>
  );
}
