import { useState } from 'react';
import { Activity, ArrowRight, Cpu, Layers, ShieldCheck } from 'lucide-react';
import './SystemInspector.css';

interface PipelineNode {
  id: string;
  label: string;
  metric: string;
  detail: string;
  invariant: string;
}

interface ArchitecturePreset {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  runtime: string;
  nodes: PipelineNode[];
}

const PRESETS: ArchitecturePreset[] = [
  {
    id: 'exaprop',
    code: 'SYS / 01',
    title: 'ExaProp Proxy',
    subtitle: 'Rust · Tokio · Hyper',
    runtime: 'async-io / zero-copy',
    nodes: [
      {
        id: 'ingress',
        label: 'HTTP Ingress',
        metric: '0.18 ms',
        detail:
          'Non-blocking TCP listener accepting multiplexed HTTP/1.1 & HTTP/2 frames.',
        invariant: 'Backpressure enforced via bounded mpsc channels',
      },
      {
        id: 'inspect',
        label: 'Frame Tap',
        metric: '0 allocs',
        detail:
          'Extracts headers, status codes, and timing spans without cloning payloads.',
        invariant: 'Ownership stays borrowed across span boundaries',
      },
      {
        id: 'anomaly',
        label: 'Anomaly Guard',
        metric: 'p99 < 1 ms',
        detail:
          'Tracks rolling latency percentiles and flags upstream drift in real time.',
        invariant: 'Lock-free ring buffer per worker thread',
      },
      {
        id: 'egress',
        label: 'Upstream Pool',
        metric: '99.98% ok',
        detail:
          'Connection-pooled forwarding with circuit-breaking on consecutive faults.',
        invariant: 'Graceful drain on SIGTERM before socket close',
      },
    ],
  },
  {
    id: 'agronova',
    code: 'IOT / 02',
    title: 'AgroNova Telemetry',
    subtitle: 'Python · Node · MongoDB',
    runtime: 'event-driven / edge',
    nodes: [
      {
        id: 'sensors',
        label: 'Field Nodes',
        metric: '1.2 s tick',
        detail:
          'Soil moisture, NPK, and ambient humidity readings sampled at the edge.',
        invariant: 'Idempotent payload checksums per reading',
      },
      {
        id: 'ingest',
        label: 'Ingest API',
        metric: '42 req/s',
        detail:
          'Validates sensor schemas and normalizes units before persistence.',
        invariant: 'Strict schema gate rejects malformed packets',
      },
      {
        id: 'store',
        label: 'Time Series',
        metric: 'indexed',
        detail:
          'Aggregates rolling moisture curves and historical field baselines.',
        invariant: 'Compound index on (parcel_id, timestamp)',
      },
      {
        id: 'alert',
        label: 'Crop Insights',
        metric: 'actionable',
        detail:
          'Surfaces irrigation thresholds and anomaly alerts to the dashboard.',
        invariant: 'Deterministic threshold rules over raw averages',
      },
    ],
  },
  {
    id: 'drugsecure',
    code: 'ML / 03',
    title: 'Drug Secure Lab',
    subtitle: 'React · K-Means · SciPy',
    runtime: 'batch-cluster / client',
    nodes: [
      {
        id: 'probe',
        label: 'E-Tongue Array',
        metric: '7 channels',
        detail:
          'Captures electrochemical impedance signatures across Ayurvedic batches.',
        invariant: 'Baseline calibration before each sample run',
      },
      {
        id: 'norm',
        label: 'Feature Scale',
        metric: 'z-score',
        detail:
          'Standardizes multi-channel voltage vectors to remove sensor drift.',
        invariant: 'Zero-mean unit-variance transform per batch',
      },
      {
        id: 'cluster',
        label: 'K-Means Core',
        metric: 'k = 4',
        detail:
          'Partitions batch signatures against verified reference centroids.',
        invariant: 'Euclidean distance bounded by confidence radius',
      },
      {
        id: 'verdict',
        label: 'Batch Audit',
        metric: 'visualized',
        detail:
          'Flags outlier samples for lab review with cluster distance breakdown.',
        invariant: 'Human sign-off required on borderline clusters',
      },
    ],
  },
];

export default function SystemInspector() {
  const [presetIndex, setPresetIndex] = useState(0);
  const [nodeIndex, setNodeIndex] = useState(0);

  const preset = PRESETS[presetIndex];
  const activeNode = preset.nodes[nodeIndex] ?? preset.nodes[0];

  function selectPreset(index: number) {
    setPresetIndex(index);
    setNodeIndex(0);
  }

  return (
    <aside
      className="system-inspector"
      aria-label="Interactive architecture inspector"
    >
      <div className="inspector-topbar">
        <div className="inspector-title-group">
          <span className="inspector-dot" aria-hidden="true" />
          <span className="micro-label">LIVE ARCHITECTURE TRACE</span>
        </div>
        <span className="inspector-runtime">{preset.runtime}</span>
      </div>

      <div
        className="inspector-tabs"
        role="tablist"
        aria-label="System presets"
      >
        {PRESETS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={idx === presetIndex}
            className={`inspector-tab${idx === presetIndex ? ' is-active' : ''}`}
            onClick={() => selectPreset(idx)}
          >
            <span>{item.code}</span>
            <strong>{item.title}</strong>
          </button>
        ))}
      </div>

      <div className="inspector-pipeline" role="list" aria-label="Pipeline stages">
        {preset.nodes.map((node, idx) => (
          <div className="pipeline-step" role="listitem" key={node.id}>
            {idx > 0 && (
              <span className="pipeline-connector" aria-hidden="true">
                <ArrowRight size={13} />
              </span>
            )}
            <button
              type="button"
              className={`pipeline-node${idx === nodeIndex ? ' is-selected' : ''}`}
              onClick={() => setNodeIndex(idx)}
              aria-pressed={idx === nodeIndex}
            >
              <span className="node-index">0{idx + 1}</span>
              <span className="node-label">{node.label}</span>
              <span className="node-metric">{node.metric}</span>
            </button>
          </div>
        ))}
      </div>

      <div className="inspector-readout" aria-live="polite">
        <div className="readout-header">
          <span className="readout-stage">
            <Layers size={14} aria-hidden="true" />
            {activeNode.label}
          </span>
          <span className="readout-stack">
            <Cpu size={13} aria-hidden="true" />
            {preset.subtitle}
          </span>
        </div>
        <p className="readout-detail">{activeNode.detail}</p>
        <div className="readout-invariant">
          <ShieldCheck size={14} aria-hidden="true" />
          <span>{activeNode.invariant}</span>
        </div>
      </div>

      <div className="inspector-footer">
        <span>
          <Activity size={12} aria-hidden="true" /> Click any stage to inspect
          invariants
        </span>
        <span>
          STAGE 0{nodeIndex + 1}/0{preset.nodes.length}
        </span>
      </div>
    </aside>
  );
}
