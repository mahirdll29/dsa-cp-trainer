"use client";

import ParticleRays from "./particle-rays/ParticleRays";

export function LandingRays() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden="true">
      <ParticleRays
        color="#a93b34"
        particleColor="#c17870"
        intensity={0.38}
        spread={1.28}
        length={0.92}
        originX={0.72}
        angle={-16}
        rayCount={9}
        particleCount={4200}
        particleSize={0.78}
        speed={0.32}
        sparkle={0.12}
        hoverRadius={0.15}
        rippleStrength={0.16}
        rippleSpeed={0.72}
        intro={false}
        className="opacity-[.34]"
      />
    </div>
  );
}
