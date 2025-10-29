export default function SelfSupervisedLearning() {
  return (
    <article className="stage-card">
      <h2>Neural Network Self-Supervised Learning</h2>
      <p>
        Large language models learn by predicting parts of their input without human-labelled
        targets. This self-supervised signal lets them absorb structure, syntax, and world knowledge
        directly from raw text at scale.
      </p>
      <div className="card-grid">
        <div>
          <h3>Training recipes</h3>
          <ul>
            <li>Next-token prediction teaches autoregressive decoders to model continuation.</li>
            <li>Masked-language and denoising objectives help encoders recover missing context.</li>
            <li>Curricula blend domains (code, dialogue, literature) to broaden capabilities.</li>
          </ul>
        </div>
        <div>
          <h3>Why it works</h3>
          <ul>
            <li>Targets come from the data itself, so we can scale to trillions of tokens.</li>
            <li>Contextual prediction forces the network to capture long-range dependencies.</li>
            <li>Pretraining builds a foundation that later adapts via fine-tuning or RLHF.</li>
          </ul>
        </div>
      </div>
      <div className="callout">
        Self-supervision turns internet-scale corpora into a near-infinite supply of training labels,
        making LLMs possible.
      </div>
    </article>
  );
}
