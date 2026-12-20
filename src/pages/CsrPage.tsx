import { Users, Calendar } from 'lucide-react';
import { CSR_DATA } from '../data/corporate';
import { SmartImage } from '../components/SmartImage';
import { PageHeader } from '../components/PageHeader';

export function CsrPage() {
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Social Accountability"
        breadcrumb="CSR"
        title="Corporate Social Responsibility (CSR)"
        description={CSR_DATA.overview}
      />

      {/* Gallery Strip */}
      <section className="bg-white border-b border-zinc-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 sm:grid-cols-5 gap-3">
          {CSR_DATA.slides.map((s, i) => (
            <div key={s} className="h-32 rounded-xl overflow-hidden bg-zinc-50 border border-zinc-200">
              <SmartImage src={s} alt={`CSR Slide ${i + 1}`} className="w-full h-full" />
            </div>
          ))}
        </div>
      </section>

      {/* CSR Committee */}
      <section className="py-14 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-zinc-950 mb-6 flex items-center gap-2">
            <Users className="w-5 h-5 text-[#a8161e]" />
            CSR Committee
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CSR_DATA.committee.map((m) => (
              <div key={m.name} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
                <div className="text-base font-bold text-zinc-950">{m.name}</div>
                <div className="text-xs text-[#a8161e] font-semibold mt-1">{m.designation}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CSR Activities */}
      <section className="py-16 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-3xl font-bold text-zinc-950">Community Initiatives &amp; Activities</h2>
          <div className="space-y-6">
            {CSR_DATA.activities.map((act) => (
              <div
                key={act.title}
                className="rounded-2xl bg-white border border-zinc-200 p-6 sm:p-8 space-y-5"
              >
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-mono-tech font-medium">
                  <Calendar className="w-3.5 h-3.5 text-[#a8161e]" /> {act.date}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-zinc-950">{act.title}</h3>
                  <p className="text-sm text-zinc-600 mt-1.5 leading-relaxed">{act.description}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {act.images.map((img, i) => (
                    <div key={img} className="h-44 rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100">
                      <SmartImage src={img} alt={`${act.title} ${i + 1}`} className="w-full h-full" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
