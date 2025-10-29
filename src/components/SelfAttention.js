import { useMemo, useState } from 'react';
import attentionSample from '../data/sampleAttention.json';

export default function SelfAttention() {
  const [headIndex, setHeadIndex] = useState(0);
  const [hoveredCell, setHoveredCell] = useState({ row: null, col: null });

  const { tokens, heads } = attentionSample;
  const currentHead = heads[headIndex] ?? heads[0];
  const attentionMatrix = useMemo(() => currentHead.weights, [currentHead]);

  const selectedWeight =
    hoveredCell.row !== null && hoveredCell.col !== null
      ? attentionMatrix[hoveredCell.row]?.[hoveredCell.col] ?? null
      : null;

  const focusedQuery = hoveredCell.row !== null ? tokens[hoveredCell.row] : null;
  const focusedKey = hoveredCell.col !== null ? tokens[hoveredCell.col] : null;

  return (
    <article className="stage-card">
      <h2>Self-Attention</h2>
      <p>
        Self-attention lets each token look at every other token to decide what matters. Multiple
        heads learn complementary patterns—syntax, long-range dependencies, factual recall—within
        the same layer.
      </p>
      <div className="card-grid">
        <div>
          <h3>Mechanics</h3>
          <ul>
            <li>Create query, key, and value projections for each token.</li>
            <li>Compute scaled dot-product attention scores and apply softmax to form weights.</li>
            <li>Combine weighted values and concatenate head outputs before a linear projection.</li>
          </ul>
        </div>
        <div>
          <h3>Insights</h3>
          <ul>
            <li>Masking prevents tokens from seeing future positions during training.</li>
            <li>Heads naturally specialise—one may track subject/verb agreement while another follows chronology.</li>
            <li>Attention maps are interpretable diagnostics for bias and hallucination risks.</li>
          </ul>
        </div>
      </div>
      <div className="callout">
        This is the transformer&apos;s superpower: the model can reason about context in parallel,
        regardless of sequence length.
      </div>
      <div className="diagram heatmap-diagram">
        <div className="heatmap-toolbar">
          <div>
            <p className="heatmap-caption">
              Prompt: “{attentionSample.prompt}”
            </p>
          </div>
          <label htmlFor="headSelect">
            Attention view:
            <select
              id="headSelect"
              value={headIndex}
              onChange={(event) => setHeadIndex(Number(event.target.value))}
            >
              {heads.map((head, index) => (
                <option key={head.id} value={index}>
                  {head.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="heatmap" style={{ '--token-count': tokens.length }}>
          <div className="heatmap-header">
            <span />
            {tokens.map((token) => (
              <span
                key={`col-${token}`}
                className={
                  hoveredCell.col !== null && tokens[hoveredCell.col] === token
                    ? 'heatmap-label is-focused'
                    : 'heatmap-label'
                }
              >
                {token}
              </span>
            ))}
          </div>
          {attentionMatrix.map((row, rowIndex) => (
            <div key={`row-${tokens[rowIndex]}`} className="heatmap-row">
              <span
                className={
                  hoveredCell.row === rowIndex ? 'heatmap-label is-focused' : 'heatmap-label'
                }
              >
                {tokens[rowIndex]}
              </span>
              {row.map((weight, colIndex) => {
                const heatValue = Number(weight);
                const displayValue = heatValue.toFixed(2);
                const isFocused =
                  hoveredCell.row === rowIndex || hoveredCell.col === colIndex
                    ? ' is-active'
                    : '';
                const isCellFocused =
                  hoveredCell.row === rowIndex && hoveredCell.col === colIndex ? ' is-focused' : '';
                return (
                  <span
                    key={`cell-${rowIndex}-${colIndex}`}
                    className={`heatmap-cell${isFocused}${isCellFocused}`}
                    style={{
                      '--heat': heatValue,
                      '--pulse-delay': `${(rowIndex * tokens.length + colIndex) * 120}ms`,
                    }}
                    onMouseEnter={() => setHoveredCell({ row: rowIndex, col: colIndex })}
                    onMouseLeave={() => setHoveredCell({ row: null, col: null })}
                    onFocus={() => setHoveredCell({ row: rowIndex, col: colIndex })}
                    onBlur={() => setHoveredCell({ row: null, col: null })}
                    tabIndex={0}
                    aria-label={`${tokens[rowIndex]} attends to ${tokens[colIndex]} with weight ${displayValue}`}
                  >
                    {displayValue}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        <p className="heatmap-caption">
          Sample attention weights from a distilled GPT-style model highlight how each token (rows)
          distributes focus across the prompt (columns). Brighter cells indicate stronger attention.
        </p>
        {selectedWeight !== null && (
          <div className="heatmap-insight" role="status" aria-live="polite">
            <strong>{focusedQuery}</strong> attends to <strong>{focusedKey}</strong> with weight{' '}
            {selectedWeight.toFixed(3)}.
          </div>
        )}
      </div>
    </article>
  );
}
