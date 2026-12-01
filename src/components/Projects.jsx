import { useLang } from '../lang.jsx';
import { LINKS } from '../data/content.js';
import { PROJECTS } from '../data/projects.js';
import PanelHead from './PanelHead.jsx';
import ProjectCard from './ProjectCard.jsx';

export default function Projects() {
  const { t } = useLang();
  const ui = t.projects;
  const featured = PROJECTS.filter(p => p.featured);
  const rest = PROJECTS.filter(p => !p.featured);
  return (
    <section id="projects" className="wrap panel" aria-labelledby="projects-title">
      <PanelHead mcp="mcp://projects" path="security_and_software" />
      <p className="kicker">// 01: SELECTED_WORK</p>
      <h2 className="block-title" id="projects-title">
        {ui.title}
        <a className="side-link" href={LINKS.github} target="_blank" rel="noopener noreferrer">github/mhamlaoui -&gt;</a>
      </h2>
      {featured.map(p => <ProjectCard key={p.id} project={p} text={ui.items[p.id]} ui={ui} />)}
      <div className="proj-grid">
        {rest.map(p => <ProjectCard key={p.id} project={p} text={ui.items[p.id]} ui={ui} />)}
      </div>
    </section>
  );
}
