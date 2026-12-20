import { Wind, Recycle, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { SUSTAINABILITY_DATA } from '../data/corporate';
import { SmartImage } from '../components/SmartImage';
import { PageHeader } from '../components/PageHeader';

export function SustainabilityPage() {
  const { sandReclamation, energy, hse } = SUSTAINABILITY_DATA;

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="ISO 14001 • ISO 45001 • ISO 50001"
        breadcrumb="Sustainability & QHSE"
        title="Sustainable Manufacturing, Clean Energy & Zero-Harm QHSE"
        description="Ghatge Patil Industries Ltd. integrates circular foundry sand reclamation, 16.5 MW of captive renewable wind & solar power, and rigorous occupational health, safety, and environmental stewardship."
      />

      {/* Sand Reclamation */}
      <section id="sand" className="py-16 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-mono-tech font-medium">
              <Recycle className="w-4 h-4 text-[#a8161e]" /> {sandReclamation.metric}
            </div>
            <h2 className="text-3xl font-bold text-zinc-950">{sandReclamation.title}</h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">{sandReclamation.summary}</p>
          </div>
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sandReclamation.images.map((img, i) => (
              <div key={img} className="rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-50 h-60">
                <SmartImage src={img} alt={`Sand Reclamation ${i + 1}`} className="w-full h-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Green Energy */}
      <section id="energy" className="py-16 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 order-2 lg:order-1">
            {energy.images.map((img, i) => (
              <div key={img} className="rounded-2xl overflow-hidden border border-zinc-200 bg-white h-60">
                <SmartImage src={img} alt={`Renewable Energy ${i + 1}`} className="w-full h-full" />
              </div>
            ))}
          </div>
          <div className="lg:col-span-6 space-y-5 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-zinc-200 text-zinc-700 text-xs font-mono-tech font-medium">
              <Wind className="w-4 h-4 text-[#a8161e]" /> {energy.metric}
            </div>
            <h2 className="text-3xl font-bold text-zinc-950">{energy.title}</h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">{energy.summary}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {energy.breakdown.map((b) => (
                <div key={b.label} className="rounded-xl bg-white border border-zinc-200 p-4">
                  <div className="text-xl font-bold text-zinc-950 font-mono-tech">{b.value}</div>
                  <div className="text-xs text-zinc-500 mt-1">{b.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Health, Safety & Environment */}
      <section id="hse" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-mono-tech font-medium">
              <ShieldAlert className="w-4 h-4 text-[#a8161e]" /> Safety • Quality • Production
            </div>
            <h2 className="text-3xl font-bold text-zinc-950">{hse.title}</h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">{hse.summary}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {hse.pillars.map((p) => (
              <div key={p.title} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 space-y-2">
                <div className="flex items-center gap-2 text-base font-bold text-zinc-950">
                  <CheckCircle2 className="w-5 h-5 text-[#a8161e] shrink-0" />
                  <span>{p.title}</span>
                </div>
                <p className="text-sm text-zinc-600 leading-relaxed pl-7">{p.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {hse.policyImages.map((img, i) => (
              <div key={img} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 h-72">
                <SmartImage src={img} alt={`QHSE Policy ${i + 1}`} className="w-full h-full" contain />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
