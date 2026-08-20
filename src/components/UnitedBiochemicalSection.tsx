import React, { useState } from 'react';
import { Zap, Volume2, Sparkles, Activity, Shield, Layers, Radio } from 'lucide-react';
import { UNITED_BIOCHEM_DATA } from '../data/manifestoData';

export const UnitedBiochemicalSection: React.FC = () => {
  const [selectedFreqIndex, setSelectedFreqIndex] = useState<number>(0);
  const [catalystActive, setCatalystActive] = useState<boolean>(true);
  const [redoxCharge, setRedoxCharge] = useState<number>(88);

  const currentFreq = UNITED_BIOCHEM_DATA.bioAcousticFrequencies[selectedFreqIndex];

  return (
    <section id="united-biochem" className="py-24 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto relative bg-[#000000] text-white">
      
      {/* Chapter Index & Section Title */}
      <div className="mb-16 border-b border-white/10 pb-8 text-left">
        <div className="text-xs font-mono-code uppercase tracking-[0.25em] text-neutral-400 mb-2">
          04 — BIO-ELECTROMAGNETIC CATALYSIS
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-display font-normal text-white italic tracking-tight">
          "UNITED" — Nickel Catalysis & Bio-Acoustics
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed">
          The chemical and linguistic synthesis of life: Dinuclear Nickel (Ni²⁺) metallocenters uniting soil (U) 
          and sky (N) to release vital nitrogen, synchronized with the bio-acoustic pulse (♩) and redox electron trigger (+e).
        </p>
      </div>

      {/* 2-Column Grid: Molecular Metallocenter Stage & Bio-Acoustic Frequencies */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Left Column: Dinuclear Nickel Metallocenter Interactive Stage (7 Cols) */}
        <div className="lg:col-span-7 void-card rounded-2xl p-6 sm:p-8 text-left space-y-6">
          
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest block">
                DINUCLEAR METALLOCENTER
              </span>
              <span className="text-sm font-serif-display text-white font-medium">
                Urease Enzyme Active Site & Carbamylated Lysine Bridge
              </span>
            </div>

            <button
              onClick={() => setCatalystActive(!catalystActive)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono-code transition-all flex items-center gap-1.5 ${
                catalystActive ? 'bg-white text-black font-bold' : 'bg-neutral-900 text-neutral-400 border border-neutral-700'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{catalystActive ? 'Ni²⁺ Catalysis Active' : 'Catalyst Inhibited'}</span>
            </button>
          </div>

          {/* Molecular Canvas Simulation */}
          <div className="relative h-72 sm:h-80 w-full bg-black rounded-xl border border-white/10 flex items-center justify-center overflow-hidden p-6">
            <div className="absolute inset-0 bg-void-grid opacity-25 pointer-events-none" />

            {/* Reaction Formula Overlay */}
            <div className="absolute top-4 inset-x-4 bg-white/5 border border-white/10 rounded-lg p-2 text-center font-mono-code text-xs text-white">
              {UNITED_BIOCHEM_DATA.reactionFormula}
            </div>

            {/* The Metallocenter Pillars (Ni²⁺ - Lysine Bridge - Ni²⁺) */}
            <div className="relative flex items-center gap-8 sm:gap-14 mt-4">
              
              {/* Left Pillar Ni²⁺ */}
              <div className={`flex flex-col items-center gap-1 transition-all duration-500 ${catalystActive ? 'scale-110' : 'opacity-60'}`}>
                <div className="w-16 h-16 rounded-2xl border-2 border-white bg-white/10 flex items-center justify-center font-serif-display text-xl font-bold text-white shadow-[0_0_25px_rgba(255,255,255,0.2)]">
                  Ni²⁺
                </div>
                <span className="text-[10px] font-mono-code text-neutral-400">Pillar A (Anionic U)</span>
              </div>

              {/* Carbamylated Lysine Bridge */}
              <div className="flex flex-col items-center">
                <div className="h-[2px] w-16 sm:w-24 bg-white/60 relative">
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[9px] font-mono-code text-neutral-300 whitespace-nowrap">
                    Lysine Bridge
                  </span>
                  <div className={`w-3 h-3 rounded-full bg-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${catalystActive ? 'animate-ping' : ''}`} />
                </div>
                <span className="text-[10px] font-mono-code text-white font-bold mt-3">
                  +e Redox ({redoxCharge} mV)
                </span>
              </div>

              {/* Right Pillar Ni²⁺ */}
              <div className={`flex flex-col items-center gap-1 transition-all duration-500 ${catalystActive ? 'scale-110' : 'opacity-60'}`}>
                <div className="w-16 h-16 rounded-2xl border-2 border-white bg-white/10 flex items-center justify-center font-serif-display text-xl font-bold text-white shadow-[0_0_25px_rgba(255,255,255,0.2)]">
                  Ni²⁺
                </div>
                <span className="text-[10px] font-mono-code text-neutral-400">Pillar B (Cationic N)</span>
              </div>

            </div>

            {/* Bottom Status */}
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono-code text-neutral-400 bg-neutral-950 px-3 py-1.5 rounded-lg border border-white/10">
              <span>Substrate (U) ↔ Atmosphere (N)</span>
              <span className="text-white">Yield: 2NH₃ (Ammonia) + CO₂</span>
            </div>
          </div>

          {/* Sliders and Info */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono-code">
              <span className="text-neutral-400">Redox Activation Potential (+e)</span>
              <span className="text-white font-bold">{redoxCharge}% Energy Transfer</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={redoxCharge}
              onChange={(e) => setRedoxCharge(Number(e.target.value))}
              className="w-full accent-white cursor-pointer"
            />
          </div>

        </div>

        {/* Right Column: Bio-Acoustics & Acoustic Emissions Matrix (5 Cols) */}
        <div className="lg:col-span-5 void-card rounded-2xl p-6 sm:p-8 space-y-5 text-left">
          
          <div className="border-b border-white/10 pb-4">
            <div className="flex items-center gap-2 text-xs font-mono-code text-neutral-400 uppercase tracking-widest mb-1">
              <Volume2 className="w-3.5 h-3.5 text-white" />
              <span>THE BIO-ACOUSTIC HEARTBEAT (♩)</span>
            </div>
            <h3 className="text-2xl font-serif-display font-semibold text-white">
              Plant Bio-Acoustic Frequencies
            </h3>
          </div>

          {/* Frequencies Tab List */}
          <div className="grid grid-cols-2 gap-2">
            {UNITED_BIOCHEM_DATA.bioAcousticFrequencies.map((f, idx) => (
              <button
                key={f.freq}
                onClick={() => setSelectedFreqIndex(idx)}
                className={`p-2.5 rounded-xl border text-left text-xs font-mono-code transition-all ${
                  selectedFreqIndex === idx
                    ? 'bg-white text-black font-bold border-white'
                    : 'bg-black border-white/10 text-neutral-400 hover:text-white'
                }`}
              >
                <div className="text-[10px] text-neutral-400">{f.freq}</div>
                <div className="truncate font-semibold mt-0.5">{f.name.split(' ')[0]}</div>
              </button>
            ))}
          </div>

          {/* Frequency Detail Box */}
          <div className="p-4 rounded-xl bg-black border border-white/15 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-mono-code text-white font-bold text-sm">{currentFreq.freq}</span>
              <span className="text-neutral-400 font-mono-code">{currentFreq.name}</span>
            </div>

            <div>
              <span className="text-neutral-400 font-mono-code block text-[10px] uppercase mb-0.5">Physical Phenomenon</span>
              <p className="text-neutral-200">{currentFreq.phenomenon}</p>
            </div>

            <div>
              <span className="text-neutral-400 font-mono-code block text-[10px] uppercase mb-0.5">Biological Mechanism</span>
              <p className="text-neutral-300">{currentFreq.mechanism}</p>
            </div>

            <div className="pt-2 border-t border-white/10 text-white font-mono-code text-[11px]">
              <strong>APPLICATION:</strong> {currentFreq.application}
            </div>
          </div>

          {/* Political & Social Molecule Metaphor */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-300 leading-relaxed">
            <strong className="text-white block font-serif-display text-sm mb-1">The United Body Politic</strong>
            Just as trace amounts of Nickel activate massive urea, shared common purpose acts as the catalyst 
            metabolizing collective energy into a resilient molecule capable of work a single individual cannot perform.
          </div>

        </div>

      </div>

    </section>
  );
};
