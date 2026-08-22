export function ServiceIcon({ type }: { type: string }) {
  const symbols: Record<string, string> = {
    career: "♄",
    alignment: "♃",
    marriage: "♀",
    healing: "☽",
    diagnostic: "☿",
    gemstone: "◆",
    health: "☽",
    general: "☉",
  };

  return (
    <span className="font-display text-4xl text-gold-400/90" aria-hidden>
      {symbols[type] || "✦"}
    </span>
  );
}
