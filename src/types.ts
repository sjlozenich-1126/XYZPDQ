export interface AxisData {
  id: 'x' | 'y' | 'z';
  name: string;
  subtitle: string;
  vectorType: string;
  archetype: string;
  symbol: string;
  color: string;
  description: string;
  mechanics: string[];
  historicalAnchor: string;
  lossConsequence: string;
}

export interface PDQDimension {
  key: 'P' | 'D' | 'Q';
  title: string;
  concept: string;
  metric: string;
  formula: string;
  description: string;
  activeColor: string;
  properties: string[];
}

export interface OneHealthPhase {
  phase: number;
  name: string;
  role: string;
  ionCarrier: string;
  metaphor: string;
  description: string;
  color: string;
  phaseAngle: number;
  balanceRole: string;
  disruptionEffect: string;
}

export interface ConcentricLayer {
  level: number;
  name: string;
  description: string;
  legalImpact: string;
  systemicPressure: string;
  icon: string;
  color: string;
}

export interface Pillar {
  id: number;
  name: string;
  lineage: string;
  principle: string;
  latinMotto: string;
  action: string;
  significance: string;
  frequency: string;
  color: string;
}

export interface TimelineEvent {
  year: string;
  phase: string;
  title: string;
  description: string;
  macroState: string;
  courtStatus: string;
  breakthrough: string;
}

export interface TriAxialModel {
  axis: 'X' | 'Y' | 'Z';
  name: string;
  cycle: string;
  functionType: string;
  nature: string;
  description: string;
  biologicalRelation: string;
  reconsolidationRole: string;
}

export interface MemoryTypeInfo {
  type: string;
  definition: string;
  agingImpact: string;
  resilience: 'Vulnerable' | 'Resilient' | 'Preserved';
  brainRegion: string;
}

export interface BioAcousticFrequency {
  freq: string;
  name: string;
  phenomenon: string;
  mechanism: string;
  application: string;
}

export interface SovereignStep {
  stepNumber: number;
  name: string;
  subtitle: string;
  operation: string;
  detail: string;
  biologicalAnchor: string;
}
