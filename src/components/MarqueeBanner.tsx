import React from 'react';

export const MarqueeBanner: React.FC = () => {
  return (
    <div className="w-full bg-[#000000] border-y border-white/10 py-8 sm:py-12 overflow-hidden relative select-none">
      <div className="animate-marquee whitespace-nowrap flex items-center">
        {[1, 2, 3].map((idx) => (
          <div key={idx} className="flex items-center gap-12 sm:gap-20 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif-display text-white tracking-tight">
            <span className="font-light italic text-neutral-300">
              matter when it is conjugated.
            </span>
            <span className="font-normal text-white uppercase">
              We ascend and conquer.
            </span>
            <span className="text-neutral-500 italic font-light">
              — A Manifesto in Motion —
            </span>
            <span className="font-mono-code text-xs sm:text-sm uppercase tracking-[0.3em] text-neutral-400 font-normal px-4 py-1.5 rounded-full border border-white/15">
              «Ø» THE 822 APPLICATE
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
