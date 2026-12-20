import { Link } from 'react-router-dom';
import { ShieldCheck, FileText, Map } from 'lucide-react';
import { LEGAL_TEXTS } from '../data/corporate';
import { OIL_GAS_PRODUCTS } from '../data/oilAndGas';
import { MARINE_PRODUCTS, TRANSMISSION_PRODUCTS } from '../data/marineAndTransmissions';

export function LegalPage() {
  return (
    <div className="bg-zinc-50 py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <section id="privacy" className="rounded-2xl bg-white border border-zinc-200 p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 text-[#a8161e]" />
            <h1 className="text-3xl font-bold text-zinc-950">Privacy Policy</h1>
          </div>
          <div className="space-y-5">
            {LEGAL_TEXTS.privacy.map((sec) => (
              <div key={sec.heading}>
                <h2 className="text-base font-bold text-zinc-950">{sec.heading}</h2>
                <p className="text-sm text-zinc-600 mt-1 leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="terms" className="rounded-2xl bg-white border border-zinc-200 p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-2.5">
            <FileText className="w-6 h-6 text-zinc-700" />
            <h1 className="text-3xl font-bold text-zinc-950">Terms &amp; Conditions</h1>
          </div>
          <div className="space-y-5">
            {LEGAL_TEXTS.terms.map((sec) => (
              <div key={sec.heading}>
                <h2 className="text-base font-bold text-zinc-950">{sec.heading}</h2>
                <p className="text-sm text-zinc-600 mt-1 leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export function SitemapPage() {
  return (
    <div className="bg-zinc-50 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center gap-3">
          <Map className="w-7 h-7 text-[#a8161e]" />
          <h1 className="text-3xl font-bold text-zinc-950">GPI Website Sitemap</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="rounded-2xl bg-white border border-zinc-200 p-6 space-y-3">
            <h2 className="font-bold text-zinc-950">Corporate &amp; Governance</h2>
            <ul className="space-y-2 text-sm text-zinc-600">
              <li><Link to="/" className="hover:text-[#a8161e]">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#a8161e]">About GPIL &amp; Leadership</Link></li>
              <li><Link to="/about#certificates" className="hover:text-[#a8161e]">Certificates Vault (12)</Link></li>
              <li><Link to="/about#history" className="hover:text-[#a8161e]">Heritage Timeline</Link></li>
              <li><Link to="/sustainability" className="hover:text-[#a8161e]">Sustainability &amp; Green Energy</Link></li>
              <li><Link to="/sustainability#hse" className="hover:text-[#a8161e]">Health, Safety &amp; Environment</Link></li>
              <li><Link to="/csr" className="hover:text-[#a8161e]">Corporate Social Responsibility</Link></li>
              <li><Link to="/investors" className="hover:text-[#a8161e]">Investor Relationships &amp; Code of Conduct</Link></li>
              <li><Link to="/careers" className="hover:text-[#a8161e]">Careers (14 Openings)</Link></li>
              <li><Link to="/contact" className="hover:text-[#a8161e]">Contact &amp; Plants</Link></li>
              <li><Link to="/legal#privacy" className="hover:text-[#a8161e]">Privacy Policy &amp; Terms</Link></li>
            </ul>
          </div>

          <div className="rounded-2xl bg-white border border-zinc-200 p-6 space-y-3">
            <h2 className="font-bold text-zinc-950">Oil &amp; Gas ({OIL_GAS_PRODUCTS.length})</h2>
            <ul className="space-y-1.5 text-xs text-zinc-600">
              <li><Link to="/oil-and-gas" className="font-semibold text-[#a8161e] hover:underline">Division Overview</Link></li>
              {OIL_GAS_PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link to={`/oil-and-gas/${p.slug}`} className="hover:text-[#a8161e]">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white border border-zinc-200 p-6 space-y-3">
            <h2 className="font-bold text-zinc-950">Marine ({MARINE_PRODUCTS.length})</h2>
            <ul className="space-y-1.5 text-xs text-zinc-600">
              <li><Link to="/marine" className="font-semibold text-[#a8161e] hover:underline">Division Overview</Link></li>
              {MARINE_PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link to={`/marine/${p.slug}`} className="hover:text-[#a8161e]">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white border border-zinc-200 p-6 space-y-3">
            <h2 className="font-bold text-zinc-950">Foundry &amp; Transmissions</h2>
            <ul className="space-y-1.5 text-xs text-zinc-600">
              <li><Link to="/foundry" className="font-semibold text-[#a8161e] hover:underline">Foundry Overview (60 Castings)</Link></li>
              <li><Link to="/foundry#facilities" className="hover:text-[#a8161e]">Foundry Facilities &amp; HPML</Link></li>
              <li><Link to="/foundry#components" className="hover:text-[#a8161e]">Housings (Flywheel, Clutch, Gearbox, Axle)</Link></li>
              <li className="pt-2"><Link to="/transmissions" className="font-semibold text-[#a8161e] hover:underline">Transmissions Overview ({TRANSMISSION_PRODUCTS.length})</Link></li>
              {TRANSMISSION_PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link to={`/transmissions/${p.slug}`} className="hover:text-[#a8161e]">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
