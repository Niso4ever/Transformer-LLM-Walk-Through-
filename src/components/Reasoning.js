export default function Reasoning() {
  return (
    <article className="stage-card">
      <h2>Where Reasoning Emerges</h2>
      <p>
        A transformer&apos;s reasoning ability surfaces inside each stacked block where self-attention,
        feed-forward networks, and residual pathways combine. Together they refine token
        representations so the model can follow instructions, chain facts, and plan multi-step
        responses.
      </p>
      <div className="card-grid">
        <div>
          <h3>Inside the block</h3>
          <ul>
            <li>Self-attention routes information between tokens to assemble context windows.</li>
            <li>Feed-forward layers transform attended features into higher-level abstractions.</li>
            <li>Residual connections preserve prior knowledge while integrating new insights.</li>
          </ul>
        </div>
        <div>
          <h3>Signals of reasoning</h3>
          <ul>
            <li>Intermediate activations trace multi-hop attention paths across entities.</li>
            <li>Probe tasks reveal neurons that track logic states, counts, or discourse roles.</li>
            <li>Later layers show sharper attention heads specialising in deduction and alignment.</li>
          </ul>
        </div>
      </div>
      <div className="callout">
        Reasoning is not a single step—it emerges from the iterative refinement all along the
        transformer stack.
      </div>
    </article>
  );
}
