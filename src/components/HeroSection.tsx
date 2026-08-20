import React, { useState } from 'react';
import { Sparkles, ArrowDown, Play, Pause, BookOpen, Volume2, Shield } from 'lucide-react';
import { VoidSphereCanvas } from './VoidSphereCanvas';
import { MANIFESTO_META } from '../data/manifestoData';
import { audioSynth } from '../utils/audioSynthesizer';

interface HeroSectionProps {
  onOpenManifesto: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenManifesto }) => {
  const [isAudioActive, setIsAudioActive] = useState(false);
  const [activeFrequency, setActiveFrequency] = useState(822);

  const toggleSoundscape = (freq: number) => {
    const active = audioSynth.toggleSound(freq);
    setIsAudioActive(active);
    setActiveFrequency(freq);
  };

  return (
    <section id="preface" className="relative min-h-screen w-full bg-[#000000] text-white flex flex-col justify-between pt-24 pb-12 px-6 sm:px-12 md:px-16 overflow-hidden select-none">
      
      {/* Background Subtle Grid */}
      <div className="absolute inset-0 bg-void-grid opacity-30 pointer-events-none" />

      {/* Top Left Title Block (As in Reference Screenshot 1) */}
      <div className="relative z-20 max-w-xl text-left">
        <div className="text-[11px] sm:text-xs font-mono-code uppercase tracking-[0.25em] text-neutral-400 mb-2 flex items-center gap-2">
          <span>01 — XYZ · ABSCISSA · ORDINATE · APPLICATE</span>
        </div>
        <h1 className="font-serif-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-white uppercase leading-[0.92]">
          <span className="block italic">POLICY OF</span>
          <span className="block font-bold">TRUTH</span>
        </h1>
      </div>

      {/* Central 3D Void Sphere Canvas & "Enter The Notes" Overlay */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-auto">
        <div className="w-full max-w-4xl h-[550px] sm:h-[650px] md:h-[750px] relative flex items-center justify-center">
          
          {/* Three.js Deformed Wireframe Mesh Sphere */}
          <VoidSphereCanvas />

          {/* Centered Brutalist Pill Button: "ENTER THE NOTES" */}
          <div className="absolute z-30 flex flex-col items-center gap-4">
            <button
              onClick={onOpenManifesto}
              className="group flex items-center gap-3 px-7 py-3 rounded-full bg-black/70 backdrop-blur-xl border border-white/20 hover:border-white/60 hover:bg-neutral-900/80 transition-all duration-300 shadow-2xl hover:scale-105"
            >
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span className="text-xs sm:text-sm font-mono-code uppercase tracking-[0.25em] text-white font-medium">
                ENTER THE NOTES
              </span>
            </button>
          </div>

        </div>
      </div>

      {/* Bottom Right Title Block (As in Reference Screenshot 1) */}
      <div className="relative z-20 flex flex-col items-end self-end text-right max-w-xl mt-auto">
        <div className="text-[11px] sm:text-xs font-mono-code uppercase tracking-[0.25em] text-neutral-400 mb-2">
          <span>02 — PDQ · ALTITUDE · AMPLITUDE · APTITUDE</span>
        </div>
        <h2 className="font-serif-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-white uppercase leading-[0.92]">
          <span className="block italic">DEFYING</span>
          <span className="block font-bold">GRAVITY</span>
        </h2>
      </div>

      {/* Bottom Bar: Soundscape & Scroll Indicator */}
      <div className="relative z-20 pt-8 mt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code text-neutral-400">
        
        {/* Harmonic Audio Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => toggleSoundscape(822)}
            className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
              isAudioActive ? 'bg-white text-black border-white' : 'bg-white/5 border-white/15 text-white hover:bg-white/10'
            }`}
          >
            {isAudioActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          </button>
          <span>Harmonic Drone: {activeFrequency} Hz</span>
          <div className="hidden md:flex items-center gap-1">
            {[822, 70, 7.83].map((freq) => (
              <button
                key={freq}
                onClick={() => toggleSoundscape(freq)}
                className={`px-2 py-0.5 rounded border text-[10px] ${
                  activeFrequency === freq && isAudioActive ? 'bg-white text-black border-white font-bold' : 'border-white/10 hover:border-white/30 text-neutral-400'
                }`}
              >
                {freq}Hz
              </button>
            ))}
          </div>
        </div>

        {/* Center Scroll Indicator (As in Reference Screenshot 1) */}
        <a 
          href="#notes"
          className="flex items-center gap-1.5 uppercase tracking-[0.25em] text-[11px] text-neutral-400 hover:text-white transition-colors"
        >
          <span>SCROLL</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </a>

        {/* Sovereign Decree Signature */}
        <div className="text-right text-[11px] text-neutral-400 hidden lg:block">
          {MANIFESTO_META.author} · {MANIFESTO_META.sigil}
        </div>

      </div>

    </section>
  );
};
