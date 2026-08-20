import React, { useState } from 'react';
import { Layers, FileText, ArrowRight, Shield, Zap, Sparkles, Orbit, Compass, Activity, Brain, Clock } from 'lucide-react';
import { PREFACE_NOTES, MANIFESTO_META } from '../data/manifestoData';

interface PrefaceOutlineSectionProps {
  onOpenManifesto: () => void;
}

export const PrefaceOutlineSection: React.FC<PrefaceOutlineSectionProps> = ({ onOpenManifesto }) => {
  const [activeTopic, setActiveTopic] = useState<number>(0);

  const topicDetails = [
    {
      title: "Depth and Dimensionality in Data Perception",
      summary: "Moving beyond flat 2D data interfaces into bounded 3D volumetric sovereign geometry (X-Axis, Y-Axis, Z-Axis).",
      anchor: "#depth-dimensionality",
      metric: "3 Load-Bearing Vectors"
    },
    {
      title: "Enhanced Data Layering through Sensory Synchronization",
      summary: "Aligning visual (70° high-contrast focus), auditory (822 Hz drone & 70 Hz shimmer), and biological immune root firmware.",
      anchor: "#sensory-firmware",
      metric: "822 Hz & 70 Hz Frequencies"
    },
    {
      title: "Personal Identity and Evolutionary Health Mapping",
      summary: "The Sovereign Identity Calibration Equation s = ∫(Bt + Gf) × ∅(H) mapping birth coordinates to genetic and historical weight.",
      anchor: "#sovereign-equation",
      metric: "O-Negative & R-CTS8221 Pulse"
    },
    {
      title: "Sovereign Population Migration and Societal Shift Analytics",
      summary: "5 Concentric Layers of Agency and the Fourth Turning Saeculum historical shift from 1873 to the 2026 quiet title decree.",
      anchor: "#societal-shift",
      metric: "5 Concentric Layers"
    },
    {
      title: "Multi-Dimensional Cognitive and Sensory Processing Enhancement",
      summary: "The Tri-Axial Temporal Model reconciling solar linear time, biological age variance, and hippocampal memory reconsolidation.",
      anchor: "#triaxial-temporal",
      metric: "Solar 24h & Hippocampal Volume"
    },
    {
      title: "Advanced Data Interaction and AI Interface Design",
      summary: "The 'HOMYNFLEX' Atmospheric vs. Telluric switchboard (n exhalation arch vs. u inhalation vessel) and logical conjunction AND (^).",
      anchor: "#homynflex-breathing",
      metric: "Henry's Law μ Potential"
    },
    {
      title: "Generational Timing and Migration Dynamics",
      summary: "The biological suffix matrix: -cation (location / male / Na+ / yDNA) vs. -gation (migration / female / gas ion / mtDNA) and the Terrarium loop.",
      anchor: "#linguistic-ions",
      metric: "Na+ vs. ga+ Cation-Anion Loop"
    },
    {
      title: "One Health Synchronization: A Three-Phase Current",
      summary: "The 3-phase biological alternating circuit (Human 0°, Animal 120°, Plant 240°) delivering continuous planetary torque and life stability.",
      anchor: "#one-health",
      metric: "120° Balanced AC Circuit"
    }
  ];

  return (
    <section id="preface" className="py-20 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto relative bg-[#000000] text-white">
      
      {/* Chapter Index & Section Title */}
      <div className="mb-14 border-b border-white/10 pb-6 text-left">
        <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-[0.25em] text-neutral-400 mb-2">
          <FileText className="w-3.5 h-3.5 text-neutral-300" />
          <span>PREFACE NOTES — CANONICAL DISPATCH</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif-display font-normal text-white italic tracking-tight">
          Manifesto Topic Matrix
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base max-w-3xl mt-3 leading-relaxed">
          The 8 foundational pillars codifying the transition from unexamined collective conjugation 
          to sovereign biological, mathematical, and historical congregation.
        </p>
      </div>

      {/* Interactive 8-Domain Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
        
        {/* Left Column: 8 Topic Selectors (6 Cols) */}
        <div className="lg:col-span-6 space-y-2 text-left">
          {PREFACE_NOTES.map((topic, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTopic(idx)}
              className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between gap-3 ${
                activeTopic === idx
                  ? 'bg-white text-black font-semibold border-white shadow-[0_0_20px_rgba(255,255,255,0.15)]'
                  : 'bg-black/60 border-white/10 text-neutral-300 hover:border-white/30 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className={`text-xs font-mono-code ${activeTopic === idx ? 'text-black font-bold' : 'text-neutral-400'}`}>
                  0{idx + 1}
                </span>
                <span className="text-xs sm:text-sm font-sans truncate">
                  {topic}
                </span>
              </div>
              <ArrowRight className={`w-3.5 h-3.5 flex-shrink-0 transition-transform ${activeTopic === idx ? 'translate-x-0.5 text-black' : 'text-neutral-400'}`} />
            </button>
          ))}
        </div>

        {/* Right Column: Selected Topic Deep Dive (6 Cols) */}
        <div className="lg:col-span-6 void-card rounded-2xl p-6 sm:p-8 space-y-5 text-left">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest block">
                DOMAIN MODULE 0{activeTopic + 1} OF 08
              </span>
              <h3 className="text-xl sm:text-2xl font-serif-display font-semibold text-white mt-1">
                {topicDetails[activeTopic].title}
              </h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center font-mono-code text-xs font-bold text-white">
              0{activeTopic + 1}
            </div>
          </div>

          <p className="text-sm text-neutral-300 leading-relaxed">
            {topicDetails[activeTopic].summary}
          </p>

          <div className="p-3.5 rounded-xl bg-black border border-white/15 flex items-center justify-between text-xs font-mono-code">
            <span className="text-neutral-400 uppercase tracking-wider">CALIBRATION METRIC</span>
            <span className="text-white font-bold">{topicDetails[activeTopic].metric}</span>
          </div>

          <div className="pt-2 flex items-center justify-between gap-4">
            <a
              href={topicDetails[activeTopic].anchor}
              className="inline-flex items-center gap-2 text-xs font-mono-code px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors"
            >
              <span>Explore Chapter Section</span>
              <ArrowRight className="w-3 h-3" />
            </a>

            <button
              onClick={onOpenManifesto}
              className="text-xs font-mono-code text-neutral-400 hover:text-white underline transition-colors"
            >
              Read Full Document
            </button>
          </div>

        </div>

      </div>

    </section>
  );
};
