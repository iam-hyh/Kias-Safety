export type PageRoute =
  | '/'
  | '/services'
  | '/about'
  | '/accreditations'
  | '/insights'
  | '/privacy'
  | '/terms';

export type VisualVariant =
  | 'hero'
  | 'lifting-equipment'
  | 'lifting-accessories'
  | 'scaffolding'
  | 'safety-audits'
  | 'evaluation'
  | 'training'
  | 'spotlight'
  | 'about'
  | 'industry-construction'
  | 'industry-industrial'
  | 'industry-warehousing'
  | 'industry-marine'
  | 'industry-facilities';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  detail: string;
  deliverables: string[];
  visual: VisualVariant;
}

export interface CredentialItem {
  id: string;
  tag: string;
  name: string;
  shortName: string;
  description: string;
  status: string;
  scope: string;
  validUntil: string;
}

export interface InsightArticle {
  slug: string;
  category: string;
  title: string;
  readTime: string;
  summary: string;
  sections: {
    heading: string;
    body: string;
  }[];
  takeaways: string[];
}

export const CONTACT_INFO = {
  phoneDisplay: '+971 4 272 6676',
  phoneHref: 'tel:+97142726676',
  email: 'sales@kiassafety.com',
  emailHref: 'mailto:sales@kiassafety.com',
  location: 'Deira, Dubai, UAE',
  coverage: 'Dubai & All UAE Emirates',
  hours: 'Sunday – Thursday, 8:00 AM – 6:00 PM GST',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'lifting-equipment',
    index: '01',
    title: 'Lifting Equipment Inspection',
    summary:
      'Inspection and testing for tower cranes, mobile cranes, truck-mounted cranes, hoists, overhead cranes, forklifts, vehicle lifts, and other listed equipment.',
    detail:
      'Comprehensive third-party thorough examination and functional testing for heavy lifting machinery operating across construction, logistics, and industrial facilities.',
    deliverables: [
      'Tower cranes, mobile cranes, and loader cranes',
      'Overhead travelling cranes, gantry cranes, and hoists',
      'Forklifts, telehandlers, and vehicle lifts',
    ],
    visual: 'lifting-equipment',
  },
  {
    id: 'lifting-accessories',
    index: '02',
    title: 'Lifting Accessories Inspection',
    summary:
      'Inspection of shackles, hooks, chain slings, webbing slings, wire rope slings, and related lifting accessories.',
    detail:
      'Detailed visual and dimensional examination of below-the-hook rigging gear to verify working load limits, wear tolerances, and tagging integrity.',
    deliverables: [
      'Shackles, eyebolts, master links, and hooks',
      'Chain slings, webbing slings, and wire rope slings',
      'Spreader beams and lifting frames',
    ],
    visual: 'lifting-accessories',
  },
  {
    id: 'scaffolding',
    index: '03',
    title: 'Scaffolding Inspection',
    summary:
      'Inspection of supported, rolling, and mobile scaffolding systems, including relevant mobile elevating work platforms where applicable.',
    detail:
      'Structural stability, bracing, tie-in, guardrail, and foundation checks for access systems prior to handover and at scheduled intervals.',
    deliverables: [
      'Supported tube-and-coupler and system scaffolds',
      'Rolling and mobile access towers',
      'Mobile elevating work platforms (MEWPs)',
    ],
    visual: 'scaffolding',
  },
  {
    id: 'safety-audits',
    index: '04',
    title: 'Safety Surveys & Auditing',
    summary:
      'Workplace safety surveys, safety audit reports, contractor safety plans, and reviews of relevant site safety practices.',
    detail:
      'Independent site walkthroughs and structured compliance reviews designed to identify operational hazards and benchmark site controls.',
    deliverables: [
      'Workplace safety surveys and gap assessments',
      'Structured safety audit reports with prioritized actions',
      'Contractor safety plan and site practice reviews',
    ],
    visual: 'safety-audits',
  },
  {
    id: 'evaluation',
    index: '05',
    title: 'Equipment Evaluation & Incident Reporting',
    summary:
      'Equipment damage and loss evaluations, accident investigation, and reporting services.',
    detail:
      'Objective technical assessment following mechanical failure, overload events, or site incidents, documented for engineering and insurance stakeholders.',
    deliverables: [
      'Equipment damage and loss technical evaluations',
      'Root-cause accident and incident investigations',
      'Photographic and engineering condition dossiers',
    ],
    visual: 'evaluation',
  },
  {
    id: 'training',
    index: '06',
    title: 'Safety Training & Specialist Services',
    summary:
      'Safety training including basic safety, general safety, scaffold erector, and safety supervisor courses, plus emergency escape plans where appropriate.',
    detail:
      'Practical, role-specific training programs equipping site crews and supervisors with actionable hazard recognition and safe operating procedures.',
    deliverables: [
      'Basic safety and general workplace safety courses',
      'Scaffold erector and safety supervisor training',
      'Emergency escape plans where appropriate',
    ],
    visual: 'training',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'iso-17020',
    tag: 'Inspection body standard',
    name: 'ISO/IEC 17020',
    shortName: 'ISO/IEC 17020',
    description:
      'Requirements for the competence, impartiality, and consistency of bodies performing inspection.',
    status: 'Scope verification in progress',
    scope: 'Inspection activities per published schedule',
    validUntil: 'Confirmed upon document release',
  },
  {
    id: 'eiac',
    tag: 'Accreditation body',
    name: 'Emirates International Accreditation Centre (EIAC)',
    shortName: 'Emirates International Accreditation Centre (EIAC)',
    description:
      'Accreditation framework issued by EIAC covering listed inspection services within scope.',
    status: 'Scope verification in progress',
    scope: 'Listed lifting & industrial inspection categories',
    validUntil: 'Confirmed upon document release',
  },
  {
    id: 'dubai-municipality',
    tag: 'Regulatory reference',
    name: 'Dubai Municipality',
    shortName: 'Dubai Municipality reference',
    description:
      'Relevant municipal reference and regulatory compliance alignment for inspection activities in Dubai.',
    status: 'Reference verification in progress',
    scope: 'Applicable Dubai jurisdiction activities',
    validUntil: 'Confirmed upon document release',
  },
  {
    id: 'jafza-trakhees',
    tag: 'Free zone approval',
    name: 'JAFZA / Trakhees',
    shortName: 'JAFZA / Trakhees approvals',
    description:
      'Approvals relevant to inspection and safety consultancy work carried out within free zone jurisdictions.',
    status: 'Reference verification in progress',
    scope: 'Designated free zone operations where applicable',
    validUntil: 'Confirmed upon document release',
  },
];

export const INDUSTRIES = [
  {
    id: 'construction',
    title: 'Construction & Infrastructure',
    description: 'Tower cranes, hoists, scaffolding, and contractor site safety audits across civil and commercial developments.',
    visual: 'industry-construction' as VisualVariant,
  },
  {
    id: 'industrial',
    title: 'Industrial Facilities & Manufacturing',
    description: 'Overhead bridge cranes, gantry hoists, and workplace safety assessments for fabrication and processing plants.',
    visual: 'industry-industrial' as VisualVariant,
  },
  {
    id: 'warehousing',
    title: 'Warehousing & Logistics',
    description: 'Forklifts, reach trucks, loading-bay lifting gear, and safe material-handling equipment verification.',
    visual: 'industry-warehousing' as VisualVariant,
  },
  {
    id: 'marine',
    title: 'Marine & Port Operations',
    description: 'Quayside cranes, rigging accessories, wire rope slings, and heavy-lift marine terminal inspections.',
    visual: 'industry-marine' as VisualVariant,
  },
  {
    id: 'facilities',
    title: 'Facilities & Equipment Management',
    description: 'Vehicle lifts, MEWPs, periodic condition evaluations, and maintenance documentation support.',
    visual: 'industry-facilities' as VisualVariant,
  },
];

export const PROCESS_STEPS = [
  {
    num: 'Step 01',
    title: 'Tell Us What You Need',
    description: 'Share the equipment type, quantity, site location, and inspection requirements.',
  },
  {
    num: 'Step 02',
    title: 'Coordinate the Inspection',
    description: 'The KIAS team reviews the request and coordinates the appropriate next steps.',
  },
  {
    num: 'Step 03',
    title: 'Inspection & Assessment',
    description: 'Qualified personnel carry out the agreed inspection activities within the applicable scope and procedures.',
  },
  {
    num: 'Step 04',
    title: 'Findings & Reporting',
    description: 'Receive the relevant inspection documentation and findings, including recommendations where applicable.',
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    slug: 'regular-lifting-equipment-inspections',
    category: 'Lifting Equipment',
    title: 'Keep Your Business Safe and Efficient with Regular Lifting Equipment Inspections',
    readTime: '4 min read',
    summary:
      'Scheduled third-party examinations detect structural fatigue, wire rope wear, and limit-switch drift before an unplanned breakdown halts site operations.',
    sections: [
      {
        heading: 'Preventing unscheduled downtime on active sites',
        body: 'Cranes, hoists, and forklifts operate under cyclic loads, high ambient heat, and dusty UAE site conditions. Routine pre-use checks by operators remain essential, yet subtle mechanical fatigue—such as hook throat elongation, hydraulic weep, or drum grooving—often develops gradually between daily checks.',
      },
      {
        heading: 'Independent judgment and clear corrective records',
        body: 'An impartial third-party inspection separates inspection findings from maintenance budgets. When defects or borderline wear items are documented clearly with photographs and severity classifications, site engineers can schedule targeted repairs rather than reacting to emergency failures.',
      },
      {
        heading: 'Integrating rigging accessories into the same cycle',
        body: 'Lifting machines are only as reliable as the shackles, master links, and slings beneath the hook. Aligning accessory inspection registers with primary crane examination dates keeps site compliance dossiers cohesive and audit-ready.',
      },
    ],
    takeaways: [
      'Maintain an up-to-date asset register linking serial numbers to inspection dates.',
      'Quarantine damaged slings or unidentifiable shackles immediately rather than returning them to tool cribs.',
      'Review recommended corrective actions promptly after every periodic examination.',
    ],
  },
  {
    slug: 'scaffold-design-calculations-uae',
    category: 'Scaffolding',
    title: '5 Key Factors for Safe and Effective Scaffold Design Calculations in UAE',
    readTime: '5 min read',
    summary:
      'From wind-load exposure on coastal towers to bearing-capacity checks on compacted sand, sound scaffold engineering depends on local site conditions.',
    sections: [
      {
        heading: '1. Ground bearing capacity and sole-board distribution',
        body: 'Scaffold leg loads concentrate substantial force over small baseplate footprints. On newly backfilled or coastal UAE ground, verifying soil bearing capacity and sizing timber sole boards prevents differential settlement.',
      },
      {
        heading: '2. Intended duty class and platform load combinations',
        body: 'Light inspection access carries very different live loads than masonry or facade cladding storage. Design calculations must reflect peak material stacking, crew density, and dynamic hoisting impacts.',
      },
      {
        heading: '3. Wind exposure and facade sheeting effects',
        body: 'Debris netting or containment sheeting dramatically increases lateral wind drag. Tie patterns, anchor pull-out capacities, and ledger bracing must account for both prevailing gusts and height exposure.',
      },
      {
        heading: '4. Tie spacing, facade geometry, and cantilevered spans',
        body: 'Where architectural recesses or MEP openings interrupt regular tie grids, lattice beams or raker shores must transfer lateral loads cleanly back to primary structural elements.',
      },
      {
        heading: '5. Independent pre-handover inspection',
        body: 'Even rigorous calculations only protect crews when site erection matches the approved drawing. Independent inspection verifies coupler torque, transom spacing, guardrails, and safe access ladders before tagging for use.',
      },
    ],
    takeaways: [
      'Verify ground conditions and drainage before setting baseplates.',
      'Never add containment sheeting to an existing scaffold without re-checking tie loads.',
      'Ensure erected geometry matches signed-off calculations prior to handover.',
    ],
  },
  {
    slug: 'construction-safety-workers-and-equipment',
    category: 'Construction Safety',
    title: 'Construction Safety: 4 Tips to Ensure Your Workers and Equipment Are Safe',
    readTime: '4 min read',
    summary:
      'Coordinating operator competency, pre-lift planning, verified equipment condition, and structured site audits builds dependable daily site discipline.',
    sections: [
      {
        heading: '1. Match operator training to specific site tasks',
        body: 'General site inductions are only a starting point. Personnel erecting scaffolds, rigging suspended loads, or supervising high-risk zones need role-specific training reinforced by regular toolbox briefings.',
      },
      {
        heading: '2. Verify equipment condition before mobilization',
        body: 'Checking inspection documentation and physical machine condition before cranes or MEWPs enter an active work zone eliminates last-minute stand-downs at the site gate.',
      },
      {
        heading: '3. Maintain clear exclusion zones during lifting operations',
        body: 'Clear banksman signalling, tag lines, and physical barricades keep personnel out of suspended load paths and crane slewing radii.',
      },
      {
        heading: '4. Act on workplace safety survey findings',
        body: 'Safety audits deliver value only when observations translate into closed-out corrective actions. Assigning clear owners and target dates turns audit reports into measurable site improvements.',
      },
    ],
    takeaways: [
      'Confirm equipment inspection records prior to mobilization.',
      'Establish clear exclusion zones and communication protocols for every lift.',
      'Track safety survey corrective actions through to documented closure.',
    ],
  },
];
