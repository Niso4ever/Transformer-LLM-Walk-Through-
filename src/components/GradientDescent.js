export default function GradientDescent() {
  return (
    <article className="stage-card">
      <h2>Gradient Descent & Optimisation</h2>
      <p>
        Backpropagation propagates loss gradients through every parameter. An optimiser such as Adam
        or AdamW uses those gradients to update embeddings, attention weights, and feed-forward
        layers.
      </p>
      <div className="card-grid">
        <div>
          <h3>Training loop</h3>
          <ul>
            <li>Forward pass: compute logits and loss for a batch of token sequences.</li>
            <li>Backward pass: accumulate gradients with respect to each parameter.</li>
            <li>Optimiser step: update parameters, apply weight decay, and reset gradients.</li>
          </ul>
        </div>
        <div>
          <h3>Optimisation tricks</h3>
          <ul>
            <li>Learning rate schedulers (warmup + cosine decay) stabilise early training.</li>
            <li>Gradient clipping prevents exploding updates on long sequences.</li>
            <li>Mixed-precision training speeds things up while gradient scaling keeps values safe.</li>
          </ul>
        </div>
      </div>
      <div className="callout">
        Optimisation is where compute budget meets data quality—balanced schedules and regularisation
        turn expressive models into reliable ones.
      </div>
    </article>
  );
}
