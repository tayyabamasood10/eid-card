import { useState } from "react";
import { motion } from "framer-motion";

const EidCard = ({ visible }: { visible: boolean }) => {
  const [flipped, setFlipped] = useState(false);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ y: 0, opacity: 0 }}
      animate={{ y: -260, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
      className="absolute z-20 cursor-pointer"
      style={{ perspective: 1200 }}
      onClick={() => setFlipped(!flipped)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        className="relative w-[280px] h-[380px] md:w-[320px] md:h-[420px]"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 rounded-xl overflow-hidden shadow-2xl"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Islamic blue background with pattern */}
          <div className="absolute inset-0 bg-islamic-blue">
            {/* Geometric pattern overlay */}
            <svg className="absolute inset-0 w-full h-full opacity-15" viewBox="0 0 100 100">
              {Array.from({ length: 5 }, (_, row) =>
                Array.from({ length: 4 }, (_, col) => (
                  <g key={`${row}-${col}`} transform={`translate(${col * 25 + 5}, ${row * 22 + 5})`}>
                    <polygon points="10,0 20,6 20,17 10,22 0,17 0,6" fill="none" stroke="hsl(42 80% 55%)" strokeWidth="0.5" />
                    <polygon points="10,4 16,7 16,15 10,18 4,15 4,7" fill="none" stroke="hsl(42 80% 55%)" strokeWidth="0.3" />
                  </g>
                ))
              )}
            </svg>
          </div>

          {/* Gold border frame */}
          <div className="absolute inset-3 border-2 border-gold/40 rounded-lg" />
          <div className="absolute inset-4 border border-gold/20 rounded-lg" />

          {/* Lanterns */}
          <div className="absolute top-4 left-8 animate-lantern-sway">
            <Lantern />
          </div>
          <div className="absolute top-4 right-8 animate-lantern-sway" style={{ animationDelay: "0.5s" }}>
            <Lantern />
          </div>

          {/* Gold stars */}
          {[
            { top: 60, left: 20 }, { top: 80, left: 50 }, { top: 55, right: 25 },
            { top: 100, left: 30 }, { top: 110, right: 35 },
          ].map((pos, i) => (
            <div
              key={i}
              className="absolute text-gold animate-twinkle"
              style={{ ...pos, "--delay": `${i * 0.7}s`, "--duration": `${2 + i * 0.5}s` } as any}
            >
              ✦
            </div>
          ))}

          {/* Main text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
            <p className="font-arabic text-gold text-5xl md:text-6xl mb-3 drop-shadow-lg" dir="rtl">
              عيد مبارك
            </p>
            <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent my-3" />
            <p className="font-display text-gold-light text-xl md:text-2xl tracking-widest">
              Eid Mubarak
            </p>
          </div>

          {/* Bottom crescent */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-30">
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 rounded-full bg-gold" />
              <div className="absolute top-0.5 left-2 w-8 h-8 rounded-full bg-islamic-blue" />
            </div>
          </div>

          {/* Paper texture overlay */}
          <div className="absolute inset-0 opacity-5 mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Click hint */}
          <p className="absolute bottom-2 left-1/2 -translate-x-1/2 text-gold/40 text-xs font-display">
            Tap to open
          </p>
        </div>

        {/* Back (inside message) */}
        <div
          className="absolute inset-0 rounded-xl overflow-hidden shadow-2xl bg-gradient-to-b from-[hsl(30_30%_92%)] to-[hsl(30_25%_87%)]"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          {/* Subtle pattern */}
          <div className="absolute inset-3 border border-gold/20 rounded-lg" />

          <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
            <p className="font-arabic text-islamic-blue text-3xl mb-4" dir="rtl">بسم الله الرحمن الرحيم</p>
            <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mb-5" />
            <p className="font-display text-islamic-blue text-lg md:text-xl leading-relaxed mb-4">
              May this holy occasion bring
              peace, joy & warmth to your heart.
              Wishing you and your family
              a blessed & beautiful Eid
              filled with love & togetherness. 🌟
            </p>
            <p className="text-islamic-blue/70 text-sm md:text-base leading-relaxed">
              Eid Mubarak! Wishing you a day filled with laughter and joy.🌙
            </p>
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mt-5 mb-3" />
            <p className="font-arabic text-gold text-xl">عید مبارک</p>
          </div>

          <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

const Lantern = () => (
  <svg width="28" height="50" viewBox="0 0 28 50">
    <line x1="14" y1="0" x2="14" y2="10" stroke="hsl(42 80% 55%)" strokeWidth="1" />
    <rect x="10" y="8" width="8" height="4" rx="1" fill="hsl(42 70% 45%)" />
    <path d="M6,12 Q6,8 14,8 Q22,8 22,12 L22,38 Q22,46 14,46 Q6,46 6,38 Z" fill="hsl(42 80% 55%)" opacity="0.6" />
    <path d="M8,12 Q8,10 14,10 Q20,10 20,12 L20,36 Q20,44 14,44 Q8,44 8,36 Z" fill="hsl(42 85% 70%)" opacity="0.4" />
    <ellipse cx="14" cy="28" rx="3" ry="5" fill="hsl(45 90% 80%)" opacity="0.6" />
  </svg>
);

export default EidCard;
