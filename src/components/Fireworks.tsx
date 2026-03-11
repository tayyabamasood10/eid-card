import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  angle: number;
  speed: number;
  size: number;
  delay: number;
}

interface Burst {
  id: number;
  cx: number;
  cy: number;
  particles: Particle[];
}

const COLORS = [
  "hsl(42 80% 55%)",
  "hsl(45 90% 75%)",
  "hsl(210 60% 50%)",
  "hsl(0 75% 55%)",
  "hsl(280 60% 60%)",
  "hsl(160 60% 50%)",
  "hsl(30 80% 60%)",
  "hsl(0 0% 100%)",
];

const Fireworks = ({ active }: { active: boolean }) => {
  const [bursts, setBursts] = useState<Burst[]>([]);

  useEffect(() => {
    if (!active) return;

    const createBurst = (id: number, delay: number) => {
      setTimeout(() => {
        const cx = 15 + Math.random() * 70;
        const cy = 10 + Math.random() * 40;
        const particles: Particle[] = Array.from({ length: 30 }, (_, i) => ({
          id: i,
          x: 0,
          y: 0,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          angle: (i / 30) * 360 + Math.random() * 20,
          speed: 40 + Math.random() * 60,
          size: 2 + Math.random() * 3,
          delay: Math.random() * 0.1,
        }));
        setBursts((prev) => [...prev, { id, cx, cy, particles }]);
      }, delay);
    };

    // Launch multiple bursts over time
    for (let i = 0; i < 6; i++) {
      createBurst(i, i * 500 + Math.random() * 300);
    }

    const timer = setTimeout(() => setBursts([]), 5000);
    return () => clearTimeout(timer);
  }, [active]);

  if (!bursts.length) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="absolute"
          style={{ left: `${burst.cx}%`, top: `${burst.cy}%` }}
        >
          {burst.particles.map((p) => {
            const rad = (p.angle * Math.PI) / 180;
            const tx = Math.cos(rad) * p.speed;
            const ty = Math.sin(rad) * p.speed + 30; // gravity pull
            return (
              <div
                key={p.id}
                className="absolute rounded-full"
                style={{
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color,
                  boxShadow: `0 0 6px ${p.color}, 0 0 12px ${p.color}`,
                  animation: `firework-particle 1.2s ease-out ${p.delay}s forwards`,
                  "--tx": `${tx}px`,
                  "--ty": `${ty}px`,
                } as React.CSSProperties}
              />
            );
          })}
          {/* Central flash */}
          <div
            className="absolute w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background: "radial-gradient(circle, hsl(45 90% 90%), transparent)",
              animation: "firework-flash 0.4s ease-out forwards",
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default Fireworks;
