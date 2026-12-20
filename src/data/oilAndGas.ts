import { gpiUrl } from './site';

export interface OilGasProduct {
  slug: string;
  title: string;
  category: 'API 6A Valves' | 'API 6D Valves' | 'Valve Actuators';
  pressureRange: string;
  sizeRange: string;
  tempRange?: string;
  standards: string[];
  operations?: string;
  applications: string[];
  features: string[];
  specTable?: { model: string; col2: string; col3: string }[];
  specTableHeaders?: [string, string, string];
  images: string[];
  pdfs: { label: string; url: string }[];
}

export const OIL_GAS_SLIDES = [
  gpiUrl('/uploads/oil/slides/certificate.png'),
  gpiUrl('/uploads/oil/slides/104.jpg'),
  gpiUrl('/uploads/oil/slides/Machining%204.jpg'),
  gpiUrl('/uploads/oil/slides/Fire%20test.jpg'),
  gpiUrl('/uploads/oil/slides/13.jpg'),
];

export const OIL_GAS_FACILITIES = [
  {
    id: 'machining',
    title: 'Precision Machining Facility',
    metric: '5-Axis & HBMC-130',
    summary: 'Heavy-duty CNC machining centers capable of large valve bodies, gates, plugs, and precision sealing geometries.',
    points: [
      'HBMC-130 4000 horizontal boring & VTL 2000+C vertical turning lathe',
      'CNC Turning Centres, MC-140 HV, 1600ATC+C & 5-axis machining',
      'Dedicated Gear Grinding, Surface Grinding, Broaching & Lapping cells',
    ],
  },
  {
    id: 'assembly',
    title: 'Valve & Actuator Assembly',
    metric: 'API 6A & API 6D',
    summary: 'Dedicated clean assembly bays for high-pressure upstream wellhead valves, midstream pipeline valves, and actuators.',
    points: [
      'API 6A: Cast & Forged Gate Valves, Pneumatic/Hydraulic Actuated Gate Valves, Swing Check Valves',
      'API 6D: DB&B Expanding Plug Valves, T&T Ball Valves, 4-Way Diverter, Through-Conduit Gate, Swing Check, Triple Offset Butterfly & Pig Valves',
      'Full line of hydraulic & pneumatic actuators and safety shutdown accessories',
    ],
  },
  {
    id: 'surface-coating',
    title: 'Surface Coating Facility',
    metric: 'Corrosion & Hard-Face',
    summary: 'In-house metallurgical & protective surface treatment engineered for sour service (NACE MR0175) and offshore environments.',
    points: [
      'Manganese & Zinc Phosphating, Electro-Less-Nickel Plating & Zinc Plating',
      'Xylan & Everslik low-friction fluoropolymer coatings & Hard-Face Coating',
      'Shot / Sand / Grit Blasting & Humidity Controlled Painting Booth',
    ],
  },
  {
    id: 'testing-6a',
    title: 'API 6A Valve Testing',
    metric: 'Up to 15,000 PSI',
    summary: 'High-pressure hydrostatic and qualification testing compliant with API 6A Annex-F PR1 & PR2.',
    points: [
      'High-pressure hydrostatic testing bed for body & seat qualification',
      'Type testing per API 6A Annex-F PR2',
      'Pneumatic Actuator Testing per API 6A PR1 & PR2',
    ],
  },
  {
    id: 'testing-6d',
    title: 'API 6D Valve & Fire Testing',
    metric: 'API 6FA / 607 / ISO 10497',
    summary: 'CCTV-monitored hydrostatic booths, fire-safe certification rigs, and pneumatic air testing.',
    points: [
      'Hydrostatic booths with continuous CCTV monitoring per API 6D',
      'Fire testing per API 6FA, API 607, ISO 10497 & API 6FD',
      'High-integrity Air Testing per API 6D & API 598',
    ],
  },
  {
    id: 'qa-rnd',
    title: 'QA, R&D & NABL Calibration Lab',
    metric: 'Ansys / Fluent / CMM',
    summary: 'End-to-end engineering simulation, metallurgical testing, NDT, and NABL-accredited metrology.',
    points: [
      'R&D: FEA, Flow Simulation, ESA, Fire Safe, Life Cycle, FAT, Prototyping & Tool Design (UG NX 10, Ansys, Fluent, HyperMesh, KissSoft, PropExpert)',
      'QA: CMM, NIST Charpy Impact, UTM, Metallography, VT/LP/UT/MPI/RT NDT, 3D Scanner, Optical BHN & Gear Testing',
      'NABL Calibration Lab: ULM 600E, MMQ-400-2 Type A, XR1 Surface Roughness, MARSURF PS 10 / XC2, I-checker IC-1000 & PH3515F Profile Projector',
    ],
  },
];

export const OIL_GAS_CERTIFICATIONS = [
  {
    name: 'API 6A Monogram (6A-0412)',
    image: gpiUrl('/uploads/oil/certificates/Certificate-6A-0412_20200325150708_page-0001.png'),
    pdf: gpiUrl('/uploads/oil/certificates/Certificate%206A-0412_20200325150708.pdf'),
  },
  {
    name: 'API 6D Monogram (6D-0364)',
    image: gpiUrl('/uploads/oil/certificates/Certificate-6D-0364_20200325150722_page-0001.png'),
    pdf: gpiUrl('/uploads/oil/certificates/Certificate%206D-0364_20200325150722.pdf'),
  },
  {
    name: 'CE Certificate (PED)',
    image: gpiUrl('/uploads/oil/certificates/CE-Certificate_page-0001.png'),
    pdf: gpiUrl('/uploads/oil/certificates/CE%20Recertification%202020.pdf'),
  },
  {
    name: 'ISO 9001, 14001 & 45001',
    image: gpiUrl('/uploads/oil/certificates/ISO-9001%2C45001-and-14001-Certificate-2019_page-0001.png'),
    pdf: gpiUrl('/uploads/oil/certificates/ISO%209001%2C45001%20and%2014001%20Certificate%202019.pdf'),
  },
];

export const OIL_GAS_SPECIAL_PAGES = [
  {
    title: 'High Pressure Valves',
    description:
      'Engineered for extreme wellhead, choke & kill manifold, and critical shut-off duties from 2,000 PSI up to 15,000 PSI across temperatures L (-50°F) to Y (650°F), compliant with API 6A & NACE MR0175.',
  },
  {
    title: 'Slab Gate Valves',
    description:
      'Full through-conduit slab and expanding gate designs (Model FS-R, CX, PSGV) delivering minimal pressure drop, zero turbulence, field-replaceable gates/seats, and positive tight shut-off.',
  },
  {
    title: 'Motor Operated Valves (MOV)',
    description:
      'Precision Flow Control, Inching, and Open/Close automated valve packages integrating electric actuator controls for remote SCADA pipeline operation, tank farms, and process manifolds.',
  },
];

export const OIL_GAS_PRODUCTS: OilGasProduct[] = [
  {
    slug: 'API-6A-Gate-Valves-Model-CX',
    title: 'API 6A – Gate Valves Model CX',
    category: 'API 6A Valves',
    sizeRange: '2-1/16" through 7-1/16"',
    pressureRange: '2,000 through 5,000 PSI',
    tempRange: 'L (-50°F) through Y (650°F)',
    standards: ['API 6A', 'CE / PED 97/23/EC', 'MR0175 / NACE / ISO 15156'],
    operations: 'Pneumatic actuators / Manual handwheel',
    applications: ['Wellhead Equipments', 'Christmas Tree', 'Manifold & Safety Shutdown Applications'],
    features: [
      'Chevron style stem packing replaceable & re-energised by injection',
      'Expanding Gate — Field Replaceable',
      'Full through-conduit bore for smooth flow & minimal turbulence',
      'Prevents fluid hammer with low pressure loss',
      'Long service life & positive leak tightness',
    ],
    images: [
      gpiUrl('/uploads/product/116.png'),
    ],
    pdfs: [],
  },
  {
    slug: 'API-6A-Gate-Valves-Model-FS-R',
    title: 'API 6A – Gate Valves Model FS-R',
    category: 'API 6A Valves',
    sizeRange: '1-13/16" through 7-1/16"',
    pressureRange: '10,000 through 15,000 PSI',
    tempRange: 'L (-50°F) through Y (650°F)',
    standards: ['API 6A', 'CE / PED 97/23/EC', 'ISO 9001', 'MR0175 / NACE / ISO 15156'],
    operations: 'Pneumatic & Hydraulic actuators',
    applications: ['Wellhead Equipments', 'Christmas Tree', 'High-Pressure Manifold & Safety Shutdown'],
    features: [
      'Slab Gate — Field Replaceable for rapid in-field servicing',
      'Chevron style stem packing replaceable & re-energised by injection',
      'Full through-conduit bore minimizing turbulence & erosion',
      'Prevents fluid hammer & ensures low pressure drop',
      'Long service life & metal-to-metal sealing integrity',
    ],
    images: [
      gpiUrl('/uploads/product/API%206A%20Gate%20Valves%20Model%20FS-R.jpg'),
      gpiUrl('/uploads/product/110.png'),
    ],
    pdfs: [],
  },
  {
    slug: 'API-6A-Pneumatic-Actuated-Gate-Valves',
    title: 'API 6A – Pneumatic Actuated Gate Valves',
    category: 'API 6A Valves',
    sizeRange: 'Actuator Sizes DX10 through DX20',
    pressureRange: 'API 6A / ASME 150 to 1500',
    tempRange: 'L (-50°F) through Y (650°F)',
    standards: ['API 6A', 'CE / PED 97/23/EC', 'ISO 9001'],
    operations: 'Integrated Pneumatic Diaphragm / Piston Actuation',
    applications: ['Automated Wellhead Shutdown', 'Surface Safety Valves (SSV)', 'Christmas Tree & Header Isolation'],
    features: [
      'Over-pressure protection integrated into actuator bonnet assembly',
      '360° orientation, rotation & ease of field piping',
      'High backseat & stem packing integrity',
      'Enhanced external & internal corrosion protection',
      'Modular design for rapid inline maintenance',
    ],
    images: [
      gpiUrl('/uploads/product/114.png'),
    ],
    pdfs: [],
  },
  {
    slug: 'API-6A-Swing-Check-Valve-Model-6A-SCV',
    title: 'API 6A – Swing Check Valve Model 6A SCV',
    category: 'API 6A Valves',
    sizeRange: '1-13/16" through 4-1/16"',
    pressureRange: '2,000 through 5,000 PSI (ASME 150–1500)',
    tempRange: 'L (-50°F) through Y (650°F)',
    standards: ['API 6A', 'CE / PED 97/23/EC', 'ISO 9001'],
    operations: 'Self-acting non-return check valve',
    applications: ['Offshore & Onshore Pipeline Systems', 'Product or Service Lines', 'Upstream Backflow Protection'],
    features: [
      'Top-entry inline maintenance without removing valve from pipeline',
      'Full-opening clapper allows pigging & hot tapping',
      'Protects upstream equipment integrity against reverse flow',
      'Optional anti-slamming hydraulic damper available',
    ],
    images: [
      gpiUrl('/uploads/product/105.png'),
    ],
    pdfs: [],
  },
  {
    slug: 'API-6D-Pig-Valve-Model-SHPV',
    title: 'API 6D – Pig Valve Model SHPV',
    category: 'API 6D Valves',
    sizeRange: '2" through 12"',
    pressureRange: 'ASME 150 through 1500 PSI',
    tempRange: '-50°F to 400°F',
    standards: ['API 6D Monogrammed', 'ISO 9001', 'Fire Tested API 607 & API 6FA', 'CE / PED 97/23/EC'],
    operations: 'Manual Lever / Gear Operator / Actuated',
    applications: ['Sweet or Sour Petroleum Pipelines', 'Chemical & Processing Plants', 'Food Processing', 'Salt Water Injection Lines'],
    features: [
      'Double Block & Bleed (DBB) launching/receiving capability',
      'Energised upstream sealing seat & automatic downstream body cavity venting',
      'Double sealed bonnet, entry cap & adaptors',
      'Emergency seat sealant injection fittings & body cavity vent in entry cap',
      'Lockable stop plate & positive shut-off with optional bypass valving',
    ],
    images: [
      gpiUrl('/uploads/product/111.jpg'),
      gpiUrl('/uploads/product/pig-valve.png'),
    ],
    pdfs: [],
  },
  {
    slug: 'API-6D-T-and-T-Ball-Valve',
    title: 'API 6D – T & T Ball Valve',
    category: 'API 6D Valves',
    sizeRange: '2" through 24"',
    pressureRange: 'ASME 150 through 600 PSI',
    tempRange: '-20°F to 200°F',
    standards: ['API 6D Monogrammed', 'ISO 9001', 'Fire Tested API 607 & API 6FA', 'MR0175 / NACE / ISO 15156'],
    operations: 'Turn-and-Tilt Mechanical CAM Closure',
    applications: [
      'Meter Isolation & Prover Systems',
      'Dryer Switching & Block & Bypass',
      'Product Segregation & Emergency Shutdown',
      'Suction & Discharge Isolation',
      'Heat Transfer Fluids / Hot Oil & Hydrogen Service',
    ],
    features: [
      'Friction-free opening and closing via mechanical CAM closure',
      'Single seat design with minimum working parts & ultra-low operating torque',
      'Wear-resistant, self-cleaning seating action',
      'Dual stem guides, zero fluid trapping & minimal flow turbulence',
      'Clear visual position indication & tight positive shut-off',
    ],
    images: [
      gpiUrl('/uploads/product/103.jpg'),
      gpiUrl('/uploads/product/104.png'),
    ],
    pdfs: [],
  },
  {
    slug: 'API-6D-Gate-Valves-Model-PSGV',
    title: 'API 6D – Gate Valves Model PSGV',
    category: 'API 6D Valves',
    sizeRange: '2" through 30"',
    pressureRange: 'ASME 150 through 1500 PSI',
    tempRange: '-20°F to 250°F',
    standards: ['API 6D', 'ISO 9001', 'CE / PED 97/23/EC', 'MR0175 / NACE / ISO 15156'],
    operations: 'Hand-wheel & Gear Operator',
    applications: ['Wellhead Isolation & Process Piping', 'Storage Tanks & Pipeline Service', 'On/Off Hydrocarbon, General Process & Utilities'],
    features: [
      'Double Block & Bleed (DBB) capability',
      'Full through-conduit bore with body thermal relief systems',
      'Nickel-plated gate/segment and seats for superior corrosion & wear resistance',
      'Actuator friendly top-works with clear position indication',
      'Long service life & bi-directional leak tightness',
    ],
    images: [
      gpiUrl('/uploads/product/119.png'),
    ],
    pdfs: [
      { label: 'PSGV Product Catalogue', url: gpiUrl('/uploads/product/catalogue/oilandgas/Catalog3.pdf') },
      { label: 'PSGV Engineering Datasheet', url: gpiUrl('/uploads/product/catalogue/oilandgas/GPIL-L03-P07-DD-DI-E025-R04-22052019.pdf') },
    ],
  },
  {
    slug: 'API-6D-Plug-Valve-OmniSeal-DB-and-B',
    title: 'API 6D – Plug Valve OmniSeal® DB&B',
    category: 'API 6D Valves',
    sizeRange: '2"–36" Reduced Bore | 2"–24" Full Bore',
    pressureRange: 'ASME 150 through 600 PSI',
    tempRange: '20°F–200°F / 51°F–200°F',
    standards: ['API 6D', 'CE / PED 97/23/EC', 'ISO 9001', 'ATEX 94/9/EC', 'CRN', 'MR0175 / NACE / ISO 15156', 'Firesafe API 607 & API 6FA', 'TA Luft'],
    operations: 'Hand-wheel, Gear Operator, Electric Actuators',
    applications: [
      'Prover Loops & Meter Calibration',
      'Custody Transfer & Blending Units',
      'Terminals, Tank Farms & Multi-Product Manifolds',
      'Aviation Fuelling & Biofuels Isolation',
      'Offshore Platforms & Lock Out / Tag Out (LOTO)',
    ],
    features: [
      'Double Block & Bleed + Double Isolation with zero-leakage positive shut-off',
      'Non-lubricated design prevents product contamination',
      'Retracting slips eliminate rubbing action and seal wear',
      'Body-connected thermal relief & corrosion-resistant sealing',
      'Nickel-plated plug & body sealing surfaces with visual position indication',
    ],
    images: [
      gpiUrl('/uploads/product/107.png'),
    ],
    pdfs: [
      { label: 'OmniSeal® DB&B Catalogue', url: gpiUrl('/uploads/product/catalogue/oilandgas/Catalog1.pdf') },
      { label: 'Operating & Maintenance Manual', url: gpiUrl('/uploads/product/catalogue/oilandgas/OPERATING-MAINT-MANUAL-DBB.pdf') },
    ],
  },
  {
    slug: 'Hydraulic-Piston-Actuator-HDX',
    title: 'Hydraulic Piston Actuator HDX',
    category: 'Valve Actuators',
    sizeRange: 'Bore up to 7-1/16"',
    pressureRange: 'Double-Acting Hydraulic',
    standards: ['API 6A Compatible'],
    applications: ['High-Pressure Gate Valves', 'Remote Hydraulic Wellhead & Manifold Actuation'],
    features: [
      'Double-acting hydraulic piston architecture for high-thrust gate valve control',
      'Compact cylinder profile across 4-1/2", 6-1/2", and 9" actuator sizes',
      'Precision stroke matching up to 7-1/16" valve bore',
    ],
    specTableHeaders: ['Model', 'Cylinder Size', 'Valve Bore Stroke'],
    specTable: [
      { model: 'HDX 40', col2: '4-1/2"', col3: 'Up to 7-1/16" bore' },
      { model: 'HDX 60', col2: '6-1/2"', col3: 'Up to 7-1/16" bore' },
      { model: 'HDX 90', col2: '9"', col3: 'Up to 7-1/16" bore' },
    ],
    images: [gpiUrl('/uploads/product/hdx.png'), gpiUrl('/uploads/product/HDX.png')],
    pdfs: [],
  },
  {
    slug: 'Pneumatic-Piston-Actuator-PMX',
    title: 'Pneumatic Piston Actuator PMX',
    category: 'Valve Actuators',
    sizeRange: '1-13/16" to 2-1/16" Bore',
    pressureRange: '5,000 & 10,000 PSI',
    standards: ['API 6A PR1 & PR2'],
    applications: ['High-Pressure Wellhead Trees', 'Surface Safety Valves with Manual Override'],
    features: [
      'Integrated manual override for local mechanical valve operation',
      'Metal-to-metal backseat design for reliable stem seal containment',
      'Engineered for 5,000 PSI and 10,000 PSI working pressures',
    ],
    specTableHeaders: ['Model', 'Valve Bore', 'Working Pressure'],
    specTable: [
      { model: 'PMX 13', col2: '2-1/16"', col3: '5,000 PSI' },
      { model: 'PMX 13', col2: '1-13/16"', col3: '10,000 PSI' },
      { model: 'PMX 13', col2: '2-1/16"', col3: '10,000 PSI' },
    ],
    images: [gpiUrl('/uploads/product/pmx.png'), gpiUrl('/uploads/product/PMX.png')],
    pdfs: [],
  },
  {
    slug: 'Pneumatic-Diaphragm-Actuator-DX',
    title: 'Pneumatic Diaphragm Actuator DX',
    category: 'Valve Actuators',
    sizeRange: '10" to 20" Diaphragm (up to 5-1/8" bore)',
    pressureRange: 'Low-Pressure Instrument Air',
    standards: ['API 6A PR1 & PR2'],
    applications: ['Pneumatic Actuated Gate Valves', 'Emergency Shutdown (ESD) Systems'],
    features: [
      'Available in single or tandem diaphragm configurations',
      'Tattletale weep port for early seal diagnostics',
      'Metal-to-metal backseat for fail-safe containment',
    ],
    specTableHeaders: ['Model', 'Diaphragm Size', 'Max Valve Bore'],
    specTable: [
      { model: 'DX 10', col2: '10"', col3: 'Up to 2-1/16" bore' },
      { model: 'DX 12', col2: '12"', col3: 'Up to 3-1/8" bore' },
      { model: 'DX 15', col2: '15"', col3: 'Up to 4-1/16" bore' },
      { model: 'DX 18', col2: '18"', col3: 'Up to 5-1/8" bore' },
      { model: 'DX 20', col2: '20"', col3: 'Up to 4-1/16" bore' },
    ],
    images: [gpiUrl('/uploads/product/DX.png')],
    pdfs: [],
  },
  {
    slug: 'Hydraulic-Piston-Actuator-HX',
    title: 'Hydraulic Piston Actuator HX',
    category: 'Valve Actuators',
    sizeRange: '2-1/2" to 11" Cylinder (up to 7-1/16" bore)',
    pressureRange: 'Hydraulic Fail-Safe / Spring Return',
    standards: ['API 6A Compatible'],
    applications: ['Subsea & Surface Gate Valves', 'High-Pressure Christmas Tree Safety Valves'],
    features: [
      'Non-pressurized outer housing enhances operational safety',
      'Modular redress kits simplify field overhaul',
      'Wide sizing coverage from HX 20 to HX 110',
    ],
    specTableHeaders: ['Model', 'Piston Size', 'Max Valve Bore'],
    specTable: [
      { model: 'HX 20', col2: '2-1/2"', col3: 'Up to 2-9/16" bore' },
      { model: 'HX 30', col2: '3-1/2"', col3: 'Up to 4-1/16" bore' },
      { model: 'HX 40', col2: '4-1/2"', col3: 'Up to 4-1/16" bore' },
      { model: 'HX 60', col2: '6-1/2"', col3: 'Up to 7-1/16" bore' },
      { model: 'HX 90', col2: '9"', col3: 'Up to 7-1/16" bore' },
      { model: 'HX 110', col2: '11"', col3: 'Up to 7-1/16" bore' },
    ],
    images: [gpiUrl('/uploads/product/hx.png'), gpiUrl('/uploads/product/HX.png')],
    pdfs: [],
  },
  {
    slug: 'Hydraulic-Piston-Actuator-HWX',
    title: 'Hydraulic Piston Actuator HWX (Wire Cutting)',
    category: 'Valve Actuators',
    sizeRange: '4-1/2" to 11" Cylinder (up to 7-1/16" bore)',
    pressureRange: 'Fail-Safe Wire-Cutting Dual Spring',
    standards: ['API 6A Compatible'],
    applications: ['Wellhead Intervention & Wireline Operations', 'Emergency Shear & Seal Shutdown'],
    features: [
      'Fail-safe wire-cutting dual spring mechanism',
      'Shears slickline, wireline, logging cable & stainless steel cable even at zero body pressure',
      'Positive gate closure immediately after shear',
    ],
    specTableHeaders: ['Model', 'Piston Size', 'Max Valve Bore'],
    specTable: [
      { model: 'HWX 40', col2: '4-1/2"', col3: 'Up to 4-1/16" bore' },
      { model: 'HWX 60', col2: '6-1/2"', col3: 'Up to 7-1/16" bore' },
      { model: 'HWX 90', col2: '9"', col3: 'Up to 7-1/16" bore' },
      { model: 'HWX 110', col2: '11"', col3: 'Up to 7-1/16" bore' },
    ],
    images: [gpiUrl('/uploads/product/hwx.png'), gpiUrl('/uploads/product/HWX.png')],
    pdfs: [],
  },
  {
    slug: 'Pneumatic-Piston-Actuator-PX',
    title: 'Pneumatic Piston Actuator PX',
    category: 'Valve Actuators',
    sizeRange: '9" to 20" Piston (up to 7-1/16" bore)',
    pressureRange: 'Pneumatic Spring-Return',
    standards: ['API 6A PR1 & PR2'],
    applications: ['Surface Safety Valves (SSV)', 'Automated Pipeline & Header Isolation'],
    features: [
      'Tattletale weep port for instant seal-wear detection',
      'Supports standard and fusible manual overrides',
      'Optional lock-open devices for maintenance & commissioning',
    ],
    specTableHeaders: ['Model', 'Piston Size', 'Max Valve Bore'],
    specTable: [
      { model: 'PX 09', col2: '9"', col3: 'Up to 2-1/16" bore' },
      { model: 'PX 13', col2: '13"', col3: 'Up to 3-1/8" bore' },
      { model: 'PX 15', col2: '15"', col3: 'Up to 4-1/16" bore' },
      { model: 'PX 18', col2: '18"', col3: 'Up to 7-1/16" bore' },
      { model: 'PX 20', col2: '20"', col3: 'Up to 7-1/16" bore' },
    ],
    images: [gpiUrl('/uploads/product/px.png'), gpiUrl('/uploads/product/PX.png')],
    pdfs: [],
  },
];
