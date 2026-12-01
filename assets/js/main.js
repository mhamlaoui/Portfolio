// ilias@limoges — terminal portfolio
// No dependencies, no network calls except the same-origin contact endpoint.
'use strict';

const root = document.documentElement;

// =====================================================
// LANGUAGE (content carries both languages; CSS hides one)
// =====================================================
const STORAGE_LANG = 'portfolio-language';
const ui = {
    fr: {
        placeholder: '/ pour les commandes, /help, ou une question…',
        sending: 'ENVOI…',
        'notif.success': 'Votre message a été pris en charge pour envoi. Merci.',
        'notif.unavailable': 'Le formulaire est momentanément indisponible. Utilisez le lien email ; votre message reste ici.',
        'notif.limited': 'Trop de tentatives. Réessayez plus tard ou utilisez le lien email.',
        'notif.invalid': 'Vérifiez les champs : une adresse email valide et un message de 10 à 5 000 caractères sont requis.',
        'notif.uncertain': 'L’envoi n’a pas pu être confirmé. Votre texte est conservé. Évitez de renvoyer immédiatement le même message.',
        mailSubject: 'Contact depuis votre portfolio',
        mailBody: 'Bonjour Ilias,\n\nJe vous contacte depuis votre portfolio.\n\n'
    },
    en: {
        placeholder: '/ for commands, /help, or ask a question…',
        sending: 'SENDING…',
        'notif.success': 'Your message has been accepted for sending. Thank you.',
        'notif.unavailable': 'The form is temporarily unavailable. Use the email link; your message stays here.',
        'notif.limited': 'Too many attempts. Try again later or use the email link.',
        'notif.invalid': 'Check the fields: a valid email and a message of 10 to 5,000 characters are required.',
        'notif.uncertain': 'Sending could not be confirmed. Your text is preserved. Please avoid immediately resending the same message.',
        mailSubject: 'Contact from your portfolio',
        mailBody: 'Hello Ilias,\n\nI am contacting you from your portfolio.\n\n'
    }
};

let lang = 'fr';
function readSavedLang() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_LANG) || 'null');
        if (saved && saved.expires > Date.now() && ui[saved.value]) return saved.value;
        localStorage.removeItem(STORAGE_LANG);
    } catch { /* storage blocked: fall through */ }
    return (navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en';
}
function setLang(next, remember) {
    if (!ui[next]) return;
    lang = next;
    root.dataset.lang = next;
    root.lang = next;
    document.querySelectorAll('[data-set-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setLang === next)));
    const input = document.getElementById('term-cmd');
    if (input) input.placeholder = ui[next].placeholder;
    const mail = document.getElementById('quick-email-link');
    if (mail) mail.href = `mailto:im.hamlaoui@gmail.com?subject=${encodeURIComponent(ui[next].mailSubject)}&body=${encodeURIComponent(ui[next].mailBody)}`;
    restartTyped();
    if (remember) {
        try { localStorage.setItem(STORAGE_LANG, JSON.stringify({ value: next, expires: Date.now() + 180 * 86400000 })); } catch { /* ok */ }
    }
}
document.querySelectorAll('[data-set-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.setLang, true)));

// =====================================================
// TYPED PROMPT
// =====================================================
const typedEl = document.getElementById('typed');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let typedTimer;
function restartTyped() {
    if (!typedEl) return;
    clearTimeout(typedTimer);
    const text = typedEl.dataset[lang] || '';
    if (reduceMotion.matches) { typedEl.textContent = text; return; }
    let i = 0;
    typedEl.textContent = '';
    const step = () => {
        typedEl.textContent = text.slice(0, ++i);
        if (i < text.length) typedTimer = setTimeout(step, 28 + Math.random() * 40);
    };
    typedTimer = setTimeout(step, 400);
}

// =====================================================
// ACTIVE TAB ON SCROLL
// =====================================================
const tabs = [...document.querySelectorAll('.tab')];
const sections = tabs.map(t => document.getElementById(t.dataset.tab)).filter(Boolean);
function markTab(id) { tabs.forEach(t => t.classList.toggle('is-active', t.dataset.tab === id)); }
if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) markTab(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => io.observe(s));
}

// =====================================================
// TERMINAL
// =====================================================
const out = document.getElementById('term-out');
const body = document.getElementById('term-body');
const form = document.getElementById('term-form');
const input = document.getElementById('term-cmd');
const palette = document.getElementById('palette');

const t = (fr, en) => (lang === 'fr' ? fr : en);
const LINKS = {
    github: 'https://github.com/mhamlaoui',
    linkedin: 'https://www.linkedin.com/in/ilias-hamlaoui-15932b3a4',
    pqc: 'https://github.com/mhamlaoui/pcq-harness',
    cv: 'assets/docs/Profile-Ilias-Hamlaoui.pdf'
};

// Each command returns an array of lines: [text] or {k, v} or {cls, text} or {link, label}
const commands = {
    '/help': {
        desc: () => t('liste des commandes', 'list commands'),
        run: () => [
            { cls: 'out', text: t('Commandes disponibles :', 'Available commands:') },
            ...Object.entries(commands).map(([name, c]) => ({ k: name, v: c.desc() }))
        ]
    },
    '/whoami': {
        desc: () => t('qui je suis, en une ligne', 'who I am, in one line'),
        run: () => [t(
            'ilias — M1 CRYPTIS @ Université de Limoges (3 ans d’informatique à La Rochelle avant).',
            'ilias — M1 CRYPTIS @ University of Limoges (3 years of CS at La Rochelle before).')]
    },
    '/about': {
        desc: () => t('profil et parcours', 'profile and background'),
        run: () => { go('profile'); return [{ cls: 'ok', text: t('→ ouverture de mcp://profile', '→ opening mcp://profile') }]; }
    },
    '/projects': {
        desc: () => t('projets sélectionnés', 'selected projects'),
        run: () => {
            go('projects');
            return [
                { k: 'pqc-harness', v: t('matrice de conformité ML-KEM (10 implémentations)', 'ML-KEM conformance matrix (10 implementations)') },
                { k: 'virus', v: t('prototype C/GTK + utilitaires crypto', 'C/GTK prototype + crypto utilities') },
                { k: 'cyber360', v: t('visualisation de cyberattaques', 'cyber-attack visualisation') },
                { k: 'cocovoit', v: t('covoiturage, PHP/SQL', 'carpooling, PHP/SQL') },
                { k: 'immersion', v: t('jeu 2D Unity, lead dev', '2D Unity game, lead dev') }
            ];
        }
    },
    '/pqc': {
        desc: () => t('résultats de pqc-harness', 'pqc-harness results'),
        run: () => [
            { cls: 'out', text: 'pqc-harness · ML-KEM-512/768/1024 · snapshot 2026-11-30' },
            { k: 'A · NIST', v: t('PQClean : 30 échecs de vecteurs (2 contrôles de clé)', 'PQClean: 30 vector failures (2 key checks)') },
            { k: 'B · interop', v: t('183 100 / 183 100 secrets partagés identiques', '183,100 / 183,100 shared secrets matched') },
            { k: 'C · validation', v: t('3 failles connues re-détectées', '3 known gaps re-detected') },
            { link: LINKS.pqc, label: 'github.com/mhamlaoui/pcq-harness' }
        ]
    },
    '/experience': {
        desc: () => t('expérience professionnelle', 'work experience'),
        run: () => { go('profile'); return [{ k: '2026', v: t('Ingénieur Full Stack — Doumassi, Paris (avr.–juin)', 'Full-Stack Engineer — Doumassi, Paris (Apr–Jun)') }]; }
    },
    '/education': {
        desc: () => t('formation', 'education'),
        run: () => [
            { k: '2026—2028', v: t('Master SIC, parcours CRYPTIS — Univ. Limoges', 'MSc Information Security & Cryptology (CRYPTIS) — Univ. Limoges') },
            { k: '2023—2026', v: t('Informatique — La Rochelle Université', 'Computer Science — La Rochelle University') }
        ]
    },
    '/skills': {
        desc: () => t('stack technique', 'tech stack'),
        run: () => [
            { k: 'crypto', v: 'ML-KEM · FIPS 203 · NIST ACVP' },
            { k: t('langages', 'languages'), v: 'Python · C · C# · Java · JavaScript · PHP · SQL' },
            { k: t('outils', 'tooling'), v: 'Docker · Git · Linux · Bash · Wireshark' },
            { k: 'data', v: 'Pandas · Matplotlib · Power BI' }
        ]
    },
    '/contact': {
        desc: () => t('me contacter', 'get in touch'),
        run: () => { go('contact'); return [{ k: 'email', v: 'im.hamlaoui@gmail.com' }, { link: LINKS.linkedin, label: 'linkedin' }]; }
    },
    '/cv': {
        desc: () => t('ouvrir le profil PDF', 'open the PDF profile'),
        run: () => [{ link: LINKS.cv, label: 'Profile-Ilias-Hamlaoui.pdf' }]
    },
    '/github': { desc: () => 'github.com/mhamlaoui', run: () => [{ link: LINKS.github, label: 'github.com/mhamlaoui' }] },
    '/theme': {
        desc: () => t('basculer nuit / jour', 'toggle night / day'),
        run: () => {
            const select = document.getElementById('theme-select');
            const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
            select.value = next;
            select.dispatchEvent(new Event('change'));
            return [{ cls: 'ok', text: `theme → ${next === 'dark' ? 'tokyo night' : 'tokyo day'}` }];
        }
    },
    '/lang': {
        desc: () => '/lang fr | /lang en',
        run: arg => {
            const next = (arg || (lang === 'fr' ? 'en' : 'fr')).toLowerCase();
            if (!ui[next]) return [{ cls: 'err', text: 'usage: /lang fr | /lang en' }];
            setLang(next, true);
            return [{ cls: 'ok', text: `lang → ${next}` }];
        }
    },
    '/clear': { desc: () => t('effacer le terminal', 'clear the terminal'), run: () => { out.replaceChildren(); return []; } }
};
document.getElementById('cmd-count').textContent = Object.keys(commands).length;

// Tiny offline intent matcher: no LLM, no network — just keywords.
function answerFreeText(q) {
    const s = q.toLowerCase();
    const has = (...w) => w.some(x => s.includes(x));
    if (has('sudo', 'rm -rf')) return [{ cls: 'err', text: t('permission refusée. Bien essayé.', 'permission denied. Nice try.') }];
    if (has('alternance', 'work-study', 'apprenti', 'hire', 'recrut', 'internship', 'stage', 'dispo', 'available'))
        return [t('Je cherche une alternance à partir de septembre 2027 — crypto appliquée, PKI, sécurité applicative. Mobile en France. Tape /contact.',
                  'I’m looking for a work-study (alternance) from September 2027 — applied crypto, PKI, application security. Mobile across France. Run /contact.')];
    if (has('pqc', 'ml-kem', 'kyber', 'quantum', 'quantique', 'harness')) return commands['/pqc'].run();
    if (has('skill', 'stack', 'compétence', 'langage', 'language')) return commands['/skills'].run();
    if (has('contact', 'email', 'mail', 'linkedin', 'phone', 'téléphone')) return commands['/contact'].run();
    if (has('cv', 'resume', 'résumé', 'pdf')) return commands['/cv'].run();
    if (has('project', 'projet')) return commands['/projects'].run();
    if (has('who', 'qui', 'about', 'propos')) return commands['/whoami'].run();
    if (s === 'ls') return [{ cls: 'out', text: 'about/  projects/  pqc-harness/  contact/  Profile.pdf' }];
    return [{ cls: 'err', text: t(`commande introuvable : ${q} — ici pas de LLM, juste du JS. Essaie /help.`,
                                  `command not found: ${q} — no LLM here, just JS. Try /help.`) }];
}

function print(lines) {
    for (const l of lines) {
        const p = document.createElement('p');
        p.className = 'line';
        if (typeof l === 'string') { p.classList.add('out'); p.textContent = l; }
        else if (l.k) {
            p.classList.add('out');
            const k = document.createElement('span'); k.className = 'k'; k.textContent = l.k;
            p.append(k, document.createTextNode(l.v));
        } else if (l.link) {
            p.classList.add('out');
            const a = document.createElement('a'); a.href = l.link; a.textContent = `↗ ${l.label}`;
            if (/^https?:/.test(l.link)) { a.target = '_blank'; a.rel = 'noopener'; }
            p.append(a);
        } else { p.classList.add(l.cls || 'out'); p.textContent = l.text; }
        out.append(p);
    }
    body.scrollTop = body.scrollHeight;
}

function run(raw) {
    const q = raw.trim().slice(0, 120);
    if (!q) return;
    const echo = document.createElement('p');
    echo.className = 'line cmd-echo';
    echo.textContent = q;
    out.append(echo);
    const [name, arg] = q.split(/\s+/);
    const cmd = commands[name.toLowerCase()];
    print(cmd ? cmd.run(arg) : answerFreeText(q));
}

let scrollAfterRun = null;
function go(id) { scrollAfterRun = id; }

form.addEventListener('submit', e => {
    e.preventDefault();
    const value = selectedIndex >= 0 && !palette.hidden && !/\s/.test(input.value.trim()) ? paletteItems[selectedIndex] : input.value;
    run(value);
    input.value = '';
    closePalette();
    if (scrollAfterRun) {
        const target = document.getElementById(scrollAfterRun);
        scrollAfterRun = null;
        setTimeout(() => target.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' }), 450);
    }
});
document.querySelectorAll('[data-run]').forEach(b => b.addEventListener('click', () => { run(b.dataset.run); }));

// Command palette
let paletteItems = [];
let selectedIndex = -1;
function renderPalette() {
    const v = input.value.trim().toLowerCase();
    if (!v.startsWith('/')) { closePalette(); return; }
    paletteItems = Object.keys(commands).filter(c => c.startsWith(v.split(/\s+/)[0]));
    if (!paletteItems.length) { closePalette(); return; }
    selectedIndex = Math.min(Math.max(selectedIndex, 0), paletteItems.length - 1);
    palette.replaceChildren(...paletteItems.map((c, i) => {
        const li = document.createElement('li');
        li.setAttribute('role', 'option');
        li.id = `opt-${i}`;
        li.setAttribute('aria-selected', String(i === selectedIndex));
        const a = document.createElement('span'); a.className = 'p-cmd'; a.textContent = c;
        const b = document.createElement('span'); b.className = 'p-desc'; b.textContent = commands[c].desc();
        li.append(a, b);
        li.addEventListener('mousedown', ev => { ev.preventDefault(); input.value = c; selectedIndex = i; form.requestSubmit(); });
        return li;
    }));
    palette.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    input.setAttribute('aria-activedescendant', `opt-${selectedIndex}`);
}
function closePalette() {
    palette.hidden = true; selectedIndex = -1; paletteItems = [];
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
}
input.addEventListener('input', () => { selectedIndex = 0; renderPalette(); });
input.addEventListener('keydown', e => {
    if (palette.hidden) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); selectedIndex = (selectedIndex + 1) % paletteItems.length; renderPalette(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); selectedIndex = (selectedIndex - 1 + paletteItems.length) % paletteItems.length; renderPalette(); }
    else if (e.key === 'Tab') { e.preventDefault(); input.value = paletteItems[selectedIndex]; renderPalette(); }
    else if (e.key === 'Escape') { closePalette(); }
});
input.addEventListener('blur', () => setTimeout(closePalette, 120));
// Global "/" shortcut focuses the terminal, like a real CLI.
document.addEventListener('keydown', e => {
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) {
        e.preventDefault();
        input.focus({ preventScroll: true });
        input.value = '/';
        selectedIndex = 0;
        renderPalette();
    }
});

// =====================================================
// LATTICE BACKGROUND — points of a 2D lattice plus small "LWE noise"
// =====================================================
(() => {
    const canvas = document.getElementById('lattice');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w, h, dpr, pts = [], raf;
    const SPACING = 64;
    function build() {
        dpr = Math.min(devicePixelRatio || 1, 2);
        w = canvas.width = innerWidth * dpr;
        h = canvas.height = innerHeight * dpr;
        pts = [];
        const s = SPACING * dpr;
        // basis b1 = (s, 0), b2 = (s/2, s·0.866) — a hexagonal lattice
        for (let j = -1; j * s * 0.866 < h + s; j++) {
            for (let i = -2; i * s < w + s; i++) {
                pts.push({ x: i * s + (j % 2 ? s / 2 : 0), y: j * s * 0.866, p: Math.random() * Math.PI * 2, a: 0.15 + Math.random() * 0.6 });
            }
        }
    }
    function draw(time) {
        const rgb = getComputedStyle(root).getPropertyValue('--lattice-dot').trim() || '122,162,247';
        ctx.clearRect(0, 0, w, h);
        const s = SPACING * dpr;
        const amp = 6 * dpr;
        const pos = pts.map(p => ({
            x: p.x + Math.cos(time / 2600 + p.p) * amp,
            y: p.y + Math.sin(time / 3100 + p.p) * amp,
            a: p.a
        }));
        ctx.lineWidth = dpr;
        for (let i = 0; i < pos.length; i++) {
            const p = pos[i];
            for (let k = i + 1; k < Math.min(i + 60, pos.length); k++) {
                const q = pos[k];
                const d = Math.hypot(p.x - q.x, p.y - q.y);
                if (d < s * 1.15) {
                    ctx.strokeStyle = `rgba(${rgb},${0.07 * (1 - d / (s * 1.15)) + 0.02})`;
                    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
                }
            }
            ctx.fillStyle = `rgba(${rgb},${p.a * 0.45})`;
            ctx.beginPath(); ctx.arc(p.x, p.y, 1.4 * dpr, 0, Math.PI * 2); ctx.fill();
        }
    }
    function loop(time) { draw(time); raf = requestAnimationFrame(loop); }
    function start() {
        cancelAnimationFrame(raf);
        build();
        if (reduceMotion.matches) draw(0); else raf = requestAnimationFrame(loop);
    }
    addEventListener('resize', () => { clearTimeout(start.t); start.t = setTimeout(start, 150); });
    reduceMotion.addEventListener('change', start);
    document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(raf); else start(); });
    new MutationObserver(() => { if (reduceMotion.matches) draw(0); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    start();
})();

// =====================================================
// CONTACT FORM (same-origin /api/contact)
// =====================================================
(() => {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;
    let pending = false;
    const status = document.getElementById('form-status');
    const showStatus = (key, type) => { status.textContent = ui[lang]['notif.' + key]; status.className = type; };
    contactForm.addEventListener('submit', async event => {
        event.preventDefault();
        if (pending || !contactForm.reportValidity()) return;
        const payload = Object.fromEntries(new FormData(contactForm));
        Object.keys(payload).forEach(key => payload[key] = payload[key].trim());
        if (payload.message.length < 10) { showStatus('invalid', 'error'); return; }
        const serialized = JSON.stringify(payload);
        const button = contactForm.querySelector('.btn-submit');
        const label = button.querySelector('.send-label');
        const original = label.cloneNode(true);
        const fields = [...contactForm.querySelectorAll('input, textarea')];
        pending = true; button.disabled = true;
        fields.forEach(field => field.readOnly = true);
        contactForm.setAttribute('aria-busy', 'true');
        label.textContent = ui[lang].sending;
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 20000);
        try {
            const response = await fetch('/api/contact', {
                method: 'POST', credentials: 'omit', cache: 'no-store',
                headers: { 'Content-Type': 'application/json' },
                body: serialized, signal: controller.signal
            });
            let result;
            try { result = await response.json(); } catch { result = { code: 'unavailable' }; }
            if (response.ok && result.success === true && result.code === 'accepted') {
                showStatus('success', 'success'); contactForm.reset();
            } else {
                const code = ['limited', 'invalid', 'uncertain', 'unavailable'].includes(result.code) ? result.code : 'unavailable';
                showStatus(code, 'error');
            }
        } catch { showStatus('uncertain', 'error'); }
        finally {
            clearTimeout(timeout); pending = false; button.disabled = false;
            fields.forEach(field => field.readOnly = false);
            contactForm.removeAttribute('aria-busy');
            label.replaceWith(original);
        }
    });
})();

// =====================================================
// REVEAL ON SCROLL (content stays readable without JS)
// =====================================================
(() => {
    const targets = document.querySelectorAll('.hero-card, .stat, .exp-card, .tl-item, .proj, .endpoint, .contact-form, .status-json');
    if (reduceMotion.matches || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) { entry.target.classList.remove('reveal-waiting'); observer.unobserve(entry.target); }
        });
    }, { rootMargin: '0px 0px 40px 0px' });
    targets.forEach(el => {
        el.classList.add('reveal-item');
        if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('reveal-waiting'); observer.observe(el); }
    });
    document.addEventListener('focusin', e => e.target.closest('.reveal-waiting')?.classList.remove('reveal-waiting'));
})();

setLang(readSavedLang(), false);
