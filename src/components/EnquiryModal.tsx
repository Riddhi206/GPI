import { useState, useEffect, FormEvent } from 'react';
import { X, CheckCircle2, Send, Mail, Phone } from 'lucide-react';
import { useEnquiry } from './EnquiryContext';

const DIVISION_EMAIL_MAP: Record<string, string> = {
  Foundry: 'fdy.mkt@gpi.co.in',
  'Oil & Gas': 'marketing@gpi.co.in',
  Marine: 'marine@gpi.co.in',
  Transmissions: 'gppowertrain@gpi.co.in',
  General: 'corporate@gpi.co.in',
  Careers: 'corporate@gpi.co.in',
};

export function EnquiryModal() {
  const { target, closeEnquiry } = useEnquiry();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [company, setCompany] = useState('');
  const [spec, setSpec] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (target) {
      setSpec(target.specSummary || '');
      setSubmitted(false);
    }
  }, [target]);

  if (!target) return null;

  const divisionEmail = DIVISION_EMAIL_MAP[target.division] || 'corporate@gpi.co.in';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/40 backdrop-blur-xs p-4">
      <div className="relative w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-zinc-200 overflow-hidden">
        <div className="bg-zinc-50 border-b border-zinc-200 px-6 py-4 flex items-center justify-between">
          <div>
            <span className="inline-block text-[11px] font-mono-tech uppercase tracking-wider text-[#a8161e] font-semibold">
              {target.division} • Direct Enquiry
            </span>
            <h3 className="text-lg font-bold text-zinc-950 leading-tight mt-0.5">{target.productName}</h3>
          </div>
          <button
            onClick={closeEnquiry}
            className="p-2 rounded-lg text-zinc-400 hover:text-zinc-900 hover:bg-zinc-200/60 transition"
            aria-label="Close enquiry modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-zinc-100 text-zinc-900 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-7 h-7 text-emerald-700" />
            </div>
            <h4 className="text-xl font-bold text-zinc-950">Enquiry Prepared for {target.division}</h4>
            <p className="text-sm text-zinc-600 mt-2 max-w-md mx-auto">
              Thank you, <span className="font-semibold text-zinc-900">{firstName}</span>. Your technical request for{' '}
              <span className="font-semibold text-zinc-900">{target.productName}</span> is ready to dispatch to our{' '}
              {target.division} desk.
            </p>
            <div className="mt-5 p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-left text-xs text-zinc-600 space-y-1.5">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#a8161e]" />
                <span>
                  Department Email: <strong className="text-zinc-900">{divisionEmail}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-zinc-500" />
                <span>
                  Board Line: <strong className="text-zinc-900">+91-231-2608000</strong>
                </span>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 justify-center">
              <a
                href={`mailto:${divisionEmail}?subject=${encodeURIComponent(
                  `GPI Enquiry: ${target.productName} (${target.division})`
                )}&body=${encodeURIComponent(
                  `Name: ${firstName} ${lastName}\nCompany: ${company}\nEmail: ${email}\nMobile: ${mobile}\nProduct/Role: ${target.productName}\nSpecification/Notes:\n${spec}`
                )}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white text-sm font-semibold transition"
              >
                <Mail className="w-4 h-4" />
                Open in Email Client
              </a>
              <button
                onClick={closeEnquiry}
                className="px-5 py-2.5 rounded-lg border border-zinc-300 text-zinc-700 text-sm font-semibold hover:bg-zinc-50 transition"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">First Name *</label>
                <input
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Enter first name"
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:border-zinc-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">Last Name *</label>
                <input
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Enter last name"
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:border-zinc-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">Work Email *</label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:border-zinc-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">Mobile / Phone *</label>
                <input
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+91 98..."
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:border-zinc-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">Company / Organization</label>
              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="OEM / EPC / Vessel Owner / Applicant"
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:border-zinc-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">
                Technical Specifications / Quantity / Application Notes
              </label>
              <textarea
                rows={3}
                value={spec}
                onChange={(e) => setSpec(e.target.value)}
                placeholder="Share bore size, pressure class, alloy grade, ratio, or application requirements..."
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:border-zinc-900"
              />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-zinc-100">
              <span className="text-xs text-zinc-500">
                Routed to <strong className="text-zinc-800">{divisionEmail}</strong>
              </span>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white text-sm font-semibold transition cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Submit Enquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
