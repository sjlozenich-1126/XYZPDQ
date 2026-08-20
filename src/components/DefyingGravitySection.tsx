import React, { useState } from 'react';
import { Compass, Zap, Disc, Sparkles, Orbit } from 'lucide-react';
import { PDQ_DATA, MANIFESTO_META } from '../data/manifestoData';

export const DefyingGravitySection: React.FC = () => {
  const [selectedKey, setSelectedKey] = useState<'P' | 'D' | 'Q'>('P');
  const [levitationAltitude, setLevitationAltitude] = useState(65);
  const [torqueForce, setTorqueForce] = useState(82);

  const selectedDim = PDQ_DATA.find(d => d.key === selectedKey) || PDQ_DATA[0];

  return (
    <section id="concepts" className="py-24 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto relative bg-[#000000] text-white">
      
      {/* Chapter Index & Section Title */}
      <div className="mb-16 border-b border-white/10 pb-8 text-left">
        <div className="text-xs font-mono-code uppercase tracking-[0.25em] text-neutral-400 mb-2">
          02 — LEVITATION MECHANICS
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-display font-normal text-white italic tracking-tight">
          Defying Gravity & The PDQ Protocol
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed">
          Movement within and between dimensions is achieved by shifting conscious focus from foreground noise 
          into celestial alignment, resonant width, and dynamic liquid adaptation.
        </p>
      </div>

      {/* 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Left Column: Interactive Levitation Stage (6 Cols) */}
        <div className="lg:col-span-6 void-card rounded-2xl p-6 sm:p-8 text-left">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
            <span className="text-xs font-mono-code uppercase tracking-wider text-neutral-400">
              LEVITATION TORQUE SIMULATOR
            </span>
            <span className="text-xs font-mono-code px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-white">
              P-Torque: {torqueForce}%
            </span>
          </div>

          {/* Interactive Levitation Visual Canvas */}
          <div className="relative h-72 sm:h-80 w-full flex items-center justify-center bg-neutral-950/80 rounded-xl border border-white/5 overflow-hidden perspective-1000">
            <div className="absolute inset-0 bg-void-grid opacity-20" />

            {/* Suspended Monolith Core */}
            <div 
              className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-2xl border border-white/40 bg-white/5 backdrop-blur-md flex flex-col items-center justify-center shadow-2xl transition-all duration-500"
              style={{
                transform: `translateY(-${(levitationAltitude - 50) * 1.5}px) rotate(${torqueForce * 0.4}deg)`,
                boxShadow: '0 0 40px rgba(255, 255, 255, 0.12)'
              }}
            >
              <div className="font-serif-display text-4xl sm:text-5xl font-bold text-white mb-1">
                {selectedKey}
              </div>
              <span className="text-[10px] font-mono-code uppercase text-neutral-400 tracking-wider">
                {selectedDim.title.split(' ')[0]}
              </span>
            </div>

            {/* Orbiting Ground Axis Line */}
            <div className="absolute bottom-6 left-8 right-8 h-[1px] bg-white/20 flex items-center justify-between text-[9px] font-mono-code text-neutral-400">
              <span>PHYSICAL HORIZON</span>
              <span>DEFYING GRAVITY LEVEL: {levitationAltitude}%</span>
            </div>
          </div>

          {/* Levitation Sliders */}
          <div className="space-y-4 pt-6">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono-code">
                <span className="text-neutral-300">Altitude Shift (Vertical Reach)</span>
                <span className="text-white font-bold">{levitationAltitude}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={levitationAltitude}
                onChange={(e) => setLevitationAltitude(Number(e.target.value))}
                className="w-full accent-white cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono-code">
                <span className="text-neutral-300">Torque Defiance (Celestial Alignment)</span>
                <span className="text-white font-bold">{torqueForce}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={torqueForce}
                onChange={(e) => setTorqueForce(Number(e.target.value))}
                className="w-full accent-white cursor-pointer"
              />
            </div>
          </div>

        </div>

        {/* Right Column: P, D, Q Selector & Formulas (6 Cols) */}
        <div className="lg:col-span-6 space-y-4 text-left">
          
          <div className="grid grid-cols-3 gap-2 p-1.5 void-card rounded-2xl">
            {(['P', 'D', 'Q'] as const).map((key) => (
              <button
                key={key}
                onClick={() => setSelectedKey(key)}
                className={`py-3 px-2 rounded-xl text-xs font-mono-code uppercase transition-all ${
                  selectedKey === key ? 'bg-white text-black font-bold' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {key} — {key === 'P' ? 'Altitude' : key === 'D' ? 'Amplitude' : 'Aptitude'}
              </button>
            ))}
          </div>

          <div className="void-card rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="border-b border-white/10 pb-4">
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest">
                DIMENSIONAL VECTOR {selectedDim.key}
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif-display font-semibold text-white mt-1">
                {selectedDim.title}
              </h3>
              <p className="text-xs font-mono-code text-neutral-300 mt-1">
                {selectedDim.concept}
              </p>
            </div>

            <p className="text-sm text-neutral-300 leading-relaxed">
              {selectedDim.description}
            </p>

            <div className="p-3.5 rounded-xl bg-black border border-white/10 font-mono-code text-xs">
              <span className="text-neutral-400 block text-[10px] uppercase mb-1">Mathematical Metric</span>
              <span className="text-white">{selectedDim.formula}</span>
            </div>

            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-wider block mb-2">
                Core Dynamic Properties
              </span>
              <ul className="space-y-2">
                {selectedDim.properties.map((prop, idx) => (
                  <li key={idx} className="text-xs text-neutral-300 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 bg-white" />
                    <span>{prop}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
