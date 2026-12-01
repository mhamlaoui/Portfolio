import { useEffect, useState } from 'react';
import { useLang } from '../lang.jsx';
import { FORMULAS, LINKS } from '../data/content.js';
import PanelHead from './PanelHead.jsx';

function Typed({ text }) {
  const [shown, setShown] = useState('');
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setShown(text); return undefined; }
    let i = 0, timer;
    setShown('');
    const step = () => {
      i += 1;
      setShown(text.slice(0, i));
      if (i < text.length) timer = setTimeout(step, 28 + Math.random() * 40);
    };
    timer = setTimeout(step, 400);
    return () => clearTimeout(timer);
  }, [text]);
  return <span className="typed">{shown}</span>;
}

function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map(item => (
        <li className="tl-item" key={item.title}>
          <div className="tl-head">
            <div><h3>{item.title}</h3><p className="tl-org">{item.org}</p></div>
            <span className="tl-date">{item.date}</span>
          </div>
          {item.points && <ul className="tl-points">{item.points.map(p => <li key={p}>{p}</li>)}</ul>}
        </li>
      ))}
    </ol>
  );
}

export default function Profile() {
  const { t } = useLang();
  const p = t.profile;
  return (
    <section id="profile" className="wrap panel" aria-labelledby="profile-title">
      <PanelHead mcp="mcp://profile" path="about_and_experience" />

      <div className="hero-card">
        <div>
          <p className="kicker">// MCP://PROFILE</p>
          <p className="hero-role">{p.role}</p>
          <h1 id="profile-title" className="hero-name">ILIAS HAMLAOUI</h1>
          <p className="hero-prompt"><span className="c-blue">ilias@limoges:~</span> <span className="c-magenta">❯</span> <Typed text={p.typed} /><span className="cursor" aria-hidden="true">▋</span></p>
          <div className="hero-actions">
            <a className="btn btn-solid" href="#terminal">❯ ./OPEN_TERMINAL</a>
            <a className="btn" href={LINKS.github} target="_blank" rel="noopener noreferrer">GITHUB -&gt;</a>
            <a className="btn" href={LINKS.cv} target="_blank" rel="noopener noreferrer">{p.pdf}</a>
          </div>
        </div>
        <figure className="hero-portrait">
          <img src="/img/ilias-portrait.webp" alt="Ilias Hamlaoui" width="640" height="960" fetchPriority="high" />
        </figure>
      </div>

      <div className="stats">
        {p.stats.map(([num, label, sub]) => (
          <div className="stat" key={sub}><span className="stat-num">{num}</span><span className="stat-label">{label}</span><span className="stat-sub">{sub}</span></div>
        ))}
      </div>

      <div className="block">
        <p className="kicker">// 01: ABOUT_PROFILE</p>
        <h2 className="block-title">{p.aboutTitle}</h2>
        <div className="prose">{p.about.map(par => <p key={par}>{par}</p>)}</div>
        <ul className="lang-list">{p.langs.map(([code, level]) => <li key={code}><span className="c-cyan">{code}</span> {level}</li>)}</ul>
      </div>

      <div className="block">
        <p className="kicker">// 02: CORE_EXPERTISE</p>
        <h2 className="block-title">{p.expertiseTitle}</h2>
        <div className="expertise">
          {p.expertise.map(([key, color, title, body]) => (
            <article className="exp-card" key={key}><span className={`exp-k c-${color}`}>{key}</span><h3>{title}</h3><p>{body}</p></article>
          ))}
        </div>
      </div>

      <div className="formula-strip" aria-hidden="true">
        <div className="formula-track">{[...FORMULAS, ...FORMULAS].map((f, i) => <span key={i}>{f}</span>)}</div>
      </div>

      <div className="block">
        <p className="kicker">// 03: CAREER_TIMELINE</p>
        <h2 className="block-title">{p.expTitle}</h2>
        <Timeline items={p.experience} />
      </div>

      <div className="block">
        <p className="kicker">// 04: ACADEMIC_CREDENTIALS</p>
        <h2 className="block-title">{p.eduTitle}</h2>
        <Timeline items={p.education} />
      </div>
    </section>
  );
}
