import { useState } from 'react';
import { FileDown, ShieldCheck, Users, FileText, Mail, Phone, MapPin, Info } from 'lucide-react';
import { INVESTOR_DATA } from '../data/corporate';
import { PageHeader } from '../components/PageHeader';

type InvestorTab = 'all' | 'governance' | 'iepf' | 'deposits' | 'returns-agm' | 'policies' | 'code';

function PdfRow({ label, pdf }: { label: string; pdf: string | null }) {
  if (!pdf) {
    return (
      <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-500 text-sm">
        <span>{label}</span>
        <span className="text-xs font-mono-tech px-2 py-0.5 rounded bg-zinc-200 text-zinc-600">Archived</span>
      </div>
    );
  }
  return (
    <a
      href={pdf}
      target="_blank"
      rel="noreferrer"
      className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-zinc-200 bg-white hover:border-zinc-400 transition group"
    >
      <span className="text-sm font-medium text-zinc-800 group-hover:text-zinc-950">{label}</span>
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#a8161e] shrink-0">
        <FileDown className="w-4 h-4" />
        PDF
      </span>
    </a>
  );
}

export function InvestorsPage() {
  const [tab, setTab] = useState<InvestorTab>('all');

  const tabs: { id: InvestorTab; label: string }[] = [
    { id: 'all', label: 'All Filings & Governance' },
    { id: 'governance', label: 'Board & Directors' },
    { id: 'iepf', label: 'IEPF & Dividends' },
    { id: 'deposits', label: 'Fixed Deposits (DPT-1)' },
    { id: 'returns-agm', label: 'Annual Returns & AGM' },
    { id: 'policies', label: 'Policies & Clearances' },
    { id: 'code', label: 'Code of Conduct' },
  ];

  const show = (t: InvestorTab) => tab === 'all' || tab === t;

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Corporate Governance & Disclosures"
        breadcrumb="Investors"
        title="Investor Relationships"
        description="Direct access to Board disclosures, IEPF statements, Fixed Deposit circulars (Form DPT-1), MGT-7 Annual Returns, AGM Notices, Environmental Clearances, and Corporate Policies."
      />

      {/* Filter Tabs */}
      <div className="bg-white border-b border-zinc-200 sticky top-24 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                tab === t.id
                  ? 'bg-zinc-900 text-white border-zinc-900'
                  : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-zinc-50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {show('governance') && (
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-zinc-950 flex items-center gap-2">
                <Users className="w-5 h-5 text-[#a8161e]" />
                Board of Directors &amp; Independent Directors
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {INVESTOR_DATA.governance.map((g) => (
                  <PdfRow key={g.title} label={g.title} pdf={g.pdf} />
                ))}
              </div>
              <div className="rounded-xl bg-white border border-zinc-200 p-4 flex items-start gap-3 text-xs text-zinc-700">
                <Info className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                <span>
                  <strong>Financial Information:</strong> For shareholder financial statements or statutory queries not
                  listed below, please contact the Company Secretary at{' '}
                  <a href="mailto:secretarial@gpi.co.in" className="underline font-semibold text-zinc-950">
                    secretarial@gpi.co.in
                  </a>
                  .
                </span>
              </div>
            </section>
          )}

          {show('iepf') && (
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-950">
                IEPF Filings, Unclaimed Dividends &amp; Shares Transfer
              </h2>

              <div className="rounded-2xl bg-white border border-zinc-200 p-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                <div>
                  <div className="text-xs font-mono-tech uppercase text-[#a8161e] font-semibold">
                    Nodal Officer (IEPF)
                  </div>
                  <div className="text-lg font-bold text-zinc-950 mt-1">{INVESTOR_DATA.iepf.nodalOfficer.name}</div>
                  <div className="text-xs text-zinc-500">{INVESTOR_DATA.iepf.nodalOfficer.designation}</div>
                </div>
                <div className="space-y-1 text-xs text-zinc-600">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-zinc-400" />
                    <a href={`mailto:${INVESTOR_DATA.iepf.nodalOfficer.email}`} className="hover:text-zinc-950">
                      {INVESTOR_DATA.iepf.nodalOfficer.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-zinc-400" />
                    <span className="font-mono-tech">{INVESTOR_DATA.iepf.nodalOfficer.phone}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-xs text-zinc-600">
                  <MapPin className="w-4 h-4 text-[#a8161e] shrink-0 mt-0.5" />
                  <span>{INVESTOR_DATA.iepf.nodalOfficer.address}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-zinc-900 uppercase font-mono-tech">Form IEPF-2 Statements</h3>
                  {INVESTOR_DATA.iepf.iepf2Filings.map((f) => (
                    <PdfRow key={f.label} label={f.label} pdf={f.pdf} />
                  ))}
                </div>
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-zinc-900 uppercase font-mono-tech">
                    Unclaimed Dividends &amp; Share Transfer Notices
                  </h3>
                  {INVESTOR_DATA.iepf.dividendsAndShares.map((f) => (
                    <PdfRow key={f.label} label={f.label} pdf={f.pdf} />
                  ))}
                </div>
              </div>
            </section>
          )}

          {show('deposits') && (
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-zinc-950">
                Fixed Deposit Circulars (Form DPT-1 &amp; Forms)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {INVESTOR_DATA.fixedDeposits.map((f) => (
                  <PdfRow key={f.label} label={f.label} pdf={f.pdf} />
                ))}
              </div>
            </section>
          )}

          {show('returns-agm') && (
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-zinc-950 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#a8161e]" />
                  Annual Returns (Form MGT-7)
                </h2>
                <div className="space-y-2.5">
                  {INVESTOR_DATA.annualReturns.map((f) => (
                    <PdfRow key={f.label} label={f.label} pdf={f.pdf} />
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-zinc-950 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-zinc-700" />
                  AGM Notices (58th – 66th AGM)
                </h2>
                <div className="space-y-2.5">
                  {INVESTOR_DATA.agmNotices.map((f) => (
                    <PdfRow key={f.label} label={f.label} pdf={f.pdf} />
                  ))}
                </div>
              </div>
            </section>
          )}

          {show('policies') && (
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-zinc-950">
                Corporate Policies, Environmental Statements &amp; Clearances
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {INVESTOR_DATA.policies.map((f) => (
                  <PdfRow key={f.label} label={f.label} pdf={f.pdf} />
                ))}
              </div>
            </section>
          )}

          {show('code') && (
            <section id="code-of-conduct" className="space-y-5">
              <h2 className="text-2xl font-bold text-zinc-950 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#a8161e]" />
                GPI Code of Conduct &amp; Business Ethics
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {INVESTOR_DATA.codeOfConduct.map((c) => (
                  <div key={c.title} className="rounded-2xl bg-white border border-zinc-200 p-6 space-y-2">
                    <h3 className="text-base font-bold text-zinc-950">{c.title}</h3>
                    <p className="text-sm text-zinc-600 leading-relaxed">{c.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
