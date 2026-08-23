const ZODIAC_SIGNS = [
  {
    name: "Aries",
    // Clean vector path for Aries (Mesha)
    path: "M -5,4 C -5,-1 -2.5,-5 0,-5 C 2.5,-5 5,-1 5,4 M 0,-5 L 0,6",
  },
  {
    name: "Taurus",
    // Clean vector path for Taurus (Vrishabha)
    path: "M -5,-4 C -5,-0.5 -2,2 0,2 C 2,2 5,-0.5 5,-4 M 0,2 A 4.5 4.5 0 1 1 0 11 A 4.5 4.5 0 1 1 0 2",
  },
  {
    name: "Gemini",
    // Clean vector path for Gemini (Mithuna)
    path: "M -6,-6 L 6,-6 M -6,6 L 6,6 M -3,-5 L -3,5 M 3,-5 L 3,5",
  },
  {
    name: "Cancer",
    // Clean vector path for Cancer (Karka)
    path: "M -4,-2.5 A 3 3 0 1 0 -1.5,-5.5 C 2.5,-5.5 5,-2 5,1.5 M 4,2.5 A 3 3 0 1 0 1.5,5.5 C -2.5,5.5 -5,2 -5,-1.5",
  },
  {
    name: "Leo",
    // Clean vector path for Leo (Simha)
    path: "M -5,3 A 2.5 2.5 0 1 0 -2.5,5.5 C 0,5.5 0,-3.5 2.5,-3.5 A 2.5 2.5 0 1 1 5,-1 C 5,3 3,5.5 5.5,5.5",
  },
  {
    name: "Virgo",
    // Clean vector path for Virgo (Kanya)
    path: "M -6,-5 L -6,5 M -6,0 C -6,-4 -2.5,-4 -2.5,0 L -2.5,5 M -2.5,0 C -2.5,-4 1,-4 1,0 L 1,5 C 1,2.5 3.5,2.5 3.5,5.5 C 3.5,8 0,7 1,5",
  },
  {
    name: "Libra",
    // Clean vector path for Libra (Tula)
    path: "M -6,5 L 6,5 M -6,1.5 L -2.5,1.5 A 3 3 0 0 1 2.5,1.5 L 6,1.5",
  },
  {
    name: "Scorpio",
    // Clean vector path for Scorpio (Vrischika)
    path: "M -6,-5 L -6,5 M -6,0 C -6,-4 -2.5,-4 -2.5,0 L -2.5,5 M -2.5,0 C -2.5,-4 1,-4 1,0 L 1,5 L 4,2 M 1,5 L 4.5,6",
  },
  {
    name: "Sagittarius",
    // Clean vector path for Sagittarius (Dhanu)
    path: "M -5,5 L 5,-5 M 1,-5 L 5,-5 L 5,-1 M -1.5,1.5 L 1.5,-1.5",
  },
  {
    name: "Capricorn",
    // Clean vector path for Capricorn (Makara)
    path: "M -6,-5 L -6,3 M -6,-1 C -6,-5 -2,-5 -2,-1 L -2,3 C -2,6 2.5,6 2.5,2.5 C 2.5,-1 0,-1 0,2.5",
  },
  {
    name: "Aquarius",
    // Clean vector path for Aquarius (Kumbha)
    path: "M -6,-2.5 L -3.5,-5 L -1,-2.5 L 1.5,-5 L 4,-2.5 L 6,-5 M -6,2.5 L -3.5,0 L -1,2.5 L 1.5,0 L 4,2.5 L 6,0",
  },
  {
    name: "Pisces",
    // Clean vector path for Pisces (Meena)
    path: "M -4.5,-6 C -2,-3.5 -2,3.5 -4.5,6 M 4.5,-6 C 2,-3.5 2,3.5 4.5,6 M -6,0 L 6,0",
  },
];

export function ZodiacWheel({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none select-none relative flex items-center justify-center ${className}`}
      aria-hidden
    >
      {/* Ambient Pulsing Glow behind wheel */}
      <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-tr from-gold-500/20 via-gold-400/10 to-transparent blur-3xl animate-pulse-glow" />

      {/* Main Outer SVG: Clockwise Slow Rotating Zodiac Wheel */}
      <svg
        viewBox="0 0 300 300"
        className="absolute inset-0 h-full w-full animate-orbit-slow"
      >
        <defs>
          <linearGradient id="goldGradientRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f0d78c" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#d4a853" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#a67c28" stopOpacity="0.3" />
          </linearGradient>
          <radialGradient id="sunCenterGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d4a853" stopOpacity="0.25" />
            <stop offset="70%" stopColor="#c4952f" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#a67c28" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer Halo Rings */}
        <circle
          cx="150"
          cy="150"
          r="144"
          fill="none"
          stroke="url(#goldGradientRing)"
          strokeWidth="0.75"
          strokeDasharray="4 3"
          opacity="0.6"
        />
        <circle
          cx="150"
          cy="150"
          r="138"
          fill="none"
          stroke="#d4a853"
          strokeWidth="1"
          opacity="0.8"
        />
        <circle
          cx="150"
          cy="150"
          r="114"
          fill="none"
          stroke="#c4952f"
          strokeWidth="0.75"
          opacity="0.5"
        />
        <circle
          cx="150"
          cy="150"
          r="108"
          fill="none"
          stroke="#d4a853"
          strokeWidth="0.5"
          strokeDasharray="2 4"
          opacity="0.7"
        />

        {/* 12 Sector Dividers & Zodiac Symbols */}
        {ZODIAC_SIGNS.map((item, i) => {
          const angleDeg = i * 30;
          const angleRad = (angleDeg - 90) * (Math.PI / 180);
          const dividerAngleRad = (angleDeg - 75) * (Math.PI / 180);

          // Position of Zodiac Sign Glyph
          const glyphX = 150 + 126 * Math.cos(angleRad);
          const glyphY = 150 + 126 * Math.sin(angleRad);

          // Sector Line
          const x1 = 150 + 108 * Math.cos(dividerAngleRad);
          const y1 = 150 + 108 * Math.sin(dividerAngleRad);
          const x2 = 150 + 138 * Math.cos(dividerAngleRad);
          const y2 = 150 + 138 * Math.sin(dividerAngleRad);

          // Outer Tick Marker
          const tickX1 = 150 + 138 * Math.cos(angleRad);
          const tickY1 = 150 + 138 * Math.sin(angleRad);
          const tickX2 = 150 + 144 * Math.cos(angleRad);
          const tickY2 = 150 + 144 * Math.sin(angleRad);

          return (
            <g key={item.name}>
              {/* Sector Divider Line */}
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#d4a853"
                strokeWidth="0.6"
                opacity="0.45"
              />

              {/* Sub-divider Tick */}
              <line
                x1={tickX1}
                y1={tickY1}
                x2={tickX2}
                y2={tickY2}
                stroke="#f0d78c"
                strokeWidth="0.8"
                opacity="0.7"
              />

              {/* Clean Vector Zodiac Sign */}
              <g
                transform={`translate(${glyphX}, ${glyphY}) rotate(${angleDeg})`}
              >
                <path
                  d={item.path}
                  fill="none"
                  stroke="#d4a853"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.9"
                />
              </g>
            </g>
          );
        })}
      </svg>

      {/* Inner Concentric SVG: Counter-Rotating Vedic Mandala & Constellation Star Points */}
      <svg
        viewBox="0 0 300 300"
        className="absolute inset-0 h-full w-full animate-orbit-reverse"
      >
        {/* Inner Celestial Circle & Subtle Shimmer Ring */}
        <circle
          cx="150"
          cy="150"
          r="92"
          fill="none"
          stroke="#d4a853"
          strokeWidth="0.5"
          strokeDasharray="3 6"
          opacity="0.4"
        />
        <circle
          cx="150"
          cy="150"
          r="84"
          fill="url(#sunCenterGlow)"
          stroke="#c4952f"
          strokeWidth="0.4"
          opacity="0.6"
        />

        {/* 24 Constellation Star Dots & Radiants */}
        {Array.from({ length: 24 }).map((_, i) => {
          const deg = i * 15;
          const rad = (deg - 90) * (Math.PI / 180);
          const dotX = 150 + 92 * Math.cos(rad);
          const dotY = 150 + 92 * Math.sin(rad);
          const isMajor = i % 2 === 0;

          return (
            <g key={i}>
              <circle
                cx={dotX}
                cy={dotY}
                r={isMajor ? 1.5 : 0.8}
                fill={isMajor ? "#f0d78c" : "#c4952f"}
                opacity={isMajor ? 0.85 : 0.4}
              />
            </g>
          );
        })}

        {/* Cardinal 4-Point Star Burst Accents */}
        {[0, 90, 180, 270].map((deg) => {
          const rad = (deg - 90) * (Math.PI / 180);
          const starX = 150 + 100 * Math.cos(rad);
          const starY = 150 + 100 * Math.sin(rad);

          return (
            <path
              key={deg}
              d={`M ${starX} ${starY - 4} L ${starX + 1.2} ${starY} L ${starX} ${starY + 4} L ${starX - 1.2} ${starY} Z`}
              fill="#f0d78c"
              opacity="0.9"
            />
          );
        })}
      </svg>
    </div>
  );
}
