import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Globe2,
} from 'lucide-react';
import {
  HERO_SLIDES,
  PORTFOLIO_CARDS,
  QUICK_HIGHLIGHTS,
  GLOBAL_PRESENCE,
  CLIENT_BANNERS,
} from '../data/site';
import { CORPORATE_CERTIFICATES, CORE_STRENGTHS } from '../data/about';
import { SmartImage } from '../components/SmartImage';
import { useEnquiry } from '../components/EnquiryContext';

const HARSH_ENV_TABS = [
  {
    id: 'oil-gas',
    label: 'Oil & Gas',
    title: 'Unrivaled Safety & Quality Among Gate Valve Manufacturers',
    description:
      'With over 60 years of engineering heritage, GPI manufactures API 6A & API 6D monogrammed valves and actuators under the Omniseal® brand and Omni Valves LLC joint venture—serving upstream wellheads up to 15,000 PSI, midstream pipelines, and downstream refineries.',
    bullets: [
      'API 6A Model CX (2,000–5,000 PSI) & Model FS-R (10,000–15,000 PSI) Expanding/Slab Gate Valves',
      'API 6D DB&B Plug Valve OmniSeal®, PSGV Gate Valve, Pig Valve SHPV & T&T Ball Valve',
      'Motor Operated Valves (MOV) for precision flow, inching & remote SCADA isolation',
    ],
    ctaLabel: 'Browse 14 Valves & Actuators',
    ctaTo: '/oil-and-gas',
  },
  {
    id: 'foundry',
    label: 'Foundry',
    title: 'Solid as the Castings We Create — 10,000 MT/Month',
    description:
      'Two automated High Pressure Molding Line (HPML) plants in Kolhapur deliver safety-critical Gray Iron and SG Iron castings with 150+ in-house CNC/HMC/VMC/VTL machining centers, robotic painting, and 3D sand-printed rapid prototyping.',
    bullets: [
      'Plant I (Uchgaon): 3,500 MT/Mo + Plant II (Kagal Five Star MIDC): 6,500 MT/Mo',
      'Cylinder Blocks (1–6 cyl), Cylinder Heads, Differential, Axle, Clutch & Gearbox Housings',
      'IATF 16949, ISO 9001, ISO 14001 & ISO 45001 certified with SAP ERP & EDI logistics',
    ],
    ctaLabel: 'Explore 60+ Casting Parts',
    ctaTo: '/foundry',
  },
  {
    id: 'transmissions',
    label: 'Transmissions & Marine',
    title: 'Products Designed for Use in Harsh Environments',
    description:
      'Under GPPOWERTRAIN, GPI builds hydraulic and mechanical marine gearboxes (10–550 HP), marine PTOs, fluid couplings (9K–19K), mechanical PTOs up to 740 HP, and heavy earthmoving & defense drivetrain assemblies.',
    bullets: [
      'IRS Type Approved Marine Gearboxes (HG & MG Series) with emergency come-home capability',
      'Import-substitute Torque Converters (BD-355), Steering Clutches & Engine PTOs for dozers',
      '8x8 HDT TATRA Winch Drive (12-ton slippage safety) & John Deere Posi Torque assemblies',
    ],
    ctaLabel: 'Explore Marine & Transmissions',
    ctaTo: '/transmissions',
  },
  {
    id: 'strength',
    label: 'GPI Strength',
    title: 'Vertically Integrated Infrastructure & Green Energy',
    description:
      'Every GPI division is backed by captive tooling, SPM machine building, NABL-accredited calibration, government-recognized R&D, captive sand mining, and 16.5 MW of clean wind & solar generation.',
    bullets: CORE_STRENGTHS.slice(0, 3).map((s) => `${s.title}: ${s.detail}`),
    ctaLabel: 'View Sustainability & R&D',
    ctaTo: '/sustainability',
  },
];

export function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeTab, setActiveTab] = useState(HARSH_ENV_TABS[0].id);
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
  const currentTab = HARSH_ENV_TABS.find((t) => t.id === activeTab) || HARSH_ENV_TABS[0];

  return (
    <div className="bg-white text-zinc-900">
      {/* MINIMALIST EDITORIAL HERO */}
      <section className="bg-white border-b border-zinc-200 blueprint-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono-tech uppercase tracking-widest text-[#a8161e] font-semibold">
                <span className="w-5 h-[1.5px] bg-[#a8161e]" />
                <span>{currentSlide.badge}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-bold tracking-tight text-zinc-950 leading-[1.12]">
                {currentSlide.title}
              </h1>

              <p className="text-base text-zinc-600 leading-relaxed max-w-xl">{currentSlide.subtitle}</p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to={currentSlide.ctaTo}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white font-semibold text-sm transition"
                >
                  <span>{currentSlide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  onClick={() =>
                    openEnquiry({
                      productName: 'Industrial & OEM Engineering Consultation',
                      division: 'General',
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-zinc-50 border border-zinc-300 text-zinc-800 font-semibold text-sm transition cursor-pointer"
                >
                  Request Engineering Quote
                </button>
              </div>

              {/* Minimal Slide Switcher */}
              <div className="pt-6 border-t border-zinc-200 flex items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => setSlideIdx(idx)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition cursor-pointer ${
                        idx === slideIdx
                          ? 'bg-zinc-900 text-white'
                          : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900'
                      }`}
                    >
                      0{idx + 1}. {s.id === 'oil-gas' ? 'Oil & Gas' : s.id.charAt(0).toUpperCase() + s.id.slice(1)}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => setSlideIdx((slideIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                    className="p-2 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-600 transition cursor-pointer"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSlideIdx((slideIdx + 1) % HERO_SLIDES.length)}
                    className="p-2 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-600 transition cursor-pointer"
                    aria-label="Next slide"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100 shadow-sm">
                <div className="aspect-[16/11] w-full">
                  <SmartImage
                    src={currentSlide.image}
                    alt={currentSlide.title}
                    className="w-full h-full transition-all duration-500"
                  />
                </div>
                <div className="bg-white px-5 py-3 border-t border-zinc-200 flex items-center justify-between text-xs text-zinc-500">
                  <span className="font-medium text-zinc-800">Ghatge Patil Industries Ltd. — Kolhapur</span>
                  <span className="font-mono-tech">0{slideIdx + 1} / 0{HERO_SLIDES.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLEAN HAIRLINE KPI STRIP */}
      <section className="bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="border-l-2 border-zinc-300 pl-4">
              <div className="text-2xl sm:text-3xl font-bold text-zinc-950 font-mono-tech">10,000 MT</div>
              <div className="text-xs text-zinc-500 mt-1">Monthly Foundry Capacity</div>
            </div>
            <div className="border-l-2 border-zinc-300 pl-4">
              <div className="text-2xl sm:text-3xl font-bold text-zinc-950 font-mono-tech">15,000 PSI</div>
              <div className="text-xs text-zinc-500 mt-1">API 6A Wellhead Valve Rating</div>
            </div>
            <div className="border-l-2 border-zinc-300 pl-4">
              <div className="text-2xl sm:text-3xl font-bold text-zinc-950 font-mono-tech">16.5 MW</div>
              <div className="text-xs text-zinc-500 mt-1">Captive Wind &amp; Solar Power</div>
            </div>
            <div className="border-l-2 border-[#a8161e] pl-4">
              <div className="text-2xl sm:text-3xl font-bold text-zinc-950 font-mono-tech">65+ Years</div>
              <div className="text-xs text-zinc-500 mt-1">Engineering Legacy (Est. 1960)</div>
            </div>
          </div>
        </div>
      </section>

      {/* DISCOVER THE GPI PORTFOLIO */}
      <section className="py-16 sm:py-20 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono-tech uppercase tracking-widest text-[#a8161e] font-semibold">
                Manufacturing Verticals
              </span>
              <h2 className="text-3xl font-bold text-zinc-950 mt-1.5">Discover the GPI Portfolio</h2>
            </div>
            <p className="text-sm text-zinc-600 max-w-md">
              Proprietary flow control and powertrain systems alongside high-volume machined castings for global OEMs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PORTFOLIO_CARDS.map((card) => (
              <Link
                key={card.id}
                to={card.to}
                className="group rounded-2xl border border-zinc-200 bg-white overflow-hidden hover:border-zinc-400 hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 bg-zinc-100 overflow-hidden border-b border-zinc-100">
                    <SmartImage
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full group-hover:scale-103 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <span className="inline-block text-[11px] font-mono-tech uppercase tracking-wider text-zinc-500">
                      {card.tag}
                    </span>
                    <h3 className="text-xl font-bold text-zinc-950 group-hover:text-[#a8161e] transition">
                      {card.title}
                    </h3>
                    <p className="text-xs text-zinc-600 leading-relaxed line-clamp-3">{card.description}</p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 group-hover:text-[#a8161e] transition">
                  <span>Explore Division</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TABBED ENGINEERING CAPABILITIES */}
      <section className="py-16 sm:py-20 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-mono-tech uppercase tracking-widest text-[#a8161e] font-semibold">
                Built for Harsh Environments
              </span>
              <h2 className="text-3xl font-bold text-zinc-950 leading-tight">
                Proprietary Engineering &amp; Vertically Integrated Precision
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                From wellhead Christmas trees in sour-gas fields and heavy crawler dozers to multi-cylinder engine
                blocks and marine propulsion, GPI delivers certified reliability backed by 6+ decades of metallurgy and
                precision machining.
              </p>

              <div className="flex flex-col gap-2 pt-2">
                {HARSH_ENV_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl border text-left text-sm font-semibold transition cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-zinc-900 text-white border-zinc-900'
                        : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-300'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <ArrowRight className={`w-4 h-4 ${activeTab === tab.id ? 'text-white' : 'text-zinc-400'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-zinc-200 p-6 sm:p-8 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-mono-tech font-medium">
                  {currentTab.label} Capabilities
                </div>
                <h3 className="text-2xl font-bold text-zinc-950">{currentTab.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{currentTab.description}</p>
                <ul className="space-y-3 pt-2">
                  {currentTab.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-zinc-800">
                      <CheckCircle2 className="w-4 h-4 text-[#a8161e] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4">
                  <Link
                    to={currentTab.ctaTo}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white text-sm font-semibold transition"
                  >
                    <span>{currentTab.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUSTAINABILITY, CSR & CAREERS */}
      <section className="py-16 sm:py-20 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-mono-tech uppercase tracking-widest text-[#a8161e] font-semibold">
              Responsible Manufacturing
            </span>
            <h2 className="text-3xl font-bold text-zinc-950 mt-1">Sustainability, CSR &amp; Talent</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {QUICK_HIGHLIGHTS.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="group rounded-2xl bg-white border border-zinc-200 overflow-hidden hover:border-zinc-400 hover:shadow-md transition flex flex-col"
              >
                <div className="h-44 overflow-hidden bg-zinc-100 border-b border-zinc-100">
                  <SmartImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full group-hover:scale-103 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-block text-[11px] font-mono-tech text-zinc-500 mb-1.5">{item.metric}</span>
                    <h3 className="text-base font-bold text-zinc-950 group-hover:text-[#a8161e] transition">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-600 mt-2 leading-relaxed">{item.summary}</p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 group-hover:text-[#a8161e]">
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* GLOBAL PRESENCE & CLIENTELE */}
      <section className="py-16 sm:py-20 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#a8161e] font-semibold">
                <Globe2 className="w-4 h-4" />
                Global Footprint
              </div>
              <h2 className="text-3xl font-bold text-zinc-950">{GLOBAL_PRESENCE.headline}</h2>
              <p className="text-sm text-zinc-600 leading-relaxed">{GLOBAL_PRESENCE.description}</p>
              <ul className="space-y-2.5 pt-2">
                {GLOBAL_PRESENCE.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-zinc-700">
                    <CheckCircle2 className="w-4 h-4 text-[#a8161e] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-zinc-200 bg-white p-2 shadow-xs">
                <SmartImage
                  src={GLOBAL_PRESENCE.bannerImage}
                  alt="Your Vision Our Engineering — Global Presence"
                  className="w-full h-64 sm:h-80 rounded-xl"
                />
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-zinc-200 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold text-zinc-950">Our Valued Customers &amp; Global Approvals</h3>
                <p className="text-xs text-zinc-500 mt-1">
                  Trusted by leading OEMs, EPCs, and energy operators worldwide.
                </p>
              </div>
              <Link
                to="/about#certificates"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#a8161e] hover:underline"
              >
                <span>View All 12 Official Certificates</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CLIENT_BANNERS.home.map((src, i) => (
                <div key={src} className="rounded-xl bg-white p-4 border border-zinc-200">
                  <SmartImage src={src} alt={`GPI Customers Showcase ${i + 1}`} className="w-full h-28" contain />
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {CORPORATE_CERTIFICATES.map((cert) => (
                <a
                  key={cert.id}
                  href={cert.pdf}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white border border-zinc-200 hover:border-zinc-900 text-xs font-mono-tech text-zinc-700 hover:text-zinc-950 transition"
                >
                  {cert.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
