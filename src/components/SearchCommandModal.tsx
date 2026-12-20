import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, FileText, Cpu, Wrench, Anchor, ShieldCheck, Briefcase } from 'lucide-react';
import { useEnquiry } from './EnquiryContext';
import { FOUNDRY_PRODUCTS } from '../data/foundry';
import { OIL_GAS_PRODUCTS } from '../data/oilAndGas';
import { MARINE_PRODUCTS, TRANSMISSION_PRODUCTS } from '../data/marineAndTransmissions';
import { CORPORATE_CERTIFICATES } from '../data/about';
import { CAREERS_DATA } from '../data/corporate';

interface SearchItem {
  title: string;
  subtitle: string;
  category: string;
  to: string;
  externalPdf?: string;
  icon: typeof Cpu;
}

export function SearchCommandModal() {
  const { searchOpen, setSearchOpen } = useEnquiry();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(!searchOpen);
      } else if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, setSearchOpen]);

  const allItems = useMemo<SearchItem[]>(() => {
    const items: SearchItem[] = [
      { title: 'About Ghatge Patil Industries Ltd.', subtitle: 'Vision, Mission, Leadership & 1960–2020 Timeline', category: 'Company', to: '/about', icon: ShieldCheck },
      { title: 'Foundry Division & Facilities', subtitle: '10,000 MT/Mo HPML, Core Shop, Melting, 150+ CNC/HMC', category: 'Division', to: '/foundry', icon: Cpu },
      { title: 'Oil & Gas Division', subtitle: 'API 6A & 6D Valves, Actuators, Testing & NABL Lab', category: 'Division', to: '/oil-and-gas', icon: Wrench },
      { title: 'Marine Division', subtitle: 'Hydraulic & Mechanical Gearboxes 10–550 HP, Marine PTO', category: 'Division', to: '/marine', icon: Anchor },
      { title: 'Transmissions Division', subtitle: 'GPPOWERTRAIN • Earthmoving, Industrial, Agriculture & Defense', category: 'Division', to: '/transmissions', icon: Cpu },
      { title: 'Sustainability & QHSE', subtitle: '15 MW Wind + 1.5 MW Solar, 3000 MT/Mo Sand Reclamation', category: 'ESG', to: '/sustainability', icon: ShieldCheck },
      { title: 'Investor Relationships', subtitle: 'Annual Returns, AGM Notices, IEPF, Fixed Deposits & Policies', category: 'Investors', to: '/investors', icon: FileText },
      { title: 'Contact & Plant Locations', subtitle: 'Uchgaon Plant I, Kagal MIDC Plant II, Mumbai Office', category: 'Contact', to: '/contact', icon: ShieldCheck },
    ];

    OIL_GAS_PRODUCTS.forEach((p) =>
      items.push({
        title: p.title,
        subtitle: `${p.category} • ${p.sizeRange} • ${p.pressureRange}`,
        category: 'Oil & Gas',
        to: `/oil-and-gas/${p.slug}`,
        icon: Wrench,
      })
    );

    MARINE_PRODUCTS.forEach((p) =>
      items.push({
        title: p.title,
        subtitle: `${p.category} • ${p.power} • ${p.torque}`,
        category: 'Marine',
        to: `/marine/${p.slug}`,
        icon: Anchor,
      })
    );

    TRANSMISSION_PRODUCTS.forEach((p) =>
      items.push({
        title: p.title,
        subtitle: `${p.sector} • ${p.capacity} • ${p.model}`,
        category: 'Transmissions',
        to: `/transmissions/${p.slug}`,
        icon: Cpu,
      })
    );

    FOUNDRY_PRODUCTS.forEach((p) =>
      items.push({
        title: p.name,
        subtitle: `${p.category} • ${p.material}`,
        category: 'Foundry Casting',
        to: `/foundry?category=${encodeURIComponent(p.category)}#catalog`,
        icon: Cpu,
      })
    );

    CORPORATE_CERTIFICATES.forEach((c) =>
      items.push({
        title: c.name,
        subtitle: `${c.category} (Official PDF)`,
        category: 'Certificate',
        to: '/about#certificates',
        externalPdf: c.pdf,
        icon: ShieldCheck,
      })
    );

    CAREERS_DATA.openings.forEach((j) =>
      items.push({
        title: j.title,
        subtitle: `${j.department} • ${j.location} • ${j.qualification}`,
        category: 'Career',
        to: '/careers',
        icon: Briefcase,
      })
    );

    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 10);
    return allItems
      .filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.subtitle.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q)
      )
      .slice(0, 18);
  }, [query, allItems]);

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/40 backdrop-blur-xs p-4 pt-[10vh]"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-zinc-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-200">
          <Search className="w-5 h-5 text-zinc-400 shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search valves, castings, marine gearboxes, PTOs, certificates, careers..."
            className="w-full text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
          />
          <button
            onClick={() => setSearchOpen(false)}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-zinc-100">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-zinc-500">
              No matching GPI products, certificates, or pages found for "{query}".
            </div>
          ) : (
            results.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={`${item.title}-${idx}`}
                  onClick={() => {
                    setSearchOpen(false);
                    navigate(item.to);
                  }}
                  className="w-full flex items-center justify-between gap-4 px-4 py-3 text-left hover:bg-zinc-50 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-zinc-100 text-zinc-600 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-zinc-900 truncate">{item.title}</div>
                      <div className="text-xs text-zinc-500 truncate">{item.subtitle}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-600">
                      {item.category}
                    </span>
                    <ArrowRight className="w-4 h-4 text-zinc-400" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 bg-zinc-50 border-t border-zinc-200 flex items-center justify-between text-[11px] text-zinc-500">
          <span>Showing {results.length} results across all GPI divisions</span>
          <span className="font-mono-tech">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
