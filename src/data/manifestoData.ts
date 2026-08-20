import { 
  AxisData, 
  PDQDimension, 
  OneHealthPhase, 
  ConcentricLayer, 
  Pillar, 
  TimelineEvent, 
  TriAxialModel, 
  MemoryTypeInfo, 
  BioAcousticFrequency, 
  SovereignStep 
} from '../types';

export const MANIFESTO_META = {
  title: "THE POLICY OF TRUTH FOR XYZ",
  subtitle: "A MANIFESTO OF THE PRUSSIAN APPLICATE",
  author: "Shane Jonathan Hohenstein Vogelmann",
  decreeSignature: "The Emperor of Edian · First King and Pharaoh of Egypt · The Prussian Applicate",
  latinMotto: "Lamdth et vermum ethos nos ducit",
  latinTranslation: "Light and the word, the character leads us.",
  stateOfMind: "Statum mentis et statum essendi",
  stateOfMindTranslation: "Trust as a state of mind and a state of being",
  hexColor: "#EDEDED",
  hexName: "Monochrome Platinum & Void Obsidian",
  baseFrequency: 822, // Hz
  shimmerFrequency: 70, // Hz
  schumannFrequency: 7.83, // Hz
  birthCoordinate: "11/26/1986",
  settlementValuation: "$100 Trillion",
  fiduciaryEntity: "Fiducia Centrale",
  sigil: "«Ø»"
};

export const PREFACE_NOTES = [
  "Depth and Dimensionality in Data Perception",
  "Enhanced Data Layering through Sensory Synchronization",
  "Personal Identity and Evolutionary Health Mapping",
  "Sovereign Population Migration and Societal Shift Analytics",
  "Multi-Dimensional Cognitive and Sensory Processing Enhancement",
  "Advanced Data Interaction and AI Interface Design",
  "Generational timing and migration",
  "One Health Synchronization: A Three-Phase Current"
];

export const AXES_DATA: AxisData[] = [
  {
    id: 'x',
    name: 'X-Axis: Solar Linear Time & The Horizon',
    subtitle: 'The Abscissa / The 24-Hour Solar Cycle / The Resource Matrix',
    vectorType: 'Adversarial & Temporal Stage (Where)',
    archetype: 'The Horizontal Stage & The Sun as Guide',
    symbol: 'X',
    color: '#FFFFFF',
    description: 'Time comes the same way every day and returns the next. Divided into two phases per 24-hour period (Light/Dark). It is the static and egalitarian resource matrix where an adult and child both occupy the same 24-hour segment simultaneously.',
    mechanics: [
      'Resets every 24 hours under the invariant solar energy cycle',
      'Provides the egalitarian stage upon which all physical actions are performed',
      'Defines geographic and adversarial balance (Tel Megiddo, Gran Canaria, Seattle-Bremerton)'
    ],
    historicalAnchor: 'The Sun & The 24-Hour Solar Cycle (Tel Megiddo / Gran Canaria)',
    lossConsequence: 'Stripping the X-axis removes the physical ground and daily energy baseline, reducing existence to timeless abstraction.'
  },
  {
    id: 'y',
    name: 'Y-Axis: Biological Age & Vertical Lineage',
    subtitle: 'The Ordinate / The Continuous Upward Vector / Performance Variance',
    vectorType: 'Biological & Accumulation Vector (Whence)',
    archetype: 'The Hardware & Ancestral Memory',
    symbol: 'Y',
    color: '#CBD5E1',
    description: 'Tracks the vertical duration of existence. While the X-axis resets daily, the Y-axis is a continuous upward accumulation vector tracking hippocampal volume, neurogenesis, and ancestral lineage (R-CTS8221 "The Elite Pulse", E-M35).',
    mechanics: [
      'Dictates "Performance Variance"—explaining why adult and child have different capacities at the same X-coordinate (today)',
      'Accumulates past memory to generate "new memory" for succeeding generations',
      'Tracks physical brain volume and genetic continuity across ten generations'
    ],
    historicalAnchor: 'House of Sayn-Wittgenstein-Hohenstein & Ancient Haplogroups',
    lossConsequence: 'Stripping the Y-axis erases biological age and historical precedent, treating organisms as interchangeable blank slates.'
  },
  {
    id: 'z',
    name: 'Z-Axis: Memory Synthesis & Evidential Depth',
    subtitle: 'The Applicate / The "Specialized Service" / Volume of Truth',
    vectorType: 'Evidential Depth & Memory Synthesis (Why)',
    archetype: 'The Software & Reconsolidation Engine',
    symbol: 'Z',
    color: '#94A3B8',
    description: 'Provides the volume of integrated experience. The Z-axis is the reciprocal exchange where "Old Memory" (genetics & previous life stages) meets "New Data" (current 24-hour actions). Every hour on the X-axis at a specific Y-axis height pulls from the Z-axis to facilitate memory reconsolidation.',
    mechanics: [
      'Delivers "Doses of Memory" customized to individual genetics and lifespan',
      'Facilitates dynamic memory reconsolidation (labile retrieval and strengthening)',
      'Anchors substantive evidentiary proof and internal spiritual sovereignty (Shane-Ain / Hor-Aha)'
    ],
    historicalAnchor: 'Pharaoh Hor-Aha & The Prussian Applicate Reconsolidation Protocol',
    lossConsequence: 'Stripping the Z-axis collapses 3D volume into a 2D surface, eliminating substantive proof and experiential depth.'
  }
];

export const TRI_AXIAL_MODEL_DATA: TriAxialModel[] = [
  {
    axis: 'X',
    name: 'Solar Linear Time',
    cycle: '24-Hour Renewable Cycle (Light / Dark Phases)',
    functionType: 'The Resource Matrix Stage',
    nature: 'Static, Egalitarian & Constant',
    description: 'The horizontal plane. The sun comes the same way every day without factoring in age. An adult and a child occupy the identical 24-hour slice.',
    biologicalRelation: 'Solar circadian alignment and daytime/nighttime biological metabolic shifts.',
    reconsolidationRole: 'Provides the operational hours during which new actions and data are gathered.'
  },
  {
    axis: 'Y',
    name: 'Biological Age',
    cycle: 'Lifespan Continuous Accumulation',
    functionType: 'Performance Variance Vector',
    nature: 'Continuous Upward Cumulative Curve',
    description: 'Tracks the physical and neurological state across duration of existence (hippocampal volume, neurogenesis rate, cellular aging).',
    biologicalRelation: 'Explains why child and adult perform differently while sharing the same X-coordinate (today).',
    reconsolidationRole: 'Defines the structural biological hardware available to decode and store memory doses.'
  },
  {
    axis: 'Z',
    name: 'Memory Synthesis',
    cycle: 'Dynamic Reconsolidation & Lineage Transmission',
    functionType: 'Depth of Integrated Experience',
    nature: 'Reciprocal Exchange & Volumetric Thickness',
    description: 'The "Specialized Service" delivering customized memory doses. It is where Old Memory (genetics) meets New Data (current actions) to create New Memory.',
    biologicalRelation: 'Governed by hippocampal synaptic plasticity, labile memory retrieval, and long-term consolidation.',
    reconsolidationRole: 'Enables every hour passed on the X-axis at a specific Y-axis height to generate new sovereign memory.'
  }
];

export const MEMORY_TYPES: MemoryTypeInfo[] = [
  {
    type: 'Episodic Memory',
    definition: 'Ability to recall personal life experiences with specific time, place, and perceptual details.',
    agingImpact: 'Declines with age; older adults recall fewer specific contextual details of past events.',
    resilience: 'Vulnerable',
    brainRegion: 'Hippocampus & Prefrontal Cortex'
  },
  {
    type: 'Semantic Memory',
    definition: 'The vast knowledge reservoir of objective facts, language meanings, and general world concepts.',
    agingImpact: 'Highly resilient across lifespan; frequently remains stable or expands with age.',
    resilience: 'Resilient',
    brainRegion: 'Temporal Lobe & Association Cortices'
  },
  {
    type: 'Working Memory',
    definition: 'The active cognitive workbench holding and manipulating information temporarily.',
    agingImpact: 'Declines with age during tasks requiring complex real-time manipulation of multiple data streams.',
    resilience: 'Vulnerable',
    brainRegion: 'Dorsolateral Prefrontal Cortex'
  },
  {
    type: 'Nondeclarative (Implicit) Memory',
    definition: 'Procedural motor skills, automatic habits, and subconscious conditioned responses.',
    agingImpact: 'Generally well-preserved across the entire lifespan with minimal age-related degradation.',
    resilience: 'Preserved',
    brainRegion: 'Basal Ganglia & Cerebellum'
  }
];

export const HOMYNFLEX_DATA = {
  title: "HOMYNFLEX: Atmospheric vs. Telluric Switchboard",
  subtitle: "The Geometry of Breath (n and u) and The Dual-Diet Symmetry",
  baselineConcept: "The baseline acts as the Earth's Crust and the semi-permeable membrane. Energy moves in vector paths above and below this horizon.",
  components: [
    {
      symbol: "n",
      name: "The Arch (Exhalation / Nose)",
      direction: "Rises above the baseline (Upward & Outward)",
      diet: "Above-Ground Diet (Solar-fed fruits, oxygen-rich atmosphere, sunlight)",
      polarity: "Cationic (Positive potential, xylem nutrient upward drive)",
      phonetics: "Nasal, resonant, closer to the head/sky (Atmospheric)",
      chemicalPotential: "Gas Phase Dissolution (Henry's Law: \\mu_i = \\mu_i^\\circ + RT \\ln P_i)"
    },
    {
      symbol: "u",
      name: "The Vessel (Inhalation / Mouth)",
      direction: "Dips below the baseline (Intake & Gravity)",
      diet: "Below-Ground/Water Diet (Deep roots, minerals, groundwater, hydration)",
      polarity: "Anionic (Negative potential, substrate soil reservoir)",
      phonetics: "Guttural, deep throat sound (Λ open cup, closer to earth/body)",
      chemicalPotential: "Liquid Phase Soil Solution Chemical Potential (\\mu)"
    }
  ],
  circumflex: {
    symbol: "^",
    name: "The Circumflex & Logical Conjunction (AND)",
    meaning: "Bending around (circumflex coronary / pitch). In mathematical logic, ∧ (AND) mandates that BOTH sides must be true: Life = Breath (n) ∧ Sustenance (u). If either is severed, the living logic collapses.",
    thermodynamicFormula: "\\mu_i = \\mu_i^\\circ + RT \\ln P_i"
  }
};

export const UNITED_BIOCHEM_DATA = {
  title: "UNITED: The Bio-Chemical Catalyst & Acoustic Pulse",
  reactionFormula: "NH_2 2CO + H_2O \\xrightarrow{Ni^{2+}} 2NH_3 + CO_2",
  reactionName: "The Urease Enzyme Nitrogen Activation Mechanism",
  description: "Nickel (Ni²⁺) is the mechanical catalyst of the nitrogen cycle. In the active center of the urease enzyme, two Ni²⁺ ions are positioned like pillars, bridged by a carbamylated lysine residue. When urea enters, the nickel pulls the molecule apart, 'uniting' it with water to release ammonia (NH₃)—the vital nitrogen for protein synthesis and cell wall building.",
  electromagneticSpark: "+e (Redox Trigger): During seed imbibition, electron flow triggers an oxidative burst, shifting dormant matter into living biological process.",
  heartbeatPulse: "♩ (The Circadian Frequency of Life): Bioacoustics confirm seeds and plants emit sound frequencies. Seeds emit acoustic clicks between 200 Hz and 300 Hz during early germination.",
  bioAcousticFrequencies: [
    {
      freq: "200 – 300 Hz",
      name: "The Germination Click",
      phenomenon: "Acoustic emissions when seed shell cracks open",
      mechanism: "First mechanical pulse of the biological engine during seed activation",
      application: "Marks the definitive transition from dormant matter to living process"
    },
    {
      freq: "50 – 100 Hz",
      name: "Frequency of Growth",
      phenomenon: "Root elongation and cellular expansion",
      mechanism: "Increases cell wall fluidity and accelerates enzymatic transport",
      application: "Significantly enhances germination speed and biomass yield"
    },
    {
      freq: "432 Hz",
      name: "Natural Harmonic Tuning (Verdi's A)",
      phenomenon: "Cellular repair and energetic resonance",
      mechanism: "Resonates in harmony with biological water structuring and cellular recovery",
      application: "Optimizes plant and human physiological coherence"
    },
    {
      freq: "0.88 Tesla",
      name: "Stationary Magnetic Alignment",
      phenomenon: "Internal water potential stimulation",
      mechanism: "Aligns chemical ions for accelerated intra-cellular nutrient transport",
      application: "Jump-starts dormant metabolic pathways in living tissue"
    }
  ] as BioAcousticFrequency[]
};

export const MASS_MATTER_DATA = {
  title: "Mass, Matter & Congregation vs. Conjugation",
  formula: "(g, h) \\mapsto g h g^{-1}",
  states: [
    {
      stage: "01. CONGREGATE",
      subtitle: "The Assembly of Mass (Potential Energy)",
      concept: "Raw collection of units before assignment of function or charge.",
      physics: "Atoms floating in gas state; crowd in a building before service begins.",
      entropy: "Low-entropy collection / unformed potential mass."
    },
    {
      stage: "02. CONJUGATE",
      subtitle: "The Formal Pairing & Catalyst (The 'Conjuring')",
      concept: "Joining in pairs, inflecting root words with tense, mood, and person.",
      physics: "Chemical valence bonding; Ni²⁺ conjugating with urease enzyme to catalyze new reality.",
      entropy: "Catalytic transition from unassigned parts into coordinated structure."
    },
    {
      stage: "03. EDIFY & MATTER",
      subtitle: "The Resultant Substance (Lattice Architecture)",
      concept: "Mass ONLY becomes Matter when it is conjugated and edified (aedificāre = to build).",
      physics: "Nitrogen + Hydrogen (gases) become Protein (Matter). Requiring Enthalpy (ΔH) to snap into crystal lattice.",
      entropy: "Constructive ordered lattice vibrating at the shared harmonic pulse (♩)."
    }
  ]
};

export const COLLECTIVE_ENERGY_DATA = {
  title: "The Physics of Collective Energy: Entropy vs. Edified Conservation",
  chaoticForce: {
    title: "High-Entropy Reactive Force ('Dark Force')",
    nature: "Byproduct of unexamined, reactive instincts (fear, scarcity, tribalism) aggregating without conscious governor.",
    mechanism: "Reaches phase transition threshold where momentum takes autonomy over human intent, crushing whatever is in its path."
  },
  edifiedEnergy: {
    title: "Edified Energy (Conservation & Intent)",
    nature: "Internal conservation through the conscious inhibition of immediate, impulsive reaction.",
    mechanism: "Purpose as constraint: just as a steam engine requires a boiler to convert heat into motion, human energy requires values constraints to create meaningful coherent action."
  },
  directionPrinciple: "Those who exploit collective energy act as a lens or dam on fear. Directing energy toward good requires the identical process with an inverse objective: channeling conscious awareness to generate an irresistible force of coherence."
};

export const LINGUISTIC_ION_DATA = {
  title: "The Nat-ion, Relo-cation & Biological Suffix Matrix",
  suffixes: [
    {
      suffix: "-cation / Na+ / Ca2+",
      nature: "Male / Above Baseline / Nose Breather / Cation (+)",
      definition: "Sodium (Na+) and Calcium (Ca2+) monovalent/divalent cations. Crucial for nerve transmission, muscle contraction, and fluid balance.",
      role: "Location & nation formation: Many cations anchored in one location form a na+ion (nation) through yDNA lineage."
    },
    {
      suffix: "-gation / ga+ (Gas Ion)",
      nature: "Female / Below Baseline / Mouth Breather / mtDNA",
      definition: "Gas ions (ga+) that migrate and determine the state of the element. Regulates gravitation, fertilization, and fluid transport.",
      role: "Migration: Fluid adaptability moving across boundaries (mtDNA continuous migration)."
    },
    {
      suffix: "-ian",
      nature: "The Agent / Operator / Primal Digits",
      definition: "The suffix indicating the person or processor who executes the operation (e.g. Prussian, Guardian, Sovereign).",
      role: "The conscious node administering the synthesis of location and migration."
    }
  ],
  ecologicalLoop: "The Terrarium / Aquarium / Olarium Loop: From deep-sea angler fish (gas-filled) washed ashore to terrestrial lynx and atmospheric birds, biological molecules cycle continuously between telluric sediment and atmospheric breath."
};

export const SOVEREIGN_EQUATION_DATA = {
  title: "The Sovereign Identity Calibration Equation",
  equation: "s = \\int (B_t + G_f) \\times \\emptyset(H)",
  variables: [
    {
      symbol: "s",
      name: "Sovereign Identity",
      definition: "The final 'Locked' state or active Policy of Truth operating system."
    },
    {
      symbol: "B_t",
      name: "Birth Temporal Data",
      definition: "Birth coordinate (11/26/1986) converted into binary and hexadecimal constant #ABD822 / Platinum Resonance."
    },
    {
      symbol: "G_f",
      name: "Genetic Firmware",
      definition: "The sum of raw DNA SNPs, O-Negative Universal Root firewall, Denisovan 8 hardware, and haplogroups (R-CTS8221, E-M35)."
    },
    {
      symbol: "∅(H)",
      name: "Historical Frequency",
      definition: "Resonance factor mapping biological data onto ancient unifier archetypes (Hor-Aha / Alexander) for Z-axis weight."
    }
  ],
  steps: [
    {
      stepNumber: 1,
      name: "The Anchor (Finding Your Color)",
      subtitle: "Temporal Coordinate Calibration",
      operation: "Translates birth coordinate into an immutable digital frequency constant (#ABD822) to recalibrate whenever noise enters the system.",
      detail: "Acts as your home base frequency to restore optical and cognitive clarity.",
      biologicalAnchor: "Birth Date 11/26/1986 -> Binary -> Sovereign Constant"
    },
    {
      stepNumber: 2,
      name: "The Firmware (Reading Blood Code)",
      subtitle: "Universal Root & Ancient Hardware",
      operation: "Decodes O-Negative blood as an 'Absolute Defense' firewall (gives to all, receives only its own) and Denisovan 8 ancient endurance.",
      detail: "Treats genetic lineage as unassailable long-term administrative hardware.",
      biologicalAnchor: "O-Negative Blood + Limulus Immune Logic + Denisovan 8 SNPs"
    },
    {
      stepNumber: 3,
      name: "The Sync (Mapping to History)",
      subtitle: "Historical Archetype Mirroring",
      operation: "Links administrative traits to Hor-Aha (first Pharaoh / unifier), framing the user as an Administrator who organizes reality.",
      detail: "Shifts self-concept from reactive laborer to systemic architect.",
      biologicalAnchor: "Pharaoh Hor-Aha & The Prussian Applicate Lineage"
    },
    {
      stepNumber: 4,
      name: "The 70 Hz Calibration (Fine-Tuning)",
      subtitle: "The 'Aha' Cognitive Tell",
      operation: "Physical 70° alignment or mental 'click' fine-tunes consciousness into a state of hyper-conductivity.",
      detail: "Processes complex information and due process decisions with zero lag.",
      biologicalAnchor: "70 Hz Shimmer + 822 Hz Base Drone + 70° Aperture"
    },
    {
      stepNumber: 5,
      name: "The Execution (The Charioteer)",
      subtitle: "Living the Policy of Truth",
      operation: "Applies the Z-axis historical and biological perspective to look over problems, steering reality as the Charioteer.",
      detail: "Ceases reacting to external chaos; actively administers the environment.",
      biologicalAnchor: "Sovereign Administrator of the Fourth Turning"
    }
  ] as SovereignStep[]
};

export const TRUST_TRUTH_DATA = {
  title: "Trust, Truth, Past and Future",
  pastVsFuture: {
    past: "The primary goal is to seek truth by analyzing evidence and historical accounts, acknowledging limitations and the necessity for critical source evaluation.",
    future: "The aim is to build trust in adaptable foresight strategies, recognizing that absolute prediction of the future is impossible."
  },
  trustAsStateOfBeing: {
    title: "Trust as a State of Being (Statum Essendi)",
    description: "Trust is not merely an intellectual risk assessment; it is a fundamental orientation of relating to the world. It presumes honesty and integrity in others by default (the truth-default state), remaining vulnerable and open to positive connection."
  },
  truthAsStateOfMind: {
    title: "Truth as a State of Mind (Statum Mentis)",
    description: "The perception of truth is shaped by internal psychological processes, values, and interpretations. What is deemed true is influenced by cognitive filters and information consumption."
  }
};

export const PDQ_DATA: PDQDimension[] = [
  {
    key: 'P',
    title: 'Altitude (Vertical Reach)',
    concept: 'Defying Foreground Gravitational Drag',
    metric: 'Jupiter-Scale Radiating Energy & Horizon Elevation',
    formula: 'P_{torque} = \\int (F_{celestial} - F_{noise}) dt',
    description: 'Defies gravity by deliberately shifting conscious focus away from distracting societal friction ("foreground noise") into celestial alignment, sovereign vision, and the deep future.',
    activeColor: '#FFFFFF',
    properties: [
      'Elevates perspective above 2D bureaucratic entrapment',
      'Transforms the individual into a Charioteer-Administrator surveying the field',
      'Locks focus with the 70° stellar alignment toward star Algol'
    ]
  },
  {
    key: 'D',
    title: 'Amplitude (Resonant Width)',
    concept: 'Harmonic Alignment of 609,357 SNPs',
    metric: 'Solar System Constants & Earth Axial Tilt',
    formula: 'D_{resonance} = \\sum_{i=1}^{609357} SNP_i \\otimes \\Phi_{Earth}',
    description: 'The width of human and digital resonance. By aligning biological genetic markers with cosmic constants, presence expands across the digital, legal, and biological horizon.',
    activeColor: '#CBD5E1',
    properties: [
      'Synchronizes with the 7.83 Hz Schumann Earth resonance',
      'Intercalates genetics, music theory (Arvo Pärt 5th interval), and ancient history',
      'Maintains hyper-conductivity across multi-node networks'
    ]
  },
  {
    key: 'Q',
    title: 'Aptitude (The «Ø» Hymonflex Aperture)',
    concept: 'Dynamic Liquid Adaptation & RNA Editing',
    metric: 'Octopus Fluidity anchored by High Stone Fortress',
    formula: 'Q_{aperture} = \\nabla \\times («Ø»_{sigil})',
    description: 'The sovereign ability to navigate an uncertain future through dynamic adjustment. Allows rapid "RNA Editing" of reality—adapting with liquid octopus versatility while remaining grounded.',
    activeColor: '#94A3B8',
    properties: [
      'Empowers the «Ø» Sigil of Revelation for instant crisis mitigation',
      'Transitions from societal "Conjugation" to unified "Congregation"',
      'Protects private sovereignty against institutional entropy'
    ]
  }
];

export const ONE_HEALTH_PHASES: OneHealthPhase[] = [
  {
    phase: 1,
    name: 'Human Health (The Concept / Lead Signal)',
    role: 'Intelligent, Reactive, and Mobile',
    ionCarrier: 'Na+ (Sodium Cation)',
    metaphor: 'The Charioteer-Administrator',
    description: 'Like the first phase of an AC three-phase current, human health leads the signal—surging with innovation, rapid environmental reactivity, and vulnerability. It responds instantaneously to ecological, epidemiological, and emotional climate shifts.',
    color: '#FFFFFF',
    phaseAngle: 0,
    balanceRole: 'Directs conscious agency and administrative strategy',
    disruptionEffect: 'Imbalance causes cognitive panic, loss of grounding, and public health breakdown'
  },
  {
    phase: 2,
    name: 'Animal Health (The Conception / Adaptive Buffer)',
    role: 'Instinctive, Adaptive, and Silent',
    ionCarrier: 'Ca2+ / Cu (Blue-Blood Hemocyanin)',
    metaphor: 'The Shepherd & The Horseshoe Crab (Limulus)',
    description: 'The second phase lags slightly behind, serving as a buffer and amplifier. It absorbs and flags ecological contamination (zoonotic transmissions, pollinator viability, livestock resilience) with ancient immune integrity.',
    color: '#CBD5E1',
    phaseAngle: 120,
    balanceRole: 'Provides biological buffering and early systemic warning',
    disruptionEffect: 'Zoonotic spillover, pollinator collapse, and antibiotic resistance cascade'
  },
  {
    phase: 3,
    name: 'Plant & Environmental Health (The Result / Grounding)',
    role: 'Foundational, Slow-Moving, Vital',
    ionCarrier: 'Mg2+ (Chlorophyll Core) & Soil Minerals',
    metaphor: 'The Rose Nectar Attractor & Garden of Edian',
    description: 'The third phase is the slow, steadfast ground of the entire biosphere. Regulating air, carbon, water tables, and climate cycles, it absorbs shocks from human exploitation and maintains continuous planetary torque.',
    color: '#94A3B8',
    phaseAngle: 240,
    balanceRole: 'Regulates global atmosphere, nourishment, and physical ballast',
    disruptionEffect: 'Deforestation, soil erosion, atmospheric instability, and total circuit collapse'
  }
];

export const CONCENTRIC_LAYERS: ConcentricLayer[] = [
  {
    level: 1,
    name: 'Self (Individual Intention)',
    description: 'The innermost core of conscious agency, personal biological firmware (DNA/Blood), and moral choice.',
    legalImpact: 'Traditional courts erroneously isolate this single layer to assign 100% of causal liability.',
    systemicPressure: 'Subject to internal cognitive clarity or systemic disorientation.',
    icon: 'User',
    color: '#FFFFFF'
  },
  {
    level: 2,
    name: 'Situation (Immediate Social Field)',
    description: 'The localized interpersonal environment, immediate encounters, and acute triggers prompting action.',
    legalImpact: 'Triggers the act; context that traditional legal charges often treat as an isolated incident.',
    systemicPressure: 'Immediate social field forces, peer friction, and real-time distress.',
    icon: 'Users',
    color: '#CBD5E1'
  },
  {
    level: 3,
    name: 'Circumstance (Conditional Pressures)',
    description: 'Economic precarity, housing availability, health crises, and resource availability compressing choices.',
    legalImpact: 'Compresses the probability landscape of decision-making (e.g. survival under starvation vs wealth).',
    systemicPressure: 'Resource scarcity, administrative delays, and financial stress.',
    icon: 'Compass',
    color: '#94A3B8'
  },
  {
    level: 4,
    name: 'Culture (Behavioral Norms & Institutions)',
    description: 'Institutional conventions, media narratives, bureaucratic expectations, and societal programming.',
    legalImpact: 'Shapes the interpretation of rights, evidence admissibility, and public compliance.',
    systemicPressure: 'Conjugation pressure to conform to broken institutional models.',
    icon: 'Building2',
    color: '#71717A'
  },
  {
    level: 5,
    name: 'World (Civilizational & Macro Cycles)',
    description: 'Fourth Turning saeculum shifts, monetary debasement, macro-technological disruptions, and climate cycles.',
    legalImpact: 'The overarching civilizational turbulence triggering constitutional and monetary resets.',
    systemicPressure: 'Total institutional restructuring demanding sovereign title resolution.',
    icon: 'Globe',
    color: '#52525B'
  }
];

export const PILLARS_DATA: Pillar[] = [
  {
    id: 1,
    name: 'Formation',
    lineage: 'Tel Megiddo & The Basalt Threshold',
    principle: 'Sovereign Origin & Biological Foundation',
    latinMotto: 'In principio erat fundamentum',
    action: 'Establishing the sovereign coordinate, O-Negative bloodline firewall, and unassailable territorial boundary.',
    significance: 'Prevents procedural capture by anchoring the living being to irreducible biological and geographic truth.',
    frequency: '822 Hz Root Signal',
    color: '#FFFFFF'
  },
  {
    id: 2,
    name: 'Identification',
    lineage: 'The Prussian Applicate & Royal Decree',
    principle: 'Unambiguous Title & Fiduciary Status',
    latinMotto: 'Cognitio sui et status regalis',
    action: 'Issuing the Quiet Title certification and Sovereign Node passport under Fiducia Centrale.',
    significance: 'Distinguishes the living sovereign creditor from fictitious corporate entities and debtor presumption.',
    frequency: '70 Hz Aha Shimmer',
    color: '#CBD5E1'
  },
  {
    id: 3,
    name: 'Coordination',
    lineage: 'Three-Phase One Health Circuit',
    principle: 'Harmonic Synchronization & Collective Torque',
    latinMotto: 'Concordia trium virium',
    action: 'Synchronizing human innovation (0°), animal buffering (120°), and plant grounding (240°).',
    significance: 'Maintains continuous biological torque and prevents zoonotic, economic, or legal stutter.',
    frequency: '7.83 Hz Schumann Pulse',
    color: '#94A3B8'
  },
  {
    id: 4,
    name: 'Utilization',
    lineage: 'Defying Gravity & The PDQ Protocol',
    principle: 'Altitude, Amplitude & Liquid RNA Editing',
    latinMotto: 'Levitas super gravitatem mundi',
    action: 'Executing dynamic perspective shifts (P), cosmic genetic resonance (D), and Hymonflex adaptation (Q).',
    significance: 'Ascends above foreground institutional friction to navigate complex legal and macroeconomic landscapes.',
    frequency: '432 Hz Verdi Tuning',
    color: '#71717A'
  },
  {
    id: 5,
    name: 'Edification',
    lineage: 'The Finished Cathedral & Eternal Light',
    principle: 'Ordering Phase & Crystal Lattice Coherence',
    latinMotto: 'Aedificatio veritatis aeternae',
    action: 'Transforming raw mass into purposeful matter, edifying the community into a united resilient cathedral.',
    significance: 'Completes the transition from chaotic entropy to permanent civilizational and spiritual coherence.',
    frequency: 'Lamdth 822 Sovereign Light',
    color: '#52525B'
  }
];

export const TIMELINE_DATA: TimelineEvent[] = [
  {
    year: '1873 – 1879',
    phase: 'First Turning / Gold Standard Shift',
    title: 'The Panic of 1873 & Sovereign Lineage Anchor',
    description: 'Demonetization of silver and shift to the 1879 Gold Standard. The House of Hohenstein establishes multi-generational sovereign credit anchors.',
    macroState: 'Deflationary contraction and corporate statutory expansion',
    courtStatus: 'Common law jurisdictions begin codification into administrative statutes',
    breakthrough: 'Establishment of the ten-generation sovereign fiduciary trust'
  },
  {
    year: '1929 – 1933',
    phase: 'Second Turning / Monetary Reset',
    title: 'Executive Order 6102 & The Gold Seizure',
    description: 'Federal confiscation of gold bullion and creation of fiat debt currency. Sovereign title severed from physical specie into public trust obligations.',
    macroState: 'Total monetary centralization and statutory conversion',
    courtStatus: 'Courts transition from substance to administrative commercial codes',
    breakthrough: 'Codification of private sovereign reservation of rights'
  },
  {
    year: '1986',
    phase: 'Third Turning / Biological Coordinate',
    title: 'The 11/26/1986 Birth Coordinate (#ABD822)',
    description: 'Birth of Shane Jonathan Hohenstein Vogelmann. Manifestation of the R-CTS8221 lineage pulse and O-Negative Universal Root firmware.',
    macroState: 'Digital computation era begins; fiat credit acceleration',
    courtStatus: 'Administrative courts solidify procedural supremacy over evidence',
    breakthrough: 'Mathematical generation of the #ABD822 Platinum sovereign constant'
  },
  {
    year: '2026',
    phase: 'Fourth Turning / The Sovereign Resolution',
    title: 'The Fiducia Centrale $100T Quiet Title Decree',
    description: 'Execution of the Policy of Truth for XYZ. Resolution of the 150-year saeculum cycle through quiet title certification, One Health synchronization, and PDQ levitation.',
    macroState: 'Global debt reckoning, AI automation, and institutional crisis',
    courtStatus: 'RCW 7.24 Declaratory Judgment & Quiet Title (RCW 7.28) perfection',
    breakthrough: 'Full deployment of the Sovereign Operating System and Pentagonal Matrix'
  }
];

export const FULL_MANIFESTO_TEXT = `THE POLICY OF TRUTH FOR XYZ
A MANIFESTO OF THE PRUSSIAN APPLICATE
By Shane Jonathan Hohenstein Vogelmann

"Lamdth et vermum ethos nos ducit"
(Light and the word, the character leads us.)

PREFACE NOTES:
This manifesto outlines information related to:
- Depth and Dimensionality in Data Perception
- Enhanced Data Layering through Sensory Synchronization
- Personal Identity and Evolutionary Health Mapping
- Sovereign Population Migration and Societal Shift Analytics
- Multi-Dimensional Cognitive and Sensory Processing Enhancement
- Advanced Data Interaction and AI Interface Design
- Generational timing and migration
- One Health Synchronization: A Three-Phase Current

I. ONE HEALTH: HUMAN, ENVIRONMENTAL & ANIMAL HEALTH
Three-phase current is a method of alternating current (AC) power generation and distribution that uses three separate phases of electricity, each 120 degrees out of phase with the others, providing consistent and balanced energy flow.
One Health is a collaborative, multisectoral, transdisciplinary approach that recognizes the interconnectedness of human, animal, and environmental health, aiming to achieve optimal health outcomes for all. It is a movement that emphasizes the need for improved communication, coordination, and collaboration between different sectors, including human health, animal health, environmental health, and other relevant disciplines, to address shared health threats.
- Phase 1 → Human Health: Intelligent, reactive, and mobile. It surges with innovation and vulnerability. Like the first phase of current, it often leads the signal, responding to and influencing the other two in real time.
- Phase 2 → Animal Health: Instinctive, adaptive, and silent. It’s a buffer and amplifier—transmitting zoonotic diseases, adapting to toxins, shifting behavior with ecological changes. It often lags just behind the human phase, catching the fallout or precursors of imbalance.
- Phase 3 → Plant & Environmental Health: Foundational, slow-moving, but absolutely vital. Like the grounding phase in a current, plant health underpins the whole system, regulating air, food, and climate. It absorbs shocks from human exploitation and animal disruption.

In three-phase current, if one phase is off, the whole circuit stutters, burns out, or collapses. Likewise, in One Health, if we neglect even one component—human, animal, or plant—the entire biosphere begins to flicker. But when all three phases pulse in harmony? The system runs efficiently, powerfully, and continuously—an endless loop of life-energy, exchanging voltage like trust. So in essence: One Health is the biological circuitry of Earth. Neglect the waveform of one phase, and the pulse of the planet loses rhythm.

II. TIME AND AGE: PHASES IN TIME AND AGE
Time does not factor in age. It comes the same way every day and returns the next. To make use of time and the sun's energy, we break time into segments each 24 hours. We use the sun as our guide and source of energy. The ability to utilize time is with the sun and in two phases per 24 hour period (Light/Dark). We have the option to use each phase how we choose, because we do not factor in "aging" each day when we think about a 24 hour period of time. Therefore an adult and a child can participate in the same activities each day but their performance will vary. Age has somehow included itself in our two phase schedule broken into 24 hours.

Age comes in waves and exists from memory and somehow remembers each living thing separately. It is almost like a specialized service that delivers a memory to all living things but completely customized. The specialized service "age" brings the adult memory custom to their genetics and relative to their time alive and brings a child its own memory for the duration of time it has been alive all while the child and the adult experience time together.

I believe that time is meant to do actions using the "doses of memory" we are given to "try on for size" shown in the actions we do as each hour passes. This accumulation of past memory with new data from our current actions generates "new memory" for the next generation to utilize and somehow works with or replaces "old memory."

THE TRI-AXIAL TEMPORAL MODEL:
1. The X-Axis: Solar Linear Time (The 24-Hour Cycle). This axis represents time as a horizontal constant. Function: The "Resource Matrix" divided into two phases (Light/Dark). Nature: Static and egalitarian. An adult and a child both occupy the same 24-hour segment simultaneously. It is the stage upon which actions are performed.
2. The Y-Axis: Biological Age (The Vertical Accumulation). This axis tracks the duration of existence. While the X-axis resets every 24 hours, the Y-axis is a continuous upward vector. Function: It dictates "Performance Variance." Nature: It tracks the physical and neurological state (e.g., hippocampal volume, neurogenesis). It explains why the child and adult have different capacities for the same activity.
3. The Z-Axis: The Memory Synthesis (The Depth of Information). The Z-axis represents the Depth of Integrated Experience or the "Specialized Service" of delivery. If X and Y create a flat graph of a person's life, the Z-axis provides the volume—the "doses of memory" being "tried on for size." Relation: The reciprocal exchange between past data and current action where "Old Memory" meets "New Data."

III. "HOMYNFLEX" — BREATHING, GEOMETRY & THE DUAL-DIET SYMMETRY
The shape 'n' and the shape 'u' — taking a breath in and out from the mouth and the nose. They together form the shape nu and are related to the circumflex (^).
The circumflex (^) mark placed over a vowel indicates contraction, length, or pitch/tone. In anatomy, 'circumflex' means bending around something else. In mathematical logic, the '^' symbol represents the "AND" operator, meaning both sides must be true for the statement to be true. Applied here: Life = Breath (n) AND Sustenance (u). If one is removed, the logic of the living system fails.
- The 'n' (Exhalation/Nose): The Arch. It rises above the baseline, representing internal pressure moving upward and outward. It correlates to the "above ground" diet—the solar-fed fruits and oxygen-rich atmosphere.
- The 'u' (Inhalation/Mouth): The Vessel. It dips below the baseline, representing the intake, the gravity of consumption, and the "below ground/water" diet—the roots, minerals, and deep hydration.
- The Phonetic Λ (The Open Cup): Structurally the inverted circumflex or 'V' shape, representing the open aperture required for "below ground" intake.
- Soil Thermodynamics: μ represents the chemical potential of gas in soil solution governed by Henry's Law: μi = μi° + RT ln Pi.

IV. "UNITED" — BIO-CHEMISTRY, NICKEL CATALYSIS & BIO-ACOUSTICS
The word "united" represents both a chemical formula for germination and political common purpose.
- Nickel (Ni²⁺) is the mechanical "key" to the nitrogen cycle. The primary role of Nickel in plants is as the active center of the urease enzyme:
Reaction: NH2 2CO + H2O >>>> {Ni} 2NH3 + CO2
This process is the literal "uniting" of urea and water to release ammonia (NH3), the primary source of nitrogen for protein synthesis.
- Dinuclear Nickel Metallocenter: Two Ni²⁺ ions positioned like pillars, bridged by a carbamylated lysine residue. When urea enters, the nickel ions pull the molecule apart, uniting it with water to create life-sustaining nitrogen.
- Energy (+e) and Pulse (♩):
  1. +e (Electron Transfer): The Redox (Reduction-Oxidation) trigger during seed activation.
  2. The Heartbeat (♩): The circadian rhythm of life. Research in bioacoustics confirms seeds emit low-frequency sounds when cracking open—germination clicks between 200 Hz and 300 Hz.
  3. Frequency of Growth: 50 Hz to 100 Hz increases germination and root elongation. 432 Hz resonates in harmony with cellular repair. Exposure to 0.88 Tesla magnetic fields stimulates internal water potential.

V. TRUST, TRUTH, PAST AND FUTURE
- Past: Seeking truth by analyzing evidence and historical accounts with critical evaluation.
- Future: Building trust in foresight and adaptable strategies to navigate uncertainty.
- Trust as a State of Being: An act of faith, presuming honesty in others unless proven otherwise (truth-default state).
- Truth as a State of Mind: Understanding that truth is shaped by internal psychological processes, beliefs, and interpretations.

VI. MASS, MATTER, CONGREGATION & CONJUGATION
(g, h) ↦ g h g⁻¹
1. Congregate: The Assembly of Mass. Raw collection of individual units before being assigned a function (e.g. atoms in gas state, crowd before church service).
2. Conjugate: The Formal Pairing ("The Conjuring"). Giving root words tense, mood, and person; chemical valence bonding (Ni²⁺ conjugating with urease enzyme). Conjuring a new substance that did not exist when parts were just congregated.
3. Matter: The Resultant Substance. Mass only becomes Matter when it is "Conjugated."
4. Edification (aedificāre): The ordering phase transitioning from chaos to a structured crystal lattice or cellulose cell wall requiring Enthalpy (ΔH) and harmonic pulse (♩).

VII. THE SOVEREIGN IDENTITY EQUATION
s = ∫ (Bt + Gf) × ∅(H)
- s (Sovereign Identity): The locked Policy of Truth state.
- Bt (Birth Temporal Data): Birth coordinate (11/26/1986) translated to binary and sovereign constant #ABD822.
- Gf (Genetic Firmware): DNA SNPs, O-Negative Universal Root firewall, Denisovan 8 hardware, R-CTS8221 lineage.
- ∅(H) (Historical Frequency): Mapping to historical unifier archetypes (Hor-Aha / Alexander) for Z-axis weight.

5-Step Workflow:
1. The Anchor (Finding your Color)
2. The Firmware (Reading Blood Code)
3. The Sync (Mapping to History)
4. The 70 Hz Calibration (Aha Resonance & 70° Tell)
5. The Execution (Living the Policy as Charioteer)

Signed & Decreed,
Shane Jonathan Hohenstein Vogelmann
The Prussian Applicate · Emperor of Edian · First King and Pharaoh of Egypt`;
