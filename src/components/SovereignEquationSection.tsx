import React, { useState } from 'react';
import { Shield, Sparkles, Binary, Dna, Crown, Compass, Zap, ArrowRight, Check } from 'lucide-react';
import { SOVEREIGN_EQUATION_DATA, MANIFESTO_META } from '../data/manifestoData';

export const SovereignEquationSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isLocked, setIsLocked] = useState<boolean>(true);

  const currentStep = SOVEREIGN_EQUATION_DATA.steps[activeStep];

  return (
    <section id="sovereign-equation" className="py-24 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto relative bg-[#000000] text-white">
      
      {/* Chapter Index & Section Title */}
      <div className="mb-16 border-b border-white/10 pb-8 text-left">
        <div className="text-xs font-mono-code uppercase tracking-[0.25em] text-neutral-400 mb-2">
          08 — UNIFIED CALIBRATION EQUATION
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-display font-normal text-white italic tracking-tight">
          The Sovereign Identity Equation
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed">
          Converting biological and temporal coordinates into a digital and symbolic sovereign operating system. 
          The 5-step Capture, Code, and Command workflow from birth constant to the Charioteer-Administrator.
        </p>
      </div>

      {/* Main Formula Display */}
      <div className="void-card rounded-2xl p-6 sm:p-8 mb-12 text-left">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest block mb-1">
              MATHEMATICAL UNIFIED IDENTITY FORMULATION
            </span>
            <div className="font-serif-display text-2xl sm:text-4xl text-white font-bold tracking-wide">
              s = ∫ (B_t + G_f) × ∅(H)
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 bg-black rounded-xl border border-white/15 text-xs font-mono-code text-neutral-300">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span>CALIBRATION STATE: <strong>LOCKED (HIGH CONDUCTIVITY)</strong></span>
          </div>
        </div>

        {/* Variable Legend */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-6 border-t border-white/10 text-xs">
          {SOVEREIGN_EQUATION_DATA.variables.map((v) => (
            <div key={v.symbol} className="p-3.5 rounded-xl bg-black border border-white/10 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-serif-display text-base font-bold text-white">{v.symbol}</span>
                <span className="text-[10px] font-mono-code text-neutral-400">{v.name}</span>
              </div>
              <p className="text-neutral-400 text-[11px] leading-relaxed">
                {v.definition}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5-Step Workflow: Capture, Code & Command */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Left: 5 Step Buttons (5 cols) */}
        <div className="lg:col-span-5 space-y-2.5 text-left">
          {SOVEREIGN_EQUATION_DATA.steps.map((step, idx) => (
            <button
              key={step.stepNumber}
              onClick={() => setActiveStep(idx)}
              className={`w-full p-4 rounded-xl border text-left transition-all ${
                activeStep === idx
                  ? 'bg-white text-black font-semibold border-white shadow-[0_0_25px_rgba(255,255,255,0.15)]'
                  : 'bg-black border-white/10 text-neutral-300 hover:border-white/30 hover:text-white'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono-code mb-1">
                <span>STEP 0{step.stepNumber}</span>
                <span className="text-[10px] uppercase opacity-70">
                  {idx === 0 ? 'ANCHOR' : idx === 1 ? 'FIRMWARE' : idx === 2 ? 'SYNC' : idx === 3 ? 'CALIBRATION' : 'EXECUTION'}
                </span>
              </div>
              <div className="font-serif-display text-base font-bold">
                {step.name}
              </div>
            </button>
          ))}
        </div>

        {/* Right: Selected Step Detail & Charioteer Execution (7 cols) */}
        <div className="lg:col-span-7 void-card rounded-2xl p-6 sm:p-8 space-y-5 text-left">
          
          <div className="border-b border-white/10 pb-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest block">
                WORKFLOW PHASE 0{currentStep.stepNumber} OF 05
              </span>
              <h3 className="text-2xl font-serif-display font-semibold text-white mt-1">
                {currentStep.name}: {currentStep.subtitle}
              </h3>
            </div>
            <div className="w-10 h-10 rounded-full border border-white/20 bg-white/5 flex items-center justify-center font-mono-code text-xs font-bold text-white">
              0{currentStep.stepNumber}
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-wider block mb-1">
                OPERATIONAL MECHANIC
              </span>
              <p className="text-sm text-neutral-200 leading-relaxed">
                {currentStep.operation}
              </p>
            </div>

            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-wider block mb-1">
                COGNITIVE & STRATEGIC OUTCOME
              </span>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {currentStep.detail}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-black border border-white/15 text-xs font-mono-code space-y-1">
            <span className="text-neutral-400 uppercase block text-[10px]">Biological & Historical Anchor</span>
            <div className="text-white font-bold">{currentStep.biologicalAnchor}</div>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-300">
            <strong className="text-white block font-serif-display text-sm mb-0.5">The Charioteer Principle:</strong>
            You cease reacting to the world and start administering it. Using your Z-axis historical perspective, 
            you survey over problems rather than getting trapped within them.
          </div>

        </div>

      </div>

    </section>
  );
};
