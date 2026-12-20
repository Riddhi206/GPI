import { gpiUrl } from './site';

export interface FoundryProduct {
  id: string;
  name: string;
  category: string;
  material: 'Gray Iron' | 'SG Iron' | 'Gray Iron / SG Iron';
  image: string;
}

export const FOUNDRY_HPML_SPECS = [
  {
    plant: 'Plant I — Uchgaon',
    copeBox: '1150 × 750 × 400 mm',
    dragBox: '1150 × 750 × 350 mm',
    capacity: '3,500 MT / Month',
  },
  {
    plant: 'Plant II — Kagal Five Star MIDC',
    copeBox: '1200 × 800 × 375 mm',
    dragBox: '1200 × 800 × 350 mm',
    capacity: '6,500 MT / Month',
  },
];

export const FOUNDRY_MELTING_SPECS = [
  {
    plant: 'Plant I — Uchgaon',
    furnaces: 'Induction Furnace 4.5 MT/Hour (4 Nos.)',
    pressPour: '4 Tons Automatic Press Pour',
  },
  {
    plant: 'Plant II — Kagal Five Star MIDC',
    furnaces: 'Induction Furnace 8.0 MT/Hour (4 Nos.)',
    pressPour: '6 Tons Automatic Press Pour',
  },
];

export const FOUNDRY_GRADES = {
  grayIron: ['FG 220', 'FG 260', 'FG 300'],
  sgIron: ['SG 450/15', 'SG 500/7', 'SG 600/3', 'SG 700/2', 'SG 500/14'],
};

export const FOUNDRY_FACILITIES = [
  {
    id: 'moulding',
    title: 'Molding & Sand Plant',
    metric: '10,000 MT / Month',
    summary: 'Two automated High Pressure Molding Lines (3,500 + 6,500 MT/month) producing intricate Gray Iron & Nodular Iron castings.',
    points: [
      'Automatic sand preparation & moisture/compactability controller',
      'Auto core setting unit & robotic auto vent drilling',
      'Jacket-type sand cooling & inline primary sand testing lab',
      'De-coring using manipulator systems',
    ],
  },
  {
    id: 'core-shop',
    title: 'Core Shop',
    metric: '8,500 MT / Month',
    summary: 'High-volume cold box and shell core production with robotic coating and core sand reclamation.',
    points: [
      'Sand dryer, cooling, fine extraction & auto dosing mixer',
      'PLC auto feed trolley; Horizontal & Vertical Cold Box core shooters (20 Lit. to 120 Lit.)',
      '5-Axis cold box core shooter & shell core shooters',
      'Robotic core painting synchronized with auto drying oven, auto viscosity controller & over-pouring/dipping coating',
    ],
  },
  {
    id: 'melting',
    title: 'Melting & Metallurgy',
    metric: '8 Induction Furnaces',
    summary: 'Dual-plant medium frequency induction melting with George Fischer pure Mg conversion for ductile iron.',
    points: [
      'Auto charging via EOT magnetic crane & Automatic Press Pour (4T & 6T)',
      'George Fischer pure Mg converter for consistent SG Iron metallurgy',
      'Dedicated runner/riser storage segregation for SGI',
      'Automatic temperature measurement & auto stream inoculation',
    ],
  },
  {
    id: 'finishing',
    title: 'Finishing & Robotic Painting',
    metric: '800m Auto Conveyor',
    summary: 'Integrated knockout-to-finishing conveyorized cleaning, CNC fettling, and robotic surface coating.',
    points: [
      'Shot blasting & Robotic / CNC fettling (MAUS)',
      'Continuous water-immersed spray booth & robotic spray painting',
      '1K / 2K dip painting, powder coating & phosphating',
      'DFT, Adhesion & Salt Spray paint validation tests',
    ],
  },
  {
    id: 'tool-room',
    title: 'Captive Tool Room & Simulation',
    metric: 'Max 2400×800 VMC',
    summary: 'Complete in-house pattern & tooling engineering powered by solidification simulation and high-precision machining.',
    points: [
      'VMC (max 2400 × 800 mm), SIP Jig Boring (2500 × 1000 mm) & Plano Milling',
      'UG NX 10 CAD-CAM Works, SolidWorks, AutoCAST & Magma solidification simulation',
      'Ice blasting pattern cleaning for zero-wear maintenance',
      'Tooling materials: GI, SGI, GI with Electro Nickel Plating & P20 Steel',
    ],
  },
  {
    id: 'machining',
    title: 'Dedicated Machining Facilities',
    metric: '150+ CNC Machines',
    summary: 'End-to-end ready-to-assemble precision machining in dedicated plant machine shops.',
    points: [
      '100+ HMC, 25+ VMC, 10+ VTL, 25+ CNC, SPM lines & Duplex machines',
      'Ultrasonic & jet washing stations with Millipore cleanliness testing',
      'Tool pre-setter, tool management system & centralized coolant cooling',
      'Probing right-part detection, online auto bore gauging & CNC deburring',
    ],
  },
  {
    id: 'assembly',
    title: 'Sub-Assembly Line',
    metric: 'OEM Ready',
    summary: 'Value-added mechanical sub-assemblies delivered line-ready to tractor, automotive, and off-highway OEMs.',
    points: [
      'Cylinder block with bearing cap assembly & Agriculture Harvester support assembly',
      'Ring gear assembly in axle housing & Gear Box housing with bush fitment',
      'Automatic hydraulic press for ring fitment & deep freezing interference fit facility',
    ],
  },
  {
    id: 'quality',
    title: 'Foundry & Machining Quality Assurance',
    metric: 'NABL Compliant Lab',
    summary: 'Comprehensive dimensional, metallurgical, non-destructive, and cleanliness inspection.',
    points: [
      'Portable CMM (3D Arm) with scanner, Red-light & White-light 3D Scanners, CNC CMM with programming',
      '30-element Optical Spectrometer, Image Analyzer Microscope, 40 MT UTM with Extensometer & 3000 Kg BHN Hardness',
      'Endoscope inspection (water jacket & oil passages), MPI, Charpy Impact & Outsourced Radiography',
      'Profile Projector, Form Measuring, Surface Roughness, Gear Testing, Leakage & Millipore testing',
    ],
  },
  {
    id: '3d-printing',
    title: '3D Printed Cores & Moulds',
    metric: '1–2 Weeks Faster',
    summary: 'Rapid prototyping and low-volume production using binder-jet 3D sand printed moulds and cores without hard tooling.',
    points: [
      'Cuts prototype lead time by 1 to 2 weeks for complex geometries',
      'Serves automotive, aerospace, defence, heavy equipment, architecture & construction',
    ],
  },
  {
    id: 'sales',
    title: 'Sales, ERP & Global Logistics',
    metric: 'SAP ERP & EDI',
    summary: 'Digitally integrated dispatch and export-grade packaging for domestic and global OEM lines.',
    points: [
      'In-house SAP ERP & real-time customer EDI integration',
      'Domestic returnable pallets & sea-worthy export packing with stack fumigation',
      'In-house container loading bays with overhead cranes & forklifts',
    ],
  },
];

export const FOUNDRY_COMPONENT_HIGHLIGHTS = [
  {
    slug: 'flywheel-housing',
    title: 'Flywheel Housing',
    summary: 'Precision-cast and CNC-machined flywheel housings engineered for heavy-duty automotive, tractor, and off-highway powertrains with tight concentricity tolerances.',
    slides: [
      gpiUrl('/uploads/foundry/slides/flywheel-housing-1.png'),
      gpiUrl('/uploads/foundry/slides/flywheel-housing-2.png'),
      gpiUrl('/uploads/foundry/slides/flywheel-housing-3.png'),
    ],
  },
  {
    slug: 'clutch-housing',
    title: 'Clutch Housing',
    summary: 'High-rigidity Gray Iron and SG Iron clutch housings manufactured on HPML lines with multi-axis HMC machining for global tractor and commercial vehicle OEMs.',
    slides: [
      gpiUrl('/uploads/foundry/slides/clutch-housing-1.png'),
      gpiUrl('/uploads/foundry/slides/clutch-housing-2.png'),
      gpiUrl('/uploads/foundry/slides/clutch-housing-3(1).png'),
    ],
  },
  {
    slug: 'gear-box-housing',
    title: 'Gear Box Housing',
    summary: 'Complex multi-bore transmission and gearbox housings featuring robotic internal core coating, ultrasonic cleanliness, and online auto bore gauging.',
    slides: [
      gpiUrl('/uploads/foundry/slides/gear-box-housing-1(1).png'),
      gpiUrl('/uploads/foundry/slides/gear-box-housing-2(1).png'),
      gpiUrl('/uploads/foundry/slides/gear-box-housing-3(1).png'),
    ],
  },
  {
    slug: 'axle-housing',
    title: 'Axle Housing',
    summary: 'Safety-critical rear axle, trumpet, and differential housings cast in SG Iron and machined with integrated ring-gear and bearing sub-assemblies.',
    slides: [
      gpiUrl('/uploads/foundry/slides/axle-housing-3.png'),
      gpiUrl('/uploads/foundry/slides/axle-housing-1.png'),
      gpiUrl('/uploads/foundry/slides/axle-housing-2.png'),
    ],
  },
];

export const FOUNDRY_CERTIFICATIONS = [
  {
    name: 'IATF 16949',
    image: gpiUrl('/uploads/foundry/certificates/7.GPI---IATF-16949_page-0001.png'),
    pdf: gpiUrl('/uploads/foundry/certificates/7.GPI%20-%20IATF%2016949.pdf'),
  },
  {
    name: 'ISO 45001:2018 (OHSMS)',
    image: gpiUrl('/uploads/foundry/certificates/Certificate-OHSMS-45001-2018_page-0001.png'),
    pdf: gpiUrl('/uploads/foundry/certificates/Ghatge%20Patil%20Industries%20Ltd.%20%2045k.pdf'),
  },
  {
    name: 'ISO 9001:2015 (Plant II)',
    image: gpiUrl('/uploads/foundry/certificates/iso-9001-2015-cert.jpg'),
    pdf: gpiUrl('/uploads/foundry/certificates/Ghatge%20Patil%20Industries%20Ltd.%20Plant%20II.pdf'),
  },
  {
    name: 'ISO 14001:2015 (EMS)',
    image: gpiUrl('/uploads/foundry/certificates/Certificate-EMS-14001-2015_page-0001.png'),
    pdf: gpiUrl('/uploads/foundry/certificates/Ghatge%20Patil%20Industries%20Ltd.%20%2014k.pdf'),
  },
];

export const FOUNDRY_CATEGORIES = [
  'Cylinder Block',
  'Cylinder Blocks with Water Jacket',
  'Cylinder Heads',
  'Differential Housing',
  'Case Transmission',
  'Axle Housing',
  'Clutch Housing',
  'Gear Box Housing',
  'Other Castings',
  'Non Auto Business - Safety Critical Parts',
  'Off Highway & CV',
] as const;

export const FOUNDRY_PRODUCTS: FoundryProduct[] = [
  // 1. Cylinder Block
  { id: 'cb-1', name: 'TMTL 3 Cylinder Block', category: 'Cylinder Block', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/TMTL%203%20Cylinder%20Block.png') },
  { id: 'cb-2', name: 'EICHER Single Bore Crank Housing', category: 'Cylinder Block', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/EICHER%20Carter%20single%20bore.png') },
  { id: 'cb-3', name: 'ITL 2 Cylinder Block', category: 'Cylinder Block', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/ITL%202%20Cylinder%20Block.png') },
  { id: 'cb-4', name: 'ITL 4 Cylinder Block', category: 'Cylinder Block', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/ITL%204%20Cylinder%20Block.png') },
  { id: 'cb-5', name: 'ITL 6 Cylinder Block', category: 'Cylinder Block', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/ITL%206%20Cylinder%20Block.png') },

  // 2. Cylinder Blocks with Water Jacket
  { id: 'cbw-1', name: 'VST 3 Cylinder Block (Water Jacket)', category: 'Cylinder Blocks with Water Jacket', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/VST%203%20Cylinder%20Block.png') },
  { id: 'cbw-2', name: 'ESCORT 3 Cylinder Block (Water Jacket)', category: 'Cylinder Blocks with Water Jacket', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/ESCORT%203%20Cylinder%20Block.png') },
  { id: 'cbw-3', name: 'Lombardini 3 Cylinder Block (Water Jacket)', category: 'Cylinder Blocks with Water Jacket', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/Lombardini%203%20Cylinder%20Block.png') },
  { id: 'cbw-4', name: 'MHI VST 3 Cylinder Block (Water Jacket)', category: 'Cylinder Blocks with Water Jacket', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/MHI%20VST%203%20Cylinder%20Block.png') },

  // 3. Cylinder Heads
  { id: 'ch-1', name: 'TMTL Cylinder Head', category: 'Cylinder Heads', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/TMTL%20Cylinder%20Head.png') },
  { id: 'ch-2', name: 'Railway Cylinder Head (Cut Section)', category: 'Cylinder Heads', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/Railway%20Cylinder%20Head%20cut%20section.png') },
  { id: 'ch-3', name: 'Railway Cylinder Head', category: 'Cylinder Heads', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/Railway%20Cylinder%20Head.png') },
  { id: 'ch-4', name: 'TMTL Cylinder Head (Cut Section)', category: 'Cylinder Heads', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/TMTL%20Cylinder%20Head%20cut%20section.png') },

  // 4. Differential Housing
  { id: 'dh-1', name: 'TMTL Crank Housing', category: 'Differential Housing', material: 'Gray Iron / SG Iron', image: gpiUrl('/uploads/foundry-product/TMTL%20Crank%20Housing.png') },
  { id: 'dh-2', name: 'CARRARO Front Housing', category: 'Differential Housing', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/CARRARO%20Front%20Housing.png') },
  { id: 'dh-3', name: 'CARRARO Rear Housing', category: 'Differential Housing', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/CARRARO%20Rear%20Housing.png') },
  { id: 'dh-4', name: 'EICHER Flywheel Housing', category: 'Differential Housing', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/EICHER%20Flywheel%20Housing.png') },
  { id: 'dh-5', name: 'ITL Differential Housing', category: 'Differential Housing', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/ITL%20Differential%20Housing.png') },
  { id: 'dh-6', name: 'JD 5M Differential Housing', category: 'Differential Housing', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/JD%205M%20Differential%20Housing.png') },
  { id: 'dh-7', name: 'JD Case Front', category: 'Differential Housing', material: 'Gray Iron / SG Iron', image: gpiUrl('/uploads/foundry-product/JD%20Case%20Front.png') },
  { id: 'dh-8', name: 'JD Case Rear', category: 'Differential Housing', material: 'Gray Iron / SG Iron', image: gpiUrl('/uploads/foundry-product/JD%20Case%20Rear.png') },
  { id: 'dh-9', name: 'JD Differential Housing', category: 'Differential Housing', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/JD%20Differential%20Housing.png') },

  // 5. Case Transmission
  { id: 'ct-1', name: 'TMTL Case Transmission Front', category: 'Case Transmission', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/TMTL%20Case%20Transmission%20Front.png') },
  { id: 'ct-2', name: 'ESCORT Case Transmission', category: 'Case Transmission', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/ESCORT%20Case%20Transmission.png') },
  { id: 'ct-3', name: 'ITL Transmission Housing', category: 'Case Transmission', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/ITL%20Transmission%20Housing.png') },
  { id: 'ct-4', name: 'JD 5M Case Transmission', category: 'Case Transmission', material: 'Gray Iron / SG Iron', image: gpiUrl('/uploads/foundry-product/JD%205M%20Case%20Transmission.png') },
  { id: 'ct-5', name: 'JD Case Front Closed Window', category: 'Case Transmission', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/JD%20Case%20Front%20Closed%20Window.png') },
  { id: 'ct-6', name: 'JD Case Transmission 3W', category: 'Case Transmission', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/JD%20Case%20Transmission%203W.png') },
  { id: 'ct-7', name: 'JD Case Transmission', category: 'Case Transmission', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/JD%20Case%20Transmission.png') },

  // 6. Axle Housing
  { id: 'ah-1', name: 'JD Rear Axle RH Housing', category: 'Axle Housing', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/JD%20Rear%20Axel%20RH%20Housing.png') },
  { id: 'ah-2', name: 'CARRARO Axle Housing', category: 'Axle Housing', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/CARRARO%20Axel%20Housing.png') },
  { id: 'ah-3', name: 'CNH Trumpet Housing', category: 'Axle Housing', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/CNH%20Trumpet%20Housing.png') },
  { id: 'ah-4', name: 'ESCORT Axle Housing', category: 'Axle Housing', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/ESCORT%20Axel%20Housing.png') },
  { id: 'ah-5', name: 'JD 5M Axle Housing', category: 'Axle Housing', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/JD%205M%20Axel%20Housing.png') },
  { id: 'ah-6', name: 'JD Rear Axle LH Housing', category: 'Axle Housing', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/JD%20Rear%20Axel%20LH%20Housing.png') },

  // 7. Clutch Housing
  { id: 'cl-1', name: 'TAFE Clutch Housing Challenger', category: 'Clutch Housing', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/TAFE%20Clutch%20Housing%20Challenger.png') },
  { id: 'cl-2', name: 'CARRARO Clutch Housing', category: 'Clutch Housing', material: 'Gray Iron / SG Iron', image: gpiUrl('/uploads/foundry-product/CARRARO%20Clutch%20housing.png') },
  { id: 'cl-3', name: 'CNH Clutch Housing', category: 'Clutch Housing', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/CNH%20Clutch%20Housing.png') },
  { id: 'cl-4', name: 'CNH Master Clutch Housing', category: 'Clutch Housing', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/CNH%20Master%20Clutch%20Housing.png') },
  { id: 'cl-5', name: 'John Deere Clutch Housing', category: 'Clutch Housing', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/John%20%20Deere%20Clutch%20Housing.png') },
  { id: 'cl-6', name: 'TAFE Centre Housing', category: 'Clutch Housing', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/TAFE%20Centre%20Housing.png') },

  // 8. Gear Box Housing
  { id: 'gb-1', name: 'SAME Rear Gear Box', category: 'Gear Box Housing', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/SAME%20Rear%20Gear%20Box.png') },
  { id: 'gb-2', name: 'BAUER GB Housing BF70', category: 'Gear Box Housing', material: 'Gray Iron / SG Iron', image: gpiUrl('/uploads/foundry-product/BAUER%20GB%20Housing%20BF70.png') },
  { id: 'gb-3', name: 'BAUER GB Housing BK70', category: 'Gear Box Housing', material: 'Gray Iron / SG Iron', image: gpiUrl('/uploads/foundry-product/BAUER%20GB%20Housing%20BK70.png') },
  { id: 'gb-4', name: 'CARRARO Gear Box Housing', category: 'Gear Box Housing', material: 'Gray Iron / SG Iron', image: gpiUrl('/uploads/foundry-product/CARRARO%20%20Gear%20Box%20Housing.png') },
  { id: 'gb-5', name: 'CARRARO GB Housing', category: 'Gear Box Housing', material: 'Gray Iron / SG Iron', image: gpiUrl('/uploads/foundry-product/CARRARO%20GB%20Housing.png') },
  { id: 'gb-6', name: 'EATON Case New', category: 'Gear Box Housing', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/EATON%20Case%20New.png') },
  { id: 'gb-7', name: 'FORCE GB Housing', category: 'Gear Box Housing', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/FORCE%20GB%20Housing.png') },
  { id: 'gb-8', name: 'SAME Front Gear Box', category: 'Gear Box Housing', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/SAME%20Front%20Gear%20Box.png') },

  // 9. Other Castings
  { id: 'oc-1', name: 'Axle Ring Gear Assembly', category: 'Other Castings', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/Axle-Ring-Gear-Assembly.png') },
  { id: 'oc-2', name: 'MONTANARI Carter M83', category: 'Other Castings', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/MONTANARI%20Carter%20M83.png') },
  { id: 'oc-3', name: 'MONTANARI Motor Body', category: 'Other Castings', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/MONTANARI%20Motor%20Body.png') },
  { id: 'oc-4', name: 'TAFE Front Spacer', category: 'Other Castings', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/TAFE%20Front%20Spacer.png') },

  // 10. Non Auto Business
  { id: 'na-1', name: 'Safety Critical Lever', category: 'Non Auto Business - Safety Critical Parts', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/Lever.png') },
  { id: 'na-2', name: 'Safety Critical Brake Disc', category: 'Non Auto Business - Safety Critical Parts', material: 'Gray Iron', image: gpiUrl('/uploads/foundry-product/7.png') },
  { id: 'na-3', name: 'Safety Critical Housing', category: 'Non Auto Business - Safety Critical Parts', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/Housing.png') },

  // 11. Off Highway & CV
  { id: 'oh-1', name: 'Off-Highway Transmission Case', category: 'Off Highway & CV', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/Transmission%20Case.png') },
  { id: 'oh-2', name: 'Off-Highway Front Housing', category: 'Off Highway & CV', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/Front%20Housing.png') },
  { id: 'oh-3', name: 'Heavy Commercial Hub', category: 'Off Highway & CV', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/Hub.png') },
  { id: 'oh-4', name: 'Off-Highway Rear Housing', category: 'Off Highway & CV', material: 'SG Iron', image: gpiUrl('/uploads/foundry-product/Rear%20Housing.png') },
];
