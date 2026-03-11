import { useState } from "react";
import { motion } from "framer-motion";
import EidCard from "./EidCard";
import Confetti from "./Confetti";
import Fireworks from "./Fireworks";

const Envelope = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    setShowConfetti(true);
    setShowFireworks(true);
  };

  return (
    <div className="relative flex flex-col items-center justify-center">
      <Confetti active={showConfetti} />
      <Fireworks active={showFireworks} />

      {/* Card pops out from envelope */}
      <EidCard visible={isOpen} />

      {/* Envelope */}
      <div className="relative w-[320px] h-[200px] md:w-[380px] md:h-[230px]" style={{ perspective: 800 }}>
        {/* Envelope back */}
        <div className="absolute inset-0 rounded-b-lg bg-envelope shadow-xl" />

        {/* Inner shadow / card peek area */}
        <div className="absolute inset-2 top-4 rounded bg-envelope-inner/50" />

        {/* Left fold */}
        <div
          className="absolute bottom-0 left-0 w-0 h-0"
          style={{
            borderLeft: "160px solid hsl(var(--envelope-dark))",
            borderTop: "115px solid transparent",
            borderBottom: "0",
            borderRight: "0",
          }}
        />
        {/* Right fold */}
        <div
          className="absolute bottom-0 right-0 w-0 h-0"
          style={{
            borderRight: "160px solid hsl(var(--envelope-dark))",
            borderTop: "115px solid transparent",
            borderBottom: "0",
            borderLeft: "0",
          }}
        />

        {/* Adjust for md */}
        <div className="hidden md:block">
          <div
            className="absolute bottom-0 left-0 w-0 h-0"
            style={{
              borderLeft: "190px solid hsl(var(--envelope-dark))",
              borderTop: "130px solid transparent",
            }}
          />
          <div
            className="absolute bottom-0 right-0 w-0 h-0"
            style={{
              borderRight: "190px solid hsl(var(--envelope-dark))",
              borderTop: "130px solid transparent",
            }}
          />
        </div>

        {/* Bottom fold */}
        <div
          className="absolute bottom-0 left-0 right-0"
          style={{
            height: 0,
            borderBottom: "100px solid hsl(var(--envelope))",
            borderLeft: "160px solid transparent",
            borderRight: "160px solid transparent",
          }}
        />

        {/* Flap */}
        <motion.div
          className="absolute top-0 left-0 right-0 z-30"
          style={{ transformOrigin: "top center", transformStyle: "preserve-3d" }}
          animate={{ rotateX: isOpen ? -180 : 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: "160px solid transparent",
              borderRight: "160px solid transparent",
              borderTop: "115px solid hsl(var(--envelope-flap))",
            }}
            className="md:hidden"
          />
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: "190px solid transparent",
              borderRight: "190px solid transparent",
              borderTop: "130px solid hsl(var(--envelope-flap))",
            }}
            className="hidden md:block"
          />
          {/* Seal */}
          {!isOpen && (
            <div className="absolute top-8 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gold/80 flex items-center justify-center shadow-md">
              <span className="text-background text-lg">☪</span>
            </div>
          )}
        </motion.div>
      </div>

      {/* Button */}
      {!isOpen && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          onClick={handleOpen}
          className="mt-8 px-8 py-3 bg-gradient-to-r from-gold to-gold-light rounded-full font-display text-background text-lg tracking-wide shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
        >
          Open Eid Card ✨
        </motion.button>
      )}

      {isOpen && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-8 text-muted-foreground text-sm font-display"
        >
         Click card to read the message
        </motion.p>
      )}
    </div>
  );
};

export default Envelope;
