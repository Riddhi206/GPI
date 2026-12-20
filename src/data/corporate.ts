import { gpiUrl } from './site';

export const SUSTAINABILITY_DATA = {
  sandReclamation: {
    title: 'Sand Reclamation & Captive Sand Mining',
    metric: '3,000 MT / Month Recycled',
    summary:
      'Ghatge Patil Industries Ltd. operates an advanced thermal & mechanical Sand Reclamation Plant that recycles 3,000 MT of used foundry sand every month—drastically lowering virgin silica consumption and landfill impact—supported by a company-owned sand mine equipped with a dedicated washing and drying plant.',
    images: [
      gpiUrl('/uploads/general/Sand%20reclamation%201.png'),
      gpiUrl('/uploads/general/Sand%20mines%201.png'),
    ],
  },
  energy: {
    title: 'Green Energy Generation & Conservation',
    metric: '16.5 MW Captive Renewable Power',
    summary:
      'Committed to ISO 50001 energy management and carbon reduction, GPI generates clean captive electricity through a 15 MW Wind Mill Plant combined with a 1.5 MW Solar Project.',
    breakdown: [
      { label: 'Wind Mill Plant Capacity', value: '15 MW' },
      { label: 'Solar Project Capacity', value: '1.5 MW' },
      { label: 'Energy Standard', value: 'ISO 50001 Certified' },
    ],
    images: [
      gpiUrl('/uploads/general/Energy%201.png'),
      gpiUrl('/uploads/general/Energy%202.png'),
    ],
  },
  hse: {
    title: 'Health, Safety & Environment (QHSE)',
    summary:
      'GPI accords equal importance to Safety, Quality, and Production, guided by the core conviction that every workplace accident is preventable.',
    policyImages: [
      gpiUrl('/uploads/general/QHSE.png'),
      gpiUrl('/uploads/general/14001.png'),
    ],
    pillars: [
      {
        title: 'Safety Commitment & Promotion',
        detail:
          'Active Hazard Awareness programs, safety posters, National Safety Council / Rotary / Lions competitions, National Safety Week observance, and recognition for Near-Miss reporting & unsafe work stoppage.',
      },
      {
        title: 'Health Management & Workplace Monitoring',
        detail:
          'Periodic medical surveillance and continuous shop-floor monitoring of ventilation, ambient temperature, illumination, noise levels, and airborne fumes/gases.',
      },
      {
        title: 'Environmental Protection & Waste Management',
        detail:
          'Strict adherence to Maharashtra Pollution Control Board (MPCB) and municipal norms for industrial effluent, emissions, and solid waste disposal.',
      },
      {
        title: 'Chemical Safety & MSDS Governance',
        detail:
          'Mandatory Material Safety Data Sheet (MSDS) verification and safety protocol compliance prior to storage, handling, or disposal of any industrial chemical.',
      },
    ],
  },
};

export const CSR_DATA = {
  slides: [
    gpiUrl('/uploads/csr/slides/JAY08695.jpg'),
    gpiUrl('/uploads/csr/slides/JAY08721.jpg'),
    gpiUrl('/uploads/csr/slides/JAY08690.jpg'),
    gpiUrl('/uploads/csr/slides/JAY08672.jpg'),
    gpiUrl('/uploads/csr/slides/JAY08686.jpg'),
  ],
  overview:
    'Corporate Social Responsibility at Ghatge Patil Industries Ltd. is a core commitment to social accountability—supporting public health, frontline civic workers, youth sports, and rural education in and around Kolhapur.',
  committee: [
    { name: 'Mrs. Megha Patil', designation: 'Whole Time Director' },
    { name: 'AVM Sunil Nanodkar (Retd.)', designation: 'Independent Director' },
    { name: 'Mr. Aditya Patil', designation: 'Whole Time Director – Operations' },
    { name: 'Adv. Shriniwas Inamati', designation: 'Director' },
  ],
  activities: [
    {
      date: 'May 2021',
      title: 'COVID-19 Frontline Support for Maharashtra Police',
      description:
        'Distribution of nutritious food packets to Maharashtra Police personnel serving across Kolhapur during the COVID-19 lockdown period.',
      images: [
        gpiUrl('/uploads/csr/activities/IMG-20210605-WA0010.jpg'),
        gpiUrl('/uploads/csr/activities/IMG-20210605-WA0011.jpg'),
        gpiUrl('/uploads/csr/activities/IMG-20210605-WA0012.jpg'),
        gpiUrl('/uploads/csr/activities/IMG-20210605-WA0013.jpg'),
      ],
    },
    {
      date: 'January 2020',
      title: 'Youth Sports Sponsorship — National Skating Championship',
      description:
        'Financial support extended to workman Shri Shivaji More’s granddaughter for participating in the National Level Skating Competition held at Belgaum.',
      images: [gpiUrl('/uploads/csr/activities/1.jpg')],
    },
    {
      date: '20 November 2019',
      title: 'Voluntary Blood Donation Camp',
      description:
        'Organized an employee-led Blood Donation Camp at GPI premises in partnership with Shahu Blood Bank, Kolhapur.',
      images: [gpiUrl('/uploads/csr/activities/5.jpg')],
    },
    {
      date: '21 August 2019',
      title: 'Educational Merit Prize Distribution — Uchgaon',
      description:
        'Annual prize distribution ceremony encouraging academic excellence at Kanya & Kumar Vidyalay, Uchgaon, Kolhapur.',
      images: [
        gpiUrl('/uploads/csr/activities/2.jpg'),
        gpiUrl('/uploads/csr/activities/3.jpg'),
        gpiUrl('/uploads/csr/activities/4.jpg'),
      ],
    },
  ],
};

export const INVESTOR_DATA = {
  governance: [
    {
      title: 'Board of Directors',
      pdf: gpiUrl('/uploads/investor/2025/jan/Board-of-Directors.pdf'),
    },
    {
      title: 'Terms & Conditions of Appointment of Independent Directors',
      pdf: gpiUrl('/uploads/investor/Terms%20and%20Conditions%20of%20Appointment%20of%20Independent%20directors.pdf'),
    },
  ],
  iepf: {
    nodalOfficer: {
      name: 'Mr. Pramod Patil',
      designation: 'Company Secretary & Nodal Officer',
      email: 'secretarial@gpi.co.in',
      phone: '0231-2608000',
      address: 'Ghatge Patil Industries Limited, Uchgaon, Kolhapur - 416005',
    },
    iepf2Filings: [
      { label: 'Form IEPF-2 (2026)', pdf: gpiUrl('/uploads/investor/2026/nv/AC7216823.pdf') },
      { label: 'Form IEPF-2 (2025)', pdf: gpiUrl('/uploads/investor/2025/nov/IEPF2--2025.pdf') },
      { label: 'Form IEPF-2 (2024)', pdf: gpiUrl('/uploads/investor/2024/nov/IEPF-2-2024.pdf') },
      { label: 'Form IEPF-2 (2023)', pdf: gpiUrl('/uploads/investor/2023/IEPF-2-2023.pdf') },
      { label: 'Form IEPF-2 (2022)', pdf: gpiUrl('/uploads/investor/2022/Form-IEPF-2-2022.pdf') },
      { label: 'Form IEPF-2 (2021)', pdf: gpiUrl('/uploads/investor/2021/Dec/IEPF-2-2021.pdf') },
      { label: 'Form IEPF-2 (2020 — Archived Record)', pdf: null },
      { label: 'Form IEPF-2 (2019 — Archived Record)', pdf: null },
    ],
    dividendsAndShares: [
      { label: 'Unclaimed & Unpaid Dividend (2025–2026)', pdf: gpiUrl('/uploads/investor/2026/nv/UNCLAIMED-UNPAID-DIVIDEND-2025-26.pdf') },
      { label: 'Unclaimed & Unpaid Dividend (2024–2025)', pdf: gpiUrl('/uploads/investor/2025/nov/Unclaimed-Unpaid-Dividend-2024-25-.pdf') },
      { label: 'Unpaid & Unclaimed Dividend (2023–2024)', pdf: gpiUrl('/uploads/investor/2025/jan/Unpaid-Unclaimed-Dividend-2023-24.pdf') },
      { label: 'Unpaid & Unclaimed Dividend (2022–2023)', pdf: gpiUrl('/uploads/investor/2024/march/Unpaid-Unclaimed-Dividend-2022-23.pdf') },
      { label: 'Notice of Shares Transfer to IEPF Authority (dt. 29.07.2022)', pdf: gpiUrl('/uploads/investor/2022/SHARES%20TO%20BE%20TRANSFERRED%20TO%20THE%20IEPF%20AUTHORITY%20AS%20PER%20NOTICE%20DT%2029.07.20....pdf') },
      { label: 'Notice of Shares Transfer to IEPF Authority (dt. 01.08.2021)', pdf: gpiUrl('/uploads/investor/2021/Dec/Shares%20to%20be%20Transferred%20to%20IEPF%20Authority%20as%20per%20Notice%20Dt-01.08.2021.pdf') },
    ],
  },
  fixedDeposits: [
    { label: 'Form DPT-1 (Dated 20.06.2026)', pdf: gpiUrl('/uploads/investor/2026/august/Form_DPT1_dt_20-06-2026.pdf') },
    { label: 'Form DPT-1 (Dated 12.07.2025)', pdf: gpiUrl('/uploads/investor/2025/august/Form-DPT-1-Dt-12-07-2025.pdf') },
    { label: 'Form DPT-1 (Dated 27.08.2024)', pdf: gpiUrl('/uploads/investor/2024/sept/FORM-DPT1-2024-27-08-2024-(1).pdf') },
    { label: 'Form DPT-1 (Dated 26.08.2023)', pdf: gpiUrl('/uploads/investor/2023/FORM-DPT1-26-08-2023.pdf') },
    { label: 'Form DPT-1 (Dated 27.08.2022)', pdf: gpiUrl('/uploads/investor/2022/Form%20DPT-1%20Dt-27.08.2022.pdf') },
    { label: 'Fixed Deposit Advertisement (09.10.2021)', pdf: gpiUrl('/uploads/investor/2021/Punyanagari%2009%2010%202021.pdf') },
    { label: 'Form DPT-1 (Dated 02.09.2021)', pdf: gpiUrl('/uploads/investor/2021/Form_DPT-1_Dt-02.09.2021.pdf') },
    { label: 'Form DPT-1 (Dated 12.09.2020)', pdf: gpiUrl('/uploads/investor/FORM%20DPT-1%2012092020.pdf') },
    { label: 'Fixed Deposit Application Form (14.10.2019)', pdf: gpiUrl('/uploads/investor/FD_form_2019%20141019.pdf') },
    { label: 'Form DPT-1 GPI (14.09.2019)', pdf: gpiUrl('/uploads/investor/FORM%20DPT1%20GPI%2014092019.pdf') },
  ],
  annualReturns: [
    { label: 'Annual Return 2024–25 (Form MGT-7)', pdf: gpiUrl('/uploads/investor/2025/Oct/Annual-Return-2024-25.pdf') },
    { label: 'Annual Return 2023–24 (Form MGT-7)', pdf: gpiUrl('/uploads/investor/2024/nov/Form_MGT_7-GPIL.PDF') },
    { label: 'Annual Return 2022–23', pdf: gpiUrl('/uploads/investor/2023/Annual-Return-2022-23.pdf') },
    { label: 'Annual Return 2021–22', pdf: gpiUrl('/uploads/investor/2022/Annual-Return-2021-22.pdf') },
    { label: 'Annual Return 2020–21', pdf: gpiUrl('/uploads/investor/2022/Annual%20Return%202020-21.pdf') },
    { label: 'Annual Return 2019–20 (Form MGT-7)', pdf: gpiUrl('/uploads/investor/2021/Form_MGT-7-GPI-2020-Signed-1.pdf') },
    { label: 'Extract of Annual Return', pdf: gpiUrl('/uploads/investor/Extract%20of%20Annual%20Return%20(1).pdf') },
  ],
  agmNotices: [
    { label: 'Notice of 66th AGM (12.09.2026)', pdf: gpiUrl('/uploads/investor/2026/august/NOTICE_OF_66TH_AGM_12-09-2026.pdf') },
    { label: 'Notice of 65th AGM (30.08.2025)', pdf: gpiUrl('/uploads/investor/2025/august/Notice-of-65th-AGM-30-08-2025.pdf') },
    { label: 'Notice of 64th AGM (30.09.2024)', pdf: gpiUrl('/uploads/investor/2024/sept/Notice-of-64th-AGM-30-09-2024.pdf') },
    { label: 'Notice of 63rd AGM (30.09.2023)', pdf: gpiUrl('/uploads/investor/2024/march/Notice-of-63rd-AGM-30-09-2023.pdf') },
    { label: 'Notice of 62nd AGM (30.09.2022)', pdf: gpiUrl('/uploads/investor/2024/march/Notice-of-62nd-AGM-30-09-2022.pdf') },
    { label: 'Notice of 61st AGM (30.09.2021)', pdf: gpiUrl('/uploads/investor/2024/march/Notice-of-61st-AGM--30-09-2021.pdf') },
    { label: 'Notice of 60th AGM (25.12.2020)', pdf: gpiUrl('/uploads/investor/2024/march/Notice-of-60th-AGM--25-12-2020.pdf') },
    { label: 'Notice of 59th AGM (30.12.2019)', pdf: gpiUrl('/uploads/investor/2024/march/Notice-of-59th-AGM-30-12-2019.pdf') },
    { label: 'Notice of 58th AGM (31.08.2018)', pdf: gpiUrl('/uploads/investor/2024/march/Notice-of-58th-AGM--31-08-2018.pdf') },
  ],
  policies: [
    { label: 'Form 5 — Environmental Statement Report (ESR 2024–25)', pdf: gpiUrl('/uploads/investor/2026/policies/Form-5---ESR-24-25.pdf') },
    { label: 'Form 4 — Hazardous Waste Return (HWR 2024–25)', pdf: gpiUrl('/uploads/investor/2026/policies/Form-4-HWR-24-25.pdf') },
    { label: 'Acknowledgement Copy — IFTL', pdf: gpiUrl('/uploads/investor/2026/policies/Acknowledgement-copy-IFTL.pdf') },
    { label: 'Acknowledgement Copy — GPI Plant II', pdf: gpiUrl('/uploads/investor/2026/policies/Ack--GPI-Plant-2.pdf') },
    { label: 'CSR Policy of GPIL', pdf: gpiUrl('/uploads/investor/CSR-POLICY-GPI.PDF') },
    { label: 'Policy on Prevention of Sexual Harassment (POSH)', pdf: gpiUrl('/uploads/investor/POLICY%20ON%20SEXUAL%20HARRASHMENT.pdf') },
    { label: 'Vigil Mechanism / Whistleblower Policy', pdf: gpiUrl('/uploads/investor/VIGIL%20POLICY.pdf') },
    { label: 'Environmental Clearance — GPIL', pdf: gpiUrl('/uploads/investor/2025/ENVIRONMENTALCLEARANCE-OF-GPIL-2.pdf') },
    { label: 'Environmental Clearance — IFTL', pdf: gpiUrl('/uploads/investor/2025/ENVIRONMENTAL-CLEARANCE-COPY-OF-IFTL.pdf') },
  ],
  codeOfConduct: [
    {
      title: 'Loyalty, Honesty & Personal Integrity',
      detail: 'All employees must uphold uncompromising honesty, safeguard company assets, and act strictly in the best interests of Ghatge Patil Industries Ltd.',
    },
    {
      title: 'Supplier Independence & Conflict Declaration',
      detail: 'Maintain complete independence from vendors and contractors; disclose any familial or financial relationship with suppliers, and never obligate supplier or customer transport.',
    },
    {
      title: 'Anti-Corruption, Gifts & Gratuities',
      detail: 'Employees must decline gifts, hospitality, or favors (except customary festival eatables in ordinary containers). Gifts received on official foreign visits must be deposited with Administration for reception display; client gifts require management approval and all declarations are logged on personal appraisal files.',
    },
    {
      title: 'Workplace Discipline & Standing Orders',
      detail: 'Zero tolerance for intoxication, tobacco, or drugs on premises; no misuse of authority or company staff; adherence to professional courtesy and the Industrial Employment (Standing Orders Act).',
    },
  ],
};

export interface JobOpening {
  id: string;
  title: string;
  department: 'Engineering & Foundry' | 'Corporate & Finance' | 'Administration & Support';
  qualification: string;
  experience: string;
  location: string;
  vacancies?: string;
  lastDate: string;
  description: string;
}

export const CAREERS_DATA = {
  banner: gpiUrl('/uploads/quicklinks/career.jpg'),
  policies: [
    'Minimum hiring age of 18 years — strict zero tolerance for child labor or forced labor',
    'Equal Employment Opportunity across engineering, operations, finance, and corporate roles',
    'Structured Summer Internship Program hosting 100+ engineering & management students annually',
    'Dedicated pathways for Management Trainees, Fresh Graduates, and Experienced Manufacturing Specialists',
  ],
  openings: [
    {
      id: 'receptionist',
      title: 'Receptionist',
      department: 'Administration & Support',
      qualification: 'Any Graduate',
      experience: 'Min. 5 years',
      location: 'Kolhapur',
      lastDate: '23/12/2022',
      description: 'Front desk management, visitor coordination, call routing, fluent English communication & MS Office Suite proficiency.',
    },
    {
      id: 'pa-cmd',
      title: 'Personal Assistant to C & MD',
      department: 'Administration & Support',
      qualification: 'Any Graduate',
      experience: 'Min. 5 years',
      location: 'Kolhapur',
      lastDate: '23/12/2022',
      description: 'Executive calendar management, correspondence, email coordination, multitasking & fluent English with MS Office Suite.',
    },
    {
      id: 'office-boy',
      title: 'ऑफिस बॉय (शिपाई) / Office Assistant',
      department: 'Administration & Support',
      qualification: 'Standard',
      experience: 'Prior office support preferred',
      location: 'Kolhapur',
      lastDate: '23/12/2022',
      description: 'ऑफिस बॉय (शिपाई) — Internal office dispatch, hospitality, and administrative support duties.',
    },
    {
      id: 'gardener',
      title: 'माळी - पुरुष / Experienced Gardener',
      department: 'Administration & Support',
      qualification: 'Experienced',
      experience: 'अनुभवी माळी पाहिजे',
      location: 'Kolhapur',
      lastDate: '23/12/2022',
      description: 'बागकाम करणेकरिता अनुभवी माळी पाहिजे — Plant landscape maintenance and campus greenery upkeep.',
    },
    {
      id: 'sr-eng-civil',
      title: 'Senior Engineer — Civil Maintenance',
      department: 'Engineering & Foundry',
      qualification: 'BE Civil / Diploma Civil',
      experience: 'Min. 5–10 years (Manufacturing Industry)',
      location: 'Kolhapur',
      lastDate: '03/12/2021',
      description: 'Cost estimation, quotation review, building & industrial plant maintenance, civil compliance, structural analysis & project planning.',
    },
    {
      id: 'cost-accounts',
      title: 'Asst. Manager / Manager — Cost Accounts',
      department: 'Corporate & Finance',
      qualification: 'B.Com / M.Com + CMA Inter / CMA',
      experience: 'Min. 5+ years (Manufacturing / Foundry)',
      location: 'Kolhapur',
      lastDate: '03/12/2021',
      description: 'Cost & management accounting, statutory cost audits, variance analysis, machine-hour rate computation; SAP ERP preferred.',
    },
    {
      id: 'officer-hr',
      title: 'Officer — Human Resources',
      department: 'Corporate & Finance',
      qualification: 'MBA / MSW / B.Com / B.Sc',
      experience: 'Min. 5 years (Manufacturing)',
      location: 'Kolhapur',
      lastDate: '03/12/2021',
      description: 'HR generalist responsibilities, recruitment, T&D, contract labor compliance, payroll, factory act compliance, plant admin & housekeeping.',
    },
    {
      id: 'auditor-internal',
      title: 'Auditor — Internal Audits',
      department: 'Corporate & Finance',
      qualification: 'BE / Diploma Mechanical Engineering',
      experience: '2–3 years',
      location: 'Kolhapur',
      lastDate: '03/12/2021',
      description: 'Process audit, enterprise risk assessment, internal control testing across plant operations; SAP ERP preferred.',
    },
    {
      id: 'fettling-prod',
      title: 'Fettling Shop Production Engineer',
      department: 'Engineering & Foundry',
      qualification: 'DME / BE Mechanical',
      experience: '03–05 years',
      location: '5 Star MIDC, Kagal Plant II',
      vacancies: '01',
      lastDate: '16.02.2021',
      description: 'Hands-on foundry fettling, shot blasting, shift operations (8-to-8 / 5-to-5), and paint booth production supervision.',
    },
    {
      id: 'fettling-maint',
      title: 'Fettling Shop Maintenance Engineer',
      department: 'Engineering & Foundry',
      qualification: 'DME / BE Mechanical',
      experience: '03–05 years',
      location: '5 Star MIDC, Kagal Plant II',
      vacancies: '01',
      lastDate: '16.02.2021',
      description: 'Preventive & breakdown maintenance of fettling equipment, shot blasting machines, overhead cranes & plant utilities.',
    },
    {
      id: 'tech-officer-melting',
      title: 'Technical Officer — Melting',
      department: 'Engineering & Foundry',
      qualification: 'DME / BE Mechanical',
      experience: '05–07 years',
      location: '5 Star MIDC, Kagal Plant II',
      vacancies: '01',
      lastDate: '16.02.2021',
      description: 'Shift in-charge for Gray Iron & SG Iron melting, automatic pouring machine, induction furnace & ladle refractory lining.',
    },
    {
      id: 'electrical-eng',
      title: 'Electrical Engineer (HPML)',
      department: 'Engineering & Foundry',
      qualification: 'DME / BE Electrical',
      experience: '02–03 years',
      location: '5 Star MIDC, Kagal Plant II',
      vacancies: '02',
      lastDate: '16.02.2021',
      description: 'High Pressure Molding Line (HPML) electrical systems operation, drives, switchgear & shift maintenance.',
    },
    {
      id: 'electronics-eng',
      title: 'Electronics Engineer (Sand Plant PLC)',
      department: 'Engineering & Foundry',
      qualification: 'BE Electronics',
      experience: '3–5 years',
      location: '5 Star MIDC, Kagal Plant II',
      vacancies: '01',
      lastDate: '16.02.2021',
      description: 'Automated sand plant PLC instrumentation, sensor diagnostics, and shift maintenance operations.',
    },
    {
      id: 'hpml-sand-tech',
      title: 'HPML Sand Plant Technician',
      department: 'Engineering & Foundry',
      qualification: 'B.Sc / Foundry Technology',
      experience: '1–2 years',
      location: '5 Star MIDC, Kagal Plant II',
      vacancies: '03',
      lastDate: '05.02.2021',
      description: 'Green sand quality control, moisture/compactability testing, and HPML sand plant process monitoring.',
    },
  ] as JobOpening[],
};

export const LEGAL_TEXTS = {
  privacy: [
    {
      heading: 'Information We Collect',
      body: 'We may collect your name and job title, contact details including email address and telephone number, demographic details such as postal/pin codes, website usage telemetry, and information submitted through product enquiries or customer surveys.',
    },
    {
      heading: 'How We Use Information',
      body: 'Collected information is used for internal record keeping, responding to technical or commercial enquiries, improving products and digital experience, sending occasional promotional updates, and conducting market research.',
    },
    {
      heading: 'Cookies & Analytics',
      body: 'Cookies help analyze web traffic, remember user preferences, track session state, support A/B experience improvements, and recognize returning visitors. You can manage cookie settings in your browser at any time.',
    },
    {
      heading: 'Data Protection & Opt-Out',
      body: 'Ghatge Patil Industries Ltd. implements physical, electronic, and managerial safeguards to secure submitted data and never sells or leases personal information to third parties unless required by law. To opt out of communications, write to marketing@gpi.co.in; for privacy queries, contact corporate@gpi.co.in (Uchgaon, Kolhapur - 416005).',
    },
  ],
  terms: [
    {
      heading: 'Acceptance & Use of Information',
      body: 'By accessing this website you confirm legal majority and agree to use content solely for personal, non-commercial viewing and business evaluation. Commercial redistribution or unauthorized modification of technical materials is prohibited.',
    },
    {
      heading: 'Disclaimer & Restrictions',
      body: 'All specifications and information are provided on an "AS IS" basis without implied warranties. Framing this site, tampering with code, introducing malicious software, or unauthorized use of GPI trademarks/logos is strictly prohibited.',
    },
    {
      heading: 'Submissions & Intellectual Property',
      body: 'Any non-personal feedback or technical submissions are treated as non-confidential unless covered by a formal NDA. All product names (including Omniseal® and GPPOWERTRAIN), graphics, and documents remain the intellectual property of Ghatge Patil Industries Ltd.',
    },
    {
      heading: 'Governing Law & Jurisdiction',
      body: 'Use of this website and any disputes arising therefrom are governed by the laws of India, with exclusive jurisdiction vested in the competent courts of Mumbai, Maharashtra, India.',
    },
  ],
};
