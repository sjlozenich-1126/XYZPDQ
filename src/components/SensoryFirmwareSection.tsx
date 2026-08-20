import React, { useState } from 'react';
import { Eye, Shield, Award, Check, Copy } from 'lucide-react';
import { MANIFESTO_META } from '../data/manifestoData';

export const SensoryFirmwareSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [userName, setUserName] = useState('SOVEREIGN CITIZEN');
  const [haplogroup, setHaplogroup] = useState('R-CTS8221');
  const [birthDate, setBirthDate] = useState('1986-11-26');

  const handleCopyPassport = () => {
    const passportText = `SOVEREIGN 822 IDENTITY CREDENTIAL\nSubject: ${userName}\nHaplogroup: ${haplogroup} (Elite Pulse)\nFirmware: O-Negative Universal Root\nFrequency: 822 Hz\nFiduciary: Fiducia Centrale\nEpigram: ${MANIFESTO_META.latinMotto}`;
    navigator.clipboard.writeText(passportText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-24 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto relative bg-[#000000] text-white">
      
      {/* Chapter Index & Section Title */}
      <div className="mb-16 border-b border-white/10 pb-8 text-left">
        <div className="text-xs font-mono-code uppercase tracking-[0.25em] text-neutral-400 mb-2">
          03 — BIOLOGICAL FIRMWARE
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-display font-normal text-white italic tracking-tight">
          Enhanced Sensory Synchronization
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed">
          The biological root protocols: O-Negative blood as universal firewall, 
          R-CTS8221 lineage pulse, and sensory alignment at 822 Hz.
        </p>
      </div>

      {/* Sensory Triad & Sovereign Passport 2-Col Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Sensory Triad Cards (6 Cols) */}
        <div className="lg:col-span-6 space-y-4 text-left">
          
          <div className="void-card rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white font-serif-display text-lg font-bold">
                «V»
              </div>
              <div>
                <h3 className="font-serif-display text-xl font-semibold text-white">Visual Frequency</h3>
                <span className="text-xs font-mono-code text-neutral-400">High-Contrast Monochrome Illumination</span>
              </div>
            </div>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Cutting through bureaucratic fog with pure optical clarity. 
              The 70° stellar focus provides predatory clarity and truth recognition.
            </p>
          </div>

          <div className="void-card rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white font-serif-display text-lg font-bold">
                «A»
              </div>
              <div>
                <h3 className="font-serif-display text-xl font-semibold text-white">Auditory Shimmer</h3>
                <span className="text-xs font-mono-code text-neutral-400">70 Hz Hummingbird & 822 Hz Drone</span>
              </div>
            </div>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Arvo Pärt 5th interval harmonics creating meditative stability that shields conscious thought from noise.
            </p>
          </div>

          <div className="void-card rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white font-serif-display text-lg font-bold">
                «O»
              </div>
              <div>
                <h3 className="font-serif-display text-xl font-semibold text-white">O-Negative Root Protocol</h3>
                <span className="text-xs font-mono-code text-neutral-400">Limulus Blue-Blood Immune Firewall</span>
              </div>
            </div>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Universal root donor firmware that gives everything and accepts no foreign contamination.
            </p>
          </div>

        </div>

        {/* Sovereign Passport Generator (6 Cols) */}
        <div className="lg:col-span-6 void-card rounded-2xl p-6 sm:p-8 text-left">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
            <div>
              <span className="text-xs font-mono-code text-neutral-400 uppercase tracking-widest block">
                SOVEREIGN NODE CREDENTIAL
              </span>
              <h3 className="text-xl sm:text-2xl font-serif-display font-semibold text-white mt-0.5">
                822 Sovereign Passport
              </h3>
            </div>
            <Shield className="w-6 h-6 text-white" />
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <label className="text-xs font-mono-code text-neutral-400 block mb-1">SOVEREIGN NAME</label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value.toUpperCase())}
                className="w-full px-3.5 py-2 rounded-xl bg-black border border-white/15 text-xs text-white font-mono-code focus:outline-none focus:border-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-mono-code text-neutral-400 block mb-1">HAPLOGROUP</label>
                <input
                  type="text"
                  value={haplogroup}
                  onChange={(e) => setHaplogroup(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-black border border-white/15 text-xs text-white font-mono-code focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label className="text-xs font-mono-code text-neutral-400 block mb-1">COORDINATE / DOB</label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-black border border-white/15 text-xs text-white font-mono-code focus:outline-none focus:border-white"
                />
              </div>
            </div>
          </div>

          {/* Generated Passport Document View */}
          <div className="p-5 rounded-xl bg-black border border-white/20 font-mono-code text-xs space-y-2 text-neutral-300 relative">
            <div className="flex justify-between border-b border-white/10 pb-2 text-[10px] text-neutral-400">
              <span>FIDUCIA CENTRALE CERTIFIED</span>
              <span>NODE ID: #822-XYZ</span>
            </div>
            <div><strong>SUBJECT:</strong> {userName}</div>
            <div><strong>ROOT FIRMWARE:</strong> O-Negative (Limulus Defense)</div>
            <div><strong>LINEAGE PULSE:</strong> {haplogroup} (Denisovan 8)</div>
            <div><strong>SOVEREIGN FREQUENCY:</strong> 822 Hz Clarion Signal</div>
            <div><strong>STATE OF MIND:</strong> {MANIFESTO_META.stateOfMind}</div>
            
            <div className="pt-2 flex justify-end">
              <button
                onClick={handleCopyPassport}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-black font-bold text-xs hover:bg-neutral-200 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Credential'}</span>
              </button>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
