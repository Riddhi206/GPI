import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight, Cookie } from 'lucide-react';
import { SITE_META, LOCATIONS } from '../data/site';
import { SmartImage } from './SmartImage';

export function Footer() {
  const [cookieDismissed, setCookieDismissed] = useState(() => {
    try {
      return localStorage.getItem('gpi_cookie_ok') === '1';
    } catch {
      return false;
    }
  });

  const acceptCookies = () => {
    try {
      localStorage.setItem('gpi_cookie_ok', '1');
    } catch {
      // ignore storage errors
    }
    setCookieDismissed(true);
  };

  return (
    <>
      <footer className="bg-zinc-50 text-zinc-600 border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand & Overview */}
            <div className="lg:col-span-4 space-y-4">
              <div className="inline-block">
                <SmartImage src={SITE_META.logo} alt={SITE_META.companyName} className="h-9 w-auto" contain />
              </div>
              <p className="text-sm text-zinc-500 leading-relaxed">
                {SITE_META.companyName} ({SITE_META.legalShort}) — Precision Gray Iron &amp; SG Iron castings, API 6A &amp;
                6D Oil &amp; Gas valves, Marine gearboxes, and heavy-duty Power Transmissions engineered since 1960.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={SITE_META.social.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-zinc-200 hover:border-zinc-400 text-xs font-medium text-zinc-700 transition"
                >
                  Facebook <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
                </a>
                <a
                  href={SITE_META.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-zinc-200 hover:border-zinc-400 text-xs font-medium text-zinc-700 transition"
                >
                  Instagram <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
                </a>
              </div>
            </div>

            {/* Divisions */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-mono-tech uppercase tracking-wider text-zinc-900 font-semibold">Divisions</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/foundry" className="hover:text-zinc-950 transition">Foundry (10,000 MT/Mo)</Link></li>
                <li><Link to="/oil-and-gas" className="hover:text-zinc-950 transition">Oil &amp; Gas Valves</Link></li>
                <li><Link to="/marine" className="hover:text-zinc-950 transition">Marine Gearboxes</Link></li>
                <li><Link to="/transmissions" className="hover:text-zinc-950 transition">Transmissions</Link></li>
                <li><Link to="/about#certificates" className="hover:text-zinc-950 transition">Certifications</Link></li>
              </ul>
            </div>

            {/* Company & Governance */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-mono-tech uppercase tracking-wider text-zinc-900 font-semibold">
                Company &amp; Governance
              </h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/about" className="hover:text-zinc-950 transition">About GPIL &amp; History</Link></li>
                <li><Link to="/sustainability" className="hover:text-zinc-950 transition">Sustainability &amp; Green Energy</Link></li>
                <li><Link to="/sustainability#hse" className="hover:text-zinc-950 transition">Health, Safety &amp; Environment</Link></li>
                <li><Link to="/csr" className="hover:text-zinc-950 transition">CSR Programs</Link></li>
                <li><Link to="/investors" className="hover:text-zinc-950 transition">Investor Relationships</Link></li>
                <li><Link to="/investors#code-of-conduct" className="hover:text-zinc-950 transition">Code of Conduct</Link></li>
                <li><Link to="/careers" className="hover:text-zinc-950 transition">Careers &amp; Internships</Link></li>
              </ul>
            </div>

            {/* Headquarters */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-mono-tech uppercase tracking-wider text-zinc-900 font-semibold">Headquarters</h4>
              <div className="space-y-2.5 text-sm text-zinc-500">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#a8161e] shrink-0 mt-0.5" />
                  <span>{LOCATIONS[0].address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
                  <a href="tel:+912312608000" className="hover:text-zinc-950 font-mono-tech">
                    +91-231-2608000
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
                  <a href="mailto:corporate@gpi.co.in" className="hover:text-zinc-950">
                    corporate@gpi.co.in
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <p>{SITE_META.copyright}</p>
            <div className="flex items-center gap-5">
              <Link to="/legal#privacy" className="hover:text-zinc-900 transition">
                Privacy Policy
              </Link>
              <Link to="/legal#terms" className="hover:text-zinc-900 transition">
                Terms &amp; Conditions
              </Link>
              <Link to="/sitemap" className="hover:text-zinc-900 transition">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {!cookieDismissed && (
        <div className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-40 rounded-xl bg-white/95 backdrop-blur-md text-zinc-700 p-3.5 shadow-lg border border-zinc-200 flex items-center gap-3">
          <Cookie className="w-4 h-4 text-zinc-400 shrink-0" />
          <div className="text-xs text-zinc-600 leading-relaxed flex-1">
            This website uses cookies for a reliable experience. Read our{' '}
            <Link to="/legal#privacy" className="text-zinc-950 underline hover:text-[#a8161e]">
              Privacy Policy
            </Link>
            .
          </div>
          <button
            onClick={acceptCookies}
            className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white text-xs font-semibold shrink-0 cursor-pointer transition"
          >
            Ok
          </button>
        </div>
      )}
    </>
  );
}
