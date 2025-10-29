export default function Autoregressive() {
  return (
    <article className="stage-card">
      <h2>Autoregressive Decoding</h2>
      <p>
        At inference time the transformer generates text one token at a time. Each new prediction is
        fed back into the model, conditioned on all prior outputs and the original prompt.
      </p>
      <div className="card-grid">
        <div>
          <h3>Decoding strategies</h3>
          <ul>
            <li>Greedy: pick the highest-probability token; fast but prone to bland outputs.</li>
            <li>Beam search: explore multiple candidates to improve global coherence.</li>
            <li>Sampling (top-k / nucleus): inject controlled randomness for creative responses.</li>
          </ul>
        </div>
        <div>
          <h3>Engineering details</h3>
          <ul>
            <li>Cache key/value tensors so each step reuses previous computations.</li>
            <li>Apply repetition penalties, stop tokens, and max lengths to shape behaviour.</li>
            <li>Streaming partial tokens enables low-latency conversational experiences.</li>
          </ul>
        </div>
      </div>
      <div className="callout">
        Autoregressive decoding turns the trained model into an assistant: conditioning on user
        prompts, it continues the sequence in a way that balances fluency, relevance, and safety.
      </div>
      <div className="diagram autoregressive-diagram" aria-hidden="true">
        <svg viewBox="0 0 560 120" role="presentation">
          <defs>
            <marker id="auto-arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill="rgba(148,163,184,0.7)" />
            </marker>
          </defs>
          {[0, 1, 2, 3, 4].map((index) => (
            <g key={index} transform={`translate(${40 + index * 100}, 30)`}>
              <rect
                x="0"
                y="0"
                width="80"
                height="60"
                rx="12"
                fill={index < 2 ? 'rgba(56,189,248,0.18)' : 'rgba(129,140,248,0.15)'}
                stroke="rgba(148,163,184,0.45)"
              />
              <text x="40" y="25" textAnchor="middle" className="diagram-label">
                {index === 0 ? 'Prompt' : `Token ${index}`}
              </text>
              <text x="40" y="43" textAnchor="middle" className="diagram-subtitle">
                {index < 2 ? 'input' : 'generated'}
              </text>
              {index < 4 && (
                <path
                  className="animated-arrow"
                  d="M80 30 L110 30"
                  stroke="rgba(148,163,184,0.5)"
                  strokeWidth="2"
                  markerEnd="url(#auto-arrow)"
                />
              )}
            </g>
          ))}
        </svg>
        <p className="heatmap-caption">
          Each generated token feeds back as input for the next step, keeping the model conditioned on
          everything it has produced so far.
        </p>
      </div>
    </article>
  );
}
