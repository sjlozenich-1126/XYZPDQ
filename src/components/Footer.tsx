import React from 'react';
import { ArrowUp, ExternalLink, Globe } from 'lucide-react';
import { MANIFESTO_META } from '../data/manifestoData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#000000] border-t border-white/10 pt-16 pb-12 px-6 sm:px-12 md:px-16 text-neutral-400 font-mono-code text-xs">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 text-left">
        
        {/* Col 1 */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-white font-serif-display font-bold text-sm">
              «Ø»
            </div>
            <span className="font-serif-display text-base font-bold text-white tracking-wider">
              POLICY OF TRUTH
            </span>
          </div>
          <p className="text-neutral-400 text-xs leading-relaxed">
            The Sovereign Operating System for Depth & Dimensionality in Data Perception 
            and the PDQ Defying Gravity Protocol.
          </p>
          <div className="flex items-center gap-2 text-[11px] text-white">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span>Fiducia Centrale · Registered Sovereign Node</span>
          </div>
        </div>

        {/* Col 2 */}
        <div className="space-y-2.5">
          <span className="text-white text-xs font-bold uppercase tracking-wider block mb-1">
            Dimensional Vectors
          </span>
          <ul className="space-y-1.5 text-xs text-neutral-400">
            <li><a href="#notes" className="hover:text-white transition-colors">X-Axis: Adversarial Horizon</a></li>
            <li><a href="#notes" className="hover:text-white transition-colors">Y-Axis: Temporal Lineage</a></li>
            <li><a href="#notes" className="hover:text-white transition-colors">Z-Axis: Evidential Thickness</a></li>
            <li><a href="#concepts" className="hover:text-white transition-colors">PDQ Protocol: Defying Gravity</a></li>
          </ul>
        </div>

        {/* Col 3 */}
        <div className="space-y-2.5">
          <span className="text-white text-xs font-bold uppercase tracking-wider block mb-1">
            Statutory References
          </span>
          <ul className="space-y-1.5 text-xs text-neutral-400">
            <li>Uniform Declaratory Judgments (RCW 7.24)</li>
            <li>Quiet Title Statute (RCW 7.28)</li>
            <li>Solicited Real Property Act (RCW 61.40)</li>
            <li>Tenancy in Common & Bilateral Treaties</li>
          </ul>
        </div>

        {/* Col 4 */}
        <div className="space-y-3">
          <span className="text-white text-xs font-bold uppercase tracking-wider block mb-1">
            Canonical Node
          </span>
          <div className="space-y-1.5 text-xs">
            <a 
              href="https://policyoftruth.xyz/" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-1.5 text-white hover:underline"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>policyoftruth.xyz</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <p className="text-[11px] text-neutral-400">
              Primary canonical ledger for the Fourth Turning resolution.
            </p>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div>
          © 2026 {MANIFESTO_META.title} · {MANIFESTO_META.decreeSignature}
        </div>

        <button
          onClick={scrollToTop}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-colors border border-white/10"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>Ascend to Top</span>
        </button>
      </div>
    </footer>
  );
};
