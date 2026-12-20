import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Menu, X, Search, Phone, Mail, ArrowUpRight } from 'lucide-react';
import { SITE_META } from '../data/site';
import { useEnquiry } from './EnquiryContext';
import { SmartImage } from './SmartImage';

interface NavGroup {
  label: string;
  to: string;
  children?: { label: string; to: string; desc?: string }[];
}

const NAV_ITEMS: NavGroup[] = [
  {
    label: 'About Us',
    to: '/about',
    children: [
      { label: 'Company & Leadership', to: '/about', desc: 'Est. 1960 • Union of Minds' },
      { label: 'Vision & Mission', to: '/about#vision', desc: 'Global engineering leadership' },
      { label: 'Certificates Vault (12)', to: '/about#certificates', desc: 'IATF, API 6A/6D/609, ISO, CE, ATEX, IRS' },
      { label: 'Heritage Timeline', to: '/about#history', desc: '1960 – 2020+ milestones' },
    ],
  },
  {
    label: 'Foundry',
    to: '/foundry',
    children: [
      { label: 'Foundry Overview & HPML', to: '/foundry', desc: '10,000 MT/month capacity' },
      { label: 'Facilities & Metallurgy', to: '/foundry#facilities', desc: 'Core Shop, Melting, Tool Room, 150+ CNC' },
      { label: '60+ Casting Products', to: '/foundry#catalog', desc: 'Gray Iron & SG Iron OEM parts' },
      { label: 'Component Highlights', to: '/foundry#components', desc: 'Flywheel, Clutch, Gearbox & Axle Housings' },
    ],
  },
  {
    label: 'Oil & Gas',
    to: '/oil-and-gas',
    children: [
      { label: 'Oil & Gas Overview', to: '/oil-and-gas', desc: 'Omniseal® & Omni Valves LLC' },
      { label: 'Valves & Actuators (14)', to: '/oil-and-gas#catalog', desc: 'API 6A, API 6D & Actuators' },
      { label: 'Testing & Coating Facilities', to: '/oil-and-gas#facilities', desc: 'Up to 15,000 PSI, Fire Test & NABL Lab' },
      { label: 'API Certifications', to: '/oil-and-gas#certifications', desc: 'API 6A-0412, 6D-0364, CE PED' },
    ],
  },
  {
    label: 'Marine',
    to: '/marine',
    children: [
      { label: 'Marine Overview', to: '/marine', desc: 'GPPOWERTRAIN • 10 HP – 550 HP' },
      { label: 'Gearboxes & PTOs (11)', to: '/marine#catalog', desc: 'HG, MG, DA & Marine PTO Series' },
      { label: 'Testing & IRS Approvals', to: '/marine#certifications', desc: 'IRS Type Approved propulsion units' },
    ],
  },
  {
    label: 'Transmissions',
    to: '/transmissions',
    children: [
      { label: 'Transmissions Overview', to: '/transmissions', desc: 'Earthmoving, Industrial, Defense & Agri' },
      { label: 'Transmission Products (8)', to: '/transmissions#catalog', desc: 'Posi Torque, Fluid Couplings, Mechanical PTOs' },
      { label: 'R&D & Hydraulic Test Labs', to: '/transmissions#facilities', desc: 'Load rigs & FEA simulation' },
    ],
  },
  {
    label: 'Corporate',
    to: '/sustainability',
    children: [
      { label: 'Sustainability & Green Energy', to: '/sustainability', desc: '16.5 MW Wind/Solar & Sand Reclamation' },
      { label: 'Health, Safety & Environment', to: '/sustainability#hse', desc: 'QHSE Policy & ISO 14001/45001' },
      { label: 'CSR Initiatives', to: '/csr', desc: 'Committee & community programs' },
      { label: 'Investor Relationships', to: '/investors', desc: 'AGM, Annual Returns, IEPF, Policies & Code' },
      { label: 'Careers (14 Roles)', to: '/careers', desc: 'Join GPI Kolhapur & Kagal MIDC' },
    ],
  },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { openEnquiry, setSearchOpen } = useEnquiry();

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-zinc-200">
      {/* Minimalist Top Bar */}
      <div className="bg-zinc-50 border-b border-zinc-200/80 text-zinc-600 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 truncate">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a8161e] shrink-0" />
            <span className="hidden sm:inline font-medium text-zinc-600">
              Ghatge Patil Industries Ltd. • Precision Engineering Since 1960
            </span>
            <span className="sm:hidden font-medium text-zinc-700">GPIL • Est. 1960</span>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <a href="tel:+912312608000" className="inline-flex items-center gap-1.5 hover:text-zinc-950 transition">
              <Phone className="w-3 h-3 text-zinc-400" />
              <span className="font-mono-tech">+91-231-2608000</span>
            </a>
            <a
              href="mailto:corporate@gpi.co.in"
              className="hidden md:inline-flex items-center gap-1.5 hover:text-zinc-950 transition"
            >
              <Mail className="w-3 h-3 text-zinc-400" />
              <span>corporate@gpi.co.in</span>
            </a>
            <Link to="/investors" className="hidden lg:inline hover:text-zinc-950 transition">
              Investors
            </Link>
            <Link to="/careers" className="hidden lg:inline hover:text-zinc-950 transition">
              Careers
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="GPI Home">
          <SmartImage src={SITE_META.logo} alt="Ghatge Patil Industries Ltd." className="h-9 sm:h-10 w-auto" contain />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          {NAV_ITEMS.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => setOpenDropdown(item.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1 whitespace-nowrap px-2.5 xl:px-3 py-2 rounded-lg text-[13.5px] font-medium transition ${
                    isActive
                      ? 'text-[#a8161e] bg-zinc-100/80 font-semibold'
                      : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50'
                  }`
                }
              >
                <span>{item.label}</span>
                {item.children && <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0" />}
              </NavLink>

              {item.children && openDropdown === item.label && (
                <div className="absolute left-0 top-full pt-1.5 w-72 z-50">
                  <div className="rounded-xl bg-white shadow-lg border border-zinc-200 p-1.5 space-y-0.5">
                    {item.children.map((sub) => (
                      <Link
                        key={sub.label}
                        to={sub.to}
                        onClick={() => setOpenDropdown(null)}
                        className="block px-3 py-2 rounded-lg hover:bg-zinc-50 transition group"
                      >
                        <div className="text-sm font-medium text-zinc-900 group-hover:text-[#a8161e] transition">
                          {sub.label}
                        </div>
                        {sub.desc && <div className="text-xs text-zinc-500 mt-0.5">{sub.desc}</div>}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `whitespace-nowrap px-2.5 xl:px-3 py-2 rounded-lg text-[13.5px] font-medium transition ${
                isActive
                  ? 'text-[#a8161e] bg-zinc-100/80 font-semibold'
                  : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50'
              }`
            }
          >
            Contact
          </NavLink>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setSearchOpen(true)}
            className="inline-flex items-center gap-2 whitespace-nowrap px-3 py-2 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-50 text-xs font-medium text-zinc-600 transition cursor-pointer"
            title="Search entire GPI catalog (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-zinc-400" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="hidden xl:inline px-1.5 py-0.5 text-[10px] font-mono-tech bg-zinc-50 border border-zinc-200 rounded text-zinc-500">
              ⌘K
            </kbd>
          </button>

          <button
            onClick={() =>
              openEnquiry({
                productName: 'General Engineering & Product Enquiry',
                division: 'General',
              })
            }
            className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white text-xs font-semibold transition cursor-pointer"
          >
            <span>Request Quote</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-zinc-700 hover:bg-zinc-100"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-zinc-200 bg-white max-h-[80vh] overflow-y-auto px-4 py-4 space-y-3">
          {NAV_ITEMS.map((item) => (
            <div key={item.label} className="border-b border-zinc-100 pb-3">
              <Link
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block text-base font-semibold text-zinc-900 mb-1.5"
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="grid grid-cols-1 gap-1 pl-3">
                  {item.children.map((sub) => (
                    <Link
                      key={sub.label}
                      to={sub.to}
                      onClick={() => setMobileOpen(false)}
                      className="py-1 text-sm text-zinc-600 hover:text-[#a8161e]"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="block text-base font-semibold text-zinc-900 pb-2"
          >
            Contact Us
          </Link>
          <button
            onClick={() => {
              setMobileOpen(false);
              openEnquiry({ productName: 'General Engineering & Product Enquiry', division: 'General' });
            }}
            className="w-full py-2.5 rounded-lg bg-zinc-900 text-white text-sm font-semibold"
          >
            Request Quote
          </button>
        </div>
      )}
    </header>
  );
}
