export default function CrossEntropyLoss() {
  return (
    <article className="stage-card">
      <h2>Cross-Entropy Loss</h2>
      <p>
        During training we compare the predicted token distribution against the ground-truth token.
        Cross-entropy penalises confidently wrong predictions more than uncertain ones.
      </p>
      <div className="card-grid">
        <div>
          <h3>Workflow</h3>
          <ul>
            <li>Apply softmax to logits to obtain probabilities.</li>
            <li>Compute the negative log-likelihood of the correct token at each position.</li>
            <li>Average across the batch (optionally weighting tokens by importance).</li>
          </ul>
        </div>
        <div>
          <h3>Practical tips</h3>
          <ul>
            <li>Label smoothing (e.g. 0.1) prevents overconfidence and improves calibration.</li>
            <li>Ignore padding tokens so they do not contribute to the loss.</li>
            <li>Track perplexity (exp of loss) as an interpretable metric over time.</li>
          </ul>
        </div>
      </div>
      <div className="callout">
        Lower cross-entropy means the model distributes probability mass closer to what humans
        expect—our north star during optimisation.
      </div>
    </article>
  );
}
