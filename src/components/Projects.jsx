import { useLang } from '../lang.jsx';
import { LINKS } from '../data/content.js';
import PanelHead from './PanelHead.jsx';

const Tags = ({ items }) => <div className="tags">{items.map(tag => <span key={tag}>{tag}</span>)}</div>;
const repoUrl = repo => `${LINKS.github}/${encodeURIComponent(repo)}`;

export default function Projects() {
  const { t } = useLang();
  const pq = t.projects.pqc;
  return (
    <section id="projects" className="wrap panel" aria-labelledby="projects-title">
      <PanelHead mcp="mcp://projects" path="security_and_software" />
      <p className="kicker">// 01: SELECTED_WORK</p>
      <h2 className="block-title" id="projects-title">
        {t.projects.title}
        <a className="side-link" href={LINKS.github} target="_blank" rel="noopener noreferrer">github/mhamlaoui -&gt;</a>
      </h2>

      <article className="proj proj-featured">
        <div className="proj-top"><span className="proj-cat c-magenta">{pq.cat}</span><span className="proj-metric">183 100 / 183 100 ✓</span></div>
        <h3>pqc-harness</h3>
        <p>{pq.desc}</p>
        <div className="suites">
          {pq.suites.map(([k, v, color]) => (
            <div className="suite" key={k}><span className="suite-k">{k}</span><span className={`suite-v${color ? ` c-${color}` : ''}`}>{v}</span></div>
          ))}
        </div>
        <Tags items={['Python', 'Docker', 'FIPS 203', 'NIST ACVP', 'GitHub Actions']} />
        <a className="proj-cmd" href={LINKS.pqc} target="_blank" rel="noopener noreferrer"><span className="c-yellow">$</span> open pqc-harness</a>
      </article>

      <div className="proj-grid">
        {t.projects.list.map(p => (
          <article className="proj" key={p.repo}>
            <a className="proj-img" href={p.img} target="_blank" rel="noopener">
              <img src={p.img} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" />
            </a>
            <div className="proj-top"><span className={`proj-cat c-${p.color}`}>{p.cat}</span><span className="proj-metric">{p.metric}</span></div>
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
            <Tags items={p.tags} />
            <a className="proj-cmd" href={repoUrl(p.repo)} target="_blank" rel="noopener noreferrer"><span className="c-yellow">$</span> open {p.repo}</a>
          </article>
        ))}
      </div>
    </section>
  );
}
