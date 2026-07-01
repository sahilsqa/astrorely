import { StarfieldBackground } from "./StarfieldBackground";
import { CelestialOrbs } from "./CelestialOrbs";

export function CosmicBackground() {
  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, #1e2a4a 0%, #0c1222 40%, #070b14 100%)",
        }}
        aria-hidden
      />
      <StarfieldBackground />
      <CelestialOrbs />
    </>
  );
}
