import type { ProjectItem } from '../data/portfolio';

interface ProjectArtworkProps {
  theme: ProjectItem['visualTheme'];
  title: string;
}

export function ProjectArtwork({ theme, title }: ProjectArtworkProps) {
  if (theme === 'vision') {
    return (
      <svg
        viewBox="0 0 640 480"
        className="h-full w-full bg-[#0c0e15]"
        role="img"
        aria-label={`${title} computer vision bounding box diagram`}
      >
        <defs>
          <pattern id="vision-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="rgba(148,163,184,0.08)"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="vision-glow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="rgba(56,189,248,0.16)" />
            <stop offset="100%" stopColor="rgba(10,10,15,0)" />
          </radialGradient>
        </defs>

        <rect width="640" height="480" fill="url(#vision-grid)" />
        <rect width="640" height="480" fill="url(#vision-glow)" />

        {/* Camera viewport reticle */}
        <path
          d="M 72 110 L 72 72 L 110 72 M 530 72 L 568 72 L 568 110 M 72 370 L 72 408 L 110 408 M 530 408 L 568 408 L 568 370"
          fill="none"
          stroke="rgba(228,228,231,0.3)"
          strokeWidth="1.5"
        />

        {/* Detected bounding box 1: Keys / Wallet */}
        <rect
          x="130"
          y="135"
          width="175"
          height="190"
          rx="6"
          fill="rgba(56,189,248,0.06)"
          stroke="#38bdf8"
          strokeWidth="1.75"
        />
        <rect x="130" y="113" width="116" height="22" rx="3" fill="#38bdf8" />
        <text
          x="140"
          y="128"
          fill="#0a0a0f"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="600"
        >
          KEYS · 0.96
        </text>
        {/* Stylized key icon inside box */}
        <circle cx="204" cy="215" r="22" fill="none" stroke="#e4e4e7" strokeWidth="2.5" />
        <path
          d="M 226 215 L 268 215 M 252 215 L 252 232 M 266 215 L 266 228"
          stroke="#e4e4e7"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Detected bounding box 2: Backpack / Phone */}
        <rect
          x="355"
          y="165"
          width="155"
          height="175"
          rx="6"
          fill="rgba(255,255,255,0.03)"
          stroke="rgba(228,228,231,0.55)"
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />
        <rect
          x="355"
          y="143"
          width="124"
          height="22"
          rx="3"
          fill="rgba(228,228,231,0.9)"
        />
        <text
          x="364"
          y="158"
          fill="#0a0a0f"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="600"
        >
          WALLET · 0.92
        </text>
        <rect
          x="398"
          y="222"
          width="68"
          height="48"
          rx="6"
          fill="none"
          stroke="rgba(228,228,231,0.75)"
          strokeWidth="2"
        />
        <circle cx="448" cy="246" r="4" fill="#38bdf8" />

        {/* SMS Trigger line */}
        <path
          d="M 305 230 L 355 230"
          stroke="#38bdf8"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <text
          x="320"
          y="392"
          textAnchor="middle"
          fill="rgba(161,161,170,0.85)"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          YOLO INFERENCE → TWILIO SMS TRIGGER
        </text>
      </svg>
    );
  }

  if (theme === 'lipvoice') {
    return (
      <svg
        viewBox="0 0 640 480"
        className="h-full w-full bg-[#0c0e15]"
        role="img"
        aria-label={`${title} lip landmark and speech waveform diagram`}
      >
        <defs>
          <radialGradient id="lip-glow" cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor="rgba(56,189,248,0.18)" />
            <stop offset="100%" stopColor="rgba(10,10,15,0)" />
          </radialGradient>
        </defs>
        <rect width="640" height="480" fill="url(#lip-glow)" />

        {/* Geometric lip landmark contour */}
        <path
          d="M 185 205 Q 255 155 320 176 Q 385 155 455 205 Q 385 268 320 264 Q 255 268 185 205 Z"
          fill="rgba(56,189,248,0.07)"
          stroke="#38bdf8"
          strokeWidth="1.75"
        />
        <path
          d="M 205 205 Q 262 194 320 198 Q 378 194 435 205 Q 378 230 320 228 Q 262 230 205 205 Z"
          fill="#0a0a0f"
          stroke="rgba(228,228,231,0.7)"
          strokeWidth="1.4"
        />

        {/* Landmark tracking nodes */}
        {[
          [185, 205],
          [242, 174],
          [320, 176],
          [398, 174],
          [455, 205],
          [398, 250],
          [320, 264],
          [242, 250],
          [276, 198],
          [364, 198],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r="3.5"
            fill={i % 2 === 0 ? '#38bdf8' : '#f4f4f6'}
          />
        ))}

        {/* Audio speech waveform bars */}
        <g transform="translate(136, 318)">
          {[14, 28, 44, 22, 56, 38, 64, 30, 50, 42, 60, 26, 48, 34, 20, 40, 24, 16].map(
            (h, idx) => (
              <rect
                key={idx}
                x={idx * 21}
                y={36 - h / 2}
                width="8"
                height={h}
                rx="4"
                fill={idx % 3 === 0 ? '#38bdf8' : 'rgba(228,228,231,0.55)'}
              />
            ),
          )}
        </g>

        <text
          x="320"
          y="420"
          textAnchor="middle"
          fill="rgba(161,161,170,0.85)"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          LIP LANDMARKS → SEQUENCE MODEL → SPEECH OUTPUT
        </text>
      </svg>
    );
  }

  if (theme === 'cropcare') {
    return (
      <svg
        viewBox="0 0 640 480"
        className="h-full w-full bg-[#0c0e15]"
        role="img"
        aria-label={`${title} IoT soil moisture and machine learning diagram`}
      >
        <defs>
          <pattern id="crop-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(148,163,184,0.07)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="640" height="480" fill="url(#crop-grid)" />

        {/* Telemetry axes */}
        <line
          x1="90"
          y1="330"
          x2="550"
          y2="330"
          stroke="rgba(228,228,231,0.28)"
          strokeWidth="1.25"
        />
        <line
          x1="90"
          y1="100"
          x2="90"
          y2="330"
          stroke="rgba(228,228,231,0.28)"
          strokeWidth="1.25"
        />

        {/* Optimal threshold band */}
        <rect
          x="90"
          y="175"
          width="460"
          height="65"
          fill="rgba(56,189,248,0.07)"
        />
        <line
          x1="90"
          y1="175"
          x2="550"
          y2="175"
          stroke="rgba(56,189,248,0.35)"
          strokeDasharray="5 5"
        />

        {/* Moisture telemetry curve */}
        <path
          d="M 90 270 C 150 265, 195 190, 260 198 C 325 206, 365 255, 430 202 C 475 166, 510 184, 550 178"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.5"
        />

        {/* Sensor sample points */}
        {[
          [150, 248],
          [260, 198],
          [350, 232],
          [430, 202],
          [520, 180],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="5.5" fill="#0a0a0f" stroke="#38bdf8" strokeWidth="2" />
          </g>
        ))}

        {/* ESP32 & Random Forest nodes */}
        <rect
          x="105"
          y="96"
          width="138"
          height="42"
          rx="6"
          fill="#111118"
          stroke="rgba(228,228,231,0.25)"
        />
        <text
          x="174"
          y="121"
          textAnchor="middle"
          fill="#e4e4e7"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          ESP32 SENSORS
        </text>

        <rect
          x="396"
          y="96"
          width="148"
          height="42"
          rx="6"
          fill="#111118"
          stroke="rgba(56,189,248,0.5)"
        />
        <text
          x="470"
          y="121"
          textAnchor="middle"
          fill="#38bdf8"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          RANDOM FOREST
        </text>

        <path
          d="M 243 117 L 396 117"
          stroke="rgba(228,228,231,0.4)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        <text
          x="320"
          y="392"
          textAnchor="middle"
          fill="rgba(161,161,170,0.85)"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          SOIL TELEMETRY → IRRIGATION RECOMMENDATION
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 480"
      className="h-full w-full bg-[#0c0e15]"
      role="img"
      aria-label={`${title} technical project visual`}
    >
      <defs>
        <pattern id="custom-grid" width="36" height="36" patternUnits="userSpaceOnUse">
          <path
            d="M 36 0 L 0 0 0 36"
            fill="none"
            stroke="rgba(148,163,184,0.08)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="640" height="480" fill="url(#custom-grid)" />
      <circle
        cx="320"
        cy="220"
        r="94"
        fill="rgba(56,189,248,0.06)"
        stroke="#38bdf8"
        strokeWidth="1.5"
      />
      <circle
        cx="320"
        cy="220"
        r="54"
        fill="none"
        stroke="rgba(228,228,231,0.45)"
        strokeWidth="1.25"
        strokeDasharray="4 4"
      />
      <text
        x="320"
        y="376"
        textAnchor="middle"
        fill="rgba(161,161,170,0.85)"
        fontSize="12"
        fontFamily="JetBrains Mono, monospace"
      >
        {title.toUpperCase()}
      </text>
    </svg>
  );
}
