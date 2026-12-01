import { useRef, useState } from 'react';
import { useLang } from '../lang.jsx';
import { LINKS } from '../data/content.js';
import PanelHead from './PanelHead.jsx';

// Mirrors the server limits in server/contact.js. The server re-checks everything:
// these client checks only save the visitor a round trip.
const LIMITS = { name: 120, email: 254, subject: 200, message: 5000, messageMin: 10 };
const KNOWN_CODES = ['accepted', 'limited', 'invalid', 'uncertain', 'unavailable'];
const EMPTY = { name: '', email: '', subject: '', message: '', website: '' };

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState(null); // { code, ok }
  const [pending, setPending] = useState(false);
  const formRef = useRef(null);

  const update = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const mailto = `mailto:${LINKS.email}?subject=${encodeURIComponent(c.mailSubject)}&body=${encodeURIComponent(c.mailBody)}`;

  async function submit(e) {
    e.preventDefault();
    if (pending || !formRef.current.reportValidity()) return;
    const payload = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]));
    if (payload.message.length < LIMITS.messageMin) { setStatus({ code: 'invalid', ok: false }); return; }

    setPending(true);
    setStatus(null);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        credentials: 'omit',      // no cookies are ever sent
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      let result = {};
      try { result = await response.json(); } catch { result = { code: 'unavailable' }; }
      if (response.ok && result.success === true && result.code === 'accepted') {
        setStatus({ code: 'accepted', ok: true });
        setForm(EMPTY);
      } else {
        // Only show messages we wrote ourselves; never display text coming from the server.
        setStatus({ code: KNOWN_CODES.includes(result.code) ? result.code : 'unavailable', ok: false });
      }
    } catch {
      setStatus({ code: 'uncertain', ok: false }); // network error or timeout: the email may still have gone out
    } finally {
      clearTimeout(timeout);
      setPending(false);
    }
  }

  return (
    <section id="contact" className="wrap panel" aria-labelledby="contact-title">
      <PanelHead mcp="mcp://contact" path="establish_connection" />
      <p className="kicker">// 01: ESTABLISH_CONNECTION</p>
      <h2 className="block-title" id="contact-title">{c.title}</h2>
      <p className="prose-lead">{c.lead}</p>

      <div className="contact-grid">
        <div>
          <p className="box-label">┌─ 01: QUICK_CONNECT_ENDPOINTS ─┐</p>
          <div className="endpoints">
            <a className="endpoint" href={mailto}><span className="ep-name">Email</span><span className="ep-at">@im.hamlaoui</span><span className="ep-desc">{c.endpoints.email}</span><span className="ep-arrow">-&gt;</span></a>
            <a className="endpoint" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer"><span className="ep-name">LinkedIn</span><span className="ep-at">@network</span><span className="ep-desc">{c.endpoints.linkedin}</span><span className="ep-arrow">-&gt;</span></a>
            <a className="endpoint" href={LINKS.github} target="_blank" rel="noopener noreferrer"><span className="ep-name">GitHub</span><span className="ep-at">@mhamlaoui</span><span className="ep-desc">pqc-harness · virus-compagnon</span><span className="ep-arrow">-&gt;</span></a>
            <a className="endpoint" href={`tel:${LINKS.phone}`}><span className="ep-name">{c.endpoints.phoneName}</span><span className="ep-at">{LINKS.phoneLabel}</span><span className="ep-desc">{c.endpoints.phone}</span><span className="ep-arrow">-&gt;</span></a>
            <a className="endpoint" href={LINKS.cv} download><span className="ep-name">Profile.pdf</span><span className="ep-at">@cv</span><span className="ep-desc">{c.endpoints.cv}</span><span className="ep-arrow">↓</span></a>
          </div>

          <div className="status-json">
            <div className="sj-head"><span>STATUS.JSON</span><span className="c-green">● 200 OK</span></div>
            <pre>{'{\n'}
              {'  '}<span className="c-cyan">"name"</span>: <span className="c-green">"Ilias Hamlaoui"</span>,{'\n'}
              {'  '}<span className="c-cyan">"master"</span>: <span className="c-green">"M1 CRYPTIS · Univ. Limoges"</span>,{'\n'}
              {'  '}<span className="c-cyan">"focus"</span>: [<span className="c-green">"applied-crypto"</span>, <span className="c-green">"pqc"</span>, <span className="c-green">"appsec"</span>],{'\n'}
              {'  '}<span className="c-cyan">"seeking"</span>: <span className="c-green">"alternance · sept 2027"</span>,{'\n'}
              {'  '}<span className="c-cyan">"location"</span>: <span className="c-green">"Limoges, FR · mobile"</span>,{'\n'}
              {'  '}<span className="c-cyan">"response_sla"</span>: <span className="c-green">"&lt; 48h"</span>{'\n}'}</pre>
          </div>
        </div>

        <div>
          <p className="box-label">┌─ 02: DIRECT_MESSAGE_TRANSMISSION ─┐</p>
          <form className="contact-form" ref={formRef} onSubmit={submit} aria-describedby="contact-privacy" aria-busy={pending} noValidate={false}>
            {status && <p id="form-status" role="status" className={status.ok ? 'success' : 'error'}>{c.status[status.code]}</p>}
            <div className="form-group">
              <label htmlFor="name">▸ {c.fields.name}</label>
              <input id="name" name="name" type="text" autoComplete="name" maxLength={LIMITS.name} value={form.name} onChange={update} readOnly={pending} />
            </div>
            <div className="form-group">
              <label htmlFor="email">▸ {c.fields.email}</label>
              <input id="email" name="email" type="email" autoComplete="email" maxLength={LIMITS.email} required value={form.email} onChange={update} readOnly={pending} />
            </div>
            <div className="form-group">
              <label htmlFor="subject">▸ {c.fields.subject}</label>
              <input id="subject" name="subject" type="text" maxLength={LIMITS.subject} value={form.subject} onChange={update} readOnly={pending} />
            </div>
            <div className="form-group">
              <label htmlFor="message">▸ {c.fields.message}</label>
              <textarea id="message" name="message" rows={5} minLength={LIMITS.messageMin} maxLength={LIMITS.message} required value={form.message} onChange={update} readOnly={pending} />
            </div>
            {/* Honeypot: hidden from people, filled in by naive bots. The server drops any submission where it is set. */}
            <div className="form-group honeypot" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={update} />
            </div>
            <p className="privacy-note" id="contact-privacy">{c.privacy} <a href="/confidentialite.html">{c.rights}</a></p>
            <button type="submit" className="btn btn-solid btn-submit" disabled={pending}>❯ {pending ? c.sending : c.send}</button>
          </form>
        </div>
      </div>
    </section>
  );
}
