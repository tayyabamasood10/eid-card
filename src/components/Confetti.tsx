import { useEffect, useState } from "react";

interface ConfettiPiece {
  id: number;
  left: number;
  color: string;
  delay: number;
  duration: number;
  size: number;
  shape: "circle" | "square" | "star";
}

const COLORS = [
  "hsl(42 80% 55%)",
  "hsl(45 85% 70%)",
  "hsl(210 60% 45%)",
  "hsl(210 55% 55%)",
  "hsl(0 0% 100%)",
  "hsl(30 70% 60%)",
  "hsl(160 50% 50%)",
];

const Confetti = ({ active }: { active: boolean }) => {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (active) {
      const newPieces = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        delay: Math.random() * 0.5,
        duration: Math.random() * 2 + 2,
        size: Math.random() * 8 + 4,
        shape: (["circle", "square", "star"] as const)[Math.floor(Math.random() * 3)],
      }));
      setPieces(newPieces);
      const timer = setTimeout(() => setPieces([]), 4000);
      return () => clearTimeout(timer);
    }
  }, [active]);

  if (!pieces.length) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="absolute top-0"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.shape !== "star" ? p.color : "transparent",
            borderRadius: p.shape === "circle" ? "50%" : "2px",
            animation: `float-up ${p.duration}s ease-out ${p.delay}s forwards reverse`,
            ...(p.shape === "star" ? {
              clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
              backgroundColor: p.color,
            } : {}),
          }}
        />
      ))}
    </div>
  );
};

export default Confetti;
