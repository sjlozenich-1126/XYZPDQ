import React, { useState } from 'react';
import { Shield, Clock, AlertTriangle, ChevronRight, Globe, Users, User, Compass, Building2 } from 'lucide-react';
import { CONCENTRIC_LAYERS, TIMELINE_DATA } from '../data/manifestoData';

export const SocietalShiftSection: React.FC = () => {
  const [selectedLayer, setSelectedLayer] = useState<number>(1);
  const [selectedEra, setSelectedEra] = useState<number>(3);

  const currentLayer = CONCENTRIC_LAYERS.find(l => l.level === selectedLayer) || CONCENTRIC_LAYERS[0];
  const currentEra = TIMELINE_DATA[selectedEra] || TIMELINE_DATA[3];

  return (
    <section className="py-24 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto relative bg-[#000000] text-white">
      
      {/* Chapter Index & Section Title */}
      <div className="mb-16 border-b border-white/10 pb-8 text-left">
        <div className="text-xs font-mono-code uppercase tracking-[0.25em] text-neutral-400 mb-2">
          05 — SOCIETAL SHIFT ANALYTICS
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-display font-normal text-white italic tracking-tight">
          Sovereign Population Migration & The Fourth Turning
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed">
          Mapping human action through the 5 Concentric Layers of Agency and the historical saeculum 
          from the 1870s Panic of 1873 to the 2026 Fiducia Centrale quiet title firewall.
        </p>
      </div>

      {/* 2-Col Grid: 5 Concentric Layers & Fourth Turning Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Left: 5 Concentric Layers of Agency (6 cols) */}
        <div className="lg:col-span-6 void-card rounded-2xl p-6 sm:p-8 text-left space-y-6">
          <div className="border-b border-white/10 pb-4">
            <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest block">
              AGENCY DISSECTION MATRIX
            </span>
            <h3 className="text-xl sm:text-2xl font-serif-display font-semibold text-white mt-1">
              5 Concentric Layers of Agency
            </h3>
          </div>

          {/* Interactive Concentric Rings Visual */}
          <div className="flex flex-col gap-2">
            {CONCENTRIC_LAYERS.map((layer) => (
              <button
                key={layer.level}
                onClick={() => setSelectedLayer(layer.level)}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  selectedLayer === layer.level
                    ? 'bg-white text-black font-bold border-white'
                    : 'bg-black border-white/10 text-neutral-300 hover:border-white/30'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono-code">
                  <span>LAYER {layer.level}: {layer.name.toUpperCase()}</span>
                  <span className="text-[10px]">{selectedLayer === layer.level ? 'INSPECTING' : 'SELECT'}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Layer Detail */}
          <div className="p-4 rounded-xl bg-black border border-white/15 text-xs space-y-2">
            <div className="font-serif-display text-base font-semibold text-white">
              Layer {currentLayer.level}: {currentLayer.name}
            </div>
            <p className="text-neutral-300 leading-relaxed">{currentLayer.description}</p>
            <div className="pt-2 border-t border-white/10 text-neutral-400 font-mono-code text-[11px]">
              <strong>LEGAL JURISPRUDENCE IMPACT:</strong> {currentLayer.legalImpact}
            </div>
          </div>
        </div>

        {/* Right: Fourth Turning Saeculum Historical Mapping (6 cols) */}
        <div className="lg:col-span-6 void-card rounded-2xl p-6 sm:p-8 text-left space-y-6">
          <div className="border-b border-white/10 pb-4">
            <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest block">
              SAECULUM HISTORICAL TIMELINE
            </span>
            <h3 className="text-xl sm:text-2xl font-serif-display font-semibold text-white mt-1">
              The Fourth Turning Reset
            </h3>
          </div>

          <div className="flex gap-2 border-b border-white/10 pb-4">
            {TIMELINE_DATA.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedEra(idx)}
                className={`flex-1 py-2 px-1 rounded-lg text-center text-xs font-mono-code transition-all ${
                  selectedEra === idx ? 'bg-white text-black font-bold' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {item.year.split(' ')[0]}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase">
                {currentEra.year} · {currentEra.phase}
              </span>
              <h4 className="text-xl font-serif-display font-semibold text-white mt-1">
                {currentEra.title}
              </h4>
            </div>

            <p className="text-sm text-neutral-300 leading-relaxed">
              {currentEra.description}
            </p>

            <div className="p-3.5 rounded-xl bg-black border border-white/10 text-xs font-mono-code space-y-1.5">
              <div><strong>MACRO-ECONOMIC STATE:</strong> {currentEra.macroState}</div>
              <div><strong>JUDICIAL STATUS:</strong> {currentEra.courtStatus}</div>
              <div className="text-white"><strong>PARALLEL BREAKTHROUGH:</strong> {currentEra.breakthrough}</div>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
