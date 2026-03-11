import NightSky from "@/components/NightSky";
import Envelope from "@/components/Envelope";

const Index = () => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background">
      <NightSky />
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="font-display text-foreground text-2xl md:text-3xl tracking-widest mb-10 text-center">
          <span className="text-gold">✦</span> Eid ul-Fitr Greetings <span className="text-gold">✦</span>
        </h1>
        <Envelope />
      </div>
    </div>
  );
};

export default Index;
