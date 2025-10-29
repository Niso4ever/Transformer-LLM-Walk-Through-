import { useMemo, useState } from 'react';
import embeddingSample from '../data/sampleEmbeddings.json';

export default function EmbeddingLayer() {
  const { tokens, vectors, dimensionLabels } = embeddingSample;
  const [tokenIndex, setTokenIndex] = useState(0);
  const [dimensionIndex, setDimensionIndex] = useState(0);

  const selectedVector = useMemo(
    () => vectors[tokenIndex] ?? [],
    [tokenIndex, vectors],
  );

  const normalisedVector = useMemo(() => {
    if (!selectedVector.length) return [];
    const min = Math.min(...selectedVector);
    const max = Math.max(...selectedVector);
    const span = max - min || 1;
    return selectedVector.map((value) => (value - min) / span);
  }, [selectedVector]);

  const highlightedValue = selectedVector[dimensionIndex] ?? 0;
  const highlightedLabel = dimensionLabels[dimensionIndex] ?? `d${dimensionIndex}`;

  return (
    <article className="stage-card">
      <h2>Embedding Layer</h2>
      <p>
        Tokens are converted into dense vectors that capture semantic relationships. Positional
        information is blended in so the model knows the relative order of each token in the
        sequence.
      </p>
      <div className="card-grid">
        <div>
          <h3>Components</h3>
          <ul>
            <li>Token embeddings: a lookup table that maps token IDs to vectors.</li>
            <li>Positional encodings: sinusoidal or learned offsets added to each token vector.</li>
            <li>Layer normalisation to keep activations numerically stable before attention.</li>
          </ul>
        </div>
        <div>
          <h3>What to watch</h3>
          <ul>
            <li>Embedding dimension impacts memory footprint and expressiveness.</li>
            <li>Shared embeddings between input and output tie the model&apos;s vocabulary together.</li>
            <li>Learned positional encodings adapt better to training data, but sinusoids generalise to longer sequences.</li>
          </ul>
        </div>
      </div>
      <div className="callout">
        After this stage each token is represented by a vector in a continuous space—ready for
        attention to mix information across the entire sequence.
      </div>
      <div className="diagram embedding-diagram" aria-hidden="true">
        <svg viewBox="0 0 520 160" role="presentation">
          <defs>
            <linearGradient id="embedding-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(56,189,248,0.2)" />
              <stop offset="100%" stopColor="rgba(129,140,248,0.4)" />
            </linearGradient>
          </defs>
          <rect x="20" y="25" width="180" height="110" rx="12" fill="url(#embedding-grad)" />
          <rect x="210" y="25" width="290" height="110" rx="12" fill="rgba(56,189,248,0.12)" />
          {[...Array(5)].map((_, row) =>
            [...Array(4)].map((_, col) => (
              <rect
                key={`emb-${row}-${col}`}
                x={40 + col * 35}
                y={40 + row * 18}
                width="24"
                height="12"
                rx="4"
                fill={`rgba(56,189,248,${0.25 + col * 0.12})`}
                className="embedding-chip"
                style={{ animationDelay: `${(row * 4 + col) * 90}ms` }}
              />
            )),
          )}
          {[...Array(4)].map((_, idx) => (
            <rect
              key={`pos-${idx}`}
              x={230}
              y={40 + idx * 20}
              width="250"
              height="14"
              rx="6"
              fill={`rgba(129,140,248,${0.18 + idx * 0.1})`}
              className="embedding-pos"
              style={{ animationDelay: `${idx * 160}ms` }}
            />
          ))}
          <text x="110" y="55" textAnchor="middle" className="diagram-label">
            Token embeddings
          </text>
          <text x="355" y="55" textAnchor="middle" className="diagram-label">
            + positional encodings
          </text>
        </svg>
      </div>
      <div className="embedding-interactive">
        <div className="embedding-toolbar">
          <div className="token-pills" role="tablist" aria-label="Sample tokens">
            {tokens.map((token, index) => (
              <button
                key={token}
                type="button"
                role="tab"
                aria-selected={tokenIndex === index}
                className={tokenIndex === index ? 'pill is-active' : 'pill'}
                onClick={() => setTokenIndex(index)}
              >
                {token}
              </button>
            ))}
          </div>
          <label className="dimension-control">
            Dimension
            <input
              type="range"
              min="0"
              max={dimensionLabels.length - 1}
              value={dimensionIndex}
              onChange={(event) => setDimensionIndex(Number(event.target.value))}
            />
            <span className="dimension-label">{highlightedLabel}</span>
          </label>
        </div>
        <div className="embedding-bars">
          {selectedVector.map((value, index) => {
            const normalised = normalisedVector[index] ?? 0.5;
            return (
              <div
                key={`embedding-${index}`}
                className={
                  index === dimensionIndex ? 'embedding-bar is-highlighted' : 'embedding-bar'
                }
                style={{
                  '--bar-height': `${Math.round(normalised * 100)}%`,
                  '--bar-value': value,
                }}
              >
                <span className="bar-label">{dimensionLabels[index] ?? `d${index}`}</span>
                <span className="bar-value">{value.toFixed(2)}</span>
                <div className="bar-fill" />
              </div>
            );
          })}
        </div>
        <p className="heatmap-caption">
          Each bar represents a dimension in the selected token&apos;s embedding vector. Slide across
          dimensions to see how positional encodings shift the representation.
        </p>
        <div className="embedding-summary">
          <strong>{tokens[tokenIndex]}</strong> at <code>{highlightedLabel}</code> ={' '}
          {highlightedValue >= 0 ? '+' : ''}
          {highlightedValue.toFixed(3)}
        </div>
      </div>
    </article>
  );
}
