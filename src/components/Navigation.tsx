import React, { useState } from 'react';
import { BookOpen, Menu, X } from 'lucide-react';
import { MANIFESTO_META } from '../data/manifestoData';

interface NavigationProps {
  onOpenManifesto: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ onOpenManifesto }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Preface', href: '#preface', code: '00' },
    { label: 'XYZ Vectors', href: '#depth-dimensionality', code: '01' },
    { label: 'Tri-Axial Time', href: '#triaxial-temporal', code: '02' },
    { label: 'HOMYNFLEX', href: '#homynflex-breathing', code: '03' },
    { label: 'United Ni²⁺', href: '#united-biochem', code: '04' },
    { label: 'Mass & Matter', href: '#mass-matter', code: '05' },
    { label: 'One Health', href: '#one-health', code: '06' },
    { label: 'Sovereign Equation', href: '#sovereign-equation', code: '07' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/85 backdrop-blur-md border-b border-white/10 px-6 sm:px-12 py-3.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between font-mono-code text-xs uppercase tracking-[0.2em]">
        
        {/* Left: Brand with pulse */}
        <a href="#preface" className="flex items-center gap-2 text-white hover:text-neutral-300 transition-colors">
          <span className="font-semibold text-white">POLICY OF TRUTH</span>
          <span className="text-neutral-400">·</span>
          <span className="text-neutral-300">XYZ</span>
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        </a>

        {/* Center: Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 text-neutral-400 text-[11px]">
          {navLinks.slice(0, 6).map((link) => (
            <a key={link.href} href={link.href} className="hover:text-white transition-colors">
              <span className="text-neutral-500 mr-1">{link.code}</span>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Working Notes Trigger & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenManifesto}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all hover:scale-105"
          >
            <BookOpen className="w-3 h-3 text-white" />
            <span className="text-[11px] font-bold">WORKING NOTES · PDQ</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 rounded-lg border border-white/10 text-neutral-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 pt-3 border-t border-white/10 grid grid-cols-2 gap-2 text-left font-mono-code text-xs">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-lg bg-neutral-900 border border-white/10 text-neutral-300 hover:text-white flex items-center gap-1.5"
            >
              <span className="text-neutral-500 text-[10px]">{link.code}</span>
              <span>{link.label}</span>
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
