export function CelestialOrbs() {
  return (
    <div className="celestial-orbs pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="animate-pulse-glow absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-indigo-900/30" />
      <div
        className="animate-pulse-glow absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-amber-900/20"
        style={{ animationDelay: "2s" }}
      />

      <div
        className="animate-float absolute right-[8%] top-[12%] opacity-80"
        style={{ animationDelay: "0s" }}
      >
        <div className="relative">
          <div className="absolute inset-0 scale-150 rounded-full bg-amber-400/20 blur-2xl" />
          <svg width="72" height="72" viewBox="0 0 72 72" className="relative">
            <defs>
              <radialGradient id="sunGrad" cx="40%" cy="35%">
                <stop offset="0%" stopColor="#fde68a" />
                <stop offset="60%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#b45309" />
              </radialGradient>
            </defs>
            <circle cx="36" cy="36" r="28" fill="url(#sunGrad)" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <line
                key={angle}
                x1="36"
                y1="36"
                x2={36 + 38 * Math.cos((angle * Math.PI) / 180)}
                y2={36 + 38 * Math.sin((angle * Math.PI) / 180)}
                stroke="#fbbf24"
                strokeWidth="1.5"
                strokeOpacity="0.5"
              />
            ))}
          </svg>
        </div>
      </div>

      <div
        className="animate-float absolute left-[6%] top-[18%] opacity-70"
        style={{ animationDelay: "1.5s" }}
      >
        <svg width="56" height="56" viewBox="0 0 56 56">
          <defs>
            <radialGradient id="moonGrad" cx="35%" cy="35%">
              <stop offset="0%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#94a3b8" />
            </radialGradient>
          </defs>
          <circle cx="28" cy="28" r="22" fill="url(#moonGrad)" />
          <circle cx="36" cy="22" r="20" fill="var(--color-cosmic-900)" />
          <circle cx="22" cy="32" r="3" fill="#cbd5e1" fillOpacity="0.3" />
          <circle cx="18" cy="24" r="2" fill="#cbd5e1" fillOpacity="0.2" />
        </svg>
      </div>

      <div
        className="animate-float absolute bottom-[20%] left-[12%] opacity-60"
        style={{ animationDelay: "3s" }}
      >
        <svg width="48" height="48" viewBox="0 0 48 48">
          <defs>
            <linearGradient id="jupiterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d4a574" />
              <stop offset="50%" stopColor="#c4956a" />
              <stop offset="100%" stopColor="#8b6914" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r="20" fill="url(#jupiterGrad)" />
          <ellipse cx="24" cy="20" rx="18" ry="4" fill="#b8956a" fillOpacity="0.5" />
          <ellipse cx="24" cy="28" rx="16" ry="3" fill="#a08050" fillOpacity="0.4" />
        </svg>
      </div>

      <div
        className="animate-float absolute bottom-[28%] right-[10%] opacity-65"
        style={{ animationDelay: "2s" }}
      >
        <svg width="80" height="56" viewBox="0 0 80 56">
          <ellipse
            cx="40"
            cy="28"
            rx="36"
            ry="10"
            fill="none"
            stroke="#c9b896"
            strokeWidth="2"
            strokeOpacity="0.6"
            transform="rotate(-15 40 28)"
          />
          <ellipse
            cx="40"
            cy="28"
            rx="28"
            ry="7"
            fill="none"
            stroke="#d4c4a0"
            strokeWidth="1"
            strokeOpacity="0.4"
            transform="rotate(-15 40 28)"
          />
          <defs>
            <radialGradient id="saturnGrad" cx="40%" cy="35%">
              <stop offset="0%" stopColor="#f5e6c8" />
              <stop offset="100%" stopColor="#c4a882" />
            </radialGradient>
          </defs>
          <circle cx="40" cy="28" r="14" fill="url(#saturnGrad)" />
        </svg>
      </div>

      <div
        className="animate-float absolute right-[22%] top-[45%] opacity-50"
        style={{ animationDelay: "4s" }}
      >
        <svg width="32" height="32" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="12" fill="#c1440e" />
          <circle cx="12" cy="12" r="2" fill="#8b2500" fillOpacity="0.4" />
        </svg>
      </div>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.07]">
        <div className="animate-orbit-slow h-[min(90vw,700px)] w-[min(90vw,700px)] rounded-full border border-gold-500/50">
          <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-gold-400" />
        </div>
      </div>
    </div>
  );
}
