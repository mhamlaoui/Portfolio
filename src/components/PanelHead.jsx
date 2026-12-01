import { useLang } from '../lang.jsx';

export default function PanelHead({ mcp, path }) {
  const { t } = useLang();
  return (
    <div className="panel-head">
      <span className="mcp">{mcp}</span><span className="dim">/</span><span>{path}</span>
      <span className="stdio">● stdio · local</span>
      <a href="#terminal" className="back">&lt;- {t.back}</a>
    </div>
  );
}
