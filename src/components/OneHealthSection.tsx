import React, { useState, useEffect, useRef } from 'react';
import { Activity, AlertOctagon, CheckCircle2 } from 'lucide-react';
import { ONE_HEALTH_PHASES } from '../data/manifestoData';

export const OneHealthSection: React.FC = () => {
  const [selectedPhase, setSelectedPhase] = useState<number>(1);
  const [phaseDisrupted, setPhaseDisrupted] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Live 3-Phase AC Waveform Canvas Simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrame: number;
    let step = 0;

    const renderWave = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const midY = height / 2;
      const amp = height * 0.32;

      // Draw grid line
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.stroke();

      const phaseColors = ['#FFFFFF', '#CBD5E1', '#71717A'];
      const phaseOffsets = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];

      phaseOffsets.forEach((offset, idx) => {
        ctx.beginPath();
        ctx.strokeStyle = phaseColors[idx];
        ctx.lineWidth = selectedPhase === idx + 1 ? 2.5 : 1.2;

        for (let x = 0; x < width; x++) {
          const freq = (x / width) * 4 * Math.PI + step;
          let y = midY + Math.sin(freq + offset) * amp;

          if (phaseDisrupted && idx === 1) {
            y += Math.sin(freq * 3) * (amp * 0.45);
          }

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      step += 0.035;
      animationFrame = requestAnimationFrame(renderWave);
    };

    renderWave();

    return () => cancelAnimationFrame(animationFrame);
  }, [selectedPhase, phaseDisrupted]);

  const currentPhase = ONE_HEALTH_PHASES.find(p => p.phase === selectedPhase) || ONE_HEALTH_PHASES[0];

  return (
    <section className="py-24 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto relative bg-[#000000] text-white">
      
      {/* Chapter Index & Section Title */}
      <div className="mb-16 border-b border-white/10 pb-8 text-left">
        <div className="text-xs font-mono-code uppercase tracking-[0.25em] text-neutral-400 mb-2">
          04 — THREE-PHASE BIOLOGICAL CURRENT
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-display font-normal text-white italic tracking-tight">
          One Health Synchronization
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed">
          The biological three-phase alternating current: Human (0° Lead Signal), Animal (120° Buffer), 
          and Plant (240° Grounding). When synchronized, planetary torque is continuous.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Left: Waveform simulation (7 cols) */}
        <div className="lg:col-span-7 void-card rounded-2xl p-6 sm:p-8 text-left">
          
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10 mb-6">
            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest block">
                THREE-PHASE WAVE OSCILLOSCOPE
              </span>
              <span className="text-sm font-serif-display text-white font-medium">
                120° Balanced Sinusoidal Circuit
              </span>
            </div>

            <button
              onClick={() => setPhaseDisrupted(!phaseDisrupted)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono-code transition-all ${
                phaseDisrupted ? 'bg-neutral-800 text-white border border-neutral-600' : 'bg-white/10 border border-white/20 text-white hover:bg-white/20'
              }`}
            >
              {phaseDisrupted ? 'Phase Fault Active (Reset)' : 'Simulate Zoonotic Disruption'}
            </button>
          </div>

          {/* Canvas Waveform Stage */}
          <div className="relative h-60 w-full bg-black rounded-xl border border-white/10 p-2 overflow-hidden mb-6 flex items-center justify-center">
            <canvas ref={canvasRef} width={600} height={240} className="w-full h-full" />
          </div>

          {/* Phase 1, 2, 3 Selector tabs */}
          <div className="grid grid-cols-3 gap-3">
            {ONE_HEALTH_PHASES.map((phase) => (
              <button
                key={phase.phase}
                onClick={() => setSelectedPhase(phase.phase)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedPhase === phase.phase ? 'bg-white/15 border-white text-white' : 'bg-black border-white/10 text-neutral-400 hover:text-white'
                }`}
              >
                <div className="flex justify-between text-[11px] font-mono-code mb-1">
                  <span>PHASE {phase.phase}</span>
                  <span>{phase.phaseAngle}°</span>
                </div>
                <div className="text-xs font-medium text-white truncate">
                  {phase.name.split(' ')[0]}
                </div>
              </button>
            ))}
          </div>

        </div>

        {/* Right: Selected Phase detail (5 cols) */}
        <div className="lg:col-span-5 void-card rounded-2xl p-6 sm:p-8 space-y-4 text-left">
          
          <div className="border-b border-white/10 pb-4">
            <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest">
              PHASE {currentPhase.phase} — {currentPhase.phaseAngle}° OFFSET
            </span>
            <h3 className="text-2xl font-serif-display font-semibold text-white mt-1">
              {currentPhase.name}
            </h3>
            <p className="text-xs font-mono-code text-neutral-300 mt-1">
              Carrier Ion: {currentPhase.ionCarrier}
            </p>
          </div>

          <p className="text-sm text-neutral-300 leading-relaxed">
            {currentPhase.description}
          </p>

          <div className="p-3.5 rounded-xl bg-black border border-white/10 text-xs font-mono-code space-y-1.5">
            <div><strong>METAPHOR:</strong> {currentPhase.metaphor}</div>
            <div><strong>SYSTEMIC ROLE:</strong> {currentPhase.balanceRole}</div>
          </div>

          <div className="p-3 rounded-xl bg-neutral-900 border border-white/10 text-xs text-neutral-300">
            <span className="text-neutral-400 font-mono-code block text-[10px] uppercase mb-1">
              If Phase Is Cut / Degraded
            </span>
            {currentPhase.disruptionEffect}
          </div>

        </div>

      </div>

    </section>
  );
};
