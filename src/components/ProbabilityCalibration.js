const calibrationMetrics = [
  {
    label: 'Perplexity',
    description: 'Exponentiated cross-entropy that captures how well the model predicts the next token on average.',
  },
  {
    label: 'Expected Calibration Error (ECE)',
    description: 'Buckets predictions by confidence and compares them with empirical accuracy to detect over/under-confidence.',
  },
  {
    label: 'Brier score',
    description: 'Quadratic score on probability forecasts, sensitive to both calibration and refinement.',
  },
];

export default function ProbabilityCalibration() {
  return (
    <article className="stage-card">
      <h2>Probability &amp; Calibration</h2>
      <p>
        Transformer logits are turned into probabilities via softmax. Beyond picking the argmax, we
        care about how confident the model is and whether that confidence matches reality.
      </p>
      <div className="card-grid">
        <div>
          <h3>Logits → probabilities</h3>
          <ul>
            <li>Apply softmax to produce a categorical distribution across the vocabulary.</li>
            <li>Temperature &gt; 1 flattens the distribution (more diverse samples); &lt; 1 sharpens it.</li>
            <li>Logit biasing (penalties, boosts) guides behaviour without retraining.</li>
          </ul>
        </div>
        <div>
          <h3>Why calibration matters</h3>
          <ul>
            <li>Helps decide when to defer to a human or external tool.</li>
            <li>Supports safe refusal policies by quantifying uncertainty.</li>
            <li>Improves ensemble and reranking systems that rely on probability estimates.</li>
          </ul>
        </div>
      </div>
      <div className="callout">
        <strong>Goal:</strong> a model that not only predicts the right token, but also knows when it
        might be wrong—critical for trust and downstream decision-making.
      </div>
      <div className="diagram calibration-diagram">
        <svg viewBox="0 0 520 200" role="presentation">
          <defs>
            <linearGradient id="prob-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(56,189,248,0.2)" />
              <stop offset="100%" stopColor="rgba(56,189,248,0.6)" />
            </linearGradient>
          </defs>
          <rect x="40" y="140" width="440" height="28" rx="14" fill="rgba(15,23,42,0.8)" stroke="rgba(148,163,184,0.35)" />
          {[0, 1, 2, 3, 4].map((index) => (
            <g key={index} transform={`translate(${60 + index * 90}, 60)`}>
              <rect
                x="0"
                y={30 - index * 6}
                width="48"
                height={100 + index * 12}
                rx="10"
                fill="url(#prob-gradient)"
                className="calibration-bar"
                style={{ animationDelay: `${index * 0.3}s` }}
              />
              <text x="24" y="110" textAnchor="middle" className="diagram-label">
                {index === 0 ? 'Low T' : index === 2 ? 'T=1' : index === 4 ? 'High T' : '—'}
              </text>
            </g>
          ))}
          <path
            d="M60 45 Q 150 20 240 42 T 420 65"
            fill="none"
            stroke="rgba(56,189,248,0.55)"
            strokeWidth="3"
            strokeLinecap="round"
            className="calibration-curve"
          />
          <text x="260" y="32" textAnchor="middle" className="diagram-subtitle">
            Confidence vs. accuracy curve
          </text>
        </svg>
        <div className="metric-list">
          {calibrationMetrics.map((metric) => (
            <div key={metric.label} className="metric-chip">
              <strong>{metric.label}</strong>
              <p>{metric.description}</p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
