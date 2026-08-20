import React, { useState, useEffect } from 'react';
import { Wind, Activity, ArrowUp, ArrowDown, Shield, RefreshCw } from 'lucide-react';
import { HOMYNFLEX_DATA } from '../data/manifestoData';

export const HomynflexBreathingSection: React.FC = () => {
  const [breathingPhase, setBreathingPhase] = useState<'exhale' | 'inhale'>('exhale');
  const [partialPressure, setPartialPressure] = useState<number>(78);
  const [temperatureKelvin, setTemperatureKelvin] = useState<number>(298);

  // Auto breathing rhythm
  useEffect(() => {
    const interval = setInterval(() => {
      setBreathingPhase(prev => prev === 'exhale' ? 'inhale' : 'exhale');
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // Chemical potential calculation
  const R = 8.314; // J/(mol*K)
  const muCalculated = (12.4 + (R * temperatureKelvin * Math.log(Math.max(1, partialPressure) / 100)) / 1000).toFixed(2);

  return (
    <section id="homynflex-breathing" className="py-24 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto relative bg-[#000000] text-white">
      
      {/* Chapter Index & Section Title */}
      <div className="mb-16 border-b border-white/10 pb-8 text-left">
        <div className="text-xs font-mono-code uppercase tracking-[0.25em] text-neutral-400 mb-2">
          03 — BIOMECHANICAL SWITCHBOARD
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-display font-normal text-white italic tracking-tight">
          "HOMYNFLEX" — The Geometry of Breath & Dual-Diet
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed">
          The linguistic and biological switchboard mapping the forms of <strong className="text-white">n</strong> (Exhalation Arch / Atmospheric) 
          and <strong className="text-white">u</strong> (Inhalation Vessel / Telluric) across the Earth's crust baseline, united under the 
          logical conjunction <strong className="text-white">^ (AND)</strong>.
        </p>
      </div>

      {/* 2-Column Grid: Visual Switchboard & Chemical Potential */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Left Column: Interactive Arch 'n' and Vessel 'u' Geometry (7 Cols) */}
        <div className="lg:col-span-7 void-card rounded-2xl p-6 sm:p-8 text-left space-y-6">
          
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest block">
                ATMOSPHERIC VS TELLURIC HORIZON
              </span>
              <span className="text-sm font-serif-display text-white font-medium">
                The Arch (n) ∧ The Vessel (u)
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-mono-code flex items-center gap-1.5 ${
                breathingPhase === 'exhale' 
                  ? 'bg-white text-black font-bold' 
                  : 'bg-neutral-900 text-neutral-300 border border-neutral-700'
              }`}>
                <Wind className="w-3.5 h-3.5" />
                {breathingPhase === 'exhale' ? 'Exhale (n) · Above' : 'Inhale (u) · Below'}
              </span>
            </div>
          </div>

          {/* Interactive Vector Canvas */}
          <div className="relative h-72 sm:h-80 w-full bg-black rounded-xl border border-white/10 flex flex-col items-center justify-center overflow-hidden p-6">
            <div className="absolute inset-0 bg-void-grid opacity-20 pointer-events-none" />

            {/* Baseline Horizon Line (Earth's Crust / Semi-Permeable Membrane) */}
            <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 h-[1px] bg-white/40 flex items-center justify-between px-3 text-[9px] font-mono-code text-neutral-400">
              <span className="bg-black px-1.5">ATMOSPHERE (ABOVE BASELINE)</span>
              <span className="bg-black px-1.5 font-bold text-white">EARTH CRUST / MEMBRANE HORIZON</span>
              <span className="bg-black px-1.5">TELLURIC SUBSTRATE (BELOW)</span>
            </div>

            {/* n Vector Arch (Above) */}
            <div 
              className={`absolute top-6 left-1/2 -translate-x-1/2 w-40 sm:w-48 h-24 border-t-2 border-x-2 rounded-t-full flex flex-col items-center justify-center transition-all duration-700 ${
                breathingPhase === 'exhale' 
                  ? 'border-white bg-white/10 shadow-[0_0_30px_rgba(255,255,255,0.2)] scale-105' 
                  : 'border-white/30 bg-transparent scale-95'
              }`}
            >
              <span className="font-serif-display text-3xl font-bold text-white">n</span>
              <span className="text-[10px] font-mono-code text-neutral-300">Exhalation / Nose (Arch)</span>
              <span className="text-[9px] font-mono-code text-neutral-400">Solar Fruits & Oxygen</span>
            </div>

            {/* u Vector Vessel (Below) */}
            <div 
              className={`absolute bottom-6 left-1/2 -translate-x-1/2 w-40 sm:w-48 h-24 border-b-2 border-x-2 rounded-b-full flex flex-col items-center justify-center transition-all duration-700 ${
                breathingPhase === 'inhale' 
                  ? 'border-white bg-white/10 shadow-[0_0_30px_rgba(255,255,255,0.2)] scale-105' 
                  : 'border-white/30 bg-transparent scale-95'
              }`}
            >
              <span className="text-[9px] font-mono-code text-neutral-400">Deep Roots & Minerals</span>
              <span className="text-[10px] font-mono-code text-neutral-300">Inhalation / Mouth (Vessel)</span>
              <span className="font-serif-display text-3xl font-bold text-white">u</span>
            </div>

            {/* Circumflex Logical AND Connector in the Center */}
            <div className="relative z-10 w-10 h-10 rounded-full bg-black border border-white flex items-center justify-center font-mono-code font-bold text-white text-lg shadow-xl">
              ^
            </div>
          </div>

          {/* Quick Toggle Controls */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setBreathingPhase('exhale')}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                breathingPhase === 'exhale'
                  ? 'bg-white text-black font-bold border-white'
                  : 'bg-black border-white/10 text-neutral-300'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono-code mb-1">
                <span>VECTOR [n]</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </div>
              <div className="font-serif-display text-sm font-semibold">Exhalation (The Arch)</div>
              <p className="text-[11px] opacity-80 mt-1">Positive Cationic Pressure</p>
            </button>

            <button
              onClick={() => setBreathingPhase('inhale')}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                breathingPhase === 'inhale'
                  ? 'bg-white text-black font-bold border-white'
                  : 'bg-black border-white/10 text-neutral-300'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono-code mb-1">
                <span>VECTOR [u]</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </div>
              <div className="font-serif-display text-sm font-semibold">Inhalation (The Vessel)</div>
              <p className="text-[11px] opacity-80 mt-1">Anionic Mineral Intake</p>
            </button>
          </div>

        </div>

        {/* Right Column: Circumflex, Logical AND & Henry's Law (5 Cols) */}
        <div className="lg:col-span-5 void-card rounded-2xl p-6 sm:p-8 space-y-5 text-left">
          
          <div className="border-b border-white/10 pb-4">
            <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest block">
              LOGICAL CONJUNCTION & THERMODYNAMICS
            </span>
            <h3 className="text-2xl font-serif-display font-semibold text-white mt-1">
              Life = Breath (n) ∧ Sustenance (u)
            </h3>
          </div>

          <p className="text-sm text-neutral-300 leading-relaxed">
            {HOMYNFLEX_DATA.circumflex.meaning}
          </p>

          <div className="p-4 rounded-xl bg-black border border-white/15 space-y-3 font-mono-code text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-neutral-400 uppercase text-[10px]">HENRY'S LAW CHEMICAL POTENTIAL</span>
              <span className="text-white font-bold">μ_i = μ_i° + RT ln(P_i)</span>
            </div>
            <div className="text-neutral-300">
              Calculated Chemical Potential: <strong className="text-white">{muCalculated} kJ/mol</strong>
            </div>
          </div>

          {/* Interactive Chemical Sliders */}
          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono-code">
                <span className="text-neutral-400">Gas Partial Pressure (P_i)</span>
                <span className="text-white font-bold">{partialPressure} kPa</span>
              </div>
              <input
                type="range"
                min="10"
                max="200"
                value={partialPressure}
                onChange={(e) => setPartialPressure(Number(e.target.value))}
                className="w-full accent-white cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono-code">
                <span className="text-neutral-400">Absolute Temperature (T)</span>
                <span className="text-white font-bold">{temperatureKelvin} K ({temperatureKelvin - 273}°C)</span>
              </div>
              <input
                type="range"
                min="273"
                max="320"
                value={temperatureKelvin}
                onChange={(e) => setTemperatureKelvin(Number(e.target.value))}
                className="w-full accent-white cursor-pointer"
              />
            </div>
          </div>

          {/* Phonetic Lambda Callout */}
          <div className="p-3.5 rounded-xl bg-neutral-900 border border-white/10 text-xs">
            <span className="text-neutral-400 font-mono-code block text-[10px] uppercase mb-1">
              Phonetic Λ (The Open Cup)
            </span>
            <p className="text-neutral-300 text-[11px] leading-relaxed">
              The short "u" sound in "cup" (Λ) represents the open mouth aperture required for telluric intake, 
              originating deep in the throat, contrasting with the nasal, skyward resonant "n".
            </p>
          </div>

        </div>

      </div>

    </section>
  );
};
