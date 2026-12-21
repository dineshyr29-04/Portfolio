interface ProjectSchematicProps {
  projectName: string;
}

export default function ProjectSchematic({ projectName }: ProjectSchematicProps) {
  const key = projectName.toLowerCase();

  if (key.includes('exaprop')) {
    return (
      <svg
        className="schematic-svg"
        viewBox="0 0 420 220"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="grid-exa"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              stroke="rgba(147,197,253,0.12)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="420" height="220" fill="url(#grid-exa)" />
        {/* Connections */}
        <path
          d="M 76 110 L 160 110 M 256 110 L 330 62 M 256 110 L 330 158"
          stroke="#60a5fa"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        {/* Client Node */}
        <rect
          x="20"
          y="86"
          width="66"
          height="48"
          rx="6"
          fill="#12264e"
          stroke="#3b82f6"
        />
        <text x="53" y="107" textAnchor="middle" fill="#93c5fd" fontSize="9">
          CLIENT
        </text>
        <text x="53" y="121" textAnchor="middle" fill="#ffffff" fontSize="10">
          HTTP/2
        </text>
        {/* Proxy Core */}
        <rect
          x="150"
          y="74"
          width="112"
          height="72"
          rx="8"
          fill="#172e5c"
          stroke="#93c5fd"
          strokeWidth="1.5"
        />
        <text x="206" y="96" textAnchor="middle" fill="#93c5fd" fontSize="9">
          TOKIO + HYPER
        </text>
        <text
          x="206"
          y="114"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="12"
          fontWeight="600"
        >
          ExaProp Tap
        </text>
        <text x="206" y="132" textAnchor="middle" fill="#c4d1e8" fontSize="9">
          p99: 0.18ms
        </text>
        {/* Upstreams */}
        <rect
          x="326"
          y="38"
          width="74"
          height="44"
          rx="6"
          fill="#12264e"
          stroke="#30456b"
        />
        <text x="363" y="57" textAnchor="middle" fill="#c4d1e8" fontSize="9">
          NODE A
        </text>
        <text x="363" y="71" textAnchor="middle" fill="#93c5fd" fontSize="10">
          200 OK
        </text>
        <rect
          x="326"
          y="138"
          width="74"
          height="44"
          rx="6"
          fill="#12264e"
          stroke="#f59e0b"
        />
        <text x="363" y="157" textAnchor="middle" fill="#fde68a" fontSize="9">
          FAULT TAP
        </text>
        <text x="363" y="171" textAnchor="middle" fill="#ffffff" fontSize="10">
          ANOMALY
        </text>
      </svg>
    );
  }

  if (key.includes('drug')) {
    return (
      <svg
        className="schematic-svg"
        viewBox="0 0 420 220"
        fill="none"
        aria-hidden="true"
      >
        <line
          x1="44"
          y1="184"
          x2="388"
          y2="184"
          stroke="rgba(196,209,232,0.35)"
        />
        <line
          x1="44"
          y1="28"
          x2="44"
          y2="184"
          stroke="rgba(196,209,232,0.35)"
        />
        {/* Cluster 1 */}
        <circle cx="110" cy="130" r="34" fill="rgba(59,130,246,0.16)" stroke="#60a5fa" strokeDasharray="3 3" />
        <circle cx="102" cy="126" r="4" fill="#93c5fd" />
        <circle cx="118" cy="138" r="4" fill="#93c5fd" />
        <circle cx="114" cy="118" r="4" fill="#93c5fd" />
        {/* Cluster 2 */}
        <circle cx="220" cy="78" r="38" fill="rgba(16,185,129,0.14)" stroke="#34d399" strokeDasharray="3 3" />
        <circle cx="212" cy="74" r="4" fill="#6ee7b7" />
        <circle cx="230" cy="84" r="4" fill="#6ee7b7" />
        <circle cx="222" cy="64" r="4" fill="#6ee7b7" />
        <circle cx="206" cy="88" r="4" fill="#6ee7b7" />
        {/* Cluster 3 */}
        <circle cx="326" cy="132" r="32" fill="rgba(245,158,11,0.14)" stroke="#fbbf24" strokeDasharray="3 3" />
        <circle cx="320" cy="126" r="4" fill="#fcd34d" />
        <circle cx="334" cy="138" r="4" fill="#fcd34d" />
        <circle cx="330" cy="122" r="4" fill="#fcd34d" />
        <text x="54" y="42" fill="#93c5fd" fontSize="10">
          K-MEANS BATCH CLUSTERS (E-TONGUE)
        </text>
        <text x="310" y="202" fill="#c4d1e8" fontSize="9">
          IMPEDANCE Z₁ →
        </text>
      </svg>
    );
  }

  if (key.includes('cardio')) {
    return (
      <svg
        className="schematic-svg"
        viewBox="0 0 420 220"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M 20 130 L 80 130 L 96 112 L 110 138 L 128 52 L 146 164 L 164 108 L 180 130 L 240 130 L 256 112 L 270 138 L 288 52 L 306 164 L 324 108 L 340 130 L 400 130"
          stroke="#60a5fa"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="20"
          y1="130"
          x2="400"
          y2="130"
          stroke="rgba(147,197,253,0.2)"
          strokeDasharray="4 4"
        />
        <text x="24" y="38" fill="#93c5fd" fontSize="10">
          PPG TELEMETRY WAVEFORM · PYTORCH
        </text>
        <text x="24" y="194" fill="#c4d1e8" fontSize="9">
          SYSTOLIC PEAK DETECTION / HRV ANALYSIS
        </text>
      </svg>
    );
  }

  if (key.includes('agro')) {
    return (
      <svg
        className="schematic-svg"
        viewBox="0 0 420 220"
        fill="none"
        aria-hidden="true"
      >
        {[48, 86, 124, 162, 200, 238, 276, 314, 352].map((x, idx) => {
          const heights = [62, 84, 74, 108, 96, 118, 88, 102, 126];
          const h = heights[idx];
          return (
            <rect
              key={x}
              x={x}
              y={176 - h}
              width="20"
              height={h}
              rx="4"
              fill={idx === 8 ? '#60a5fa' : 'rgba(147,197,253,0.28)'}
              stroke="#60a5fa"
              strokeWidth="1"
            />
          );
        })}
        <text x="48" y="36" fill="#93c5fd" fontSize="10">
          SOIL & CLIMATE SENSOR STREAM
        </text>
        <text x="48" y="198" fill="#c4d1e8" fontSize="9">
          PARCEL TELEMETRY · MONGODB TIME-SERIES
        </text>
      </svg>
    );
  }

  return (
    <svg
      className="schematic-svg"
      viewBox="0 0 420 220"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="34"
        y="40"
        width="352"
        height="140"
        rx="10"
        fill="#12264e"
        stroke="#30456b"
      />
      <circle cx="54" cy="58" r="4" fill="#60a5fa" />
      <circle cx="68" cy="58" r="4" fill="#93c5fd" />
      <circle cx="82" cy="58" r="4" fill="#30456b" />
      <line x1="34" y1="74" x2="386" y2="74" stroke="#30456b" />
      <rect x="56" y="94" width="130" height="14" rx="4" fill="#2563eb" />
      <rect
        x="56"
        y="118"
        width="220"
        height="10"
        rx="4"
        fill="rgba(196,209,232,0.28)"
      />
      <rect
        x="56"
        y="136"
        width="180"
        height="10"
        rx="4"
        fill="rgba(196,209,232,0.18)"
      />
      <rect
        x="306"
        y="94"
        width="58"
        height="58"
        rx="8"
        fill="rgba(96,165,250,0.14)"
        stroke="#60a5fa"
      />
      <text x="335" y="127" textAnchor="middle" fill="#93c5fd" fontSize="10">
        24H
      </text>
    </svg>
  );
}
