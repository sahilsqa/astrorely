import { StarfieldBackground } from "./StarfieldBackground";
import { CelestialOrbs } from "./CelestialOrbs";

export function CosmicBackground() {
  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-[background] duration-300"
        style={{ background: "var(--theme-bg-gradient)" }}
        aria-hidden
      />
      <StarfieldBackground />
      <CelestialOrbs />
    </>
  );
}
