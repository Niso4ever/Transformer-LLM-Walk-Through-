export default function ResidualConnections() {
  return (
    <article className="stage-card">
      <h2>Residual Connections & Layer Norm</h2>
      <p>
        Transformers wrap each attention and feed-forward block in skip connections followed by
        layer normalisation. This stabilises training and allows gradients to flow through deep
        stacks.
      </p>
      <div className="card-grid">
        <div>
          <h3>Why it matters</h3>
          <ul>
            <li>Residual paths keep original information available if a sublayer underperforms.</li>
            <li>Layer norm re-centres and rescales activations, preventing exploding values.</li>
            <li>The combination encourages smoother optimisation and faster convergence.</li>
          </ul>
        </div>
        <div>
          <h3>Implementation notes</h3>
          <ul>
            <li>Pre-norm transformers normalise before each sublayer; post-norm do it after—choose based on stability needs.</li>
            <li>Residual dropout (a small chance to drop the residual path) regularises without harming information flow.</li>
            <li>Track mean and variance statistics during debugging to catch instabilities early.</li>
          </ul>
        </div>
      </div>
      <div className="callout">
        Residual scaffolding lets us stack dozens—even hundreds—of layers while keeping gradients
        healthy.
      </div>
    </article>
  );
}
