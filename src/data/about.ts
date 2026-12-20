import { gpiUrl } from './site';

export const LEADERSHIP = [
  {
    name: 'Late Shri Jaykumar Patil',
    role: 'Founder & Visionary Architect',
    image: gpiUrl('/uploads/general/jaykumar-patil.jpg'),
    bio: 'Laid the foundation of Ghatge Patil Industries in 1960, shaping it from a precision machine shop into a globally respected engineering & foundry powerhouse.',
  },
  {
    name: 'Mr. Kiran Patil',
    role: 'Chairman & Managing Director (CMD)',
    image: gpiUrl('/uploads/general/kiran-patil.jpg'),
    bio: 'Leading GPIL’s strategic expansion across automated foundry manufacturing, international Oil & Gas joint ventures, and clean energy integration.',
  },
  {
    name: 'Mr. Aditya Patil',
    role: 'Director Operations (MD - Operations)',
    image: gpiUrl('/uploads/general/aditya-patil.jpg'),
    bio: 'Driving Industry 4.0 automation, robotic fettling & painting, captive R&D innovation, and operational excellence across Kolhapur Plants I & II.',
  },
];

export const VISION_MISSION = {
  vision:
    'To be a global leader in precision castings, sub-assemblies and transmission solutions across Oil & Gas, Foundry, Marine, Earth Moving, Industrial, Agriculture, and automotive sectors.',
  mission:
    'Deliver cutting edge, reliable products and services, adhering to best practices and surpassing customer expectations for sustained industry excellence in order to ensure environmental sustainability.',
};

export const ABOUT_VERTICALS = [
  {
    id: 'foundry',
    title: 'Foundry Division',
    started: '1962',
    image: gpiUrl('/uploads/general/ab1.jpg'),
    summary:
      'Equipped with High Pressure Molding Lines (10,000 MT/month), Automatic Core Shooting Units, Automatic Press Pour, and George Fischer SG Iron Converters alongside automation & SPM building.',
    highlights: [
      'Gray Iron (FG 220, FG 260, FG 300) & SG Iron (SG 450/15 to SG 700/2)',
      '150+ CNC/HMC/VMC/VTL Machining Centers in dedicated machine shops',
      'Cylinder Heads, Cylinder Blocks (1 to 6 cyl), Flywheel/Clutch/Axle/Gearbox Housings, Brake Drums, Crank Shafts, Bogie Anchorage & King Posts',
    ],
    to: '/foundry',
  },
  {
    id: 'oil-and-gas',
    title: 'Oil & Gas Division',
    started: '1990',
    image: gpiUrl('/uploads/general/ab2.jpg'),
    summary:
      'API 6A & API 6D certified valves and actuators marketed globally under the Omniseal brand and Omni Valves LLC joint venture across Upstream, Midstream, and Downstream sectors.',
    highlights: [
      'Technical associations with Mott-Macdonald, Worley Parsons, EIL, Chemitech & Maecon',
      'Sales and manufacturing footprint spanning USA, Canada, and India',
      'High-pressure testing up to 15,000 PSI, fire testing (API 607/6FA), and NABL calibration lab',
    ],
    to: '/oil-and-gas',
  },
  {
    id: 'transmissions',
    title: 'Transmissions & Marine Division',
    started: '1966',
    image: gpiUrl('/uploads/general/ab3.jpg'),
    summary:
      'Proprietary products under GPPOWERTRAIN including Mechanical PTOs, Marine PTOs, Fluid Couplings, and Marine Gearboxes, plus import-substitute assemblies for BEML and non-proprietary OEM sub-assemblies.',
    highlights: [
      'In-house R&D featuring FEA, Flow Simulation, ESA, and Fatigue & Life-Cycle Testing',
      'Collaborations dating back to Twin Disc (1966) and Dana Corporation USA (1971)',
      'Defense & Earthmoving assemblies including 8x8 TATRA Winch Drive and BD-355 Torque Converters',
    ],
    to: '/transmissions',
  },
];

export const CORE_STRENGTHS = [
  { title: 'Robotic Automation Integration', detail: 'Robotic core painting, casting spray painting, auto vent drilling & CNC fettling (MAUS).' },
  { title: 'In-House SPM Manufacturing', detail: 'Custom Special Purpose Machines, duplex lines, and fixture design & manufacturing.' },
  { title: 'Sand Reclamation & Mining', detail: '3,000 MT/month sand reclamation plus company-owned sand mining with washing & drying.' },
  { title: 'Captive Green Energy', detail: '15 MW Wind Mill Plant + 1.5 MW Solar Project powering clean industrial operations.' },
  { title: 'Govt. Certified R&D & NABL Lab', detail: 'In-house FEA/Ansys/Magma simulation, FAT rigs, and NABL-compliant Calibration Lab.' },
  { title: 'Captive Pattern Shop & Tool Room', detail: 'UG NX 10 CAD-CAM, SIP Jig Boring, VMC up to 2400x800mm & Electro Nickel Plated tooling.' },
];

export const CORPORATE_CERTIFICATES = [
  {
    id: 'iatf-16949',
    name: 'IATF 16949',
    category: 'Automotive Quality Management',
    image: gpiUrl('/uploads/general/certificates/2025/IATF-16949-Certificate.jpg'),
    pdf: gpiUrl('/uploads/general/certificates/2025/IATF-16949-Certificate.pdf'),
  },
  {
    id: 'api-6a',
    name: 'API 6A (Monogram 6A-0412)',
    category: 'Wellhead & Christmas Tree Equipment',
    image: gpiUrl('/uploads/general/certificates/2026/Certificate-6A-0412_20251113081604-1.jpg'),
    pdf: gpiUrl('/uploads/general/certificates/2026/Certificate-6A-0412_20251113081604.pdf'),
  },
  {
    id: 'api-6d',
    name: 'API 6D (Monogram 6D-0364)',
    category: 'Pipeline & Piping Valves',
    image: gpiUrl('/uploads/general/certificates/2026/Certificate-6D-0364_20251113081620-1.jpg'),
    pdf: gpiUrl('/uploads/general/certificates/2026/Certificate-6D-0364_20251113081620.pdf'),
  },
  {
    id: 'api-609',
    name: 'API 609 (Monogram 609-0250)',
    category: 'Butterfly Valves',
    image: gpiUrl('/uploads/general/certificates/2026/Certificate-609-0250_20251113081635-1.jpg'),
    pdf: gpiUrl('/uploads/general/certificates/2026/Certificate-609-0250_20251113081635.pdf'),
  },
  {
    id: 'ce-ped',
    name: 'CE Certificate (PED Module H)',
    category: 'Pressure Equipment Directive',
    image: gpiUrl('/uploads/general/certificates/2026/Final_13-18-%CE%9503-CERTIFICATE-PED-(MODULE-H)-14-02-2022--(1)-(4)_10-07-11112-02-(1)-1.jpg'),
    pdf: gpiUrl('/uploads/general/certificates/2026/Final_13-18-%CE%9503-CERTIFICATE-PED-(MODULE-H)-14-02-2022--(1)-(4)_10-07-11112-02-(1).pdf'),
  },
  {
    id: 'atex',
    name: 'ATEX Certificate (Plug Valve)',
    category: 'Explosive Atmospheres Compliance',
    image: gpiUrl('/uploads/general/certificates/2026/Plug-valve--Atex---Certfificate-1.jpg'),
    pdf: gpiUrl('/uploads/general/certificates/2026/Plug-valve--Atex---Certfificate.pdf'),
  },
  {
    id: 'irs',
    name: 'IRS Type Approval Certificate',
    category: 'Indian Register of Shipping (Marine)',
    image: gpiUrl('/uploads/general/certificates/2025/IRS.jpg'),
    pdf: gpiUrl('/uploads/general/certificates/2025/IRS.pdf'),
  },
  {
    id: 'iso-integrated',
    name: 'ISO 9001, ISO 14001 & ISO 45001',
    category: 'Integrated QMS, EMS & OHSMS',
    image: gpiUrl('/uploads/general/certificates/2026/23864264-GHATGE-PATIL-INDUSTRIES-LTD-1.jpg'),
    pdf: gpiUrl('/uploads/general/certificates/2026/23864264-GHATGE-PATIL-INDUSTRIES-LTD.pdf'),
  },
  {
    id: 'iso-9001',
    name: 'ISO 9001:2015',
    category: 'Quality Management System',
    image: gpiUrl('/uploads/general/certificates/2025/3-ISO-9001-GPI.jpg'),
    pdf: gpiUrl('/uploads/general/certificates/2025/3-ISO-9001-GPI.pdf'),
  },
  {
    id: 'iso-14001',
    name: 'ISO 14001',
    category: 'Environmental Management System',
    image: gpiUrl('/uploads/general/certificates/2025/4--ISO-14001-GPI.jpg'),
    pdf: gpiUrl('/uploads/general/certificates/2025/4--ISO-14001-GPI.pdf'),
  },
  {
    id: 'iso-45001',
    name: 'ISO 45001',
    category: 'Occupational Health & Safety',
    image: gpiUrl('/uploads/general/certificates/2025/5--ISO-45001-GPI.jpg'),
    pdf: gpiUrl('/uploads/general/certificates/2025/5--ISO-45001-GPI.pdf'),
  },
  {
    id: 'iso-50001',
    name: 'ISO 50001',
    category: 'Energy Management System',
    image: gpiUrl('/uploads/general/certificates/2025/ISO-50001.jpg'),
    pdf: gpiUrl('/uploads/general/certificates/2025/ISO-50001.pdf'),
  },
];

export const HISTORY_TIMELINE = [
  { year: '1960', title: 'Foundation of GPI', detail: 'Established GPI as a partnership firm with a precision machine shop in Kolhapur.', image: gpiUrl('/uploads/historyphotos/1960.jpg') },
  { year: '1962', title: 'GPIL Foundry Launch', detail: 'Started GPIL Foundry operations with hand moulding facility.', image: gpiUrl('/uploads/historyphotos/1962.jpg') },
  { year: '1966', title: 'Twin Disc USA Collaboration', detail: 'Technical collaboration with Twin Disc – USA for gear assembly transmission parts.', image: gpiUrl('/uploads/historyphotos/1962.jpg') },
  { year: '1971', title: 'Marine & Dana Corp USA', detail: 'Launched trustworthy marine transmission solutions and collaborated with Dana Corporation USA.', image: gpiUrl('/uploads/historyphotos/1962.jpg') },
  { year: '1979', title: 'SG Iron Converter', detail: 'Installation of George Fischer SG Iron converter for high-strength ductile iron castings.', image: gpiUrl('/uploads/historyphotos/1962.jpg') },
  { year: '1980', title: 'Automatic High Pressure Moulding', detail: 'Commissioned fully automatic High Pressure Moulding Line (HPML).', image: gpiUrl('/uploads/historyphotos/1962.jpg') },
  { year: '1992', title: 'Oil & Gas Expansion (API)', detail: 'Expanded into Oil & Gas flow control valves with prestigious API certifications.', image: gpiUrl('/uploads/historyphotos/1962.jpg') },
  { year: '2001', title: 'Core Shooter Automation', detail: 'Installed automated core shooter machine line for intricate internal-passage castings.', image: gpiUrl('/uploads/historyphotos/1962.jpg') },
  { year: '2004', title: 'Press Pour Unit', detail: 'Installed automatic Press Pour unit in the foundry for consistent molten metal delivery.', image: gpiUrl('/uploads/historyphotos/1962.jpg') },
  { year: '2006', title: 'Dedicated Machine Shop', detail: 'Commissioned dedicated high-precision CNC/HMC machine shop for foundry castings.', image: gpiUrl('/uploads/historyphotos/1962.jpg') },
  { year: '2010', title: 'Omni Valves LLC (USA JV)', detail: 'Established USA joint venture Omni Valves LLC to serve North American energy markets.', image: gpiUrl('/uploads/historyphotos/1962.jpg') },
  { year: '2014', title: 'Foundry Plant II — Kagal MIDC', detail: 'Started new Foundry Plant II at Kagal Five Star MIDC with dedicated automated machine shops.', image: gpiUrl('/uploads/historyphotos/1962.jpg') },
  { year: '2017', title: 'Harvester OEM Assembly', detail: 'First agriculture harvester support assembly manufactured and supplied directly to OEMs.', image: gpiUrl('/uploads/historyphotos/1962.jpg') },
  { year: '2018', title: 'Sand Reclamation & Captive Mining', detail: 'Commissioned 3,000 MT/month sand reclamation plant and company-owned sand mining with washing plant.', image: gpiUrl('/uploads/historyphotos/1962.jpg') },
  { year: '2019', title: 'Robotic Core Painting', detail: 'Installed robotic core painting cell synchronized with automated drying ovens.', image: gpiUrl('/uploads/historyphotos/1962.jpg') },
  { year: '2020', title: 'Robotic Casting Painting', detail: 'Deployed robotic casting painting unit in GPI Foundry finishing line.', image: gpiUrl('/uploads/historyphotos/1962.jpg') },
];
