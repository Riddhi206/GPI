export const GPI_BASE = 'https://www.gpi.co.in';

export function gpiUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${GPI_BASE}${clean}`;
}

export const SITE_META = {
  companyName: 'Ghatge Patil Industries Ltd.',
  shortName: 'GPI',
  legalShort: 'GPIL',
  tagline: 'Driven by Excellence Since 1962',
  secondaryTagline: 'Solid as the castings we create.',
  visionTagline: 'Your vision, our engineering.',
  foundedYear: 1960,
  foundryStartedYear: 1962,
  logo: gpiUrl('/images/gpi-logo.png'),
  subBrands: [
    {
      name: 'GPPOWERTRAIN',
      division: 'Marine & Power Transmission',
      logo: gpiUrl('/uploads/product/logos/GP-Logo-300x62.png'),
      secondaryLogo: gpiUrl('/uploads/product/logos/GPI-SP-Logo.png'),
    },
    {
      name: 'Omniseal / Omni Valves LLC',
      division: 'Oil & Gas Valves & Actuators (USA, Canada, India)',
      logo: null,
      secondaryLogo: null,
    },
  ],
  social: {
    facebook: 'https://www.facebook.com/gpi.co.in/',
    instagram: 'https://www.instagram.com/ghatgepatilindustries/?hl=en',
  },
  copyright: 'Copyright © 2026 Ghatge Patil Industries Ltd. All rights reserved.',
};

export const HERO_SLIDES = [
  {
    id: 'oil-gas',
    image: gpiUrl('/uploads/homephotos/Oil-and-gas14.jpg'),
    badge: 'API 6A & API 6D Certified',
    title: 'High-Quality Oil & Gas Equipment Manufacturers with Global Reach',
    subtitle: 'Upstream, midstream & downstream flow control valves and actuators engineered for up to 15,000 PSI.',
    ctaLabel: 'Explore Oil & Gas',
    ctaTo: '/oil-and-gas',
  },
  {
    id: 'foundry',
    image: gpiUrl('/uploads/homephotos/JAY04657.jpg'),
    badge: '10,000 MT/Month Capacity',
    title: 'Driven by Excellence Since 1962 — Solid as the Castings We Create',
    subtitle: 'Precision Gray Iron & SG Iron machined castings across two high-pressure molding plants in Kolhapur.',
    ctaLabel: 'Explore Foundry',
    ctaTo: '/foundry',
  },
  {
    id: 'transmission',
    image: gpiUrl('/uploads/homephotos/transmission-sub-title.jpg'),
    badge: 'GPPOWERTRAIN Division',
    title: 'Heavy-Duty Power Transmission Solutions for Harsh Environments',
    subtitle: 'Mechanical PTOs up to 740 HP, fluid couplings, torque converters & defense drive assemblies.',
    ctaLabel: 'Explore Transmissions',
    ctaTo: '/transmissions',
  },
  {
    id: 'marine',
    image: gpiUrl('/uploads/homephotos/marine.jpg'),
    badge: 'IRS Type Approved',
    title: 'Trusted Marine Gearboxes & Power Take-Offs up to 550 HP',
    subtitle: 'Hydraulic & mechanical marine propulsion gearboxes engineered for commercial, fishing, and tug vessels.',
    ctaLabel: 'Explore Marine',
    ctaTo: '/marine',
  },
];

export const PORTFOLIO_CARDS = [
  {
    id: 'foundry',
    title: 'Foundry',
    tag: 'Gray Iron & SG Iron • 10,000 MT/Mo',
    description: 'High Pressure Molding Lines, automated core shop, George Fischer Mg converters, and 150+ CNC/HMC machining centers.',
    image: gpiUrl('/images/portfolio/foundry.jpg'),
    to: '/foundry',
    accent: 'from-red-600/80 to-slate-950/90',
  },
  {
    id: 'oil-and-gas',
    title: 'Oil & Gas',
    tag: 'API 6A • API 6D • CE / ATEX',
    description: 'Gate valves, DB&B expanding plug valves, pig valves, T&T ball valves, and hydraulic/pneumatic actuators.',
    image: gpiUrl('/images/portfolio/oilgas.jpg'),
    to: '/oil-and-gas',
    accent: 'from-blue-700/80 to-slate-950/90',
  },
  {
    id: 'marine',
    title: 'Marine',
    tag: '10 HP – 550 HP • IRS Approved',
    description: 'Hydraulic and mechanical marine gearboxes and PTOs with emergency come-home capability and twin-screw support.',
    image: gpiUrl('/images/portfolio/marine.jpg'),
    to: '/marine',
    accent: 'from-cyan-700/80 to-slate-950/90',
  },
  {
    id: 'transmissions',
    title: 'Transmissions',
    tag: 'Earthmoving • Industrial • Defense',
    description: 'Posi Torque, BD-355 torque converters, steering clutches, fluid couplings, mechanical PTOs & TATRA winch drives.',
    image: gpiUrl('/images/portfolio/transmission.jpg'),
    to: '/transmissions',
    accent: 'from-amber-700/80 to-slate-950/90',
  },
];

export const QUICK_HIGHLIGHTS = [
  {
    title: 'Corporate Social Responsibility',
    summary: 'CSR is a business model that helps a company be socially accountable to employees, communities, and society.',
    image: gpiUrl('/uploads/quicklinks/JAY08690.jpg'),
    to: '/csr',
    metric: 'Community & Education',
  },
  {
    title: 'Sand Reclamation & Mining',
    summary: 'Reclaiming and recycling 3,000 MT of used foundry sand every month alongside captive sand mining & washing.',
    image: gpiUrl('/uploads/quicklinks/sand.jpg'),
    to: '/sustainability#sand',
    metric: '3,000 MT / Month Recycled',
  },
  {
    title: 'Green Energy Generation',
    summary: 'Captive renewable energy infrastructure powered by a 15 MW Wind Mill Plant and 1.5 MW Solar Project.',
    image: gpiUrl('/uploads/quicklinks/solar.jpg'),
    to: '/sustainability#energy',
    metric: '16.5 MW Clean Energy',
  },
  {
    title: 'Careers at GPI',
    summary: 'Where your career with us is more than just a job — engineering, foundry operations, and 100+ annual internships.',
    image: gpiUrl('/uploads/quicklinks/career.jpg'),
    to: '/careers',
    metric: '14 Active Roles',
  },
];

export const GLOBAL_PRESENCE = {
  bannerImage: gpiUrl('/images/global-new.jpg'),
  headline: 'Your Vision, Our Engineering — Global Footprint',
  description:
    'With manufacturing operations anchored in Kolhapur, India, a regional corporate presence in Mumbai, and technical & commercial reach across the USA, Canada, Europe, and the Middle East via Omni Valves LLC and global OEM partnerships.',
  highlights: [
    '60+ Years of Precision Engineering Heritage (Est. 1960)',
    'Joint Venture & Global Valve Operations in USA, Canada & India',
    'SAP ERP & EDI-Integrated Export Supply Chain with Sea-Worthy Packaging',
    'Technical Associations with Mott-Macdonald, Worley Parsons, EIL, Chemitech & Maecon',
  ],
};

export const CLIENT_BANNERS = {
  home: [
    gpiUrl('/uploads/home_client_slides/client2.jpg'),
    gpiUrl('/uploads/home_client_slides/Website-Logo.jpg'),
  ],
  foundry: gpiUrl('/uploads/foundry-clients/GPI-FOUNDRY-CLINTLE-LOGO-1.jpg'),
  oilAndGas: gpiUrl('/uploads/oil-clients/GPI-OIL-GAS-CLINTELE-LOGO-1.jpg'),
  transmissions: gpiUrl('/uploads/transmission-clients/Transmission-Logo.jpg'),
};

export const LOCATIONS = [
  {
    id: 'plant-1',
    name: 'Plant I & Registered Office — Uchgaon',
    badge: 'Headquarters & Foundry Plant I',
    address: 'Ghatge Patil Industries Ltd., Uchgaon, Kolhapur - 416005, Maharashtra, India',
    phone: '+91-231-2608000',
    fax: '+91-231-2605983',
    email: 'corporate@gpi.co.in',
    image: gpiUrl('/images/plant1.jpg'),
    mapQuery: 'https://maps.google.com/maps?q=Ghatge%20Patil%20Industries%20Uchgaon%20Kolhapur&t=&z=14&ie=UTF8&iwloc=&output=embed',
    highlights: ['HPML Capacity: 3,500 MT/Month', '4x 4.5 MT/hr Induction Furnaces', 'Oil & Gas, Marine & Transmissions Divisions'],
  },
  {
    id: 'plant-2',
    name: 'Plant II — Kagal Five Star MIDC',
    badge: 'Foundry Plant II & Dedicated Machine Shops',
    address: 'Plot No. D-2, M.I.D.C Kagal Hatkanangale Five Star Industrial Area, Village: Talandge, Tal: Hatkanangale, Kolhapur - 416216, Maharashtra, India',
    phone: '+91-231-2608000',
    fax: '+91-231-2605983',
    email: 'corporate@gpi.co.in',
    image: gpiUrl('/images/plant2.jpg'),
    mapQuery: 'https://maps.google.com/maps?q=Ghatge%20Patil%20Industries%20Kagal%20MIDC%20Kolhapur&t=&z=14&ie=UTF8&iwloc=&output=embed',
    highlights: ['HPML Capacity: 6,500 MT/Month', '4x 8 MT/hr Induction Furnaces', 'Dedicated CNC/HMC Machine Shops & Robotic Painting'],
  },
  {
    id: 'mumbai',
    name: 'Regional Office — Mumbai',
    badge: 'Commercial & Corporate Office',
    address: 'Dastur Bldg., 4th Floor, 266 Perin Nariman Street, Mumbai - 400 001, Maharashtra, India',
    phone: '+91-231-2608000',
    fax: null,
    email: 'mumbai@gpi.co.in',
    image: null,
    mapQuery: 'https://maps.google.com/maps?q=266%20Perin%20Nariman%20Street%20Fort%20Mumbai%20400001&t=&z=15&ie=UTF8&iwloc=&output=embed',
    highlights: ['Corporate Liaison & Western Region Commercial Hub'],
  },
];

export const DEPARTMENT_CONTACTS = {
  marketing: [
    {
      division: 'Foundry Division',
      emails: ['fdy.mkt@gpi.co.in'],
      landline: '0231-2608177',
      mobile: null,
    },
    {
      division: 'Oil & Gas Division',
      emails: ['marketing@gpi.co.in'],
      landline: '0231-2608184',
      mobile: '+91 99237 51523',
    },
    {
      division: 'Marine & Power Transmission',
      emails: ['marine@gpi.co.in', 'gppowertrain@gpi.co.in'],
      landline: '0231-2608180 / 85',
      mobile: '+91 99237 51536',
    },
  ],
  purchase: [
    {
      department: 'Purchase & Maintenance',
      emails: ['purchase.maint1@gpi.co.in', 'purchase.maint2@gpi.co.in'],
      landline: '0231-2608107',
    },
  ],
};
