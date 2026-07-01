const ZODIAC_SIGNS = [
  "♈", "♉", "♊", "♋", "♌", "♍",
  "♎", "♏", "♐", "♑", "♒", "♓",
];

export function ZodiacWheel({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`} aria-hidden>
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <defs>
          <linearGradient id="wheelRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d4a853" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#a67c28" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        <circle
          cx="100"
          cy="100"
          r="95"
          fill="none"
          stroke="url(#wheelRing)"
          strokeWidth="0.5"
        />
        <circle
          cx="100"
          cy="100"
          r="75"
          fill="none"
          stroke="#c4952f"
          strokeWidth="0.3"
          strokeOpacity="0.5"
        />
        {ZODIAC_SIGNS.map((sign, i) => {
          const angle = (i * 30 - 90) * (Math.PI / 180);
          const x = 100 + 85 * Math.cos(angle);
          const y = 100 + 85 * Math.sin(angle);
          return (
            <text
              key={sign}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#d4a853"
              fontSize="10"
              opacity="0.7"
            >
              {sign}
            </text>
          );
        })}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
          (deg) => {
            const rad = (deg - 90) * (Math.PI / 180);
            return (
              <line
                key={deg}
                x1={100 + 60 * Math.cos(rad)}
                y1={100 + 60 * Math.sin(rad)}
                x2={100 + 95 * Math.cos(rad)}
                y2={100 + 95 * Math.sin(rad)}
                stroke="#c4952f"
                strokeWidth="0.3"
                strokeOpacity="0.3"
              />
            );
          }
        )}
        <circle cx="100" cy="100" r="8" fill="#d4a853" fillOpacity="0.3" />
      </svg>
    </div>
  );
}
