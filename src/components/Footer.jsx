import { useLang } from '../lang.jsx';
import { LINKS } from '../data/content.js';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <span className="dim">© 2026 Ilias Hamlaoui · {t.footer.note}</span>
        <span className="footer-links">
          <a href="/confidentialite.html">{t.footer.privacy}</a>
          <a href="/mentions-legales.html">{t.footer.legal}</a>
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </span>
      </div>
    </footer>
  );
}
