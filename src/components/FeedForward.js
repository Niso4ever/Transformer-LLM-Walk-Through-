export default function FeedForward() {
  const inputNeurons = [0, 1, 2, 3];
  const hiddenNeurons = [0, 1, 2, 3, 4, 5];
  const outputNeurons = [0, 1, 2, 3];

  return (
    <article className="stage-card">
      <h2>Position-wise Feed-Forward</h2>
      <p>
        After self-attention mixes contextual information, a lightweight neural network refines the
        representation of each token independently. It injects non-linearity and expands capacity
        without coupling positions.
      </p>
      <div className="card-grid">
        <div>
          <h3>Structure</h3>
          <ul>
            <li>Two linear layers with a GeLU (or ReLU) activation in between.</li>
            <li>Hidden size typically 4× the model dimension to widen the representation.</li>
            <li>Dropout adds robustness by discouraging co-adaptation of neurons.</li>
          </ul>
        </div>
        <div>
          <h3>Design tips</h3>
          <ul>
            <li>Use the same weights across sequence positions for efficiency.</li>
            <li>Bias terms are optional but can help small models converge faster.</li>
            <li>Residual connections allow stacking many blocks without vanishing gradients.</li>
          </ul>
        </div>
      </div>
      <div className="callout">
        Think of this block as sharpening each token&apos;s features after attention has aggregated the
        relevant context.
      </div>
      <div className="diagram feedforward-diagram">
        <svg viewBox="0 0 520 220" role="presentation">
          <defs>
            <linearGradient id="ff-node" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(56,189,248,0.25)" />
              <stop offset="100%" stopColor="rgba(56,189,248,0.6)" />
            </linearGradient>
          </defs>
          {inputNeurons.map((index) => (
            <circle
              key={`in-${index}`}
              cx="80"
              cy={60 + index * 35}
              r="14"
              className="ff-node"
              data-layer="input"
            />
          ))}
          {outputNeurons.map((index) => (
            <circle
              key={`out-${index}`}
              cx="440"
              cy={75 + index * 35}
              r="14"
              className="ff-node"
              data-layer="output"
            />
          ))}
          {hiddenNeurons.map((index) => (
            <circle
              key={`hid-${index}`}
              cx="260"
              cy={45 + index * 25}
              r="12"
              className="ff-node"
              data-layer="hidden"
            />
          ))}
          {inputNeurons.map((inIdx) =>
            hiddenNeurons.map((hidIdx) => (
              <line
                key={`in-${inIdx}-hid-${hidIdx}`}
                x1="94"
                y1={60 + inIdx * 35}
                x2="248"
                y2={45 + hidIdx * 25}
                className="ff-connection"
              />
            )),
          )}
          {hiddenNeurons.map((hidIdx) =>
            outputNeurons.map((outIdx) => (
              <line
                key={`hid-${hidIdx}-out-${outIdx}`}
                x1="272"
                y1={45 + hidIdx * 25}
                x2="426"
                y2={75 + outIdx * 35}
                className="ff-connection secondary"
              />
            )),
          )}
          <text x="80" y="35" textAnchor="middle" className="diagram-label">
            Input d
          </text>
          <text x="260" y="25" textAnchor="middle" className="diagram-label">
            Expand + GeLU
          </text>
          <text x="440" y="50" textAnchor="middle" className="diagram-label">
            Project back
          </text>
        </svg>
        <p className="heatmap-caption">
          Position-wise feed-forward expands each token&apos;s features (left), applies a non-linearity,
          then projects back down (right)—using shared weights across sequence positions.
        </p>
      </div>
    </article>
  );
}
