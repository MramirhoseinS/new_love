"use client";

import { useEffect, useState } from "react";
import { flowersAll } from "./qq";


type Particle = {
  id: string;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rotate: number;
  emoji: any;
};

export default function FlowerBurst({
  x,
  y,
  trigger,
}: {
  x: number;
  y: number;
  trigger: number;
}) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (!trigger) return;

    const id = crypto.randomUUID();

    const burst = Array.from({ length: 28 }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / 28;
      const speed = 120 + Math.random() * 100;

      return {
        id: `${id}-${i}`,
        x,
        y,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed,
        rotate: Math.random() * 720 - 360,
        emoji: flowersAll[Math.floor(Math.random() * flowersAll.length)],
      };
    });

    setParticles((prev) => [...prev, ...burst]);

    const timeout = setTimeout(() => {
      setParticles((prev) =>
        prev.filter((p) => !p.id.startsWith(id))
      );
    }, 1800);

    return () => clearTimeout(timeout);
  }, [trigger, x, y]);

  return (
    <>
      {particles.map((p) => {
        const Flower = p.emoji;
        return <span
          key={p.id}
          className="flower-particle"
          style={
            {
              left: p.x,
              top: p.y,
              "--dx": `${p.dx}px`,
              "--dy": `${p.dy}px`,
              "--rotate": `${p.rotate}deg`,
            } as React.CSSProperties
          }
        >
          <Flower/>  
        </span>
      })}
    </>
  );
}