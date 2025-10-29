export default function OutputLayer() {
  return (
    <article className="stage-card">
      <h2>Output Projection</h2>
      <p>
        The decoder converts the final hidden states into vocabulary logits. Weight tying with the
        embedding matrix keeps representations aligned between reading and writing tokens.
      </p>
      <div className="card-grid">
        <div>
          <h3>Steps</h3>
          <ul>
            <li>Apply a linear projection from hidden size to vocabulary size.</li>
            <li>Optionally reuse the embedding matrix transpose to reduce parameters.</li>
            <li>Produce logits for each token position independently.</li>
          </ul>
        </div>
        <div>
          <h3>Considerations</h3>
          <ul>
            <li>Large vocabularies can dominate memory—consider adaptive softmax or BPE compression.</li>
            <li>Temperature scaling adjusts confidence at inference time.</li>
            <li>Bias correction and logit clipping help mitigate extreme probabilities.</li>
          </ul>
        </div>
      </div>
      <div className="callout">
        The logits from this layer feed directly into the loss during training and sampling during
        inference.
      </div>
    </article>
  );
}
