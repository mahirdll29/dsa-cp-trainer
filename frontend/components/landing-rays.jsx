"use client";

import ParticleRays from "./particle-rays/ParticleRays";

export function LandingRays() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <ParticleRays
        color="#b34a42"
        particleColor="#dc9288"
        intensity={0.5}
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
        className="opacity-50"
      />
    </div>
  );
}
