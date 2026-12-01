import { useEffect, useState } from 'react';
import { useLang } from '../lang.jsx';

function ThemeSelect() {
  const [value, setValue] = useState(() => window.portfolioTheme?.get() ?? 'system');
  useEffect(() => { window.portfolioTheme?.set(value); }, [value]);
  return (
    <label className="theme-control">
      <span className="visually-hidden">Apparence / Theme</span>
      <select value={value} onChange={e => setValue(e.target.value)}>
        <option value="system">auto</option>
        <option value="dark">night</option>
        <option value="light">day</option>
      </select>
    </label>
  );
}

export default function TopBar({ active }) {
  const { t, lang, setLang } = useLang();
  return (
    <nav className="topbar" aria-label="Navigation">
      <div className="wrap topbar-row">
        <a href="#top" className="brand">
          <span className="brand-tag">IH</span><span className="brand-user">ilias@limoges</span><span className="dim">~/portfolio</span>
        </a>
        <ul className="tabs">
          {Object.entries(t.tabs).map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={`tab${active === id ? ' is-active' : ''}`} aria-current={active === id ? 'location' : undefined}>{label}</a>
            </li>
          ))}
        </ul>
        <div className="topbar-tools">
          <div className="lang-switch" role="group" aria-label="Langue / Language">
            {['fr', 'en'].map(code => (
              <button key={code} type="button" className="lang-btn" aria-pressed={lang === code} onClick={() => setLang(code)}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <ThemeSelect />
          <span className="loc-pill"><span className="dot-live" aria-hidden="true" />Limoges, FR</span>
        </div>
      </div>
    </nav>
  );
}
