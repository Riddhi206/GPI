import { useState, useMemo } from 'react';
import { Briefcase, MapPin, GraduationCap, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';
import { CAREERS_DATA } from '../data/corporate';
import { PageHeader } from '../components/PageHeader';
import { useEnquiry } from '../components/EnquiryContext';

export function CareersPage() {
  const [dept, setDept] = useState<string>('All');
  const { openEnquiry } = useEnquiry();

  const filtered = useMemo(
    () => CAREERS_DATA.openings.filter((j) => dept === 'All' || j.department === dept),
    [dept]
  );

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="People & Culture"
        breadcrumb="Careers"
        title="Where Your Career With Us Is More Than Just a Job"
        description="Build precision engineering excellence across Kolhapur Plant I (Uchgaon) and Plant II (Kagal Five Star MIDC) alongside our Management Trainee and Summer Internship programs."
      />

      {/* Policies & Internships */}
      <section className="py-12 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-zinc-950 mb-4">Employment Standards &amp; Talent Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {CAREERS_DATA.policies.map((p) => (
              <div key={p} className="rounded-xl bg-zinc-50 border border-zinc-200 p-4 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#a8161e] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-zinc-700 leading-relaxed">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section className="py-16 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono-tech uppercase tracking-widest text-[#a8161e] font-semibold">
                Recruitment Directory
              </span>
              <h2 className="text-3xl font-bold text-zinc-950 mt-1">Listed Openings ({filtered.length})</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', 'Engineering & Foundry', 'Corporate & Finance', 'Administration & Support'].map((d) => (
                <button
                  key={d}
                  onClick={() => setDept(d)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    dept === d
                      ? 'bg-zinc-900 text-white border-zinc-900'
                      : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-100'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((job) => (
              <div
                key={job.id}
                className="rounded-2xl bg-white border border-zinc-200 p-6 flex flex-col justify-between space-y-4 hover:border-zinc-400 transition"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-700 text-[11px] font-mono-tech font-medium">
                      {job.department}
                    </span>
                    {job.vacancies && (
                      <span className="px-2.5 py-0.5 rounded-md bg-zinc-900 text-white text-[11px] font-mono-tech font-medium">
                        Vacancies: {job.vacancies}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-zinc-950">{job.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{job.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-zinc-600">
                    <div className="flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                      <span>{job.qualification}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                      <span>Exp: {job.experience}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#a8161e] shrink-0" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                      <span>Ref. Date: {job.lastDate}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-100 flex items-center justify-between">
                  <span className="text-[11px] text-zinc-400 font-mono-tech">HR &amp; Recruitment Desk</span>
                  <button
                    onClick={() =>
                      openEnquiry({
                        productName: `Job Application: ${job.title}`,
                        division: 'Careers',
                        specSummary: `Location: ${job.location} | Qualification: ${job.qualification} | Experience: ${job.experience}`,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white text-xs font-semibold transition cursor-pointer"
                  >
                    <span>Apply / Submit Bio-Data</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
