export default function WeightsAndActivations() {
  return (
    <article className="stage-card">
      <h2>Core Mechanism: Weights &amp; Activations</h2>
      <p>
        Every transformer layer stores knowledge in its weights and expresses computation through
        activations. Tracking how signals move between the two reveals what the network has learned
        and how it generalises.
      </p>
      <div className="card-grid">
        <div>
          <h3>Weights</h3>
          <ul>
            <li>Parameters encode pattern detectors spanning embeddings, attention, and MLP blocks.</li>
            <li>Regularisation (weight decay, dropout) constrains them to prevent overfitting.</li>
            <li>Checkpoint averaging and quantisation reshape weights without retraining.</li>
          </ul>
        </div>
        <div>
          <h3>Activations</h3>
          <ul>
            <li>Layer norms keep activations within a stable range for gradient flow.</li>
            <li>Sparsity patterns highlight which neurons fire for a given prompt.</li>
            <li>Activation monitoring (mean, variance, outliers) guards against numerical drift.</li>
          </ul>
        </div>
      </div>
      <div className="callout">
        Weights store the model&apos;s memory; activations are the live computation. Together they define
        the transformer&apos;s behaviour token by token.
      </div>
    </article>
  );
}
