import React, { useState } from 'react';
import { Compass, Globe, Anchor, Shield, Layers, Wind, Activity } from 'lucide-react';
import { LINGUISTIC_ION_DATA } from '../data/manifestoData';

export const LinguisticIonSection: React.FC = () => {
  const [selectedSuffixIndex, setSelectedSuffixIndex] = useState<number>(0);
  const [selectedAngle, setSelectedAngle] = useState<number>(70);

  const currentSuffix = LINGUISTIC_ION_DATA.suffixes[selectedSuffixIndex];

  // Trigonometric unit circle coordinates
  const rad = (selectedAngle * Math.PI) / 180;
  const cosVal = Math.cos(rad).toFixed(3);
  const sinVal = Math.sin(rad).toFixed(3);

  return (
    <section id="linguistic-ions" className="py-24 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto relative bg-[#000000] text-white">
      
      {/* Chapter Index & Section Title */}
      <div className="mb-16 border-b border-white/10 pb-8 text-left">
        <div className="text-xs font-mono-code uppercase tracking-[0.25em] text-neutral-400 mb-2">
          06 — IONIC LINGUISTICS & TERRARIUM CYCLES
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-display font-normal text-white italic tracking-tight">
          The Nat-ion, Relo-cation & The Suffix Matrix
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed">
          Decoding biological nomenclature: <strong className="text-white">-cation</strong> (Na⁺/Ca²⁺ location & yDNA) vs. 
          <strong className="text-white">-gation</strong> (gas ion migration & mtDNA), unified by the sovereign operator 
          <strong className="text-white">-ian</strong> within the Terrarium, Aquarium, and Olarium cycle.
        </p>
      </div>

      {/* 2-Column Grid: Suffix Polarity & Terrarium / Trigonometry Loop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Left Column: Suffix Polarity Matrix (6 Cols) */}
        <div className="lg:col-span-6 void-card rounded-2xl p-6 sm:p-8 space-y-6 text-left">
          
          <div className="border-b border-white/10 pb-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest block">
                IONIC NOMENCLATURE
              </span>
              <h3 className="text-xl sm:text-2xl font-serif-display font-semibold text-white mt-1">
                The -cation vs. -gation Polarity
              </h3>
            </div>
          </div>

          {/* Suffix Selectors */}
          <div className="flex gap-2">
            {LINGUISTIC_ION_DATA.suffixes.map((s, idx) => (
              <button
                key={s.suffix}
                onClick={() => setSelectedSuffixIndex(idx)}
                className={`flex-1 p-3 rounded-xl border text-center text-xs font-mono-code transition-all ${
                  selectedSuffixIndex === idx
                    ? 'bg-white text-black font-bold border-white'
                    : 'bg-black border-white/10 text-neutral-400 hover:text-white'
                }`}
              >
                {s.suffix.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Suffix Detail View */}
          <div className="p-4 rounded-xl bg-black border border-white/15 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-mono-code text-white font-bold text-sm">{currentSuffix.suffix}</span>
              <span className="text-neutral-400 font-mono-code text-[11px]">{currentSuffix.nature}</span>
            </div>

            <div>
              <span className="text-neutral-400 font-mono-code block text-[10px] uppercase mb-0.5">Electrolyte / Biological Role</span>
              <p className="text-neutral-200 leading-relaxed">{currentSuffix.definition}</p>
            </div>

            <div className="pt-2 border-t border-white/10">
              <span className="text-neutral-400 font-mono-code block text-[10px] uppercase mb-0.5">Societal & Sovereign Function</span>
              <p className="text-white font-medium leading-relaxed">{currentSuffix.role}</p>
            </div>
          </div>

          {/* Joint Compound & HOPE Formula */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs font-mono-code space-y-2">
            <div className="text-neutral-300 font-bold">20/45/90 Set Joint Compound Matrix:</div>
            <p className="text-[11px] text-neutral-400 leading-relaxed">
              Attapulgite clay: <strong className="text-white">(Mg, Al)₂Si₄O₁₀·4</strong> combined with cellulosic paper fibers. 
              Harvesting Obligate Perennial Evergreens (HOPE) along the 45th parallel to anchor atmospheric and telluric soil integrity.
            </p>
          </div>

        </div>

        {/* Right Column: Terrarium Ecological Cycle & Trigonometric 70° Alignment (6 Cols) */}
        <div className="lg:col-span-6 void-card rounded-2xl p-6 sm:p-8 space-y-6 text-left">
          
          <div className="border-b border-white/10 pb-4">
            <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest block">
              ECOLOGICAL & TRIGONOMETRIC ALIGNMENT
            </span>
            <h3 className="text-xl sm:text-2xl font-serif-display font-semibold text-white mt-1">
              Terrarium Cycle & Unit Circle
            </h3>
          </div>

          {/* Terrarium / Aquarium / Olarium Narrative */}
          <div className="p-4 rounded-xl bg-black border border-white/15 text-xs text-neutral-300 leading-relaxed space-y-2">
            <span className="text-white font-bold block font-serif-display text-sm">
              The Aquarium ↔ Olarium Life Cycle
            </span>
            <p className="text-[11px] text-neutral-400">
              {LINGUISTIC_ION_DATA.ecologicalLoop}
            </p>
          </div>

          {/* Trigonometric SOH CAH TOA & 70° Angle Aperture */}
          <div className="p-4 rounded-xl bg-neutral-900 border border-white/10 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono-code">
              <span className="text-neutral-300">Aperture Angle: θ = {selectedAngle}°</span>
              <span className="text-white font-bold">cos(θ) = {cosVal} | sin(θ) = {sinVal}</span>
            </div>

            <input
              type="range"
              min="0"
              max="90"
              value={selectedAngle}
              onChange={(e) => setSelectedAngle(Number(e.target.value))}
              className="w-full accent-white cursor-pointer"
            />

            <div className="flex justify-between text-[10px] font-mono-code text-neutral-400 pt-1">
              <span>0° (Ground Horizon)</span>
              <span className="text-white font-bold">70° (The "Aha" Calibration Angle)</span>
              <span>90° (Zenith / Vertical)</span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-300">
            <strong className="text-white block font-mono-code text-[11px] mb-0.5">SOH CAH TOA Harmonic Anchor:</strong>
            At 70°, the aperture suppresses distracting foreground noise while expanding deep background vision, 
            allowing the sovereign node to steer reality without cognitive fatigue.
          </div>

        </div>

      </div>

    </section>
  );
};
