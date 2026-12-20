export type ServiceSlug = 'cad' | 'cae' | 'plm' | 'iot' | 'mes' | 'ai';

export type PageRoute =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'service'; slug: ServiceSlug };

export interface ServiceItem {
  slug: ServiceSlug;
  index: string;
  shortLabel: string;
  menuTitle: string;
  menuSubtitle: string;
  headerCtaLabel: string;
  heroLabel: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaLabel: string;
  overview: string;
  homeCardTitle: string;
  homeCardDescription: string;
  homeCardCta: string;
  mobileCardTitle: string;
  mobileCardDescription: string;
  formOptionLabel: string;
  iconName:
    | 'Box'
    | 'BarChart3'
    | 'GitBranch'
    | 'Cpu'
    | 'Factory'
    | 'BrainCircuit';
  heroMedia:
    | {
        kind: 'single';
        src: string;
        alt: string;
        caption?: string;
      }
    | {
        kind: 'dual';
        images: Array<{ src: string; alt: string; caption?: string }>;
      }
    | {
        kind: 'overview-only';
      };
  capabilities: Array<{ title: string; description: string }>;
  useCases: Array<{ title: string; description: string }>;
  deliverables: string[];
  bottomCtaTitle: string;
  bottomCtaSubtitle: string;
  bottomCtaButton: string;
}

export const IMAGES = {
  heroCadSimulation: '/src/assets/images/hero_cad_simulation_1797790884112.jpg',
  automotiveEvTest: '/src/assets/images/automotive_ev_test_1797790885439.jpg',
  aerospaceCfdTest: '/src/assets/images/aerospace_cfd_test_1797790885690.jpg',
  serviceIotFactory: '/src/assets/images/service_iot_factory_1797790886484.jpg',
  serviceMesControl: '/src/assets/images/service_mes_control_1797790886049.jpg',
  serviceAiTelemetry: '/src/assets/images/service_ai_telemetry_1797790885707.jpg',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    slug: 'cad',
    index: '01',
    shortLabel: 'CAD Services',
    menuTitle: 'CAD Services',
    menuSubtitle: 'Parametric 3D modeling, MBD & automated BOMs',
    headerCtaLabel: 'Book CAD Assessment',
    heroLabel: '01 · CAD Services',
    heroTitle: 'Turn Engineering Intent Into Production-Ready 3D Models Faster',
    heroSubtitle:
      'Accelerate product development with parametric 3D design, Model-Based Definition (MBD), and automated BOM workflows that eliminate downstream rework between engineering and manufacturing.',
    heroCtaLabel: 'Book Live CAD Assessment',
    overview:
      'Disconnected 2D drawings, inconsistent modeling standards, and manual spreadsheet BOMs slow down releases and introduce costly shop-floor errors. We deploy, customize, and standardize enterprise 3D CAD environments so your engineering teams model faster and pass accurate manufacturing definitions straight to production.',
    homeCardTitle: 'Parametric 3D Modeling & Model-Based Definition',
    homeCardDescription:
      'Turn engineering intent into production-ready 3D models faster with automated BOM extraction and legacy migration.',
    homeCardCta: 'Explore CAD Services',
    mobileCardTitle: 'Parametric 3D Modeling & MBD',
    mobileCardDescription:
      'Automated BOMs, legacy migration, and DFM standardization.',
    formOptionLabel: 'CAD Services (3D Modeling, MBD & BOMs)',
    iconName: 'Box',
    heroMedia: {
      kind: 'single',
      src: IMAGES.heroCadSimulation,
      alt: 'Parametric 3D CAD electric powertrain gearbox cutaway and finite element mesh',
    },
    capabilities: [
      {
        title: 'Parametric 3D Part & Assembly Architecture',
        description:
          'Build resilient top-down assemblies, sheet-metal components, and complex surfacing structures designed for rapid revision.',
      },
      {
        title: 'Model-Based Definition (MBD)',
        description:
          'Embed PMI, GD&T, and surface finish tolerances directly inside 3D CAD models to reduce reliance on static 2D prints.',
      },
      {
        title: 'Automated BOM Extraction & CAD Automation',
        description:
          'Eliminate manual data entry with rule-based design automation and one-click, structured bills of materials.',
      },
      {
        title: 'Legacy Data Migration & Governance',
        description:
          'Convert legacy 2D/3D files cleanly while establishing unified templates, libraries, and naming conventions.',
      },
    ],
    useCases: [
      {
        title: 'Complex Machinery & Equipment Design',
        description:
          'Managing large, multi-thousand-part assemblies with configurable variants and automated drawing generation.',
      },
      {
        title: '2D-to-3D Modernization',
        description:
          'Transitioning legacy product lines into parametric 3D environments without losing historical design intent.',
      },
      {
        title: 'Design-for-Manufacturability (DFM) Standardization',
        description:
          'Enforcing corporate modeling rules so sheet-metal bend radii, draft angles, and fastener clearances validate early.',
      },
    ],
    deliverables: [
      'Enterprise CAD architecture blueprint, custom templates, and standard part libraries',
      'Automated BOM extraction rules and custom CAD productivity macros/add-ins',
      'Validated legacy CAD data migration and clean model health audits',
      'Role-based administrator and design engineer training programs',
    ],
    bottomCtaTitle: 'Ready to streamline your 3D design workflows?',
    bottomCtaSubtitle:
      'Book a live CAD assessment with our application engineers using your own assembly models.',
    bottomCtaButton: 'Book Live CAD Assessment',
  },
  {
    slug: 'cae',
    index: '02',
    shortLabel: 'CAE Services',
    menuTitle: 'CAE Services',
    menuSubtitle: 'Structural FEA, thermal, CFD & multiphysics',
    headerCtaLabel: 'Schedule CAE Review',
    heroLabel: '02 · CAE Services',
    heroTitle: 'Validate Structural, Thermal, and Fluid Performance Before Cutting Metal',
    heroSubtitle:
      'Reduce physical prototyping costs and late-stage design failures by simulating real-world operating loads early in your product development cycle.',
    heroCtaLabel: 'Schedule Technical CAE Review',
    overview:
      'Waiting until physical testing to uncover stress concentrations, overheating, or flow inefficiencies delays launches and inflates tooling budgets. Our CAE specialists integrate multiphysics simulation—structural, thermal, CFD, and electromagnetics—directly into your design workflow.',
    homeCardTitle: 'Structural FEA, Thermal, CFD & Multiphysics',
    homeCardDescription:
      'Validate real-world operating loads, crashworthiness, and battery thermal performance before cutting metal.',
    homeCardCta: 'Explore CAE Services',
    mobileCardTitle: 'Structural FEA, Thermal & CFD',
    mobileCardDescription:
      'Simulate real-world operating loads before cutting metal.',
    formOptionLabel: 'CAE Services (FEA, Thermal, CFD & Multiphysics)',
    iconName: 'BarChart3',
    heroMedia: {
      kind: 'dual',
      images: [
        {
          src: IMAGES.automotiveEvTest,
          alt: 'EV battery pack and aluminum chassis structural FEA stress distribution map',
        },
        {
          src: IMAGES.aerospaceCfdTest,
          alt: 'Aerospace CFD airflow streamline analysis over a carbon-fiber fairing',
        },
      ],
    },
    capabilities: [
      {
        title: 'Structural & Durability Analysis (FEA)',
        description:
          'Evaluate static stress, modal vibration, fatigue life, drop/impact, and nonlinear contact behavior.',
      },
      {
        title: 'Thermal & Fluid Dynamics (CFD)',
        description:
          'Optimize heat dissipation, electronics cooling, internal flow paths, aerodynamics, and pressure drops.',
      },
      {
        title: 'Electromagnetics & Multiphysics Coupling',
        description:
          'Simulate motors, antennas, PCB signal integrity, and coupled electro-thermal-structural interactions.',
      },
      {
        title: 'Early-Stage Design Exploration & Optimization',
        description:
          'Run rapid parametric studies and topology optimization to balance weight, stiffness, and material cost.',
      },
    ],
    useCases: [
      {
        title: 'Lightweighting & Structural Optimization',
        description:
          'Removing excess mass from cast or machined components while preserving safety factors.',
      },
      {
        title: 'Electronics & Battery Thermal Management',
        description:
          'Preventing thermal runaway and hot spots in compact enclosures and EV powertrains.',
      },
      {
        title: 'Turbomachinery & Fluid System Efficiency',
        description:
          'Improving pump, valve, and manifold efficiency through virtual flow characterization.',
      },
    ],
    deliverables: [
      'Simulation methodology templates, standardized meshing guidelines, and material cards',
      'Validated multiphysics simulation models and engineering correlation reports',
      'Design optimization recommendations with quantified safety-factor and weight trade-offs',
      'Hands-on solver onboarding and best-practice workshops for design and analyst teams',
    ],
    bottomCtaTitle: 'Want to test simulation on a real engineering bottleneck?',
    bottomCtaSubtitle:
      'Schedule a technical CAE review on one of your current parts or assemblies.',
    bottomCtaButton: 'Schedule Technical CAE Review',
  },
  {
    slug: 'plm',
    index: '03',
    shortLabel: 'PLM Services',
    menuTitle: 'PLM Services',
    menuSubtitle: 'eBOM-to-mBOM, ECOs & lifecycle governance',
    headerCtaLabel: 'Request PLM Consultation',
    heroLabel: '03 · PLM Services',
    heroTitle: 'One Source of Truth Across Engineering, Supply Chain, and Manufacturing',
    heroSubtitle:
      'Eliminate version chaos, accelerate Engineering Change Orders (ECOs), and align every department around accurate product configurations.',
    heroCtaLabel: 'Request PLM Architecture Consultation',
    overview:
      'When CAD files, bills of materials, and compliance documents live across network drives and spreadsheets, teams build from outdated revisions. We architect and deploy Product Lifecycle Management (PLM) backbones that govern product data from concept through obsolescence—connecting engineering bills of materials (eBOM) cleanly to manufacturing (mBOM) and ERP.',
    homeCardTitle: 'One Source of Truth & eBOM-to-mBOM Governance',
    homeCardDescription:
      'Eliminate version chaos, automate Engineering Change Orders (ECOs), and sync CAD with ERP and MES.',
    homeCardCta: 'Explore PLM Services',
    mobileCardTitle: 'eBOM-to-mBOM Governance',
    mobileCardDescription:
      'One source of truth across engineering, supply chain, and manufacturing.',
    formOptionLabel: 'PLM Services (eBOM-to-mBOM & Change Control)',
    iconName: 'GitBranch',
    heroMedia: {
      kind: 'overview-only',
    },
    capabilities: [
      {
        title: 'Multi-CAD & Product Data Management',
        description:
          'Centralize native 3D CAD, specifications, and test records with strict check-in/check-out and revision governance.',
      },
      {
        title: 'eBOM-to-mBOM Transformation & Configuration',
        description:
          'Manage product variants, options, and plant-specific manufacturing BOMs in a single synchronized structure.',
      },
      {
        title: 'Closed-Loop Change & Release Workflows',
        description:
          'Automate Engineering Change Requests (ECRs) and ECOs with full impact analysis and digital sign-offs.',
      },
      {
        title: 'ERP, MES & Supplier Collaboration Integration',
        description:
          'Push released parts, BOMs, and approved vendor lists directly into downstream enterprise systems.',
      },
    ],
    useCases: [
      {
        title: 'New Product Introduction (NPI) Acceleration',
        description:
          'Standardizing phase-gate deliverables and approvals to cut time-to-market across global teams.',
      },
      {
        title: 'Multi-Site BOM Synchronization',
        description:
          'Ensuring engineering revisions propagate accurately to contract manufacturers and regional plants.',
      },
      {
        title: 'Regulatory & Audit Traceability',
        description:
          'Maintaining complete digital history of design changes, approvals, and compliance documentation.',
      },
    ],
    deliverables: [
      'PLM data model, role-based access controls, and lifecycle state definitions',
      'Automated ECR/ECO workflows and eBOM-to-mBOM mapping rules',
      'Bi-directional connectors linking PLM with CAD, ERP, and MES platforms',
      'Data migration execution, UAT validation scripts, and end-user adoption training',
    ],
    bottomCtaTitle: 'Struggling with BOM mismatches or slow change approvals?',
    bottomCtaSubtitle:
      'Request a PLM architecture consultation with our lifecycle specialists.',
    bottomCtaButton: 'Request PLM Consultation',
  },
  {
    slug: 'iot',
    index: '04',
    shortLabel: 'IoT Services',
    menuTitle: 'IoT Services',
    menuSubtitle: 'OT/IT connectivity & edge asset telemetry',
    headerCtaLabel: 'Schedule IoT Readiness',
    heroLabel: '04 · IoT Services',
    heroTitle: 'Connect Every Machine, Sensor, and Line Into Real-Time Operational Visibility',
    heroSubtitle:
      'Turn fragmented shop-floor equipment into a reliable, contextualized Industrial IoT data backbone that powers smarter maintenance and production decisions.',
    heroCtaLabel: 'Schedule Industrial IoT Assessment',
    overview:
      'Most factories generate massive amounts of machine data that never leaves the PLC or local HMI. We design and deploy scalable OT/IT connectivity and edge-to-cloud IoT architectures that securely capture, normalize, and contextualize asset telemetry across modern and legacy equipment alike.',
    homeCardTitle: 'OT/IT Connectivity & Edge Asset Telemetry',
    homeCardDescription:
      'Connect PLCs, CNCs, and legacy machinery via OPC UA and MQTT for real-time asset and energy visibility.',
    homeCardCta: 'Explore IoT Services',
    mobileCardTitle: 'OT/IT & Edge Asset Telemetry',
    mobileCardDescription:
      'Connect PLCs, CNCs, and legacy machines into real-time visibility.',
    formOptionLabel: 'IoT Services (OT/IT & Edge Telemetry)',
    iconName: 'Cpu',
    heroMedia: {
      kind: 'single',
      src: IMAGES.serviceIotFactory,
      alt: 'Connected robotic CNC manufacturing floor with edge telemetry cabinets',
    },
    capabilities: [
      {
        title: 'Universal OT/IT & Protocol Connectivity',
        description:
          'Connect PLCs, CNCs, SCADA systems, and brownfield machinery via OPC UA, MQTT, Modbus, and industrial gateways.',
      },
      {
        title: 'Edge Computing & Data Contextualization',
        description:
          'Filter, buffer, and enrich raw sensor tags with asset hierarchy, shift, and work-order metadata at the edge.',
      },
      {
        title: 'Real-Time Asset & Energy Monitoring',
        description:
          'Track machine states, vibration, temperature, and energy consumption per line or part produced.',
      },
      {
        title: 'Enterprise Data Orchestration',
        description:
          'Stream clean, governed telemetry into MES, historians, data lakes, and analytics applications.',
      },
    ],
    useCases: [
      {
        title: 'Brownfield Machine Retrofitting',
        description:
          'Adding non-intrusive sensors and edge gateways to legacy presses, furnaces, and CNCs for instant uptime visibility.',
      },
      {
        title: 'Multi-Plant Asset Telemetry',
        description:
          'Standardizing machine data models across facilities to benchmark equipment utilization and energy intensity.',
      },
      {
        title: 'Condition-Based Maintenance Triggers',
        description:
          'Detecting threshold breaches in spindle load, hydraulics, or motor current before catastrophic failure.',
      },
    ],
    deliverables: [
      'OT/IT network security and edge-to-cloud reference architecture',
      'Configured industrial gateways, protocol drivers, and unified asset tag models',
      'Real-time operational dashboards for plant managers and maintenance leads',
      'Documented APIs and data pipelines feeding MES and AI analytics platforms',
    ],
    bottomCtaTitle: 'Ready to gain visibility across your plant floor?',
    bottomCtaSubtitle:
      'Schedule an Industrial IoT readiness assessment with our connectivity engineers.',
    bottomCtaButton: 'Schedule IoT Readiness Assessment',
  },
  {
    slug: 'mes',
    index: '05',
    shortLabel: 'MES Services',
    menuTitle: 'MES Services',
    menuSubtitle: 'Shop-floor execution, OEE & traceability',
    headerCtaLabel: 'Book MES Walkthrough',
    heroLabel: '05 · MES Services',
    heroTitle: 'Execute Production Plans With Real-Time Control and End-to-End Traceability',
    heroSubtitle:
      'Bridge the gap between ERP planning and shop-floor execution—improving Overall Equipment Effectiveness (OEE), first-pass yield, and as-built genealogy.',
    heroCtaLabel: 'Book Live MES Walkthrough',
    overview:
      'ERP systems tell you what needs to be built; Manufacturing Execution Systems (MES) ensure it gets built right, on time, and with complete traceability. We implement modular MES solutions that dispatch work orders, guide operators with live PLM work instructions, enforce in-line quality checks, and capture real-time production metrics.',
    homeCardTitle: 'Shop-Floor Execution, OEE & As-Built Genealogy',
    homeCardDescription:
      'Bridge ERP planning and floor execution with digital work instructions, SPC quality checks, and lot traceability.',
    homeCardCta: 'Explore MES Services',
    mobileCardTitle: 'Shop-Floor Execution & OEE',
    mobileCardDescription:
      'Digital work instructions, SPC quality, and as-built genealogy.',
    formOptionLabel: 'MES Services (Shop-Floor Execution & OEE)',
    iconName: 'Factory',
    heroMedia: {
      kind: 'single',
      src: IMAGES.serviceMesControl,
      alt: 'Manufacturing Execution System control room overlooking an automated factory floor',
    },
    capabilities: [
      {
        title: 'Work Order Dispatching & WIP Tracking',
        description:
          'Schedule operations dynamically, track work-in-process in real time, and monitor material consumption at every station.',
      },
      {
        title: 'Digital Work Instructions & Error-Proofing',
        description:
          'Deliver revision-controlled 3D visual instructions from PLM directly to operator terminals and torque/test tools.',
      },
      {
        title: 'In-Line Quality & Non-Conformance Management',
        description:
          'Enforce statistical process control (SPC), automated hold rules, and root-cause containment on the line.',
      },
      {
        title: 'Complete As-Built Product Genealogy',
        description:
          'Record serial numbers, lot traceability, operator sign-offs, and test results for every finished unit.',
      },
    ],
    useCases: [
      {
        title: 'Paperless Shop-Floor Transformation',
        description:
          'Replacing manual travelers and clipboards with real-time digital routing and automated data capture.',
      },
      {
        title: 'OEE & Bottleneck Elimination',
        description:
          'Pinpointing micro-stops, changeover delays, and cycle-time drift across shifts and production lines.',
      },
      {
        title: 'Regulated & High-Reliability Traceability',
        description:
          'Delivering instant, audit-ready component and process genealogy for automotive, aerospace, and medical manufacturing.',
      },
    ],
    deliverables: [
      'Plant floor workflow mapping, routing definitions, and station-level UI configuration',
      'Closed-loop integration between ERP orders, PLM work instructions, and IoT machine signals',
      'Real-time OEE, scrap, and throughput scorecards tailored to plant leadership',
      'Operator training, hypercare go-live support, and multi-plant rollout playbooks',
    ],
    bottomCtaTitle: 'Looking to boost OEE and eliminate paper travelers on your floor?',
    bottomCtaSubtitle:
      'Book a live MES walkthrough tailored to your production environment.',
    bottomCtaButton: 'Book Live MES Walkthrough',
  },
  {
    slug: 'ai',
    index: '06',
    shortLabel: 'Industrial AI',
    menuTitle: 'Industrial AI Services',
    menuSubtitle: 'Predictive maintenance & design AI copilots',
    headerCtaLabel: 'Request AI Workshop',
    heroLabel: '06 · Industrial AI Services',
    heroTitle: 'Turn Engineering Knowledge and Plant Telemetry Into Autonomous Action',
    heroSubtitle:
      'Deploy practical, domain-grounded AI across engineering and manufacturing—accelerating design workflows, preventing unplanned downtime, and optimizing yield.',
    heroCtaLabel: 'Request Industrial AI Discovery Workshop',
    overview:
      'Generic AI tools fail in industrial environments because they lack physical context, engineering rigor, and clean operational data. We build and deploy Industrial AI solutions anchored in your CAD, PLM, IoT, and MES digital thread—delivering explainable, high-ROI intelligence that engineers and plant operators actually trust.',
    homeCardTitle: 'Predictive Maintenance & Design Knowledge AI',
    homeCardDescription:
      'Deploy domain-grounded AI anchored in your CAD, PLM, IoT, and MES data to prevent downtime and optimize yield.',
    homeCardCta: 'Explore Industrial AI',
    mobileCardTitle: 'Predictive AI & Copilots',
    mobileCardDescription:
      'Domain-grounded AI anchored in CAD, PLM, IoT, and MES data.',
    formOptionLabel: 'Industrial AI Services (Predictive Maintenance & Copilots)',
    iconName: 'BrainCircuit',
    heroMedia: {
      kind: 'single',
      src: IMAGES.serviceAiTelemetry,
      alt: 'Industrial AI predictive maintenance sensor telemetry on a precision CNC spindle bearing',
    },
    capabilities: [
      {
        title: 'Engineering AI & Design Knowledge Retrieval',
        description:
          'Automate 2D/3D drawing checks, compare historical part geometries, and surface past failure modes during design reviews.',
      },
      {
        title: 'Predictive Maintenance & Anomaly Detection',
        description:
          'Train machine-learning models on multi-sensor telemetry to forecast bearing, spindle, and drive failures days or weeks ahead.',
      },
      {
        title: 'AI-Driven Quality & Process Optimization',
        description:
          'Correlate upstream process parameters with downstream defects to recommend optimal machine setpoints in real time.',
      },
      {
        title: 'Agentic Operational Assistants',
        description:
          'Equip maintenance technicians and process engineers with natural-language copilots grounded in manuals, SOPs, and live plant logs.',
      },
    ],
    useCases: [
      {
        title: 'Automated Engineering Quote & Drawing Analysis',
        description:
          'Extracting tolerances, materials, and manufacturing features from technical drawings in seconds to speed up quoting and DFM.',
      },
      {
        title: 'Zero-Unplanned-Downtime Critical Assets',
        description:
          'Predicting degradation on high-value CNCs, compressors, and packaging lines to schedule maintenance during planned windows.',
      },
      {
        title: 'Scrap & Defect Root-Cause Prediction',
        description:
          'Identifying subtle drift in temperature, pressure, or cycle speed before batches fall out of specification.',
      },
    ],
    deliverables: [
      'AI use-case feasibility and data-readiness audit ranked by operational ROI',
      'Production-grade ML models and MLOps pipelines integrated with edge or cloud infrastructure',
      'Explainable operator and engineer decision dashboards with human-in-the-loop controls',
      'Governance framework, model drift monitoring, and internal team enablement',
    ],
    bottomCtaTitle: 'Want to move from AI pilots to measurable plant and engineering ROI?',
    bottomCtaSubtitle:
      'Request an Industrial AI discovery workshop with our specialists.',
    bottomCtaButton: 'Request Industrial AI Workshop',
  },
];

export const SERVICE_BY_SLUG: Record<ServiceSlug, ServiceItem> = SERVICES.reduce(
  (acc, item) => {
    acc[item.slug] = item;
    return acc;
  },
  {} as Record<ServiceSlug, ServiceItem>
);

export const TRUSTED_BRANDS = [
  'Mahindra',
  'Tata Motors',
  'Toyota',
  'Boeing',
  'L&T Heavy',
];

export const DELIVERY_PHASES = [
  {
    index: 'Phase 01',
    title: 'Assess & Architect',
    description:
      'We evaluate your current engineering and plant systems to identify high-value bottlenecks and define a phased, low-risk roadmap.',
  },
  {
    index: 'Phase 02',
    title: 'Integrate & Deploy',
    description:
      'We configure, connect, and validate your CAD/CAE, PLM, IoT, MES, and AI workflows using proven industry platforms and practical field engineering.',
  },
  {
    index: 'Phase 03',
    title: 'Enable & Scale',
    description:
      'Through hands-on training, local technical support, and continuous optimization, we equip your teams to own, adapt, and expand capabilities across sites.',
  },
];

export const BENCHMARKS = [
  {
    metric: '68%',
    title: 'Faster Pre-Rig Validation',
    description:
      'Average reduction in physical prototype iterations across automotive and heavy machinery programs.',
  },
  {
    metric: '0.02 mm',
    title: 'Adaptive Mesh Precision',
    description:
      'Automated local mesh refinement preserves stress concentration accuracy at critical load paths.',
  },
  {
    metric: '4.2x',
    title: 'Solver Throughput',
    description:
      'Parallelized cloud COMSOL and FEA execution compared to single-node engineering workstations.',
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    iconName: 'Layers' as const,
    title: 'Clarity Over Complexity',
    description:
      'Technology should reduce operational friction, not add another disconnected layer. Every architecture we design is anchored to clean data governance, open interoperability, and long-term maintainability.',
  },
  {
    iconName: 'Factory' as const,
    title: 'Domain Fluency First',
    description:
      'Great software fails without manufacturing context. Our engineers and solution architects understand tolerances, BOM structures, shop-floor takt times, and quality compliance—ensuring solutions fit real production environments.',
  },
  {
    iconName: 'Gauge' as const,
    title: 'Outcomes Over Hype',
    description:
      'We measure success in engineering velocity, first-pass yield, Overall Equipment Effectiveness (OEE), and asset uptime—not slide decks or isolated proofs-of-concept.',
  },
];
