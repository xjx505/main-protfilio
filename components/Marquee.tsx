
import React from 'react';

const Sparkle = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
  </svg>
);

const MarqueeContent = ({ colorClass = "text-dark" }: { colorClass?: string }) => (
  <div className={`flex items-center gap-6 md:gap-12 ${colorClass} select-none pr-6 md:pr-12`}>
    <span className="font-display font-black text-2xl md:text-6xl tracking-tighter">
      ARTIST
    </span>
    <Sparkle className={`w-6 h-6 md:w-12 md:h-12 ${colorClass}`} />
    <span className="font-display font-black text-2xl md:text-6xl tracking-tighter">
      PROGRAMMER
    </span>
    <Sparkle className={`w-6 h-6 md:w-12 md:h-12 ${colorClass}`} />
    <span className="font-display font-black text-2xl md:text-6xl tracking-tighter">
      STUDENT
    </span>
    <Sparkle className={`w-6 h-6 md:w-12 md:h-12 ${colorClass}`} />
    <span className="font-display font-black text-2xl md:text-6xl tracking-tighter">
      RESEARCHER
    </span>
    <Sparkle className={`w-6 h-6 md:w-12 md:h-12 ${colorClass}`} />
    <span className="font-display font-black text-2xl md:text-6xl tracking-tighter">
      BUILDER
    </span>
    <Sparkle className={`w-6 h-6 md:w-12 md:h-12 ${colorClass}`} />
  </div>
);

const Marquee: React.FC = () => {
  return (
    // Reduced height from h-48/h-96 to h-32/h-64 to move straps up
    <div className="relative w-full z-20 overflow-hidden bg-black flex justify-center items-center h-32 md:h-64">
      
      {/* Stripe 1: Tilted one way, moving Left. Orange background, dark text. */}
      <div className="absolute top-1/2 left-1/2 w-[120%] -translate-x-1/2 -translate-y-1/2 rotate-6 bg-accent py-3 md:py-5 border-y-2 border-white/20 shadow-[0_0_50px_rgba(197,148,1,0.3)]">
        <div className="flex animate-marquee whitespace-nowrap">
           <MarqueeContent colorClass="text-dark" />
           <MarqueeContent colorClass="text-dark" />
           <MarqueeContent colorClass="text-dark" />
           <MarqueeContent colorClass="text-dark" />
        </div>
      </div>

      {/* Stripe 2: Tilted other way, moving Right (Reverse). Black background, orange text. Opaque to cover stripe 1 legibly. */}
      <div className="absolute top-1/2 left-1/2 w-[120%] -translate-x-1/2 -translate-y-1/2 -rotate-6 bg-black py-3 md:py-5 border-y-2 border-white/20">
         <div className="flex animate-marquee-reverse whitespace-nowrap">
           <MarqueeContent colorClass="text-accent" />
           <MarqueeContent colorClass="text-accent" />
           <MarqueeContent colorClass="text-accent" />
           <MarqueeContent colorClass="text-accent" />
        </div>
      </div>

    </div>
  );
};

export default Marquee;
