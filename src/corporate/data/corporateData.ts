import {
  ProjectSampleItem,
  ResourceArticle,
  SolutionCategory,
} from '../types/corporate';

export const CORPORATE_ASSETS = {
  heroCommercial: '/src/assets/images/corp_hero_commercial_1796369688523.jpg',
  solutionMep: '/src/assets/images/corp_solution_mep_1796369688391.jpg',
  solutionInterior: '/src/assets/images/corp_solution_interior_1796369688003.jpg',
  solutionFurniture: '/src/assets/images/corp_solution_furniture_1796369689765.jpg',
  productMaterials: '/src/assets/images/corp_product_materials_1796369688531.jpg',
  projectIndustrial: '/src/assets/images/corp_project_industrial_1796369690198.jpg',
} as const;

export const COMPANY_PUBLIC_META = {
  name: 'DALAPAN PERSADA',
  positioning: 'TOTAL BUILDING SOLUTIONS',
  tagline: 'Building Solutions. Engineering Excellence.',
  heroHeadline: 'From Concept to Completion.',
  supportingStatement: 'We Build. We Engineer. We Deliver.',
  // Official address, phone, email, and legal numbers will be supplied once finalized
  contactPlaceholders: {
    officeAddress: '[Official Office Address Placeholder — To Be Confirmed]',
    telephone: '[Official Telephone Placeholder — To Be Confirmed]',
    email: '[Official Corporate Email Placeholder — To Be Confirmed]',
    operatingHours: 'Monday – Friday · 08:30 – 17:00 WIB (Placeholder)',
  },
} as const;

export const APPROACH_STEPS = [
  {
    number: '01',
    title: 'UNDERSTAND',
    description: 'Understand client requirements and project needs.',
  },
  {
    number: '02',
    title: 'PLAN & ENGINEER',
    description: 'Develop technical planning and suitable solutions.',
  },
  {
    number: '03',
    title: 'SOURCE & PROCURE',
    description: 'Source and procure the required materials.',
  },
  {
    number: '04',
    title: 'EXECUTE',
    description: 'Coordinate and execute project activities.',
  },
  {
    number: '05',
    title: 'DELIVER & SUPPORT',
    description: 'Complete the work and provide appropriate support.',
  },
] as const;

export const SKETCH_TO_REALITY_SEQUENCE = [
  {
    step: '01',
    label: 'CONCEPT',
    caption: 'Functional briefs translated into spatial & technical sketches.',
  },
  {
    step: '02',
    label: 'DESIGN',
    caption: 'Architectural coordination, interior planning & detailing.',
  },
  {
    step: '03',
    label: 'ENGINEERING',
    caption: 'Structural, civil & MEP system calculations and specifications.',
  },
  {
    step: '04',
    label: 'EXECUTION',
    caption: 'Material procurement, site supervision & fabrication control.',
  },
  {
    step: '05',
    label: 'COMPLETION',
    caption: 'Testing, commissioning & structured project handover.',
  },
] as const;

export const SOLUTIONS_DATA: SolutionCategory[] = [
  {
    id: 'sol-civil',
    number: '01',
    slug: 'civil-construction',
    title: 'CIVIL & CONSTRUCTION',
    shortTitle: 'Civil & Construction',
    summary: 'Building construction, civil works, renovation, and structural solutions.',
    overview:
      'Integrated civil engineering and building construction services spanning site preparation, reinforced concrete and steel structures, commercial envelopes, and structural renovations executed under coordinated field supervision.',
    sketchTheme: 'civil',
    imageUrl: CORPORATE_ASSETS.projectIndustrial,
    imageAlt: 'Commercial and industrial structural building exterior',
    scopeOfServices: [
      'Site earthworks, foundations, and structural concrete framing',
      'Structural steel erection and industrial clear-span enclosures',
      'Commercial, office, and residential building construction',
      'Building envelope upgrades, facade works, and structural renovation',
      'Site drainage, hardscape paving, and utility civil works',
    ],
    capabilities: [
      'Constructability review and method statement preparation',
      'Integrated structural and architectural coordination',
      'Quality inspection checklists across foundation and superstructure stages',
      'Schedule sequencing and subcontractor site coordination',
    ],
    typicalApplications: [
      'Commercial Office Buildings',
      'Industrial Warehouses & Workshops',
      'Retail & Shophouse Units',
      'Residential Developments & Renovations',
    ],
    relatedProductIds: [],
  },
  {
    id: 'sol-mep',
    number: '02',
    slug: 'mep',
    title: 'MECHANICAL, ELECTRICAL & PLUMBING',
    shortTitle: 'Mechanical, Electrical & Plumbing',
    summary: 'Integrated mechanical, electrical, and plumbing building systems.',
    overview:
      'End-to-end engineering, supply, installation, and commissioning of building utilities—aligning HVAC, power distribution, lighting, plumbing, and fire protection cleanly with architectural and structural schedules.',
    sketchTheme: 'mep',
    imageUrl: CORPORATE_ASSETS.solutionMep,
    imageAlt: 'Clean modern mechanical, electrical, and HVAC building utility room',
    scopeOfServices: [
      'HVAC ductwork, chilled water piping, and ventilation systems',
      'Low-voltage switchgear, main distribution panels, and cabling containment',
      'Clean water supply, sanitary drainage, and pump room installations',
      'Architectural and industrial task lighting coordination',
      'System testing, balancing, and commissioning documentation',
    ],
    capabilities: [
      'Single-discipline or combined MEP coordination drawings',
      'Load alignment with structural and ceiling plenum clearances',
      'Structured cable tray and utility riser organization',
      'Maintenance accessibility and equipment labeling standards',
    ],
    typicalApplications: [
      'Plant & Utility Rooms',
      'Commercial Office Floors',
      'Industrial Production Spaces',
      'Multi-Unit Building Infrastructures',
    ],
    relatedProductIds: [],
  },
  {
    id: 'sol-interior',
    number: '03',
    slug: 'interior-fit-out',
    title: 'INTERIOR & FIT-OUT',
    shortTitle: 'Interior & Fit-Out',
    summary: 'Interior development, space planning, and fit-out solutions.',
    overview:
      'Practical and refined interior architecture execution for workplaces, commercial spaces, and residences—connecting partition geometry, acoustic comfort, ceiling systems, and MEP integration into cohesive rooms.',
    sketchTheme: 'interior',
    imageUrl: CORPORATE_ASSETS.solutionInterior,
    imageAlt: 'Modern corporate office interior fit-out with timber ceiling baffles and acoustic glass',
    scopeOfServices: [
      'Space planning, partition framing, and acoustic glazed systems',
      'Ceiling systems, timber baffle installations, and recessed lighting coves',
      'Flooring preparation, stone, timber, and architectural concrete finishes',
      'Wall paneling, surface coatings, and corridor wayfinding integration',
      'Turnkey commercial tenant fit-out and workplace refurbishment',
    ],
    capabilities: [
      'Seamless coordination between interior details and ceiling MEP fixtures',
      'Consistent finish tolerances across partitions, doors, and glazing',
      'Material sample mockups prior to bulk site installation',
      'Phased floor-by-floor delivery to reduce operational disruption',
    ],
    typicalApplications: [
      'Corporate Headquarters & Executive Suites',
      'Showrooms & Client Reception Areas',
      'Commercial Retail & Hospitality Spaces',
      'Private Residential Interiors',
    ],
    relatedProductIds: ['INF-CB-002', 'INF-LA-001', 'INF-IF-001'],
  },
  {
    id: 'sol-furniture',
    number: '04',
    slug: 'custom-furniture',
    title: 'CUSTOM FURNITURE',
    shortTitle: 'Custom Furniture',
    summary: 'Custom-designed furniture, manufacturing, and furnishing solutions.',
    overview:
      'Bespoke millwork, built-in cabinetry, and steel-and-timber loose furniture designed to exact room dimensions, fabricated under workshop quality controls, and installed directly on site.',
    sketchTheme: 'furniture',
    imageUrl: CORPORATE_ASSETS.solutionFurniture,
    imageAlt: 'Custom natural oak credenza and matte black steel architectural shelving',
    scopeOfServices: [
      'Custom credenzas, executive desks, and conference room tables',
      'Built-in storage walls, wardrobes, and architectural pantry cabinetry',
      'Mixed-material steel frame and solid veneer display shelving',
      'Reception counters and integrated power/data furniture cutouts',
      'On-site measurement, shop drawings, delivery, and final leveling',
    ],
    capabilities: [
      'Dimension-accurate shop drawings derived from actual room surveys',
      'Controlled hardware integration, concealed hinges, and cable routing',
      'Consistent wood veneer matching and powder-coated metalwork',
      'Direct coordination with interior fit-out completion timelines',
    ],
    typicalApplications: [
      'Boardrooms & Workstations',
      'Built-in Commercial Storage & Libraries',
      'Pantry & Kitchen Cabinetry',
      'Custom Residential Joinery',
    ],
    relatedProductIds: ['INF-CB-001', 'INF-KS-002', 'INF-OF-001'],
  },
  {
    id: 'sol-materials',
    number: '05',
    slug: 'building-materials',
    title: 'BUILDING MATERIALS & PROCUREMENT',
    shortTitle: 'Building Materials & Procurement',
    summary: 'Building material sourcing, product supply, and project procurement.',
    overview:
      'Centralized sourcing, specification matching, and scheduled material delivery supporting both integrated Dalapan Persada projects and external client procurement requirements.',
    sketchTheme: 'materials',
    imageUrl: CORPORATE_ASSETS.productMaterials,
    imageAlt: 'Anodized aluminum profile, black steel structural bracket, and precast concrete material sample',
    scopeOfServices: [
      'Structural steel components, fasteners, and architectural brackets',
      'Aluminum extrusion profiles, glazing frames, and facade accessories',
      'Precast concrete elements, partition boards, and surface finishes',
      'MEP containment hardware, conduits, and utility accessories',
      'Bill-of-Quantity (BOQ) material consolidation and site delivery scheduling',
    ],
    capabilities: [
      'Specification alignment against architectural and engineering drawings',
      'Consolidated batch ordering to align with construction milestones',
      'Pre-delivery inspection of dimensions, finishes, and packaging',
      'Unified procurement accountability through one single building partner',
    ],
    typicalApplications: [
      'Multi-Trade Construction Sites',
      'Interior Fit-Out Contractors & Developers',
      'Industrial Facility Maintenance',
      'Architectural Facade Assemblies',
    ],
    relatedProductIds: [],
  },
];


export const SAMPLE_PROJECTS: ProjectSampleItem[] = [
  {
    id: 'proj-commercial-hq',
    slug: 'modular-commercial-office-building-sample',
    name: 'Integrated Commercial Office Headquarters (Sample)',
    category: 'Civil & Construction',
    locationPlaceholder: '[Sample Location — Greater Jakarta Region]',
    shortDescription:
      'Sample prototype project illustrating end-to-end structural concrete framing, curtain wall facade, and workplace interior coordination.',
    overview:
      'Placeholder portfolio record demonstrating how Dalapan Persada structures multi-discipline delivery—from structural shell and glazing envelope through interior partitioning and mechanical coordination. Actual completed client records will replace sample items upon DALAPAN OS synchronization.',
    scopeSummary: [
      'Three-level reinforced concrete & structural steel commercial frame',
      'Unitized aluminum glass curtain wall and architectural concrete piers',
      'Coordinated central HVAC, electrical distribution, and interior workplace floors',
    ],
    solutionTags: ['Civil & Construction', 'MEP Systems', 'Interior & Fit-Out'],
    imageUrl: CORPORATE_ASSETS.heroCommercial,
    imageAlt: 'Modern commercial concrete and glass office building exterior',
    sketchTheme: 'commercial',
    isSampleData: true,
  },
  {
    id: 'proj-industrial-hub',
    slug: 'industrial-logistics-hub-canopy-sample',
    name: 'Industrial Logistics & Office Facility (Sample)',
    category: 'Industrial & Logistics',
    locationPlaceholder: '[Sample Location — Industrial Estate Corridor]',
    shortDescription:
      'Sample prototype project showcasing clear-span structural steel loading bays integrated with a three-story administrative wing.',
    overview:
      'Placeholder industrial portfolio item highlighting coordinated civil hardstands, cantilevered structural steel canopies, insulated wall panels, and streamlined administrative office frontage.',
    scopeSummary: [
      'Reinforced industrial slab and external concrete apron hardscape',
      'Cantilevered steel entrance canopy and loading dock framing',
      'Administrative office glazing and coordinated utility plant room',
    ],
    solutionTags: ['Civil & Construction', 'Building Materials & Procurement'],
    imageUrl: CORPORATE_ASSETS.projectIndustrial,
    imageAlt: 'Completed modern industrial logistics hub with cantilevered steel canopy',
    sketchTheme: 'civil',
    isSampleData: true,
  },
  {
    id: 'proj-central-mep',
    slug: 'central-building-mep-plant-room-sample',
    name: 'Central HVAC & Switchgear Plant Installation (Sample)',
    category: 'MEP Engineering',
    locationPlaceholder: '[Sample Location — Commercial Facility]',
    shortDescription:
      'Sample prototype project demonstrating structured chilled-water piping, overhead containment, and electrical switchgear integration.',
    overview:
      'Placeholder MEP engineering portfolio item demonstrating clean equipment spacing, brushed insulated piping runs, organized cable tray geometry, and accessible maintenance clearances.',
    scopeSummary: [
      'Chilled water manifold piping and pressure gauge instrumentation',
      'Overhead galvanized cable ladder and perforated tray routing',
      'Low-voltage main switchgear assembly and commissioning',
    ],
    solutionTags: ['Mechanical, Electrical & Plumbing'],
    imageUrl: CORPORATE_ASSETS.solutionMep,
    imageAlt: 'Clean modern MEP utility room with stainless piping and switchgear',
    sketchTheme: 'mep',
    isSampleData: true,
  },
  {
    id: 'proj-executive-fitout',
    slug: 'corporate-workplace-interior-fitout-sample',
    name: 'Open-Plan Corporate Workplace Fit-Out (Sample)',
    category: 'Interior & Fit-Out',
    locationPlaceholder: '[Sample Location — Commercial Office Tower]',
    shortDescription:
      'Sample prototype project featuring timber ceiling baffles, acoustic glass meeting suites, and bespoke built-in cabinetry.',
    overview:
      'Placeholder interior & custom furniture showcase illustrating cohesive spatial zoning—pairing quiet enclosed meeting boxes with sunlit collaborative zones and custom storage walls.',
    scopeSummary: [
      'Acoustic matte black framed glass meeting room partitions',
      'Modular oak timber ceiling baffle installation with linear lighting',
      'Custom conference tables, workstations, and pantry cabinetry',
    ],
    solutionTags: ['Interior & Fit-Out', 'Custom Furniture'],
    imageUrl: CORPORATE_ASSETS.solutionInterior,
    imageAlt: 'Corporate office interior fit-out with timber baffles and glass rooms',
    sketchTheme: 'interior',
    isSampleData: true,
  },
];

export const SAMPLE_RESOURCES: ResourceArticle[] = [
  {
    id: 'res-sketch-to-reality',
    slug: 'aligning-architectural-concepts-with-site-execution',
    title: 'Aligning Architectural Concepts with Build-Ready Engineering (Sample)',
    category: 'Building Solutions',
    readTime: '4 min read · Sample Guide',
    excerpt:
      'Why early coordination between architectural sketches, structural clearances, and MEP risers prevents costly site rework during fit-out.',
    sections: [
      {
        heading: 'Bridging Concept Drawings and Field Constraints',
        body: 'In integrated building delivery, design intent only succeeds when structural framing, ceiling plenum height, and utility routing are coordinated before site procurement begins. Identifying clash points at the drafting stage preserves architectural proportions while keeping installation practical.',
      },
      {
        heading: 'Single-Partner Accountability Across Disciplines',
        body: 'When civil construction, MEP systems, interior finishes, and custom joinery are managed under unified engineering oversight, transitions between trades—such as recessed linear lighting beside timber ceiling baffles—remain clean and predictable.',
      },
    ],
    imageUrl: CORPORATE_ASSETS.heroCommercial,
    imageAlt: 'Modern commercial architectural facade illustrating concept-to-completion',
    sketchTheme: 'commercial',
    isSampleData: true,
  },
  {
    id: 'res-mep-coordination',
    slug: 'planning-organized-mep-plant-and-ceiling-zones',
    title: 'Organizing MEP Utility Rooms for Long-Term Maintainability (Sample)',
    category: 'Engineering Knowledge',
    readTime: '5 min read · Sample Guide',
    excerpt:
      'Key spatial layout principles for separating electrical containment, chilled-water headers, and inspection clearances in commercial buildings.',
    sections: [
      {
        heading: 'Clear Routing Elevations & Service Corridors',
        body: 'Separating overhead cable trays from insulated mechanical piping at planned elevation tiers ensures technicians can inspect valves, switches, and instrumentation safely without dismantling adjacent systems.',
      },
      {
        heading: 'Standardized Labeling & Commissioning Handover',
        body: 'A reliable building system depends on clear panel identification, balanced airflow and water flow records, and structured as-built documentation delivered alongside physical completion.',
      },
    ],
    imageUrl: CORPORATE_ASSETS.solutionMep,
    imageAlt: 'Clean modern MEP utility room piping and electrical switchgear',
    sketchTheme: 'mep',
    isSampleData: true,
  },
  {
    id: 'res-custom-joinery-fitout',
    slug: 'sequencing-custom-furniture-with-interior-fitout',
    title: 'Sequencing Custom Furniture Fabrication with Interior Fit-Out (Sample)',
    category: 'Technical Guides',
    readTime: '4 min read · Sample Guide',
    excerpt:
      'How site dimension verification after wall framing ensures built-in cabinetry and steel shelving install cleanly without last-minute trimming.',
    sections: [
      {
        heading: 'Final Site Check Measurement Before Millwork Production',
        body: 'Built-in credenzas, reception counters, and full-height storage walls require exact post-plaster measurements and verified floor levels. Capturing final room tolerances prior to CNC cutting protects veneer edges and hardware alignment.',
      },
      {
        heading: 'Coordinating Power, Data & Wall Blocking',
        body: 'Backing plates inside drywall partitions and concealed electrical outlet heights must be confirmed during rough-in stages so floating cabinetry mounts securely and cables stay hidden.',
      },
    ],
    imageUrl: CORPORATE_ASSETS.solutionFurniture,
    imageAlt: 'Custom natural oak credenza and black steel wall shelving',
    sketchTheme: 'furniture',
    isSampleData: true,
  },
  {
    id: 'res-procurement-consolidation',
    slug: 'material-specification-and-project-procurement-workflow',
    title: 'Consolidating Building Material Specifications Across Project Phases (Sample)',
    category: 'Articles',
    readTime: '3 min read · Sample Article',
    excerpt:
      'Structuring facade extrusions, structural connectors, and finish samples into phased site delivery schedules reduces storage congestion.',
    sections: [
      {
        heading: 'Synchronizing Supply Batches to Site Readiness',
        body: 'Delivering interior glass partitions or custom timber slats before wet civil trades complete exposes finished goods to dust and damage. Phased procurement scheduling aligns factory dispatch directly with room readiness.',
      },
      {
        heading: 'Uniform Sample Approval Before Bulk Orders',
        body: 'Reviewing anodized aluminum finishes, concrete surface samples, and steel powder coats side-by-side early in the project establishes clear quality benchmarks for incoming site deliveries.',
      },
    ],
    imageUrl: CORPORATE_ASSETS.productMaterials,
    imageAlt: 'Studio material samples of aluminum profile, steel bracket, and concrete block',
    sketchTheme: 'materials',
    isSampleData: true,
  },
  {
    id: 'res-company-update-architecture',
    slug: 'preparing-integrated-corporate-digital-architecture',
    title: 'Preparing Integrated Digital Architecture for Total Building Solutions (Sample)',
    category: 'Company Updates',
    readTime: '3 min read · Sample Update',
    excerpt:
      'Dalapan Persada introduces its unified corporate website structure engineered for disciplined integration with internal project operations.',
    sections: [
      {
        heading: 'Connected Client Communication & Technical Clarity',
        body: 'Our corporate platform is designed to present construction, MEP engineering, interior fit-out, custom furniture, and building material capabilities clearly—making initial project scoping straightforward for clients and partners.',
      },
      {
        heading: 'Designed for Future Integration with DALAPAN OS',
        body: 'While public project pages remain cleanly separated from internal systems, every inquiry and quotation workflow is structured for future integration with Dalapan Persada’s internal operating platform.',
      },
    ],
    imageUrl: CORPORATE_ASSETS.projectIndustrial,
    imageAlt: 'Modern completed commercial and industrial facility exterior',
    sketchTheme: 'projects',
    isSampleData: true,
  },
];

export const PROJECT_CATEGORIES: ('All' | ProjectSampleItem['category'])[] = [
  'All',
  'Civil & Construction',
  'MEP Engineering',
  'Interior & Fit-Out',
  'Custom Furniture',
  'Industrial & Logistics',
];

export const RESOURCE_CATEGORIES: ('All' | ResourceArticle['category'])[] = [
  'All',
  'Articles',
  'Technical Guides',
  'Engineering Knowledge',
  'Building Solutions',
  'Company Updates',
];
