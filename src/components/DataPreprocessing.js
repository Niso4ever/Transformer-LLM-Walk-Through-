export default function DataPreprocessing() {
  return (
    <article className="stage-card">
      <h2>Data Preprocessing</h2>
      <p>
        Everything starts with curating high-quality text. Before tokens ever reach the model,
        we normalise and structure the corpus so the downstream layers receive consistent,
        meaningful signals.
      </p>
      <div className="card-grid">
        <div>
          <h3>Key tasks</h3>
          <ul>
            <li>Clean raw documents (lowercasing, removing control characters, normalising quotes).</li>
            <li>Filter out low-quality or toxic content and deduplicate near-identical passages.</li>
            <li>Split text into training, validation, and test sets to monitor generalisation.</li>
          </ul>
        </div>
        <div>
          <h3>Outputs</h3>
          <ul>
            <li>Tokenisable text segments aligned with the vocabulary.</li>
            <li>Metadata such as document IDs, domain labels, and curriculum ordering.</li>
            <li>Statistics used to spot distribution shifts before training (length, language mix).</li>
          </ul>
        </div>
      </div>
      <div className="callout">
        Good preprocessing amplifies learning: it reduces noise so the model spends its capacity on
        structure and semantics instead of fixing inconsistencies.
      </div>
      <div className="diagram pipeline-diagram" aria-hidden="true">
        <svg viewBox="0 0 560 120" role="presentation">
          <defs>
            <linearGradient id="stage-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.7" />
            </linearGradient>
            <marker id="arrow-head" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill="rgba(148,163,184,0.7)" />
            </marker>
          </defs>
          <g fill="none" stroke="rgba(148,163,184,0.5)" strokeWidth="2">
            <rect x="20" y="25" width="140" height="70" rx="12" fill="url(#stage-gradient)" />
            <rect x="210" y="15" width="140" height="90" rx="12" fill="rgba(56,189,248,0.12)" />
            <rect x="400" y="25" width="140" height="70" rx="12" fill="url(#stage-gradient)" />
            <path className="animated-arrow" d="M160 60 L190 60" markerEnd="url(#arrow-head)" />
            <path className="animated-arrow" d="M350 60 L380 60" markerEnd="url(#arrow-head)" />
          </g>
          <text x="90" y="65" textAnchor="middle" className="diagram-label">
            Raw text
          </text>
          <text x="280" y="55" textAnchor="middle" className="diagram-label">
            Cleaning &amp;
          </text>
          <text x="280" y="75" textAnchor="middle" className="diagram-label">
            filtering
          </text>
          <text x="470" y="65" textAnchor="middle" className="diagram-label">
            Tokenised dataset
          </text>
        </svg>
      </div>
    </article>
  );
}
