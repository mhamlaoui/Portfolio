import { repoUrl } from '../data/projects.js';
import CaseStudy from './CaseStudy.jsx';

// One card for both the flagship (pqc-harness) and the grid projects.
// The image and the "$ open" line both go to the GitHub repo. The image link is
// a mouse shortcut only (hidden from screen readers and the tab order), so each
// card has exactly one announced link per destination.
export default function ProjectCard({ project, text, ui }) {
  const href = repoUrl(project.repo);
  return (
    <article className={`proj${project.featured ? ' proj-featured' : ''}`} id={`project-${project.id}`}>
      {project.img && (
        <a className="proj-img" href={href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
          <img src={project.img.src} alt="" width={project.img.w} height={project.img.h} loading="lazy" decoding="async" />
        </a>
      )}
      <div className="proj-top">
        <span className={`proj-cat c-${project.color}`}>{text.cat}</span>
        <span className="proj-metric">{text.metric}</span>
      </div>
      <h3>{project.name}</h3>
      <p>{text.desc}</p>
      {text.suites && (
        <div className="suites">
          {text.suites.map(([k, v, color]) => (
            <div className="suite" key={k}><span className="suite-k">{k}</span><span className={`suite-v${color ? ` c-${color}` : ''}`}>{v}</span></div>
          ))}
        </div>
      )}
      <div className="tags">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
      <CaseStudy project={project} text={text} ui={ui} />
      <a className="proj-cmd" href={href} target="_blank" rel="noopener noreferrer">
        <span className="c-yellow">$</span> open github/{project.repo} ↗<span className="visually-hidden"> {ui.newTab}</span>
      </a>
    </article>
  );
}
