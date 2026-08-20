import React, { useState } from 'react';
import { CheckCircle, AlertTriangle, Cpu, ShieldAlert, Layers } from 'lucide-react';
import { AXES_DATA } from '../data/manifestoData';

export const DepthDimensionalitySection: React.FC = () => {
  const [activeAxis, setActiveAxis] = useState<'x' | 'y' | 'z'>('z');
  const [xAxisActive, setXAxisActive] = useState(true);
  const [yAxisActive, setYAxisActive] = useState(true);
  const [zAxisActive, setZAxisActive] = useState(true);

  // Coherence Calculator State
  const [baseSignal, setBaseSignal] = useState(94);
  const [contradictionPenalty, setContradictionPenalty] = useState(12);
  const [overloadPenalty, setOverloadPenalty] = useState(18);

  const calculateCoherence = () => {
    return Math.max(0, Math.min(100, baseSignal - (contradictionPenalty + overloadPenalty)));
  };

  const coherenceScore = calculateCoherence();

  const activeAxesCount = (xAxisActive ? 1 : 0) + (yAxisActive ? 1 : 0) + (zAxisActive ? 1 : 0);
  const is3DHealthy = activeAxesCount === 3;
  const is2DCollapsed = activeAxesCount <= 2;

  const currentAxisObj = AXES_DATA.find(a => a.id === activeAxis) || AXES_DATA[2];

  return (
    <section id="depth-dimensionality" className="py-24 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto relative bg-[#000000] text-white">
      
      {/* Chapter Index & Section Title */}
      <div className="mb-16 border-b border-white/10 pb-8 text-left">
        <div className="text-xs font-mono-code uppercase tracking-[0.25em] text-neutral-400 mb-2">
          01 — WORKING NOTES
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-display font-normal text-white italic tracking-tight">
          Chapters of the Truth
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed">
          Depth and Dimensionality in Data Perception. Justice and sovereignty are not flat, 
          linear events (A to B), but a bounded, three-dimensional physical volume requiring three distinct load-bearing vectors.
        </p>
      </div>

      {/* Main 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Left Column: Interactive 3D Cube & Dimensionality Simulator (7 Cols) */}
        <div className="lg:col-span-7 void-card rounded-2xl p-6 sm:p-8 relative overflow-hidden">
          
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10 mb-6">
            <div>
              <span className="text-[11px] font-mono-code text-neutral-400 uppercase tracking-widest block">
                GEOMETRIC INTEGRITY
              </span>
              <div className="flex items-center gap-2 mt-1">
                {is3DHealthy ? (
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold font-mono-code">
                    <CheckCircle className="w-3.5 h-3.5 text-white" />
                    3D Coherent Sovereign Volume
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-700 text-neutral-300 text-xs font-bold font-mono-code animate-pulse">
                    <AlertTriangle className="w-3.5 h-3.5 text-neutral-400" />
                    2D Flattened Surface
                  </span>
                )}
                <span className="text-xs font-mono-code text-neutral-400">
                  ({activeAxesCount}/3 Vectors Active)
                </span>
              </div>
            </div>

            <button
              onClick={() => { setXAxisActive(true); setYAxisActive(true); setZAxisActive(true); }}
              className="text-xs font-mono-code px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-neutral-300 hover:text-white hover:bg-white/15 transition-colors"
            >
              Restore 3D Integrity
            </button>
          </div>

          {/* 3D Wireframe Container */}
          <div className="relative h-72 sm:h-80 w-full flex items-center justify-center perspective-1000 my-4 bg-neutral-950/80 rounded-xl border border-white/5 overflow-hidden">
            <div className="absolute inset-0 bg-void-grid opacity-30 pointer-events-none" />

            <div 
              className="relative w-44 h-44 sm:w-52 sm:h-52 preserve-3d transition-all duration-700"
              style={{
                transform: is3DHealthy
                  ? 'rotateX(-24deg) rotateY(38deg)'
                  : 'rotateX(75deg) rotateY(0deg) scaleY(0.12) translateY(80px)',
              }}
            >
              {/* X Axis */}
              <div 
                className={`absolute inset-0 border-2 rounded-xl transition-all duration-500 ${xAxisActive ? 'border-white bg-white/10 shadow-[0_0_25px_rgba(255,255,255,0.15)]' : 'border-dashed border-neutral-700 bg-neutral-900/40'}`}
                style={{ transform: 'translateZ(26px)' }}
              >
                <div className="absolute top-2 left-2 text-[10px] font-mono-code text-white font-bold">
                  {xAxisActive ? 'X: Adversarial Width' : 'X: DEFENSE NULLIFIED'}
                </div>
              </div>

              {/* Y Axis */}
              <div 
                className={`absolute inset-0 border-2 rounded-xl transition-all duration-500 ${yAxisActive ? 'border-neutral-400 bg-neutral-400/10 shadow-[0_0_25px_rgba(255,255,255,0.1)]' : 'border-dashed border-neutral-700 bg-neutral-900/40'}`}
                style={{ transform: 'rotateY(90deg) translateZ(26px)' }}
              >
                <div className="absolute top-2 left-2 text-[10px] font-mono-code text-neutral-300 font-bold">
                  {yAxisActive ? 'Y: Temporal Lineage' : 'Y: TIMELINE COLLAPSED'}
                </div>
              </div>

              {/* Z Axis */}
              <div 
                className={`absolute inset-0 border-2 rounded-xl transition-all duration-500 ${zAxisActive ? 'border-neutral-200 bg-neutral-200/15 shadow-[0_0_35px_rgba(255,255,255,0.2)]' : 'border-dashed border-neutral-700 bg-neutral-900/40'}`}
                style={{ transform: 'rotateX(90deg) translateZ(26px)' }}
              >
                <div className="absolute top-2 left-2 text-[10px] font-mono-code text-white font-bold">
                  {zAxisActive ? 'Z: Evidential Proof' : 'Z: EVIDENCE Bypassed'}
                </div>
              </div>
            </div>

            {is2DCollapsed && (
              <div className="absolute bottom-4 left-4 right-4 bg-black/90 border border-white/20 rounded-xl p-3 text-left backdrop-blur-md">
                <div className="flex items-center gap-2 text-white font-mono-code text-xs font-bold mb-0.5">
                  <ShieldAlert className="w-4 h-4 text-neutral-300" />
                  <span>DIMENSIONAL COLLAPSE WARNING</span>
                </div>
                <p className="text-xs text-neutral-400">
                  {!zAxisActive
                    ? 'Z-Axis removed: Substantive evidence bypassed (e.g. competency evaluation used instead of evidentiary review). Result: Show Trial.'
                    : !xAxisActive
                    ? 'X-Axis removed: Equal defense stripped. Result: Administrative detention.'
                    : 'Y-Axis removed: Historical context & due process duration erased.'}
                </p>
              </div>
            )}
          </div>

          {/* Toggle buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
            <button
              onClick={() => { setXAxisActive(!xAxisActive); setActiveAxis('x'); }}
              className={`p-3 rounded-xl border text-left transition-all ${xAxisActive ? 'bg-white/10 border-white/30 text-white' : 'bg-black border-white/10 text-neutral-400'}`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-mono-code font-bold text-white">X-AXIS</span>
                <span className={`w-2 h-2 rounded-full ${xAxisActive ? 'bg-white' : 'bg-neutral-700'}`} />
              </div>
              <p className="text-xs font-medium text-neutral-200">Adversarial Vector</p>
              <span className="text-[10px] font-mono-code text-neutral-400">
                {xAxisActive ? 'Defense Active' : 'Defense Nullified'}
              </span>
            </button>

            <button
              onClick={() => { setYAxisActive(!yAxisActive); setActiveAxis('y'); }}
              className={`p-3 rounded-xl border text-left transition-all ${yAxisActive ? 'bg-white/10 border-white/30 text-white' : 'bg-black border-white/10 text-neutral-400'}`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-mono-code font-bold text-white">Y-AXIS</span>
                <span className={`w-2 h-2 rounded-full ${yAxisActive ? 'bg-white' : 'bg-neutral-700'}`} />
              </div>
              <p className="text-xs font-medium text-neutral-200">Temporal Lineage</p>
              <span className="text-[10px] font-mono-code text-neutral-400">
                {yAxisActive ? 'Precedent Active' : 'Lineage Erased'}
              </span>
            </button>

            <button
              onClick={() => { setZAxisActive(!zAxisActive); setActiveAxis('z'); }}
              className={`p-3 rounded-xl border text-left transition-all ${zAxisActive ? 'bg-white/10 border-white/30 text-white' : 'bg-black border-white/10 text-neutral-400'}`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-mono-code font-bold text-white">Z-AXIS</span>
                <span className={`w-2 h-2 rounded-full ${zAxisActive ? 'bg-white' : 'bg-neutral-700'}`} />
              </div>
              <p className="text-xs font-medium text-neutral-200">Evidential Proof</p>
              <span className="text-[10px] font-mono-code text-neutral-400">
                {zAxisActive ? 'Substance Active' : 'Evidence Bypassed'}
              </span>
            </button>
          </div>

        </div>

        {/* Right Column: Selected Axis Deep Dive (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="flex items-center gap-2 p-1.5 void-card rounded-2xl">
            {AXES_DATA.map((axis) => (
              <button
                key={axis.id}
                onClick={() => setActiveAxis(axis.id)}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-mono-code font-bold transition-all ${activeAxis === axis.id ? 'bg-white text-black font-bold' : 'text-neutral-400 hover:text-white'}`}
              >
                {axis.symbol}-Axis
              </button>
            ))}
          </div>

          <div className="void-card rounded-2xl p-6 sm:p-7 space-y-4 text-left">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-xs font-mono-code text-neutral-400">
                  {currentAxisObj.vectorType}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif-display font-semibold text-white mt-0.5">
                  {currentAxisObj.name}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center font-serif-display text-2xl font-bold text-white">
                {currentAxisObj.symbol}
              </div>
            </div>

            <p className="text-sm text-neutral-300 leading-relaxed">
              {currentAxisObj.description}
            </p>

            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-wider block mb-2">
                Operational Protocols
              </span>
              <ul className="space-y-2">
                {currentAxisObj.mechanics.map((item, idx) => (
                  <li key={idx} className="text-xs text-neutral-300 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 bg-white" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-white/10 grid grid-cols-1 gap-2.5 text-xs">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                <span className="text-neutral-400 font-mono-code block text-[10px] uppercase">Historical Anchor</span>
                <span className="text-white font-medium">{currentAxisObj.historicalAnchor}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-neutral-900 border border-white/10">
                <span className="text-neutral-400 font-mono-code block text-[10px] uppercase">If Axis Is Removed</span>
                <span className="text-neutral-300">{currentAxisObj.lossConsequence}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Coherence Heuristic Calculator */}
      <div className="void-card rounded-2xl p-6 sm:p-8 text-left">
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300 text-xs font-mono-code mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>MATHEMATICAL HEURISTIC OF TRUTH</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-serif-display font-semibold text-white">
            The Coherence Compliance Model
          </h3>
          <p className="text-sm text-neutral-400 mt-2">
            Real compliance is not a static checkbox. It is an active mathematical heuristic 
            measuring how institutions absorb external chaos or deviate into systemic distortion.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-black border border-white/15 font-mono-code text-center mb-8 flex flex-col sm:flex-row items-center justify-around gap-4">
          <div className="text-left">
            <span className="text-[11px] text-neutral-400 block uppercase tracking-wider">Formula</span>
            <span className="text-sm sm:text-base text-white font-medium">
              Coherence = Base Signal − (Contradiction Penalty + Overload Penalty)
            </span>
          </div>
          <div className="px-5 py-2.5 rounded-full bg-white text-black font-mono-code text-lg font-bold">
            Score: {coherenceScore.toFixed(0)} / 100
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono-code">
              <span className="text-neutral-300">Base Signal (Substantive Facts)</span>
              <span className="text-white font-bold">{baseSignal}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={baseSignal}
              onChange={(e) => setBaseSignal(Number(e.target.value))}
              className="w-full accent-white cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono-code">
              <span className="text-neutral-300">Contradiction Penalty</span>
              <span className="text-neutral-400 font-bold">-{contradictionPenalty}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              value={contradictionPenalty}
              onChange={(e) => setContradictionPenalty(Number(e.target.value))}
              className="w-full accent-neutral-400 cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono-code">
              <span className="text-neutral-300">Overload Penalty</span>
              <span className="text-neutral-400 font-bold">-{overloadPenalty}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              value={overloadPenalty}
              onChange={(e) => setOverloadPenalty(Number(e.target.value))}
              className="w-full accent-neutral-400 cursor-pointer"
            />
          </div>
        </div>
      </div>

    </section>
  );
};
