import { Link } from 'react-router-dom';
import { FileDown, CheckCircle2, ArrowRight, ShieldCheck, Compass, Target } from 'lucide-react';
import {
  LEADERSHIP,
  VISION_MISSION,
  ABOUT_VERTICALS,
  CORE_STRENGTHS,
  CORPORATE_CERTIFICATES,
  HISTORY_TIMELINE,
} from '../data/about';
import { SmartImage } from '../components/SmartImage';
import { PageHeader } from '../components/PageHeader';

export function AboutPage() {
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Established 1960 • Kolhapur, India"
        breadcrumb="About Us"
        title="Ghatge Patil Industries Ltd. — Six Decades of Precision Engineering"
        description="From a precision machine shop founded in 1960 to a globally certified industrial powerhouse across Gray & SG Iron Castings, API 6A & 6D Oil & Gas Flow Control, Marine Gearboxes, and Heavy Power Transmissions."
      />

      {/* Leadership ("Union of Minds") */}
      <section className="py-16 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-mono-tech uppercase tracking-widest text-[#a8161e] font-semibold">
              Union of Minds
            </span>
            <h2 className="text-3xl font-bold text-zinc-950 mt-1">Leadership &amp; Stewardship</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LEADERSHIP.map((leader) => (
              <div
                key={leader.name}
                className="rounded-2xl bg-zinc-50 border border-zinc-200 overflow-hidden flex flex-col"
              >
                <div className="h-64 bg-zinc-200 overflow-hidden border-b border-zinc-200">
                  <SmartImage src={leader.image} alt={leader.name} className="w-full h-full object-top" />
                </div>
                <div className="p-6 flex-1 bg-white">
                  <div className="text-xs font-mono-tech uppercase text-[#a8161e] font-semibold">{leader.role}</div>
                  <h3 className="text-xl font-bold text-zinc-950 mt-1">{leader.name}</h3>
                  <p className="text-sm text-zinc-600 mt-3 leading-relaxed">{leader.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="vision" className="py-16 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border border-zinc-200 p-8 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-zinc-100 text-[#a8161e] flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-bold text-zinc-950">Our Vision</h2>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">{VISION_MISSION.vision}</p>
          </div>
          <div className="rounded-2xl bg-white border border-zinc-200 p-8 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-zinc-100 text-zinc-800 flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-bold text-zinc-950">Our Mission</h2>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">{VISION_MISSION.mission}</p>
          </div>
        </div>
      </section>

      {/* Business Verticals */}
      <section id="business" className="py-16 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <span className="text-xs font-mono-tech uppercase tracking-widest text-[#a8161e] font-semibold">
              Diversified Engineering
            </span>
            <h2 className="text-3xl font-bold text-zinc-950 mt-1">Business Verticals &amp; Core Strengths</h2>
          </div>

          <div className="space-y-6">
            {ABOUT_VERTICALS.map((v) => (
              <div
                key={v.id}
                className="rounded-2xl border border-zinc-200 bg-zinc-50 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-4 h-60 lg:h-auto bg-zinc-200">
                  <SmartImage src={v.image} alt={v.title} className="w-full h-full" />
                </div>
                <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-4 bg-white">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-mono-tech font-medium">
                      Started {v.started}
                    </span>
                    <h3 className="text-2xl font-bold text-zinc-950 mt-2">{v.title}</h3>
                    <p className="text-sm text-zinc-600 mt-2 leading-relaxed">{v.summary}</p>
                    <ul className="mt-4 space-y-2">
                      {v.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-sm text-zinc-700">
                          <CheckCircle2 className="w-4 h-4 text-[#a8161e] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <Link
                      to={v.to}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#a8161e] hover:underline"
                    >
                      <span>Explore {v.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 6 Strengths */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-4">
            {CORE_STRENGTHS.map((s) => (
              <div key={s.title} className="rounded-xl border border-zinc-200 bg-zinc-50 p-5">
                <h4 className="text-base font-bold text-zinc-950">{s.title}</h4>
                <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates Vault (All 12) */}
      <section id="certificates" className="py-16 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono-tech uppercase tracking-widest text-[#a8161e] font-semibold">
                Global Quality &amp; Compliance
              </span>
              <h2 className="text-3xl font-bold text-zinc-950 mt-1">
                Official Certificates Vault ({CORPORATE_CERTIFICATES.length})
              </h2>
            </div>
            <p className="text-xs text-zinc-500 max-w-sm">
              All quality, environmental, safety, energy, pressure equipment, marine, and API monogram certificates
              available for direct PDF inspection.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORPORATE_CERTIFICATES.map((cert) => (
              <a
                key={cert.id}
                href={cert.pdf}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl bg-white border border-zinc-200 overflow-hidden hover:border-zinc-400 hover:shadow-md transition flex flex-col"
              >
                <div className="h-48 bg-zinc-50 p-3 border-b border-zinc-100">
                  <SmartImage src={cert.image} alt={cert.name} className="w-full h-full" contain />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-mono-tech text-zinc-500 font-medium">
                      <ShieldCheck className="w-3.5 h-3.5 text-zinc-400" />
                      <span>Verified PDF</span>
                    </div>
                    <h3 className="text-sm font-bold text-zinc-950 mt-1 group-hover:text-[#a8161e] transition">
                      {cert.name}
                    </h3>
                    <p className="text-xs text-zinc-500 mt-0.5">{cert.category}</p>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 group-hover:text-[#a8161e]">
                    <FileDown className="w-3.5 h-3.5" />
                    <span>Download Certificate PDF</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section id="history" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-mono-tech uppercase tracking-widest text-[#a8161e] font-semibold">
              Heritage 1960 – 2020+
            </span>
            <h2 className="text-3xl font-bold text-zinc-950 mt-1">Milestones of Excellence</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {HISTORY_TIMELINE.map((item) => (
              <div
                key={item.year}
                className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 hover:border-zinc-400 transition flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-white border border-zinc-200 text-zinc-900 text-xs font-mono-tech font-bold">
                    {item.year}
                  </span>
                  <h3 className="text-base font-bold text-zinc-950 mt-3">{item.title}</h3>
                  <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
