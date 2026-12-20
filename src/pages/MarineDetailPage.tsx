import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, FileDown, Send } from 'lucide-react';
import { MARINE_PRODUCTS } from '../data/marineAndTransmissions';
import { SmartImage } from '../components/SmartImage';
import { useEnquiry } from '../components/EnquiryContext';

export function MarineDetailPage() {
  const { slug } = useParams();
  const product = MARINE_PRODUCTS.find((p) => p.slug === slug);
  const { openEnquiry } = useEnquiry();

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-zinc-950">Marine Product Not Found</h1>
        <Link to="/marine" className="inline-flex items-center gap-2 text-[#a8161e] font-semibold text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Marine Lineup
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-zinc-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          to="/marine"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-600 hover:text-[#a8161e] transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Marine Products
        </Link>

        <div className="rounded-2xl bg-white border border-zinc-200 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="h-72 sm:h-80 rounded-xl bg-zinc-50 border border-zinc-200 p-4">
              <SmartImage src={product.images[0]} alt={product.title} className="w-full h-full" contain />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-3 gap-2.5">
                {product.images.slice(1).map((img, i) => (
                  <div key={img} className="h-24 rounded-xl bg-zinc-50 border border-zinc-200 p-2">
                    <SmartImage src={img} alt={`${product.title} ${i + 2}`} className="w-full h-full" contain />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-mono-tech font-medium">
                {product.category}
              </span>
              <h1 className="text-2xl sm:text-4xl font-bold text-zinc-950 mt-2">{product.title}</h1>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200">
                <div className="text-xs text-zinc-500">Power Rating</div>
                <div className="font-mono-tech text-sm font-bold text-[#a8161e] mt-0.5">{product.power}</div>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200">
                <div className="text-xs text-zinc-500">Torque Capacity</div>
                <div className="font-mono-tech text-sm font-bold text-zinc-900 mt-0.5">{product.torque}</div>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200">
                <div className="text-xs text-zinc-500">Max Speed</div>
                <div className="font-mono-tech text-sm font-bold text-zinc-900 mt-0.5">{product.maxSpeed}</div>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200">
                <div className="text-xs text-zinc-500">Reduction Ratios</div>
                <div className="font-mono-tech text-sm font-bold text-zinc-900 mt-0.5">{product.ratios}</div>
              </div>
              {product.weight && (
                <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200">
                  <div className="text-xs text-zinc-500">Dry Weight</div>
                  <div className="font-mono-tech text-sm font-bold text-zinc-900 mt-0.5">{product.weight}</div>
                </div>
              )}
              {product.mountings && (
                <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200">
                  <div className="text-xs text-zinc-500">SAE Mountings</div>
                  <div className="font-mono-tech text-sm font-bold text-zinc-900 mt-0.5">{product.mountings}</div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() =>
                  openEnquiry({
                    productName: product.title,
                    division: 'Marine',
                    specSummary: `Power: ${product.power} | Torque: ${product.torque} | Ratios: ${product.ratios}`,
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white text-sm font-semibold transition cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Enquire for Vessel Fitment
              </button>
              {product.pdf && (
                <a
                  href={product.pdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-800 text-sm font-semibold transition"
                >
                  <FileDown className="w-4 h-4 text-[#a8161e]" />
                  Download Technical Catalogue
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border border-zinc-200 p-6 space-y-3">
            <h2 className="text-lg font-bold text-zinc-950">Salient Features</h2>
            <ul className="space-y-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-zinc-700">
                  <CheckCircle2 className="w-4 h-4 text-[#a8161e] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-white border border-zinc-200 p-6 space-y-3">
            <h2 className="text-lg font-bold text-zinc-950">Vessel Applications</h2>
            <ul className="space-y-2">
              {product.applications.map((a) => (
                <li key={a} className="flex items-start gap-2 text-sm text-zinc-700">
                  <CheckCircle2 className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
