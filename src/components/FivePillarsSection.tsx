import React, { useState } from 'react';
import { Shield, Sparkles, Compass } from 'lucide-react';
import { PILLARS_DATA, MANIFESTO_META } from '../data/manifestoData';

export const FivePillarsSection: React.FC = () => {
  const [selectedPillarId, setSelectedPillarId] = useState<number>(1);

  const currentPillar = PILLARS_DATA.find(p => p.id === selectedPillarId) || PILLARS_DATA[0];

  return (
    <section id="matrix" className="py-24 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto relative bg-[#000000] text-white">
      
      {/* Chapter Index & Section Title */}
      <div className="mb-16 border-b border-white/10 pb-8 text-left">
        <div className="text-xs font-mono-code uppercase tracking-[0.25em] text-neutral-400 mb-2">
          06 — PENTAGONAL MATRIX
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-display font-normal text-white italic tracking-tight">
          The 5 Pillars of Sovereign Execution
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed">
          The pentagonal sovereignty matrix: Formation, Identification, Coordination, Utilization, and Edification.
        </p>
      </div>

      {/* Grid: 5 Pillars List & Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Left: 5 Pillars Buttons (5 cols) */}
        <div className="lg:col-span-5 space-y-2.5 text-left">
          {PILLARS_DATA.map((pillar) => (
            <button
              key={pillar.id}
              onClick={() => setSelectedPillarId(pillar.id)}
              className={`w-full p-4 rounded-xl border text-left transition-all ${
                selectedPillarId === pillar.id
                  ? 'bg-white text-black font-bold border-white'
                  : 'bg-black border-white/10 text-neutral-300 hover:border-white/30'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono-code mb-1">
                <span>PILLAR 0{pillar.id}</span>
                <span className="text-[10px] uppercase opacity-70">{pillar.lineage.split(' ')[0]}</span>
              </div>
              <div className="font-serif-display text-base sm:text-lg font-semibold">
                {pillar.name} — {pillar.principle}
              </div>
            </button>
          ))}
        </div>

        {/* Right: Selected Pillar Deep Dive (7 cols) */}
        <div className="lg:col-span-7 void-card rounded-2xl p-6 sm:p-8 space-y-5 text-left">
          <div className="border-b border-white/10 pb-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest">
                PILLAR 0{currentPillar.id} · {currentPillar.lineage}
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif-display font-semibold text-white mt-1">
                {currentPillar.name}: {currentPillar.principle}
              </h3>
              <p className="text-xs font-mono-code italic text-neutral-400 mt-1">
                "{currentPillar.latinMotto}"
              </p>
            </div>
            <div className="w-12 h-12 rounded-full border border-white/20 bg-white/5 flex items-center justify-center font-mono-code text-sm font-bold text-white">
              0{currentPillar.id}
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-wider block mb-1">
                EXECUTIVE ACTION
              </span>
              <p className="text-sm text-neutral-200 leading-relaxed">
                {currentPillar.action}
              </p>
            </div>

            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-wider block mb-1">
                SOVEREIGN SIGNIFICANCE
              </span>
              <p className="text-sm text-neutral-200 leading-relaxed">
                {currentPillar.significance}
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-black border border-white/10 text-xs font-mono-code text-neutral-300">
            <strong>RESONANT HARMONIC:</strong> {currentPillar.frequency}
          </div>
        </div>

      </div>

    </section>
  );
};
