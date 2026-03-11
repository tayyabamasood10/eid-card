import { useMemo } from "react";

const NightSky = () => {
  const stars = useMemo(() =>
    Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 70,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 5,
    })), []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Stars */}
      {stars.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full bg-star animate-twinkle"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            "--duration": `${s.duration}s`,
            "--delay": `${s.delay}s`,
          } as React.CSSProperties}
        />
      ))}

      {/* Crescent Moon */}
      <div className="absolute top-8 right-[15%] md:right-[20%] animate-moon-glow">
        <div className="relative w-16 h-16 md:w-24 md:h-24">
          <div className="absolute inset-0 rounded-full bg-moon shadow-[0_0_40px_hsl(45_90%_70%/0.5)]" />
          <div className="absolute top-1 left-3 md:top-1.5 md:left-5 w-12 h-12 md:w-18 md:h-18 rounded-full bg-background" />
        </div>
      </div>

      {/* Mosque Silhouette */}
      <svg
        className="absolute bottom-0 left-0 w-full"
        viewBox="0 0 1200 200"
        preserveAspectRatio="xMidYMax slice"
        style={{ height: "15vh", minHeight: 80 }}
      >
        <defs>
          <linearGradient id="mosqueGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(230 25% 12%)" />
            <stop offset="100%" stopColor="hsl(230 25% 6%)" />
          </linearGradient>
        </defs>
        {/* Main dome */}
        <ellipse cx="600" cy="140" rx="120" ry="80" fill="url(#mosqueGrad)" />
        <rect x="480" y="140" width="240" height="60" fill="url(#mosqueGrad)" />
        {/* Minarets */}
        <rect x="440" y="60" width="16" height="140" fill="url(#mosqueGrad)" />
        <rect x="744" y="60" width="16" height="140" fill="url(#mosqueGrad)" />
        {/* Minaret tops */}
        <polygon points="448,60 440,80 456,80" fill="url(#mosqueGrad)" />
        <polygon points="752,60 744,80 760,80" fill="url(#mosqueGrad)" />
        {/* Crescent on dome */}
        <circle cx="600" cy="58" r="8" fill="hsl(42 80% 55%)" opacity="0.8" />
        <circle cx="603" cy="56" r="6" fill="hsl(230 25% 12%)" />
        {/* Side domes */}
        <ellipse cx="510" cy="140" rx="40" ry="30" fill="url(#mosqueGrad)" />
        <ellipse cx="690" cy="140" rx="40" ry="30" fill="url(#mosqueGrad)" />
        {/* Ground */}
        <rect x="0" y="180" width="1200" height="20" fill="url(#mosqueGrad)" />
        {/* Left buildings */}
        <rect x="100" y="150" width="60" height="50" fill="url(#mosqueGrad)" />
        <rect x="180" y="130" width="50" height="70" fill="url(#mosqueGrad)" />
        <rect x="300" y="145" width="80" height="55" fill="url(#mosqueGrad)" />
        {/* Right buildings */}
        <rect x="820" y="140" width="70" height="60" fill="url(#mosqueGrad)" />
        <rect x="920" y="150" width="50" height="50" fill="url(#mosqueGrad)" />
        <rect x="1020" y="135" width="80" height="65" fill="url(#mosqueGrad)" />
      </svg>
    </div>
  );
};

export default NightSky;
