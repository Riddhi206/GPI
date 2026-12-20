import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileDown, ShieldCheck } from 'lucide-react';
import {
  TRANSMISSION_PRODUCTS,
  TRANSMISSION_FACILITIES,
  TRANSMISSION_CERTIFICATIONS,
} from '../data/marineAndTransmissions';
import { CLIENT_BANNERS, SITE_META } from '../data/site';
import { SmartImage } from '../components/SmartImage';
import { PageHeader } from '../components/PageHeader';
import { useEnquiry } from '../components/EnquiryContext';

export function TransmissionsPage() {
  const [sector, setSector] = useState<string>('All');
  const { openEnquiry } = useEnquiry();

  const filtered = useMemo(
    () => TRANSMISSION_PRODUCTS.filter((p) => sector === 'All' || p.sector === sector),
    [sector]
  );

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="GPPOWERTRAIN • Transmissions Division"
        breadcrumb="Transmissions"
        badgeImage={SITE_META.subBrands[0].logo || undefined}
        badgeAlt="GPPOWERTRAIN"
        title="Power Transmissions for Earthmoving, Industrial, Agriculture & Defense"
        description="Backed by historical collaborations with Twin Disc (1966) and Dana Corp USA (1971), GPI manufactures Mechanical PTOs up to 740 HP, Fluid Couplings, Torque Converters, Steering Clutches, and defense drives."
        actions={
          <>
            <a
              href="#catalog"
              className="px-5 py-2.5 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white text-sm font-semibold transition"
            >
              Explore 8 Solutions
            </a>
            <button
              onClick={() =>
                openEnquiry({
                  productName: 'Power Transmission / PTO / Fluid Coupling RFQ',
                  division: 'Transmissions',
                })
              }
              className="px-5 py-2.5 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-800 text-sm font-semibold transition cursor-pointer"
            >
              Request Quote
            </button>
          </>
        }
      />

      {/* Product Catalog */}
      <section id="catalog" className="py-16 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono-tech uppercase tracking-widest text-[#a8161e] font-semibold">
                GPPOWERTRAIN &amp; OEM Assemblies
              </span>
              <h2 className="text-3xl font-bold text-zinc-950 mt-1">
                Transmission Products ({filtered.length})
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', 'Earth Moving', 'Industrial', 'Agriculture', 'Defense & Heavy Duty'].map((sec) => (
                <button
                  key={sec}
                  onClick={() => setSector(sec)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    sector === sec
                      ? 'bg-zinc-900 text-white border-zinc-900'
                      : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-100'
                  }`}
                >
                  {sec}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((item) => (
              <div
                key={item.slug}
                className="rounded-2xl bg-white border border-zinc-200 overflow-hidden hover:border-zinc-400 hover:shadow-md transition flex flex-col justify-between"
              >
                <div className="h-48 p-4 bg-zinc-50 border-b border-zinc-100">
                  <SmartImage src={item.images[0]} alt={item.title} className="w-full h-full" contain />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-700 text-[11px] font-mono-tech font-medium">
                      {item.sector}
                    </span>
                    <h3 className="text-base font-bold text-zinc-950 mt-2">{item.title}</h3>
                    <div className="mt-2 space-y-1 text-xs text-zinc-600">
                      <div>
                        <span className="text-zinc-400">Model:</span>{' '}
                        <span className="font-semibold text-zinc-800">{item.model}</span>
                      </div>
                      <div>
                        <span className="text-zinc-400">Capacity:</span>{' '}
                        <span className="font-mono-tech font-semibold text-[#a8161e]">{item.capacity}</span>
                      </div>
                      <div>
                        <span className="text-zinc-400">Torque:</span>{' '}
                        <span className="font-mono-tech text-zinc-800">{item.torqueRating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <Link
                      to={`/transmissions/${item.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white text-xs font-semibold transition"
                    >
                      <span>View Specs</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    {item.pdf && (
                      <a
                        href={item.pdf}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-2 rounded-lg border border-zinc-300 hover:bg-zinc-50 text-xs font-semibold text-zinc-700"
                        title="Download Catalogue PDF"
                      >
                        <FileDown className="w-4 h-4 text-[#a8161e]" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities, Clientele & Certifications */}
      <section id="facilities" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-2xl font-bold text-zinc-950 mb-6">
              Transmission Manufacturing, Hydraulic Test Lab &amp; R&amp;D
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {TRANSMISSION_FACILITIES.map((f) => (
                <div key={f.title} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
                  <h3 className="text-base font-bold text-zinc-950">{f.title}</h3>
                  <p className="text-xs text-zinc-600 mt-2 leading-relaxed">{f.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold text-zinc-950 mb-4">Transmission Clientele</h2>
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                <SmartImage
                  src={CLIENT_BANNERS.transmissions}
                  alt="GPI Transmissions Clientele"
                  className="w-full h-44"
                  contain
                />
              </div>
            </div>
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold text-zinc-950 mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#a8161e]" />
                Certifications
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {TRANSMISSION_CERTIFICATIONS.map((c) => (
                  <a
                    key={c.name}
                    href={c.pdf}
                    target="_blank"
                    rel="noreferrer"
                    className="group rounded-2xl border border-zinc-200 bg-white overflow-hidden hover:border-zinc-400 hover:shadow-md transition"
                  >
                    <div className="h-32 p-2 bg-zinc-50 border-b border-zinc-100">
                      <SmartImage src={c.image} alt={c.name} className="w-full h-full" contain />
                    </div>
                    <div className="p-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-zinc-900 group-hover:text-[#a8161e]">{c.name}</span>
                      <FileDown className="w-4 h-4 text-zinc-500 group-hover:text-[#a8161e] shrink-0" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
