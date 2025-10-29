import './App.css';
import DataPreprocessing from './components/DataPreprocessing';
import EmbeddingLayer from './components/EmbeddingLayer';
import SelfAttention from './components/SelfAttention';
import FeedForward from './components/FeedForward';
import ResidualConnections from './components/ResidualConnections';
import Reasoning from './components/Reasoning';
import OutputLayer from './components/OutputLayer';
import CrossEntropyLoss from './components/CrossEntropyLoss';
import GradientDescent from './components/GradientDescent';
import Autoregressive from './components/Autoregressive';
import ProbabilityCalibration from './components/ProbabilityCalibration';
import SelfSupervisedLearning from './components/SelfSupervisedLearning';
import WeightsAndActivations from './components/WeightsAndActivations';
import DataDistribution from './components/DataDistribution';

const stages = [
  { id: 'data-preprocessing', label: 'Data preprocessing', Component: DataPreprocessing },
  { id: 'embedding-layer', label: 'Embedding layer', Component: EmbeddingLayer },
  { id: 'self-attention', label: 'Self-attention', Component: SelfAttention },
  { id: 'feed-forward', label: 'Feed-forward', Component: FeedForward },
  { id: 'residual-connections', label: 'Residual connections', Component: ResidualConnections },
  { id: 'reasoning', label: 'Where reasoning happens', Component: Reasoning },
  { id: 'output-layer', label: 'Output layer', Component: OutputLayer },
  { id: 'probability-calibration', label: 'Probability & calibration', Component: ProbabilityCalibration },
  { id: 'cross-entropy-loss', label: 'Cross-entropy loss', Component: CrossEntropyLoss },
  { id: 'gradient-descent', label: 'Gradient descent', Component: GradientDescent },
  { id: 'self-supervised-learning', label: 'Self-supervised learning', Component: SelfSupervisedLearning },
  { id: 'weights-activations', label: 'Weights & activations', Component: WeightsAndActivations },
  { id: 'data-distribution', label: 'Data distribution', Component: DataDistribution },
  { id: 'autoregressive', label: 'Autoregressive decoding', Component: Autoregressive },
];

function App() {
  return (
    <div className="app">
      <header className="hero">
        <h1>Transformer LLM Interactive Walkthrough</h1>
        <p>
          Explore each stage of a transformer-based large language model (LLM) pipeline,
          from raw text to generated predictions. Use the breadcrumbs to jump to any
          component and skim the key responsibilities, inputs, and outputs.
        </p>
        <nav aria-label="Pipeline stages">
          <ul className="stage-nav">
            {stages.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main className="content">
        {stages.map(({ id, Component }) => (
          <section key={id} id={id} className="stage">
            <Component />
          </section>
        ))}
      </main>
      <footer className="footer">
        <p>
          Curious to experiment further? Try tracing how different prompts flow through each stage,
          or extend this page with interactive visualizations of attention weights and embeddings.
        </p>
      </footer>
    </div>
  );
}

export default App;
