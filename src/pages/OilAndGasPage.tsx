import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileDown, CheckCircle2, Search } from 'lucide-react';
import {
  OIL_GAS_PRODUCTS,
  OIL_GAS_FACILITIES,
  OIL_GAS_CERTIFICATIONS,
  OIL_GAS_SPECIAL_PAGES,
  OIL_GAS_SLIDES,
} from '../data/oilAndGas';
import { CLIENT_BANNERS } from '../data/site';
import { SmartImage } from '../components/SmartImage';
import { PageHeader } from '../components/PageHeader';
import { useEnquiry } from '../components/EnquiryContext';

export function OilAndGasPage() {
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const { openEnquiry } = useEnquiry();

  const filtered = useMemo(() => {
    return OIL_GAS_PRODUCTS.filter((p) => {
      const catOk = category === 'All' || p.category === category;
      const qOk =
        !query.trim() ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.pressureRange.toLowerCase().includes(query.toLowerCase()) ||
        p.standards.some((s) => s.toLowerCase().includes(query.toLowerCase()));
      return catOk && qOk;
    });
  }, [category, query]);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Omniseal® & Omni Valves LLC • Since 1990"
        breadcrumb="Oil & Gas"
        title="API 6A & API 6D Oil & Gas Valves and Actuators"
        description="Engineered for upstream wellhead, midstream pipeline, and downstream refinery duties up to 15,000 PSI—with sales & manufacturing presence across India, USA, and Canada."
        actions={
          <>
            <a
              href="#catalog"
              className="px-5 py-2.5 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white text-sm font-semibold transition"
            >
              View All 14 Products
            </a>
            <button
              onClick={() =>
                openEnquiry({
                  productName: 'Oil & Gas Valve / Actuator RFQ',
                  division: 'Oil & Gas',
                })
              }
              className="px-5 py-2.5 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-800 text-sm font-semibold transition cursor-pointer"
            >
              Request Technical Quote
            </button>
          </>
        }
      />

      {/* Visual Gallery Strip */}
      <section className="bg-white border-b border-zinc-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 sm:grid-cols-5 gap-3">
          {OIL_GAS_SLIDES.map((s, i) => (
            <div key={s} className="h-28 rounded-xl overflow-hidden bg-zinc-50 border border-zinc-200">
              <SmartImage src={s} alt={`Oil & Gas Facility ${i + 1}`} className="w-full h-full" />
            </div>
          ))}
        </div>
      </section>

      {/* Product Catalog (14 Products) */}
      <section id="catalog" className="py-16 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono-tech uppercase tracking-widest text-[#a8161e] font-semibold">
                Valves &amp; Actuators
              </span>
              <h2 className="text-3xl font-bold text-zinc-950 mt-1">
                Oil &amp; Gas Product Portfolio ({filtered.length})
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search model, PSI, API 6A/6D..."
                  className="pl-9 pr-3 py-2 rounded-lg border border-zinc-300 bg-white text-sm focus:outline-none focus:border-zinc-900"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['All', 'API 6A Valves', 'API 6D Valves', 'Valve Actuators'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                      category === cat
                        ? 'bg-zinc-900 text-white border-zinc-900'
                        : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <div
                key={item.slug}
                className="rounded-2xl bg-white border border-zinc-200 overflow-hidden hover:border-zinc-400 hover:shadow-md transition flex flex-col justify-between"
              >
                <div className="h-52 p-4 bg-zinc-50 border-b border-zinc-100">
                  <SmartImage src={item.images[0]} alt={item.title} className="w-full h-full" contain />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-700 text-[11px] font-mono-tech font-medium">
                      {item.category}
                    </span>
                    <h3 className="text-lg font-bold text-zinc-950 mt-2">{item.title}</h3>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-lg bg-zinc-50 border border-zinc-200/80">
                        <div className="text-zinc-400">Size</div>
                        <div className="font-mono-tech font-semibold text-zinc-800">{item.sizeRange}</div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-zinc-50 border border-zinc-200/80">
                        <div className="text-zinc-400">Pressure</div>
                        <div className="font-mono-tech font-semibold text-[#a8161e]">{item.pressureRange}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <Link
                      to={`/oil-and-gas/${item.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white text-xs font-semibold transition"
                    >
                      <span>View Full Specs</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      onClick={() =>
                        openEnquiry({
                          productName: item.title,
                          division: 'Oil & Gas',
                          specSummary: `Size: ${item.sizeRange} | Pressure: ${item.pressureRange}`,
                        })
                      }
                      className="px-3.5 py-2.5 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-800 text-xs font-semibold transition cursor-pointer"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialized Valve Solutions */}
      <section className="py-14 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-zinc-950 mb-6">Specialized Valve Engineering</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OIL_GAS_SPECIAL_PAGES.map((sp) => (
              <div key={sp.title} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
                <h3 className="text-lg font-bold text-zinc-950">{sp.title}</h3>
                <p className="text-sm text-zinc-600 mt-2 leading-relaxed">{sp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section id="facilities" className="py-16 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-mono-tech uppercase tracking-widest text-[#a8161e] font-semibold">
              Testing, Coating &amp; R&amp;D
            </span>
            <h2 className="text-3xl font-bold text-zinc-950 mt-1">
              Oil &amp; Gas Manufacturing &amp; Test Infrastructure
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OIL_GAS_FACILITIES.map((fac) => (
              <div key={fac.id} className="rounded-2xl bg-white border border-zinc-200 p-6 space-y-3">
                <span className="inline-block px-2.5 py-0.5 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-700 text-[11px] font-mono-tech font-medium">
                  {fac.metric}
                </span>
                <h3 className="text-lg font-bold text-zinc-950">{fac.title}</h3>
                <p className="text-xs text-zinc-600 leading-relaxed">{fac.summary}</p>
                <ul className="space-y-1.5 pt-2">
                  {fac.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-xs text-zinc-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#a8161e] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clientele & Certifications */}
      <section id="certifications" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-2xl font-bold text-zinc-950 mb-4">Oil &amp; Gas Clientele</h2>
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
              <SmartImage src={CLIENT_BANNERS.oilAndGas} alt="Oil & Gas Clientele" className="w-full h-36 sm:h-48" contain />
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-zinc-950 mb-4">Oil &amp; Gas Certifications</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {OIL_GAS_CERTIFICATIONS.map((c) => (
                <a
                  key={c.name}
                  href={c.pdf}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl border border-zinc-200 bg-white overflow-hidden hover:border-zinc-400 hover:shadow-md transition"
                >
                  <div className="h-44 p-3 bg-zinc-50 border-b border-zinc-100">
                    <SmartImage src={c.image} alt={c.name} className="w-full h-full" contain />
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <span className="text-sm font-bold text-zinc-900 group-hover:text-[#a8161e]">{c.name}</span>
                    <FileDown className="w-4 h-4 text-zinc-500 group-hover:text-[#a8161e]" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
