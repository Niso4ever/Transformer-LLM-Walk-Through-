export default function DataDistribution() {
  return (
    <article className="stage-card">
      <h2>Learning the Data Distribution</h2>
      <p>
        During pretraining the transformer estimates the conditional probability of each token given
        its context. By minimising prediction error across the corpus, it approximates the data
        distribution that generated the text.
      </p>
      <div className="card-grid">
        <div>
          <h3>Signals the model captures</h3>
          <ul>
            <li>Statistical regularities like grammar, discourse structure, and topic flow.</li>
            <li>World knowledge embedded in co-occurrence patterns across documents.</li>
            <li>Stylistic cues that differentiate domains, authors, or modalities.</li>
          </ul>
        </div>
        <div>
          <h3>How we validate learning</h3>
          <ul>
            <li>Hold-out perplexity tracks how well the model fits unseen samples.</li>
            <li>Distribution shift tests expose domains where performance degrades.</li>
            <li>Embedding probes evaluate whether representations separate key concepts.</li>
          </ul>
        </div>
      </div>
      <div className="callout">
        Modelling the data distribution is what makes generative models coherent—good fits sample
        realistic continuations, poor fits drift off-distribution.
      </div>
    </article>
  );
}
