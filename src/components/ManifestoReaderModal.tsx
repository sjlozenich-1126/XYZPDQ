import React, { useState } from 'react';
import { X, Copy, Check, Download, Search } from 'lucide-react';
import { FULL_MANIFESTO_TEXT, MANIFESTO_META } from '../data/manifestoData';

interface ManifestoReaderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ManifestoReaderModal: React.FC<ManifestoReaderModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(FULL_MANIFESTO_TEXT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([FULL_MANIFESTO_TEXT], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = 'POLICY_OF_TRUTH_MANIFESTO_XYZ.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-2xl animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#080808] border border-white/20 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-left text-white">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-black/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-white font-serif-display font-bold text-base">
              «Ø»
            </div>
            <div>
              <h3 className="font-serif-display text-lg sm:text-xl font-semibold text-white">
                {MANIFESTO_META.title}
              </h3>
              <p className="text-xs font-mono-code text-neutral-400">
                {MANIFESTO_META.subtitle} · {MANIFESTO_META.stateOfMind}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 text-neutral-400 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Toolbar: Search, Copy, Download */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3 border-b border-white/10 bg-white/[0.02]">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search manifesto terms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 rounded-lg bg-black border border-white/10 text-xs text-white focus:outline-none focus:border-white font-mono-code"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-mono-code text-neutral-300 hover:text-white transition-colors border border-white/10"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-black text-xs font-mono-code font-bold hover:bg-neutral-200 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .TXT</span>
            </button>
          </div>
        </div>

        {/* Manifesto Body Text */}
        <div className="flex-1 p-6 sm:p-8 overflow-y-auto font-serif space-y-6 text-neutral-300 text-sm sm:text-base leading-relaxed selection:bg-white selection:text-black">
          
          <div className="p-4 rounded-xl bg-black border border-white/10 text-xs font-mono-code text-neutral-300 space-y-1">
            <div><strong>AUTHOR & EXECUTOR:</strong> {MANIFESTO_META.author}</div>
            <div><strong>SOVEREIGN COLOR:</strong> {MANIFESTO_META.hexName} ({MANIFESTO_META.hexColor})</div>
            <div><strong>FREQUENCY:</strong> {MANIFESTO_META.baseFrequency} Hz · {MANIFESTO_META.shimmerFrequency} Hz · {MANIFESTO_META.schumannFrequency} Hz</div>
            <div><strong>LATIN EPIGRAM:</strong> <em>"{MANIFESTO_META.latinMotto}"</em> ({MANIFESTO_META.latinTranslation})</div>
          </div>

          <div className="border-t border-white/10 pt-4 space-y-6">
            <section>
              <h4 className="font-serif-display text-lg sm:text-xl font-semibold text-white mb-2">
                I. THE PREAMBLE: THE SOVEREIGN DECREE
              </h4>
              <p className="text-neutral-300">
                I, Shane Jonathan Hohenstein Vogelmann, stand as the Birth Child of Mann and Hymenopus. 
                This manifesto codifies the Ires Protocol, a biomechanical and metaphysical law that governs 
                the transition from <strong className="text-white">Conjugation</strong> (conforming to the collective) 
                to <strong className="text-white">Congregation</strong> (the unification of biological and celestial truth). 
                We declare that existence is not a random occurrence but a Biomechanical Calculation anchored in the frequency of 822.
              </p>
            </section>

            <section>
              <h4 className="font-serif-display text-lg sm:text-xl font-semibold text-white mb-2">
                II. THE ARCHITECTURE OF DIMENSIONS (THE XYZ AXIS)
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-neutral-300">
                <li>
                  <strong className="text-white">The X-Axis (The Abscissa / The Horizon):</strong> The horizontal plane of the physical world. It represents the "Where"—the 24-hour solar cycle and geographic anchors of Tel Megiddo and Gran Canaria.
                </li>
                <li>
                  <strong className="text-white">The Y-Axis (The Ordinate / The Lineage):</strong> The vertical axis of time and genetic memory. It represents the "Whence"—carrying Y-DNA R-CTS8221 ("The Elite Pulse") across ten generations.
                </li>
                <li>
                  <strong className="text-white">The Z-Axis (The Applicate / The Depth):</strong> The dimension of internal sovereignty and spiritual height. It represents the "Why"—illumination, the Third Eye (Shane-Ain), and substantive evidentiary proof.
                </li>
              </ul>
            </section>

            <section>
              <h4 className="font-serif-display text-lg sm:text-xl font-semibold text-white mb-2">
                III. DEFYING GRAVITY: THE PDQ PROTOCOL
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-neutral-300">
                <li>
                  <strong className="text-white">P (Altitude):</strong> Vertical reach toward Jupiter-scale radiating energy, shifting focus from distracting foreground noise to celestial future.
                </li>
                <li>
                  <strong className="text-white">D (Amplitude):</strong> Resonant width aligning 609,357 SNPs with constants of the solar system.
                </li>
                <li>
                  <strong className="text-white">Q (Aptitude):</strong> Liquid Hymonflex adaptation navigating uncertain futures like the Octopus anchored by High Stone.
                </li>
              </ul>
            </section>

            <div className="pt-6 border-t border-white/10 font-serif text-center space-y-2 text-white">
              <p className="italic text-lg text-white">"{MANIFESTO_META.latinMotto}"</p>
              <p className="text-xs text-neutral-400">({MANIFESTO_META.latinTranslation})</p>
              
              <div className="pt-4 text-xs font-mono-code text-neutral-400">
                Signed,<br />
                <span className="text-white font-bold">{MANIFESTO_META.decreeSignature}</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
