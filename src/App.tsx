/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { MarqueeBanner } from './components/MarqueeBanner';
import { PrefaceOutlineSection } from './components/PrefaceOutlineSection';
import { DepthDimensionalitySection } from './components/DepthDimensionalitySection';
import { TriAxialTemporalSection } from './components/TriAxialTemporalSection';
import { HomynflexBreathingSection } from './components/HomynflexBreathingSection';
import { UnitedBiochemicalSection } from './components/UnitedBiochemicalSection';
import { MassMatterCongregationSection } from './components/MassMatterCongregationSection';
import { LinguisticIonSection } from './components/LinguisticIonSection';
import { DefyingGravitySection } from './components/DefyingGravitySection';
import { SensoryFirmwareSection } from './components/SensoryFirmwareSection';
import { OneHealthSection } from './components/OneHealthSection';
import { TrustTruthSection } from './components/TrustTruthSection';
import { SocietalShiftSection } from './components/SocietalShiftSection';
import { FivePillarsSection } from './components/FivePillarsSection';
import { SovereignEquationSection } from './components/SovereignEquationSection';
import { ManifestoReaderModal } from './components/ManifestoReaderModal';
import { Footer } from './components/Footer';

export default function App() {
  const [isManifestoOpen, setIsManifestoOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#000000] text-neutral-200 relative selection:bg-white selection:text-black font-sans">
      
      {/* Navigation Header */}
      <Navigation onOpenManifesto={() => setIsManifestoOpen(true)} />

      {/* Main Experience Flow */}
      <main className="relative z-10 space-y-4">
        {/* Hero Section with 3D Deformed Void Sphere Mesh & Decree */}
        <HeroSection onOpenManifesto={() => setIsManifestoOpen(true)} />

        {/* Marquee Banner Quote */}
        <MarqueeBanner />

        {/* Chapter 00: Preface Notes & Manifesto Matrix */}
        <PrefaceOutlineSection onOpenManifesto={() => setIsManifestoOpen(true)} />

        {/* Chapter 01: Depth & Dimensionality (XYZ 3D Volume of Justice) */}
        <DepthDimensionalitySection />

        {/* Chapter 02: Time, Age & The Tri-Axial Model (X Solar Stage, Y Bio-Age, Z Memory Doses) */}
        <TriAxialTemporalSection />

        {/* Chapter 03: HOMYNFLEX (The Geometry of Breath n ∧ u, Atmospheric vs Telluric) */}
        <HomynflexBreathingSection />

        {/* Chapter 04: UNITED (Dinuclear Nickel Ni²⁺ Catalysis, Lysine Bridge, Bio-Acoustic ♩) */}
        <UnitedBiochemicalSection />

        {/* Chapter 05: Mass & Matter (Congregation vs Conjugation, Edification, Collective Energy Physics) */}
        <MassMatterCongregationSection />

        {/* Chapter 06: Ionic Suffix Matrix (-cation vs -gation, Terrarium Cycle, 70° Alignment) */}
        <LinguisticIonSection />

        {/* Chapter 07: Defying Gravity & The PDQ Protocol (Altitude, Amplitude, Aptitude) */}
        <DefyingGravitySection />

        {/* Chapter 08: Biological Firmware & Sensory Synchronization */}
        <SensoryFirmwareSection />

        {/* Chapter 09: One Health (3-Phase Alternating Current Circuit 0°, 120°, 240°) */}
        <OneHealthSection />

        {/* Chapter 10: Trust & Truth (State of Being vs State of Mind, Past vs Future) */}
        <TrustTruthSection />

        {/* Chapter 11: Societal Shift & The Fourth Turning (5 Concentric Layers) */}
        <SocietalShiftSection />

        {/* Chapter 12: Pentagonal Matrix (Formation, Identification, Coordination, Utilization, Edification) */}
        <FivePillarsSection />

        {/* Chapter 13: The Sovereign Identity Equation s = ∫(Bt + Gf) × ∅(H) (5-Step Workflow) */}
        <SovereignEquationSection />
      </main>

      {/* Complete Manifesto Modal Reader (Full 14-page document) */}
      <ManifestoReaderModal
        isOpen={isManifestoOpen}
        onClose={() => setIsManifestoOpen(false)}
      />

      {/* Canonical Node Footer */}
      <Footer />
      
    </div>
  );
}
