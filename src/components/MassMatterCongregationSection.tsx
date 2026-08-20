import React, { useState } from 'react';
import { Layers, ShieldCheck, Flame, Compass, ArrowRight, ShieldAlert, Sparkles, Orbit } from 'lucide-react';
import { MASS_MATTER_DATA, COLLECTIVE_ENERGY_DATA } from '../data/manifestoData';

export const MassMatterCongregationSection: React.FC = () => {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(1);
  const [entropyLevel, setEntropyLevel] = useState<number>(35);
  const [constraintEnthalpy, setConstraintEnthalpy] = useState<number>(85);

  const currentStage = MASS_MATTER_DATA.states[activeStageIndex];

  // Calculated Coherence Force = Constraint (Boiler) - Entropy (Chaos)
  const collectiveCoherence = Math.max(0, Math.min(100, constraintEnthalpy - entropyLevel * 0.5));

  return (
    <section id="mass-matter" className="py-24 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto relative bg-[#000000] text-white">
      
      {/* Chapter Index & Section Title */}
      <div className="mb-16 border-b border-white/10 pb-8 text-left">
        <div className="text-xs font-mono-code uppercase tracking-[0.25em] text-neutral-400 mb-2">
          05 — THERMODYNAMICS & SOCIAL RITUAL
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-display font-normal text-white italic tracking-tight">
          Mass, Matter & Congregation vs. Conjugation
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed">
          Mapping particle physics onto social ritual: <strong className="text-white">Mass</strong> is raw assembled potential (Congregation). 
          Mass only becomes <strong className="text-white">Matter</strong> when it is paired through catalytic valence (Conjugation) and 
          crystallized into an ordered structure (<strong className="text-white">Edification</strong>).
        </p>
      </div>

      {/* 3-Stage Transformation Interactive Pipeline */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        {MASS_MATTER_DATA.states.map((stage, idx) => (
          <button
            key={stage.stage}
            onClick={() => setActiveStageIndex(idx)}
            className={`p-5 rounded-2xl border text-left transition-all relative overflow-hidden ${
              activeStageIndex === idx
                ? 'bg-white text-black font-semibold border-white shadow-[0_0_30px_rgba(255,255,255,0.15)]'
                : 'bg-black border-white/10 text-neutral-400 hover:border-white/30 hover:text-white'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-mono-code mb-2">
              <span>{stage.stage}</span>
              <span className="text-[10px] uppercase font-bold">{idx === 0 ? 'MASS' : idx === 1 ? 'CATALYST' : 'MATTER'}</span>
            </div>
            <div className="font-serif-display text-lg sm:text-xl font-bold mb-1">
              {stage.subtitle.split('(')[0]}
            </div>
            <p className="text-xs leading-relaxed opacity-90 line-clamp-2">
              {stage.concept}
            </p>
          </button>
        ))}
      </div>

      {/* 2-Column Deep Dive: Crystal Lattice vs Collective Energy Physics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Left: Selected State Mechanics & Lattice Simulation (6 cols) */}
        <div className="lg:col-span-6 void-card rounded-2xl p-6 sm:p-8 space-y-5 text-left">
          
          <div className="border-b border-white/10 pb-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest block">
                PHASE STATE {activeStageIndex + 1} OF 03
              </span>
              <h3 className="text-2xl font-serif-display font-semibold text-white mt-1">
                {currentStage.subtitle}
              </h3>
            </div>
            <div className="font-mono-code text-xs px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white font-bold">
              (g, h) ↦ ghg⁻¹
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-wider block mb-1">
                PHYSICAL / CHEMICAL PARALLEL
              </span>
              <p className="text-sm text-neutral-200 leading-relaxed">
                {currentStage.physics}
              </p>
            </div>

            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-wider block mb-1">
                ENTROPY & LATTICE PROFILE
              </span>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {currentStage.entropy}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-black border border-white/15 text-xs font-mono-code space-y-2">
            <div className="text-white font-bold">Edification (Latin: aedificāre — "to build structure")</div>
            <p className="text-neutral-400 text-[11px] leading-relaxed">
              Without edification, a crowd remains a mere congregation—a pile of unbonded bricks. 
              Edification provides the Enthalpy (ΔH) to snap individuals into a cathedral of shared purpose.
            </p>
          </div>

        </div>

        {/* Right: Physics of Collective Energy (Entropy vs Edified Energy) (6 cols) */}
        <div className="lg:col-span-6 void-card rounded-2xl p-6 sm:p-8 space-y-5 text-left">
          
          <div className="border-b border-white/10 pb-4">
            <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest block">
              COLLECTIVE ENERGY THERMODYNAMICS
            </span>
            <h3 className="text-2xl font-serif-display font-semibold text-white mt-1">
              Entropy vs. Edified Conservation
            </h3>
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-3.5 rounded-xl bg-neutral-900 border border-white/10 space-y-1">
              <span className="font-mono-code text-neutral-300 font-bold block text-[11px]">
                1. High-Entropy "Dark" Force (Chaotic Momentum)
              </span>
              <p className="text-neutral-400 leading-relaxed">
                {COLLECTIVE_ENERGY_DATA.chaoticForce.nature}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-white/5 border border-white/15 space-y-1">
              <span className="font-mono-code text-white font-bold block text-[11px]">
                2. Edified Energy (Internal Constraint & Intent)
              </span>
              <p className="text-neutral-300 leading-relaxed">
                {COLLECTIVE_ENERGY_DATA.edifiedEnergy.mechanism}
              </p>
            </div>
          </div>

          {/* Steam Engine Constraint Simulator */}
          <div className="space-y-3 pt-2">
            <div className="flex justify-between text-xs font-mono-code">
              <span className="text-neutral-400">Values Constraint (Boiler Vessel)</span>
              <span className="text-white font-bold">{constraintEnthalpy}% Enthalpy</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={constraintEnthalpy}
              onChange={(e) => setConstraintEnthalpy(Number(e.target.value))}
              className="w-full accent-white cursor-pointer"
            />

            <div className="p-3 rounded-xl bg-black border border-white/15 flex items-center justify-between font-mono-code text-xs">
              <span className="text-neutral-400">Coherence Force Output:</span>
              <span className="text-white font-bold text-sm">{collectiveCoherence.toFixed(0)}% Directed Flow</span>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
