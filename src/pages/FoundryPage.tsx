import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, FileDown, CheckCircle2, Layers } from 'lucide-react';
import {
  FOUNDRY_HPML_SPECS,
  FOUNDRY_MELTING_SPECS,
  FOUNDRY_GRADES,
  FOUNDRY_FACILITIES,
  FOUNDRY_COMPONENT_HIGHLIGHTS,
  FOUNDRY_CERTIFICATIONS,
  FOUNDRY_CATEGORIES,
  FOUNDRY_PRODUCTS,
} from '../data/foundry';
import { CLIENT_BANNERS } from '../data/site';
import { SmartImage } from '../components/SmartImage';
import { PageHeader } from '../components/PageHeader';
import { useEnquiry } from '../components/EnquiryContext';

export function FoundryPage() {
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [materialFilter, setMaterialFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFacility, setActiveFacility] = useState(FOUNDRY_FACILITIES[0].id);
  const [activeComponent, setActiveComponent] = useState(FOUNDRY_COMPONENT_HIGHLIGHTS[0].slug);
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat && FOUNDRY_CATEGORIES.includes(cat as (typeof FOUNDRY_CATEGORIES)[number])) {
      setActiveCategory(cat);
    }
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    return FOUNDRY_PRODUCTS.filter((p) => {
      const catOk = activeCategory === 'All' || p.category === activeCategory;
      const matOk =
        materialFilter === 'All' || p.material === materialFilter || p.material.includes(materialFilter);
      const qOk =
        !searchQuery.trim() ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());
      return catOk && matOk && qOk;
    });
  }, [activeCategory, materialFilter, searchQuery]);

  const currentFacility = FOUNDRY_FACILITIES.find((f) => f.id === activeFacility) || FOUNDRY_FACILITIES[0];
  const currentComponent =
    FOUNDRY_COMPONENT_HIGHLIGHTS.find((c) => c.slug === activeComponent) || FOUNDRY_COMPONENT_HIGHLIGHTS[0];

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="GPI Foundry Division • Since 1962"
        breadcrumb="Foundry"
        title="10,000 MT/Month Automated Gray Iron & SG Iron Foundry"
        description="Dual High Pressure Molding Line (HPML) plants in Uchgaon & Kagal Five Star MIDC integrated with an 8,500 MT/month Core Shop, 150+ CNC/HMC machining centers, robotic painting, and 3D sand-printed rapid prototyping."
        actions={
          <>
            <a
              href="#catalog"
              className="px-5 py-2.5 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white text-sm font-semibold transition"
            >
              Browse {FOUNDRY_PRODUCTS.length} Castings
            </a>
            <button
              onClick={() =>
                openEnquiry({
                  productName: 'Foundry Castings & Machined Components RFQ',
                  division: 'Foundry',
                })
              }
              className="px-5 py-2.5 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-800 text-sm font-semibold transition cursor-pointer"
            >
              Request Foundry Quote
            </button>
          </>
        }
      />

      {/* HPML, Melting & Grades Specs */}
      <section className="py-14 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* HPML Table */}
            <div className="rounded-2xl border border-zinc-200 overflow-hidden bg-white">
              <div className="px-5 py-3.5 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between">
                <h2 className="text-sm font-bold text-zinc-950">High Pressure Molding Line (HPML) Specs</h2>
                <span className="text-xs font-mono-tech text-[#a8161e] font-semibold">10,000 MT/Mo Total</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-zinc-50/50 text-zinc-500 font-medium border-b border-zinc-200">
                    <tr>
                      <th className="px-4 py-3">Facility</th>
                      <th className="px-4 py-3">Cope Box</th>
                      <th className="px-4 py-3">Drag Box</th>
                      <th className="px-4 py-3">Capacity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {FOUNDRY_HPML_SPECS.map((r) => (
                      <tr key={r.plant}>
                        <td className="px-4 py-3 font-semibold text-zinc-900">{r.plant}</td>
                        <td className="px-4 py-3 font-mono-tech text-zinc-600">{r.copeBox}</td>
                        <td className="px-4 py-3 font-mono-tech text-zinc-600">{r.dragBox}</td>
                        <td className="px-4 py-3 font-mono-tech font-semibold text-[#a8161e]">{r.capacity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Melting Table */}
            <div className="rounded-2xl border border-zinc-200 overflow-hidden bg-white">
              <div className="px-5 py-3.5 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between">
                <h2 className="text-sm font-bold text-zinc-950">Induction Melting &amp; Press Pour</h2>
                <span className="text-xs font-mono-tech text-zinc-500">George Fischer Mg Converter</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-zinc-50/50 text-zinc-500 font-medium border-b border-zinc-200">
                    <tr>
                      <th className="px-4 py-3">Facility</th>
                      <th className="px-4 py-3">Induction Furnaces</th>
                      <th className="px-4 py-3">Press Pour Unit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {FOUNDRY_MELTING_SPECS.map((r) => (
                      <tr key={r.plant}>
                        <td className="px-4 py-3 font-semibold text-zinc-900">{r.plant}</td>
                        <td className="px-4 py-3 font-mono-tech text-zinc-600">{r.furnaces}</td>
                        <td className="px-4 py-3 font-mono-tech font-semibold text-zinc-800">{r.pressPour}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Alloy Grades */}
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider font-mono-tech">
                Standard Metallurgy &amp; Casting Grades
              </h3>
              <p className="text-xs text-zinc-500 mt-0.5">
                30-element spectrometer verified with automatic temperature &amp; stream inoculation control.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {FOUNDRY_GRADES.grayIron.map((g) => (
                <span
                  key={g}
                  className="px-3 py-1 rounded-lg bg-white border border-zinc-300 text-zinc-800 text-xs font-mono-tech font-semibold"
                >
                  GI: {g}
                </span>
              ))}
              {FOUNDRY_GRADES.sgIron.map((g) => (
                <span
                  key={g}
                  className="px-3 py-1 rounded-lg bg-zinc-900 text-white text-xs font-mono-tech font-semibold"
                >
                  SGI: {g}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Facilities Explorer */}
      <section id="facilities" className="py-16 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-xs font-mono-tech uppercase tracking-widest text-[#a8161e] font-semibold">
              End-to-End Infrastructure
            </span>
            <h2 className="text-3xl font-bold text-zinc-950 mt-1">
              Foundry, Tool Room, Machining &amp; Quality Facilities
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 flex flex-col gap-1.5">
              {FOUNDRY_FACILITIES.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveFacility(f.id)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-left text-sm font-semibold border transition cursor-pointer ${
                    activeFacility === f.id
                      ? 'bg-zinc-900 text-white border-zinc-900'
                      : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-300'
                  }`}
                >
                  <span>{f.title}</span>
                  <span
                    className={`text-[11px] font-mono-tech px-2 py-0.5 rounded ${
                      activeFacility === f.id ? 'bg-white/15 text-white' : 'bg-zinc-100 text-zinc-500'
                    }`}
                  >
                    {f.metric}
                  </span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-2xl bg-white border border-zinc-200 p-6 sm:p-8 h-full space-y-5">
                <span className="inline-block px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-mono-tech font-semibold">
                  {currentFacility.metric}
                </span>
                <h3 className="text-2xl font-bold text-zinc-950">{currentFacility.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{currentFacility.summary}</p>
                <ul className="space-y-2.5 pt-2">
                  {currentFacility.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-zinc-800">
                      <CheckCircle2 className="w-4 h-4 text-[#a8161e] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Component Highlights */}
      <section id="components" className="py-16 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono-tech uppercase tracking-widest text-[#a8161e] font-semibold">
                Flagship Housing Specialties
              </span>
              <h2 className="text-3xl font-bold text-zinc-950 mt-1">Core Machined Housing Lines</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {FOUNDRY_COMPONENT_HIGHLIGHTS.map((c) => (
                <button
                  key={c.slug}
                  onClick={() => setActiveComponent(c.slug)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    activeComponent === c.slug
                      ? 'bg-zinc-900 text-white border-zinc-900'
                      : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50'
                  }`}
                >
                  {c.title}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="max-w-2xl">
                <h3 className="text-2xl font-bold text-zinc-950">{currentComponent.title}</h3>
                <p className="text-sm text-zinc-600 mt-1.5 leading-relaxed">{currentComponent.summary}</p>
              </div>
              <button
                onClick={() =>
                  openEnquiry({
                    productName: `Foundry Component: ${currentComponent.title}`,
                    division: 'Foundry',
                  })
                }
                className="px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white text-xs font-semibold shrink-0 cursor-pointer transition"
              >
                Enquire About {currentComponent.title}
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {currentComponent.slides.map((img, i) => (
                <div key={img} className="rounded-xl bg-white border border-zinc-200 p-4 h-52">
                  <SmartImage src={img} alt={`${currentComponent.title} ${i + 1}`} className="w-full h-full" contain />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Complete 60+ Casting Products Catalog */}
      <section id="catalog" className="py-16 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono-tech uppercase tracking-widest text-[#a8161e] font-semibold">
                Complete OEM Casting Portfolio
              </span>
              <h2 className="text-3xl font-bold text-zinc-950 mt-1">
                Foundry Products Catalog ({filteredProducts.length} of {FOUNDRY_PRODUCTS.length})
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter castings (e.g. TMTL, JD, Carraro)..."
                  className="pl-9 pr-3 py-2 rounded-lg border border-zinc-300 bg-white text-sm focus:outline-none focus:border-zinc-900"
                />
              </div>
              <div className="flex rounded-lg bg-white border border-zinc-200 p-1">
                {['All', 'Gray Iron', 'SG Iron'].map((mat) => (
                  <button
                    key={mat}
                    onClick={() => setMaterialFilter(mat)}
                    className={`px-3 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                      materialFilter === mat ? 'bg-zinc-900 text-white' : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setActiveCategory('All')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                activeCategory === 'All'
                  ? 'bg-zinc-900 text-white border-zinc-900'
                  : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-100'
              }`}
            >
              All Categories ({FOUNDRY_PRODUCTS.length})
            </button>
            {FOUNDRY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-zinc-900 text-white border-zinc-900'
                    : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-zinc-200 overflow-hidden hover:border-zinc-400 hover:shadow-sm transition flex flex-col justify-between"
              >
                <div className="h-44 p-4 bg-zinc-50 border-b border-zinc-100">
                  <SmartImage src={item.image} alt={item.name} className="w-full h-full" contain />
                </div>
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono-tech uppercase px-2 py-0.5 rounded bg-zinc-100 text-zinc-600 border border-zinc-200">
                        {item.material}
                      </span>
                      <Layers className="w-3.5 h-3.5 text-zinc-400" />
                    </div>
                    <h3 className="text-sm font-bold text-zinc-950 mt-2">{item.name}</h3>
                    <p className="text-xs text-zinc-500 mt-0.5">{item.category}</p>
                  </div>
                  <button
                    onClick={() =>
                      openEnquiry({
                        productName: item.name,
                        division: 'Foundry',
                        specSummary: `Category: ${item.category} | Material: ${item.material}`,
                      })
                    }
                    className="mt-3 w-full py-2 rounded-lg border border-zinc-200 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white text-xs font-semibold text-zinc-800 transition cursor-pointer"
                  >
                    Request Casting Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clientele & Certifications */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-2xl font-bold text-zinc-950 mb-4">Foundry OEM Clientele</h2>
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
              <SmartImage src={CLIENT_BANNERS.foundry} alt="GPI Foundry Clientele" className="w-full h-36 sm:h-48" contain />
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-zinc-950 mb-4">Foundry Certifications</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {FOUNDRY_CERTIFICATIONS.map((c) => (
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
