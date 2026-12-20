import { useState, FormEvent } from 'react';
import { MapPin, Phone, Mail, Printer, Send, CheckCircle2 } from 'lucide-react';
import { LOCATIONS, DEPARTMENT_CONTACTS } from '../data/site';
import { SmartImage } from '../components/SmartImage';
import { PageHeader } from '../components/PageHeader';

export function ContactPage() {
  const [selectedMap, setSelectedMap] = useState(LOCATIONS[0].id);
  const [sent, setSent] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    division: 'Foundry Division',
    message: '',
  });

  const activeLoc = LOCATIONS.find((l) => l.id === selectedMap) || LOCATIONS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Kolhapur & Mumbai Offices"
        breadcrumb="Contact"
        title="Contact Ghatge Patil Industries Ltd."
        description="Connect directly with our Plant I & II manufacturing hubs, Mumbai Regional Office, or division-specific marketing and procurement desks."
      />

      {/* Plant Locations */}
      <section className="py-16 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {LOCATIONS.map((loc) => (
              <div
                key={loc.id}
                className={`rounded-2xl bg-white border overflow-hidden flex flex-col justify-between transition ${
                  selectedMap === loc.id ? 'border-zinc-900 shadow-md' : 'border-zinc-200'
                }`}
              >
                {loc.image ? (
                  <div className="h-44 bg-zinc-100 border-b border-zinc-100">
                    <SmartImage src={loc.image} alt={loc.name} className="w-full h-full" />
                  </div>
                ) : (
                  <div className="h-44 bg-zinc-100 border-b border-zinc-200 p-6 flex flex-col justify-end">
                    <span className="text-xs font-mono-tech uppercase text-[#a8161e] font-semibold">
                      Commercial Office
                    </span>
                    <div className="text-xl font-bold text-zinc-950 mt-1">Mumbai Regional Hub</div>
                  </div>
                )}

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="inline-block px-2.5 py-0.5 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-700 text-[11px] font-mono-tech font-medium">
                      {loc.badge}
                    </span>
                    <h2 className="text-lg font-bold text-zinc-950">{loc.name}</h2>
                    <div className="space-y-2 text-xs text-zinc-600">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-[#a8161e] shrink-0 mt-0.5" />
                        <span>{loc.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
                        <a href={`tel:${loc.phone}`} className="font-mono-tech hover:text-zinc-950">
                          {loc.phone}
                        </a>
                      </div>
                      {loc.fax && (
                        <div className="flex items-center gap-2">
                          <Printer className="w-4 h-4 text-zinc-400 shrink-0" />
                          <span className="font-mono-tech">Fax: {loc.fax}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
                        <a href={`mailto:${loc.email}`} className="hover:text-[#a8161e] font-medium">
                          {loc.email}
                        </a>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedMap(loc.id)}
                    className={`w-full py-2.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      selectedMap === loc.id
                        ? 'bg-zinc-900 text-white'
                        : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-800'
                    }`}
                  >
                    {selectedMap === loc.id ? 'Viewing on Map Below' : 'Show on Interactive Map'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Map Embed */}
          <div className="rounded-2xl overflow-hidden border border-zinc-200 bg-white">
            <div className="px-5 py-3 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between text-xs">
              <span className="font-semibold text-zinc-900">Map View: {activeLoc.name}</span>
              <span className="text-zinc-500">{activeLoc.address}</span>
            </div>
            <iframe
              title={activeLoc.name}
              src={activeLoc.mapQuery}
              className="w-full h-80 border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Department Tables & Contact Form */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-zinc-950 mb-4">Marketing Department Directory</h2>
              <div className="rounded-2xl border border-zinc-200 overflow-hidden">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-500">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Division</th>
                      <th className="px-4 py-3 font-semibold">Email</th>
                      <th className="px-4 py-3 font-semibold">Phone / Mobile</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {DEPARTMENT_CONTACTS.marketing.map((m) => (
                      <tr key={m.division}>
                        <td className="px-4 py-3 font-bold text-zinc-900">{m.division}</td>
                        <td className="px-4 py-3 space-y-0.5">
                          {m.emails.map((em) => (
                            <a key={em} href={`mailto:${em}`} className="block text-[#a8161e] hover:underline">
                              {em}
                            </a>
                          ))}
                        </td>
                        <td className="px-4 py-3 font-mono-tech text-zinc-700">
                          <div>{m.landline}</div>
                          {m.mobile && <div className="text-xs text-zinc-500">{m.mobile}</div>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-zinc-950 mb-4">Purchase Department Directory</h2>
              <div className="rounded-2xl border border-zinc-200 overflow-hidden">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-500">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Department</th>
                      <th className="px-4 py-3 font-semibold">Email</th>
                      <th className="px-4 py-3 font-semibold">Landline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {DEPARTMENT_CONTACTS.purchase.map((p) => (
                      <tr key={p.department}>
                        <td className="px-4 py-3 font-bold text-zinc-900">{p.department}</td>
                        <td className="px-4 py-3 space-y-0.5">
                          {p.emails.map((em) => (
                            <a key={em} href={`mailto:${em}`} className="block text-[#a8161e] hover:underline">
                              {em}
                            </a>
                          ))}
                        </td>
                        <td className="px-4 py-3 font-mono-tech text-zinc-700">{p.landline}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-zinc-950 mb-1">Send a Direct Message</h2>
              <p className="text-xs text-zinc-500 mb-6">
                Route your inquiry directly to the appropriate GPI engineering or commercial team.
              </p>

              {sent ? (
                <div className="rounded-xl bg-white border border-zinc-200 p-6 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
                  <h3 className="text-lg font-bold text-zinc-950">Message Ready for {formState.division}</h3>
                  <p className="text-xs text-zinc-600">
                    Thank you, {formState.name}. Click below to dispatch directly via your email client or reach us on
                    +91-231-2608000.
                  </p>
                  <div className="flex justify-center gap-3 pt-2">
                    <a
                      href={`mailto:corporate@gpi.co.in?subject=${encodeURIComponent(
                        `GPI Contact: ${formState.division}`
                      )}&body=${encodeURIComponent(
                        `Name: ${formState.name}\nEmail: ${formState.email}\nPhone: ${formState.phone}\nDivision: ${formState.division}\n\n${formState.message}`
                      )}`}
                      className="px-4 py-2 rounded-lg bg-zinc-900 text-white text-xs font-semibold"
                    >
                      Send via Email Client
                    </a>
                    <button
                      onClick={() => setSent(false)}
                      className="px-4 py-2 rounded-lg border border-zinc-300 text-xs font-semibold text-zinc-700"
                    >
                      Reset Form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">Full Name *</label>
                    <input
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-zinc-900"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1">Email *</label>
                      <input
                        required
                        type="email"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-zinc-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1">Phone *</label>
                      <input
                        required
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-zinc-900"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">Department / Division</label>
                    <select
                      value={formState.division}
                      onChange={(e) => setFormState({ ...formState, division: e.target.value })}
                      className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-zinc-900"
                    >
                      <option>Foundry Division</option>
                      <option>Oil &amp; Gas Division</option>
                      <option>Marine &amp; Power Transmission</option>
                      <option>Purchase &amp; Maintenance</option>
                      <option>Investor / Secretarial Desk</option>
                      <option>Corporate / General</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">Message / Requirement *</label>
                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-zinc-900"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white text-sm font-semibold transition cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
