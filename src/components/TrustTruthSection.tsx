import React, { useState } from 'react';
import { Shield, Eye, Heart, Compass, CheckCircle2, ArrowRight } from 'lucide-react';
import { TRUST_TRUTH_DATA, MANIFESTO_META } from '../data/manifestoData';

export const TrustTruthSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'being' | 'mind'>('being');

  return (
    <section className="py-24 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto relative bg-[#000000] text-white">
      
      {/* Chapter Index & Section Title */}
      <div className="mb-16 border-b border-white/10 pb-8 text-left">
        <div className="text-xs font-mono-code uppercase tracking-[0.25em] text-neutral-400 mb-2">
          07 — EPISTEMOLOGY & ONTOLOGY
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-display font-normal text-white italic tracking-tight">
          Trust & Truth: Past, Present & Future
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed">
          Reconciling the search for empirical truth in the past with trust as an active state of being in the future. 
          <em className="text-white"> "{MANIFESTO_META.stateOfMind}"</em> — Trust as a state of mind and a state of being.
        </p>
      </div>

      {/* 2-Column Grid: Past vs Future & State of Being vs State of Mind */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Left Column: Past (Truth / Evidence) vs. Future (Trust / Foresight) (6 Cols) */}
        <div className="lg:col-span-6 void-card rounded-2xl p-6 sm:p-8 space-y-6 text-left">
          
          <div className="border-b border-white/10 pb-4">
            <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest block">
              TEMPORAL EPISTEMOLOGY
            </span>
            <h3 className="text-xl sm:text-2xl font-serif-display font-semibold text-white mt-1">
              Evidence in the Past ↔ Foresight in the Future
            </h3>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-black border border-white/15 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono-code text-white font-bold uppercase tracking-wider">
                  The Past: Substantive Evidence
                </span>
                <span className="text-[10px] font-mono-code text-neutral-400">ANALYSIS</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {TRUST_TRUTH_DATA.pastVsFuture.past}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/15 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono-code text-white font-bold uppercase tracking-wider">
                  The Future: Adaptable Trust
                </span>
                <span className="text-[10px] font-mono-code text-neutral-400">FORESIGHT</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {TRUST_TRUTH_DATA.pastVsFuture.future}
              </p>
            </div>
          </div>

        </div>

        {/* Right Column: Trust (State of Being) vs Truth (State of Mind) (6 Cols) */}
        <div className="lg:col-span-6 void-card rounded-2xl p-6 sm:p-8 space-y-6 text-left">
          
          <div className="flex items-center gap-2 p-1 bg-black rounded-xl border border-white/10">
            <button
              onClick={() => setActiveTab('being')}
              className={`flex-1 py-2 rounded-lg text-xs font-mono-code transition-all ${
                activeTab === 'being'
                  ? 'bg-white text-black font-bold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Trust (State of Being)
            </button>
            <button
              onClick={() => setActiveTab('mind')}
              className={`flex-1 py-2 rounded-lg text-xs font-mono-code transition-all ${
                activeTab === 'mind'
                  ? 'bg-white text-black font-bold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Truth (State of Mind)
            </button>
          </div>

          <div className="space-y-4">
            {activeTab === 'being' ? (
              <div className="p-5 rounded-xl bg-black border border-white/15 space-y-3">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-white" />
                  <h4 className="font-serif-display text-lg font-bold text-white">
                    {TRUST_TRUTH_DATA.trustAsStateOfBeing.title}
                  </h4>
                </div>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {TRUST_TRUTH_DATA.trustAsStateOfBeing.description}
                </p>
                <div className="pt-2 border-t border-white/10 text-xs font-mono-code text-neutral-400">
                  <strong>DEFAULT ORIENTATION:</strong> Truth-default presumption of integrity without requiring premature suspicion.
                </div>
              </div>
            ) : (
              <div className="p-5 rounded-xl bg-black border border-white/15 space-y-3">
                <div className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-white" />
                  <h4 className="font-serif-display text-lg font-bold text-white">
                    {TRUST_TRUTH_DATA.truthAsStateOfMind.title}
                  </h4>
                </div>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {TRUST_TRUTH_DATA.truthAsStateOfMind.description}
                </p>
                <div className="pt-2 border-t border-white/10 text-xs font-mono-code text-neutral-400">
                  <strong>COGNITIVE FILTER:</strong> Recognition that internal judgments and cultural models shape perceived reality.
                </div>
              </div>
            )}
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-center font-mono-code text-xs text-white">
            "{MANIFESTO_META.latinMotto}" — {MANIFESTO_META.latinTranslation}
          </div>

        </div>

      </div>

    </section>
  );
};
