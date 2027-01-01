"use client";

import ParticleRays from "./particle-rays/ParticleRays";

export function LandingRays() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <ParticleRays
        color="#c44a3f"
        particleColor="#e28a78"
        intensity={0.44}
        spread={1.12}
        length={1.02}
        originX={0.5}
        angle={0}
        rayCount={9}
        particleCount={8000}
        particleSize={0.72}
        speed={0.24}
        sparkle={0.12}
        hoverRadius={0.15}
        rippleStrength={0.16}
        rippleSpeed={0.72}
        intro={false}
        className="opacity-45"
      />
    </div>
  );
}
