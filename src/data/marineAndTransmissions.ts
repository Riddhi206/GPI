import { gpiUrl } from './site';

export interface MarineProduct {
  slug: string;
  title: string;
  category: 'Hydraulic Gearbox' | 'Mechanical Gearbox' | 'Marine PTO';
  power: string;
  torque: string;
  maxSpeed: string;
  ratios: string;
  weight?: string;
  mountings?: string;
  features: string[];
  applications: string[];
  images: string[];
  pdf: string | null;
}

export interface TransmissionProduct {
  slug: string;
  title: string;
  sector: 'Earth Moving' | 'Industrial' | 'Defense & Heavy Duty' | 'Agriculture';
  model: string;
  capacity: string;
  torqueRating: string;
  extraSpec?: string;
  features: string[];
  applications: string[];
  images: string[];
  pdf: string | null;
  detailTable?: { headers: string[]; rows: string[][] };
}

export const MARINE_FACILITIES = [
  {
    title: 'Machining & Gear Grinding',
    summary: 'Precision 5-axis, HBMC-130, VTL 2000+C, CNC gear grinding, broaching, and lapping for marine propulsion gears.',
  },
  {
    title: 'Dedicated Marine Assembly',
    summary: 'Clean assembly bays dedicated to Marine Gearboxes from 10 HP to 550 HP and Marine PTOs from 26 HP to 47 HP.',
  },
  {
    title: 'Load Testing Facility',
    summary: 'Mechanical Gearbox test rig (10–140 HP) and Hydraulic Gearbox test rig (50–550 HP) with electronic recording of gear noise, temperature & torque.',
  },
  {
    title: 'Surface Coating, QA, R&D & NABL Lab',
    summary: 'Corrosion-resistant marine coatings, metallurgical & NDT QA, Ansys/KissSoft R&D, and NABL-accredited calibration.',
  },
];

export const MARINE_CERTIFICATIONS = [
  {
    name: 'ISO 9001, 14001 & 45001',
    image: gpiUrl('/uploads/marine/certificates/ISO-9001%2C45001-and-14001-Certificate-2019_page-0001-(1).png'),
    pdf: gpiUrl('/uploads/marine/certificates/ISO%209001%2C45001%20and%2014001%20Certificate%202019.pdf'),
  },
  {
    name: 'IRS Type Approval — MG 3 (2019TAC048)',
    image: gpiUrl('/uploads/marine/certificates/TAC---2019TAC048-(MG-3)_page-0001.png'),
    pdf: gpiUrl('/uploads/marine/certificates/TAC%20-%202019TAC048%20(MG%203).pdf'),
  },
  {
    name: 'IRS Type Approval — HG 13 (2019TAC061)',
    image: gpiUrl('/uploads/marine/certificates/TAC---2019TAC061-(HG-13)_page-0001.png'),
    pdf: gpiUrl('/uploads/marine/certificates/TAC%20-%202019TAC061%20(HG%2013).pdf'),
  },
  {
    name: 'IRS Type Approval — HG 11 (2019TAC062)',
    image: gpiUrl('/uploads/marine/certificates/TAC---2019TAC062-(HG-11)_page-0001.png'),
    pdf: gpiUrl('/uploads/marine/certificates/TAC%20-%202019TAC062%20(HG%2011).pdf'),
  },
  {
    name: 'IRS Type Approval — DA 5 80 HP (2020TAC014)',
    image: gpiUrl('/uploads/marine/certificates/TAC---2020TAC014-(DA-5)%2C-for-80-HP_page-0001.png'),
    pdf: gpiUrl('/uploads/marine/certificates/TAC%20-%202020TAC014%20(DA%205)%2C%20for%2080%20HP.pdf'),
  },
];

const HG_FEATURES = [
  'Smooth actuation & high reliability under continuous marine duty',
  'Equal power transmission in Astern & Ahead directions',
  'Twin-screw installation capable',
  'Smooth hydraulic shifting with mechanical control lever',
  'Emergency come-home mechanical lock-up facility',
  'Low maintenance & long service intervals',
];

const HG_APPS = ['Fishing (Trawling, Purse Seining, Gill Netting, Long Lining, Hook Lining)', 'Ferry Boats', 'Passenger Boats'];

const MG_FEATURES = [
  'Smooth actuation & high reliability',
  'Easy clutch adjustment in field',
  'Rugged cast housing with low maintenance',
];

export const MARINE_PRODUCTS: MarineProduct[] = [
  {
    slug: 'HG-4',
    title: 'Hydraulic Gearbox HG 4',
    category: 'Hydraulic Gearbox',
    power: '40 to 80 HP',
    torque: '28 Kg-m',
    maxSpeed: '2500 RPM',
    ratios: '2:1, 3:1',
    weight: '~100 Kg',
    mountings: 'SAE 3',
    features: HG_FEATURES,
    applications: [...HG_APPS, 'RORO Vessels', 'Tug Boats', 'Catamaran'],
    images: [
      gpiUrl('/uploads/product/HG4(1).png'),
      gpiUrl('/uploads/product/HG4-2.png'),
      gpiUrl('/uploads/product/HG4.png'),
      gpiUrl('/uploads/product/HG4-1.png'),
    ],
    pdf: gpiUrl('/uploads/product/catalogue/marine/new/HG4.pdf'),
  },
  {
    slug: 'HG-7',
    title: 'Hydraulic Gearbox HG 7',
    category: 'Hydraulic Gearbox',
    power: '100 to 140 HP',
    torque: '50 Kg-m',
    maxSpeed: '2000 RPM',
    ratios: '2:1, 3.5:1, 4:1',
    weight: '~180 Kg',
    mountings: 'SAE 1, SAE 2, SAE 3',
    features: HG_FEATURES,
    applications: HG_APPS,
    images: [
      gpiUrl('/uploads/product/HG7.png'),
      gpiUrl('/uploads/product/HG7-3.png'),
      gpiUrl('/uploads/product/HG7(1).png'),
      gpiUrl('/uploads/product/HG7-1.png'),
    ],
    pdf: gpiUrl('/uploads/product/catalogue/marine/new/HG7.pdf'),
  },
  {
    slug: 'HG-11',
    title: 'Hydraulic Gearbox HG 11',
    category: 'Hydraulic Gearbox',
    power: '150 to 220 HP',
    torque: '78 Kg-m',
    maxSpeed: '2000 RPM',
    ratios: '2:1, 3:1, 4:1, 5:1',
    weight: '~250 Kg',
    mountings: 'SAE 1, SAE 2, SAE 3',
    features: HG_FEATURES,
    applications: HG_APPS,
    images: [
      gpiUrl('/uploads/product/HG11.png'),
      gpiUrl('/uploads/product/HG11-2.png'),
      gpiUrl('/uploads/product/HG11(1).png'),
      gpiUrl('/uploads/product/HG11-1.png'),
    ],
    pdf: gpiUrl('/uploads/product/catalogue/marine/new/HG11.pdf'),
  },
  {
    slug: 'HG-13',
    title: 'Hydraulic Gearbox HG 13',
    category: 'Hydraulic Gearbox',
    power: '240 to 300 HP',
    torque: '93 Kg-m',
    maxSpeed: '2000 RPM',
    ratios: '3:1, 4:1, 4.5:1, 5.29:1',
    weight: '~300 Kg',
    mountings: 'SAE 1, SAE 2, SAE 3',
    features: HG_FEATURES,
    applications: HG_APPS,
    images: [
      gpiUrl('/uploads/product/HG13.png'),
      gpiUrl('/uploads/product/HG13-2.png'),
      gpiUrl('/uploads/product/HG13(1).png'),
      gpiUrl('/uploads/product/HG13-1.png'),
    ],
    pdf: gpiUrl('/uploads/product/catalogue/marine/new/HG13.pdf'),
  },
  {
    slug: 'HG-25',
    title: 'Hydraulic Gearbox HG 25',
    category: 'Hydraulic Gearbox',
    power: '300 to 500 HP',
    torque: '180 Kg-m',
    maxSpeed: '2000 RPM',
    ratios: '4:1, 4.47:1, 5:1, 5.67:1',
    weight: '~400 Kg',
    mountings: 'SAE 0, SAE 1',
    features: HG_FEATURES,
    applications: HG_APPS,
    images: [
      gpiUrl('/uploads/product/HG25.png'),
      gpiUrl('/uploads/product/HG25-2.png'),
      gpiUrl('/uploads/product/HG25(1).png'),
      gpiUrl('/uploads/product/HG25-1.png'),
    ],
    pdf: gpiUrl('/uploads/product/catalogue/marine/new/HG25.pdf'),
  },
  {
    slug: 'MG-2',
    title: 'Mechanical Gearbox MG 2',
    category: 'Mechanical Gearbox',
    power: '10 to 25 HP',
    torque: '9 Kg-m',
    maxSpeed: '2000 RPM',
    ratios: '1:1, 2:1',
    weight: '~60 Kg',
    mountings: 'SAE 3, SAE 4 & Direct Couple',
    features: MG_FEATURES,
    applications: ['Small Fishing Boats', 'Work Boats', 'Inland Ferry Vessels'],
    images: [
      gpiUrl('/uploads/product/JAY07149-MG3-2-3-3.35-3.png'),
      gpiUrl('/uploads/product/MG%202%20%20MG%203.png'),
    ],
    pdf: null,
  },
  {
    slug: 'MG-3',
    title: 'Mechanical Gearbox MG 3',
    category: 'Mechanical Gearbox',
    power: '25 to 60 HP',
    torque: '13 Kg-m',
    maxSpeed: '2000 RPM',
    ratios: '2:1, 3:1, 3.35:1',
    weight: '~80 Kg',
    mountings: 'SAE 3 & Direct Couple',
    features: MG_FEATURES,
    applications: ['Fishing Vessels', 'Passenger Launches', 'Coastal Boats'],
    images: [
      gpiUrl('/uploads/product/JAY07149-MG3-2-3-3.35-3(1).png'),
      gpiUrl('/uploads/product/MG%202%20%20MG%203(1).png'),
    ],
    pdf: gpiUrl('/uploads/product/catalogue/marine/new/MG3.pdf'),
  },
  {
    slug: 'MG-7',
    title: 'Mechanical Gearbox MG 7',
    category: 'Mechanical Gearbox',
    power: '100 to 140 HP',
    torque: '50 Kg-m',
    maxSpeed: '2000 RPM',
    ratios: '3:1, 4:1',
    weight: '~180 Kg',
    mountings: 'SAE 1',
    features: MG_FEATURES,
    applications: ['Trawlers', 'Utility Boats', 'Ferry Boats'],
    images: [
      gpiUrl('/uploads/product/JAY07175-MG7-3-4.png'),
      gpiUrl('/uploads/product/MG%207.png'),
    ],
    pdf: gpiUrl('/uploads/product/catalogue/marine/new/MG7.pdf'),
  },
  {
    slug: 'DA-5',
    title: 'Mechanical Gearbox DA 5',
    category: 'Mechanical Gearbox',
    power: '80 to 100 HP',
    torque: '35 Kg-m',
    maxSpeed: '2000 RPM',
    ratios: '2:1',
    weight: '~100 Kg',
    mountings: 'Direct Couple',
    features: MG_FEATURES,
    applications: ['Fishing Boats', 'Direct-Drive Marine Propulsion'],
    images: [
      gpiUrl('/uploads/product/da5.png'),
      gpiUrl('/uploads/product/da5(1).png'),
    ],
    pdf: gpiUrl('/uploads/product/catalogue/marine/new/DA5.pdf'),
  },
  {
    slug: 'GP-1070-M',
    title: 'Marine Power Take Off GP-1070 M',
    category: 'Marine PTO',
    power: '26 HP',
    torque: '18 Kg-m',
    maxSpeed: '60 RPM',
    ratios: 'Direct Auxiliary Drive',
    features: [
      'Easy installation with corrosion-resistant enclosed casing',
      'Flexible input coupling absorbs torsional shocks',
      'Self-supporting double ball bearings & easy clutch adjustment',
      'Low maintenance under marine salt-spray conditions',
    ],
    applications: ['Fishing Vessels (Winches & Net Haulers)', 'Tug Boats'],
    images: [gpiUrl('/uploads/product/MARINE%20PTO.png')],
    pdf: gpiUrl('/uploads/product/catalogue/marine/new/C107%20PTO.pdf'),
  },
  {
    slug: 'GP-1100-M',
    title: 'Marine Power Take Off GP-1100 M',
    category: 'Marine PTO',
    power: '47 HP',
    torque: '25 Kg-m',
    maxSpeed: '120 RPM',
    ratios: 'Direct Auxiliary Drive',
    features: [
      'Easy installation with corrosion-resistant enclosed casing',
      'Flexible input coupling & self-supporting double ball bearings',
      'Simple clutch adjustment & high auxiliary torque capacity',
    ],
    applications: ['Heavy Fishing Winches', 'Tug Boats', 'Deck Machinery'],
    images: [
      gpiUrl('/uploads/product/JAY07160%20C110%20PTO.png'),
      gpiUrl('/uploads/product/JAY07160%20C110%20PTO(1).png'),
    ],
    pdf: gpiUrl('/uploads/product/catalogue/marine/new/C110%20PTO.pdf'),
  },
];

export const TRANSMISSION_FACILITIES = [
  {
    title: 'Machining & Gear Finishing',
    summary: 'HBMC-130 4000, VTL 2000+C, CNC Turning, MC-140 HV, 1600ATC+C, 5-axis machining, Gear Grinding, Surface Grinding, Broaching & Lapping.',
  },
  {
    title: 'Multi-Sector Assembly Lines',
    summary: 'Earth Moving (Engine PTOs, Main & Steering Clutches, Torque Converters, Control Valves), Industrial (Fluid Couplings, Mechanical PTOs), Agriculture (Harvester Support), and Defense (TATRA Winch & Steering Worm).',
  },
  {
    title: 'Transmission & Hydraulic Test Labs',
    summary: 'Full-load Transmission Assembly Testing plus Hydraulic Test Lab for Dozer Control Valves & Torque Converters (pressure relief & regulation validation).',
  },
  {
    title: 'QA, R&D & NABL Calibration Lab',
    summary: 'In-house Ansys/HyperMesh/KissSoft engineering, metallurgical & gear testing, and NABL-accredited metrology calibration.',
  },
];

export const TRANSMISSION_CERTIFICATIONS = [
  {
    name: 'IRS Type Approval — MG 3 (2019TAC048)',
    image: gpiUrl('/uploads/transmissions/certificates/TAC---2019TAC048-(MG-3)_page-0001.png'),
    pdf: gpiUrl('/uploads/transmissions/certificates/TAC%20-%202019TAC048%20(MG%203).pdf'),
  },
  {
    name: 'ISO 9001, 14001 & 45001',
    image: gpiUrl('/uploads/transmissions/certificates/ISO-9001%2C45001-and-14001-Certificate-2019_page-0001-(1).png'),
    pdf: gpiUrl('/uploads/transmissions/certificates/ISO%209001%2C45001%20and%2014001%20Certificate%202019.pdf'),
  },
];

export const TRANSMISSION_PRODUCTS: TransmissionProduct[] = [
  {
    slug: 'POSI-TORQUE',
    title: 'Posi Torque Assembly',
    sector: 'Agriculture',
    model: 'W50 & W70',
    capacity: '750+ Nos / Year OEM Supply',
    torqueRating: '85 kg Assembly Weight',
    extraSpec: 'Part No: ADX11930 • Factory: JDSW-Sirhind • Supplier: GPIL PD-Kolhapur',
    features: [
      'Precision-engineered Posi Torque sub-assembly for heavy agricultural harvesters',
      'Delivered line-ready directly to John Deere Sirhind (JDSW) OEM operations',
      'Validated under full-load durability and dimensional CMM inspection',
    ],
    applications: ['Agricultural Harvesters', 'Off-Highway Drive Axles'],
    images: [gpiUrl('/uploads/product/Posi%20Torque.png')],
    pdf: null,
    detailTable: {
      headers: ['Attribute', 'Specification'],
      rows: [
        ['Project Name', 'Posi Torque Assly.'],
        ['Model', 'W50 & W70'],
        ['Part No', 'ADX11930'],
        ['Factory Name', 'JDSW-Sirhind'],
        ['Assembly Weight', '85 kg'],
        ['Suppliers Name', 'GPIL PD-Kolhapur'],
        ['Expected Volume', '750+ nos/year'],
      ],
    },
  },
  {
    slug: 'ENGINE-POWER-TAKE-OFFS',
    title: 'Engine Power Take Offs',
    sector: 'Earth Moving',
    model: 'Varies by Capacity',
    capacity: '320 HP to 450 HP',
    torqueRating: '148 kg-m to 185 kg-m',
    extraSpec: 'Stall Ratio: 2.4:1',
    features: [
      'Reduced vibration & operational noise',
      'Seamless integration with power-shift transmissions',
      'Import-substitute heavy-duty build for Indian earthmoving OEMs',
    ],
    applications: ['Crawler Dozers', 'Heavy Earthmoving Equipment'],
    images: [gpiUrl('/uploads/product/ENGINE%20POWER%20TAKE%20OFF.png')],
    pdf: null,
  },
  {
    slug: 'STEERING-CLUTHES',
    title: 'Steering Clutches',
    sector: 'Earth Moving',
    model: 'Varies by Capacity',
    capacity: '165 HP to 450 HP',
    torqueRating: 'Up to 182 kg-m',
    features: [
      'Light-touch actuation & smooth operator feel',
      'Long friction & mechanical service life',
      'Hydraulically interlinked clutches for gradual & pivot turns',
    ],
    applications: ['Crawler Dozers', 'Tracked Earthmoving Machinery'],
    images: [
      gpiUrl('/uploads/product/sterling.png'),
      gpiUrl('/uploads/product/sterling(1).png'),
    ],
    pdf: null,
  },
  {
    slug: 'BD-355-TORQUE-CONVERTER',
    title: 'BD-355 Torque Converter',
    sector: 'Earth Moving',
    model: 'BD-355 / Varies by Capacity',
    capacity: '165 HP to 450 HP',
    torqueRating: 'Up to 182 kg-m',
    features: [
      'Superior turbine & stator geometry for dynamic dozing performance',
      'Reduced vibration and drivetrain shock absorption',
      'Tested on dedicated hydraulic torque converter test rig',
    ],
    applications: ['Heavy Crawler Dozers (BEML / Earthmoving)'],
    images: [
      gpiUrl('/uploads/product/D-65%20TORQUE%20CONVERTER.png'),
      gpiUrl('/uploads/product/BD-355%20TORQUE%20CONVERTER.png'),
    ],
    pdf: null,
  },
  {
    slug: 'CONTROL-VALVES',
    title: 'Transmission Control Valves',
    sector: 'Earth Moving',
    model: 'Transmission & Demand Control Valves',
    capacity: 'Up to 280 HP',
    torqueRating: 'Hydraulic Pressure Regulated',
    features: [
      'Precision-honed spools & valve bodies for smooth hydraulic flow control',
      'Fingertip electrically controlled transmission manoeuvrability',
      '100% tested on hydraulic test lab for pressure relief & regulation',
    ],
    applications: ['Crawler Dozers', 'Earthmoving Power-Shift Transmissions'],
    images: [gpiUrl('/uploads/product/CONTROL%20VALVE.png')],
    pdf: null,
  },
  {
    slug: 'WINCH-DRIVE-ASSLY',
    title: 'Winch Drive Assembly (TATRA)',
    sector: 'Defense & Heavy Duty',
    model: "8'x8' HDT TATRA",
    capacity: '12 Ton Load Pulling Capacity',
    torqueRating: 'Controlled Overload Slippage',
    features: [
      'Integrated safety torque-limiting device against excessive pulling loads',
      'Calibrated slippage at 12-ton load pulling capacity',
      'Prevents shock jerk on main vehicle gearbox',
    ],
    applications: ["8'x8' High Duty TATRA Defense & Recovery Trucks"],
    images: [gpiUrl('/uploads/product/WINCH%20DRIVE.png')],
    pdf: null,
  },
  {
    slug: 'FLUID-COUPLING',
    title: 'Fluid Coupling',
    sector: 'Industrial',
    model: '9K to 19K (KSD, KRG, SKFC)',
    capacity: '0.30 – 190 HP (720 – 1440 RPM)',
    torqueRating: 'Hydrodynamic Soft-Start',
    features: [
      'Prevents motor stalling or burning under sudden overloads or jammed drives',
      'Pure fluid power transmission with zero mechanical wear contact',
      'Smooth acceleration of high-inertia industrial machinery',
    ],
    applications: ['Building Machinery', 'Chemical & Food', 'Textile', 'Mechanical & Automotive', 'Metal Working', 'Paper Industries'],
    images: [
      gpiUrl('/uploads/product/fluid.png'),
      gpiUrl('/uploads/product/fluid(1).png'),
    ],
    pdf: gpiUrl('/uploads/product/catalogue/transmissions/Fluid-Coupling.pdf'),
    detailTable: {
      headers: ['Type', 'Model Range', 'H.P. Range', 'RPM', 'Key Applications'],
      rows: [
        ['KSD', '9, 11, 12, 13, 15, 17, 19', '0.30 – 125', '720 – 1440', 'Building Machinery, Chemical & Food, Textile, Automotive, Metal Working, Paper'],
        ['KRG', '9, 11, 12, 13, 15, 17, 19', '0.30 – 125', '720 – 1440', 'Building Machinery, Chemical & Food, Textile, Automotive, Metal Working, Paper'],
        ['SKFC', '9, 11, 12, 13, 15, 17, 19', '0.30 – 125', '720 – 1440', 'Building Machinery, Chemical & Food, Textile, Automotive, Metal Working, Paper'],
      ],
    },
  },
  {
    slug: 'MECHANICAL-POWER-TAKEOFF',
    title: 'Mechanical Power Takeoff',
    sector: 'Industrial',
    model: '6" to 18" (GP-1060 CP to GP-3140 SP)',
    capacity: 'Suitable up to 740 HP',
    torqueRating: 'Up to 830 kg-m',
    features: [
      'Normal-effort over-center clutch engagement',
      'Engineered for light, normal, and heavy-duty continuous industrial drives',
      'Wide SAE 0 to SAE 6 flywheel housing compatibility',
    ],
    applications: ['Agitators', 'Blowers', 'Feeders', 'Generators', 'Pumps', 'Screens', 'Elevators', 'Cranes & Conveyors', 'Paper & Cement Mills'],
    images: [gpiUrl('/uploads/product/Mechanical%20Power%20Take%20Off.png')],
    pdf: gpiUrl('/uploads/product/catalogue/transmissions/PTO-Catalogue..pdf'),
    detailTable: {
      headers: ['PTO Model', 'SAE Housing', 'H.P. Range', 'Max RPM'],
      rows: [
        ['GP – 1060 CP', '3, 4, 5, 6', '20 – 36', '3500'],
        ['GP – 1070 CP', '3, 4, 5, 6', '26 – 48', '3200'],
        ['GP – 1080 CP', '3, 4, 5', '30 – 55', '3200'],
        ['GP – 1100 CP', '1, 2, 3, 4', '47 – 86', '2675'],
        ['GP – 1110 SP', '1, 2, 3', '61 – 111', '2325'],
        ['GP – 2110 SP', '1, 2', '80 – 203', '2325'],
        ['GP – 1140 SP', '0, 1', '92 – 170', '2400'],
        ['GP – 2140 SP', '0, 1', '122 – 308', '2500'],
        ['GP – 3140 SP', '0, 1', '151 – 447', '2500'],
      ],
    },
  },
];
