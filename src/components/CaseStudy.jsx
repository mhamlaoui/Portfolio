import { blobUrl, readmeUrl } from '../data/projects.js';

// Native <details>/<summary>: no React state, no JavaScript needed to open it,
// keyboard and screen-reader support built in, and the browser's find-in-page
// opens it automatically. Every string is rendered as text (never as HTML).
export default function CaseStudy({ project, text, ui }) {
  const { study } = text;
  const rows = [['problem', study.problem], ['built', study.built], ['role', study.role]];
  return (
    <details className="case">
      <summary className="case-toggle">
        <span className="case-mark" aria-hidden="true" />
        <span>{ui.toggle}</span>
        <span className="visually-hidden"> — {ui.caseOf} {project.name}</span>
      </summary>
      <div className="case-panel">
        <dl className="case-list">
          {rows.map(([key, value]) => (
            <div className="case-row" key={key}><dt>{ui.labels[key]}</dt><dd>{value}</dd></div>
          ))}
          <div className="case-row">
            <dt>{ui.labels.outcome}</dt>
            <dd><ul>{study.outcome.map(o => <li key={o}>{o}</li>)}</ul></dd>
          </div>
          {study.limits && (
            <div className="case-row">
              <dt>{ui.labels.limits}</dt>
              <dd><ul>{study.limits.map(l => <li key={l}>{l}</li>)}</ul></dd>
            </div>
          )}
          <div className="case-row">
            <dt>{ui.evidence}</dt>
            <dd>
              <ul className="case-evidence">
                {project.evidence.map(path => (
                  <li key={path}>
                    <a href={blobUrl(project.repo, path)} target="_blank" rel="noopener noreferrer">
                      {path}<span className="visually-hidden"> {ui.newTab}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
        {project.readme && (
          <a className="case-readme" href={readmeUrl(project.repo)} target="_blank" rel="noopener noreferrer">
            ↗ {ui.readme}<span className="visually-hidden"> {ui.newTab}</span>
          </a>
        )}
      </div>
    </details>
  );
}
