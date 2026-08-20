import React, { useState } from 'react';
import { Clock, Brain, RefreshCw, Sun, Activity, Database, Shield, Zap } from 'lucide-react';
import { TRI_AXIAL_MODEL_DATA, MEMORY_TYPES } from '../data/manifestoData';

export const TriAxialTemporalSection: React.FC = () => {
  const [selectedAxis, setSelectedAxis] = useState<'X' | 'Y' | 'Z'>('Z');
  const [selectedMemoryIndex, setSelectedMemoryIndex] = useState<number>(0);
  const [solarHour, setSolarHour] = useState<number>(14);
  const [biologicalAge, setBiologicalAge] = useState<number>(38);
  const [noveltyFactor, setNoveltyFactor] = useState<number>(75);

  const currentAxisData = TRI_AXIAL_MODEL_DATA.find(a => a.axis === selectedAxis) || TRI_AXIAL_MODEL_DATA[2];
  const currentMemory = MEMORY_TYPES[selectedMemoryIndex];

  // Calculate subjective time speed: less novelty = time feels faster
  const perceivedTimeVelocity = Math.max(1, 100 - noveltyFactor * 0.85);

  return (
    <section id="triaxial-temporal" className="py-24 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto relative bg-[#000000] text-white">
      
      {/* Chapter Index & Section Title */}
      <div className="mb-16 border-b border-white/10 pb-8 text-left">
        <div className="text-xs font-mono-code uppercase tracking-[0.25em] text-neutral-400 mb-2">
          02 — TEMPORAL & COGNITIVE SYNTHESIS
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-display font-normal text-white italic tracking-tight">
          Time, Age & The Tri-Axial Model
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed">
          Time does not factor in age: it returns identically each 24-hour solar cycle. 
          Age is a specialized memory delivery service distributing "doses of memory" tried on for size, 
          reconciled across the horizontal solar stage (X), biological accumulation (Y), and memory synthesis depth (Z).
        </p>
      </div>

      {/* 2-Column Grid: Tri-Axial Visual Stage & Model Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Left Column: Interactive Tri-Axial Visual Canvas (7 Cols) */}
        <div className="lg:col-span-7 void-card rounded-2xl p-6 sm:p-8 text-left space-y-6">
          
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest block">
                TRI-AXIAL TEMPORAL STAGE
              </span>
              <span className="text-sm font-serif-display text-white font-medium">
                X (Solar Stage) · Y (Biological Age) · Z (Memory Volume)
              </span>
            </div>

            <div className="flex items-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-xl">
              {(['X', 'Y', 'Z'] as const).map((ax) => (
                <button
                  key={ax}
                  onClick={() => setSelectedAxis(ax)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono-code transition-all ${
                    selectedAxis === ax
                      ? 'bg-white text-black font-bold'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {ax}-Axis
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Tri-Axial Coordinate Canvas Graphic */}
          <div className="relative h-72 sm:h-80 w-full bg-neutral-950/90 rounded-xl border border-white/10 overflow-hidden flex items-center justify-center perspective-1000 p-4">
            <div className="absolute inset-0 bg-void-grid opacity-25 pointer-events-none" />

            {/* Interactive Vector Coordinate Box */}
            <div 
              className="relative w-48 h-48 sm:w-56 sm:h-56 preserve-3d transition-transform duration-700"
              style={{
                transform: selectedAxis === 'X' 
                  ? 'rotateX(0deg) rotateY(0deg)' 
                  : selectedAxis === 'Y' 
                  ? 'rotateX(-60deg) rotateY(15deg)' 
                  : 'rotateX(-25deg) rotateY(45deg)'
              }}
            >
              {/* X Axis Plane (Solar Day) */}
              <div 
                className={`absolute inset-0 border-2 rounded-xl flex flex-col justify-between p-3 transition-all ${
                  selectedAxis === 'X' ? 'border-white bg-white/15 shadow-[0_0_30px_rgba(255,255,255,0.2)]' : 'border-dashed border-neutral-700 bg-neutral-900/30'
                }`}
                style={{ transform: 'translateZ(0px)' }}
              >
                <div className="flex justify-between items-center text-[10px] font-mono-code">
                  <span className="text-white font-bold">X: SOLAR 24H HORIZON</span>
                  <span>{solarHour}:00 HRS</span>
                </div>
                <div className="text-center font-mono-code text-[11px] text-neutral-300">
                  {solarHour < 12 ? 'Phase 1: Solar Dawn / Inflow' : 'Phase 2: Dusk / Consolidation'}
                </div>
              </div>

              {/* Y Axis Plane (Biological Age) */}
              <div 
                className={`absolute inset-0 border-2 rounded-xl flex flex-col justify-between p-3 transition-all ${
                  selectedAxis === 'Y' ? 'border-white bg-white/15 shadow-[0_0_30px_rgba(255,255,255,0.2)]' : 'border-dashed border-neutral-700 bg-neutral-900/30'
                }`}
                style={{ transform: 'rotateY(90deg) translateZ(0px)' }}
              >
                <div className="flex justify-between items-center text-[10px] font-mono-code">
                  <span className="text-white font-bold">Y: BIOLOGICAL AGE</span>
                  <span>AGE {biologicalAge} YRS</span>
                </div>
                <div className="text-center font-mono-code text-[11px] text-neutral-300">
                  Vertical Accumulation Vector
                </div>
              </div>

              {/* Z Axis Plane (Memory Depth Volume) */}
              <div 
                className={`absolute inset-0 border-2 rounded-xl flex flex-col justify-between p-3 transition-all ${
                  selectedAxis === 'Z' ? 'border-white bg-white/15 shadow-[0_0_30px_rgba(255,255,255,0.2)]' : 'border-dashed border-neutral-700 bg-neutral-900/30'
                }`}
                style={{ transform: 'rotateX(90deg) translateZ(0px)' }}
              >
                <div className="flex justify-between items-center text-[10px] font-mono-code">
                  <span className="text-white font-bold">Z: RECONSOLIDATION DEPTH</span>
                  <span>DOSES OF MEMORY</span>
                </div>
                <div className="text-center font-mono-code text-[11px] text-neutral-300">
                  Old Memory ↔ 24H New Data
                </div>
              </div>
            </div>

            {/* Coordinate Overlay */}
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono-code text-neutral-400 bg-black/80 px-3 py-1.5 rounded-lg border border-white/10">
              <span>X: Solar Cycle ({solarHour}h)</span>
              <span>Y: Bio-Age ({biologicalAge}y)</span>
              <span>Z: Reconsolidation Active</span>
            </div>
          </div>

          {/* Interactive Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono-code">
                <span className="text-neutral-400">Solar Hour (X)</span>
                <span className="text-white font-bold">{solarHour}:00</span>
              </div>
              <input
                type="range"
                min="0"
                max="23"
                value={solarHour}
                onChange={(e) => setSolarHour(Number(e.target.value))}
                className="w-full accent-white cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono-code">
                <span className="text-neutral-400">Biological Age (Y)</span>
                <span className="text-white font-bold">{biologicalAge} yrs</span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                value={biologicalAge}
                onChange={(e) => setBiologicalAge(Number(e.target.value))}
                className="w-full accent-white cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono-code">
                <span className="text-neutral-400">Novelty / Challenge</span>
                <span className="text-white font-bold">{noveltyFactor}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={noveltyFactor}
                onChange={(e) => setNoveltyFactor(Number(e.target.value))}
                className="w-full accent-white cursor-pointer"
              />
            </div>
          </div>

        </div>

        {/* Right Column: Axis Deep Dive & Reconsolidation Mechanics (5 Cols) */}
        <div className="lg:col-span-5 void-card rounded-2xl p-6 sm:p-8 space-y-5 text-left">
          
          <div className="border-b border-white/10 pb-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest">
                THE {currentAxisData.axis}-AXIS SPECIFICATION
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-white font-mono-code text-xs font-bold">
                {currentAxisData.functionType}
              </span>
            </div>
            <h3 className="text-2xl font-serif-display font-semibold text-white mt-1">
              {currentAxisData.name}
            </h3>
            <p className="text-xs font-mono-code text-neutral-400 mt-1">
              {currentAxisData.cycle}
            </p>
          </div>

          <p className="text-sm text-neutral-300 leading-relaxed">
            {currentAxisData.description}
          </p>

          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-black border border-white/10 text-xs font-mono-code">
              <span className="text-neutral-400 uppercase block text-[10px] mb-1">Biological Relation</span>
              <span className="text-neutral-200">{currentAxisData.biologicalRelation}</span>
            </div>

            <div className="p-3.5 rounded-xl bg-neutral-900 border border-white/10 text-xs font-mono-code">
              <span className="text-neutral-400 uppercase block text-[10px] mb-1">Reconsolidation Role</span>
              <span className="text-white">{currentAxisData.reconsolidationRole}</span>
            </div>
          </div>

          {/* Time Perception Callout */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/15 text-xs">
            <div className="flex items-center justify-between mb-1 font-mono-code">
              <span className="text-neutral-300 font-bold">Time Perception Heuristic:</span>
              <span className="text-white font-mono-code">Velocity: {perceivedTimeVelocity.toFixed(0)}x</span>
            </div>
            <p className="text-neutral-400 text-[11px] leading-relaxed">
              Introducing novelty and challenge slows perceived time passing by stimulating hippocampal neurogenesis 
              and generating rich contextual memory anchors.
            </p>
          </div>

        </div>

      </div>

      {/* Memory Types & Hippocampal Neurogenesis Matrix */}
      <div className="void-card rounded-2xl p-6 sm:p-8 text-left">
        
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 mb-6">
          <div>
            <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest block">
              COGNITIVE FIRMWARE MATRIX
            </span>
            <h3 className="text-xl sm:text-2xl font-serif-display font-semibold text-white mt-0.5">
              Memory Systems Across the Lifespan
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {MEMORY_TYPES.map((mem, idx) => (
              <button
                key={mem.type}
                onClick={() => setSelectedMemoryIndex(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono-code transition-all ${
                  selectedMemoryIndex === idx
                    ? 'bg-white text-black font-bold'
                    : 'bg-black border border-white/10 text-neutral-400 hover:text-white'
                }`}
              >
                {mem.type.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
          
          <div className="md:col-span-1 p-4 rounded-xl bg-black border border-white/10 space-y-2">
            <span className="text-[10px] font-mono-code text-neutral-400 uppercase tracking-wider block">
              SYSTEM PROFILE
            </span>
            <div className="font-serif-display text-lg font-bold text-white">
              {currentMemory.type}
            </div>
            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono-code font-bold ${
              currentMemory.resilience === 'Resilient' 
                ? 'bg-white/20 text-white border border-white/30'
                : currentMemory.resilience === 'Preserved'
                ? 'bg-neutral-800 text-neutral-200 border border-neutral-600'
                : 'bg-neutral-900 text-neutral-400 border border-neutral-700'
            }`}>
              {currentMemory.resilience}
            </span>
          </div>

          <div className="md:col-span-2 space-y-3">
            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-wider block mb-1">
                FUNCTIONAL DEFINITION
              </span>
              <p className="text-sm text-neutral-200 leading-relaxed">
                {currentMemory.definition}
              </p>
            </div>

            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-wider block mb-1">
                AGING & TIME IMPACT
              </span>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {currentMemory.agingImpact}
              </p>
            </div>
          </div>

          <div className="md:col-span-1 p-4 rounded-xl bg-neutral-900/80 border border-white/10 space-y-1.5 text-xs font-mono-code">
            <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">
              NEURAL REGION
            </span>
            <div className="text-white font-bold">
              {currentMemory.brainRegion}
            </div>
            <p className="text-[10px] text-neutral-400 mt-2">
              Hippocampal synaptic plasticity controls consolidation and retrieval labilization.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
};
