import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  actions?: ReactNode;
  badgeImage?: string;
  badgeAlt?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumb,
  actions,
  badgeImage,
  badgeAlt,
}: PageHeaderProps) {
  return (
    <section className="bg-zinc-50 border-b border-zinc-200 blueprint-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex items-center gap-1.5 text-xs text-zinc-500 mb-6">
          <Link to="/" className="hover:text-zinc-900 transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
          <span className="text-zinc-900 font-medium">{breadcrumb}</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-3">
            {badgeImage && (
              <div className="inline-block bg-white border border-zinc-200 px-3 py-1.5 rounded-lg mb-1">
                <img src={badgeImage} alt={badgeAlt || eyebrow} className="h-6 w-auto object-contain" />
              </div>
            )}
            <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-widest text-[#a8161e] font-semibold">
              <span className="w-4 h-[1.5px] bg-[#a8161e]" />
              <span>{eyebrow}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-zinc-950 leading-[1.12]">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-2xl">{description}</p>
          </div>
          {actions && <div className="flex flex-wrap gap-3 shrink-0">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
