import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileDown, ShieldCheck, Anchor } from 'lucide-react';
import { MARINE_PRODUCTS, MARINE_FACILITIES, MARINE_CERTIFICATIONS } from '../data/marineAndTransmissions';
import { SITE_META } from '../data/site';
import { SmartImage } from '../components/SmartImage';
import { PageHeader } from '../components/PageHeader';
import { useEnquiry } from '../components/EnquiryContext';

export function MarinePage() {
  const [category, setCategory] = useState<string>('All');
  const { openEnquiry } = useEnquiry();

  const filtered = useMemo(
    () => MARINE_PRODUCTS.filter((p) => category === 'All' || p.category === category),
    [category]
  );

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="GPPOWERTRAIN • Marine Division"
        breadcrumb="Marine"
        badgeImage={SITE_META.subBrands[0].logo || undefined}
        badgeAlt="GPPOWERTRAIN"
        title="Marine Gearboxes & Power Take-Offs (10 – 550 HP)"
        description="IRS Type Approved hydraulic & mechanical marine propulsion gearboxes engineered for equal astern/ahead power transmission, twin-screw installations, and emergency come-home reliability."
        actions={
          <>
            <a
              href="#catalog"
              className="px-5 py-2.5 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white text-sm font-semibold transition"
            >
              Compare All 11 Models
            </a>
            <button
              onClick={() =>
                openEnquiry({
                  productName: 'Marine Gearbox / PTO Enquiry',
                  division: 'Marine',
                })
              }
              className="px-5 py-2.5 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-800 text-sm font-semibold transition cursor-pointer"
            >
              Request Marine Quote
            </button>
          </>
        }
      />

      {/* Interactive Comparison Matrix + Cards */}
      <section id="catalog" className="py-16 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono-tech uppercase tracking-widest text-[#a8161e] font-semibold">
                Propulsion &amp; Deck Machinery
              </span>
              <h2 className="text-3xl font-bold text-zinc-950 mt-1">
                Marine Product Lineup ({filtered.length} Models)
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', 'Hydraulic Gearbox', 'Mechanical Gearbox', 'Marine PTO'].map((cat) => (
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

          {/* Quick Spec Comparison Table */}
          <div className="rounded-2xl bg-white border border-zinc-200 overflow-hidden">
            <div className="px-6 py-4 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sm text-zinc-950">
                <Anchor className="w-4 h-4 text-[#a8161e]" />
                <span>Marine Technical Comparison Matrix</span>
              </div>
              <span className="text-xs text-zinc-500">Click any model for full datasheet &amp; PDF</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-zinc-50/50 border-b border-zinc-200 text-zinc-500">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Model</th>
                    <th className="px-4 py-3 font-semibold">Type</th>
                    <th className="px-4 py-3 font-semibold">Power</th>
                    <th className="px-4 py-3 font-semibold">Torque</th>
                    <th className="px-4 py-3 font-semibold">Max RPM</th>
                    <th className="px-4 py-3 font-semibold">Ratios</th>
                    <th className="px-4 py-3 font-semibold">Mountings</th>
                    <th className="px-4 py-3 font-semibold">Specs / PDF</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {filtered.map((m) => (
                    <tr key={m.slug} className="hover:bg-zinc-50/80">
                      <td className="px-4 py-3 font-bold text-zinc-950">
                        <Link to={`/marine/${m.slug}`} className="hover:text-[#a8161e]">
                          {m.title}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-zinc-600">{m.category}</td>
                      <td className="px-4 py-3 font-mono-tech font-semibold text-[#a8161e]">{m.power}</td>
                      <td className="px-4 py-3 font-mono-tech text-zinc-800">{m.torque}</td>
                      <td className="px-4 py-3 font-mono-tech text-zinc-700">{m.maxSpeed}</td>
                      <td className="px-4 py-3 font-mono-tech text-zinc-700">{m.ratios}</td>
                      <td className="px-4 py-3 text-zinc-600">{m.mountings || 'Direct Auxiliary'}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <Link to={`/marine/${m.slug}`} className="text-xs font-semibold text-zinc-900 hover:underline">
                            Details
                          </Link>
                          {m.pdf && (
                            <a
                              href={m.pdf}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs font-semibold text-[#a8161e] hover:underline"
                            >
                              PDF
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Product Cards */}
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
                        <div className="text-zinc-400">Power</div>
                        <div className="font-mono-tech font-bold text-[#a8161e]">{item.power}</div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-zinc-50 border border-zinc-200/80">
                        <div className="text-zinc-400">Ratios</div>
                        <div className="font-mono-tech font-semibold text-zinc-800">{item.ratios}</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/marine/${item.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white text-xs font-semibold transition"
                    >
                      <span>Full Specs</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    {item.pdf && (
                      <a
                        href={item.pdf}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3.5 py-2.5 rounded-lg border border-zinc-300 hover:bg-zinc-50 text-zinc-700 text-xs font-semibold inline-flex items-center gap-1"
                      >
                        <FileDown className="w-3.5 h-3.5 text-[#a8161e]" />
                        PDF
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities & IRS Certifications */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-2xl font-bold text-zinc-950 mb-6">Marine Manufacturing &amp; Load Testing</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {MARINE_FACILITIES.map((f) => (
                <div key={f.title} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
                  <h3 className="text-base font-bold text-zinc-950">{f.title}</h3>
                  <p className="text-xs text-zinc-600 mt-2 leading-relaxed">{f.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="certifications">
            <h2 className="text-2xl font-bold text-zinc-950 mb-6 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#a8161e]" />
              Marine ISO &amp; IRS Type Approval Certificates ({MARINE_CERTIFICATIONS.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {MARINE_CERTIFICATIONS.map((c) => (
                <a
                  key={c.name}
                  href={c.pdf}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl border border-zinc-200 bg-white overflow-hidden hover:border-zinc-400 hover:shadow-md transition"
                >
                  <div className="h-40 p-3 bg-zinc-50 border-b border-zinc-100">
                    <SmartImage src={c.image} alt={c.name} className="w-full h-full" contain />
                  </div>
                  <div className="p-3.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-zinc-900 group-hover:text-[#a8161e]">{c.name}</span>
                    <FileDown className="w-4 h-4 text-zinc-500 group-hover:text-[#a8161e] shrink-0" />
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
