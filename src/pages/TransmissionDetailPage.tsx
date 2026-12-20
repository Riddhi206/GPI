import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, FileDown, Send } from 'lucide-react';
import { TRANSMISSION_PRODUCTS } from '../data/marineAndTransmissions';
import { SmartImage } from '../components/SmartImage';
import { useEnquiry } from '../components/EnquiryContext';

export function TransmissionDetailPage() {
  const { slug } = useParams();
  const product = TRANSMISSION_PRODUCTS.find((p) => p.slug.toLowerCase() === (slug || '').toLowerCase());
  const { openEnquiry } = useEnquiry();

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-zinc-950">Transmission Product Not Found</h1>
        <Link to="/transmissions" className="inline-flex items-center gap-2 text-[#a8161e] font-semibold text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Transmissions
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-zinc-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          to="/transmissions"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-600 hover:text-[#a8161e] transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Transmissions Catalog
        </Link>

        <div className="rounded-2xl bg-white border border-zinc-200 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="h-72 sm:h-80 rounded-xl bg-zinc-50 border border-zinc-200 p-4">
              <SmartImage src={product.images[0]} alt={product.title} className="w-full h-full" contain />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-2 gap-3">
                {product.images.slice(1).map((img, i) => (
                  <div key={img} className="h-28 rounded-xl bg-zinc-50 border border-zinc-200 p-2">
                    <SmartImage src={img} alt={`${product.title} ${i + 2}`} className="w-full h-full" contain />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-mono-tech font-medium">
                {product.sector}
              </span>
              <h1 className="text-2xl sm:text-4xl font-bold text-zinc-950 mt-2">{product.title}</h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200">
                <div className="text-xs text-zinc-500">Model</div>
                <div className="font-mono-tech text-sm font-bold text-zinc-900 mt-0.5">{product.model}</div>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200">
                <div className="text-xs text-zinc-500">Power / Capacity</div>
                <div className="font-mono-tech text-sm font-bold text-[#a8161e] mt-0.5">{product.capacity}</div>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200">
                <div className="text-xs text-zinc-500">Torque / Rating</div>
                <div className="font-mono-tech text-sm font-bold text-zinc-900 mt-0.5">{product.torqueRating}</div>
              </div>
            </div>

            {product.extraSpec && (
              <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-mono-tech text-zinc-700">
                {product.extraSpec}
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() =>
                  openEnquiry({
                    productName: product.title,
                    division: 'Transmissions',
                    specSummary: `Model: ${product.model} | Capacity: ${product.capacity} | Torque: ${product.torqueRating}`,
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white text-sm font-semibold transition cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Request Transmission Quote
              </button>
              {product.pdf && (
                <a
                  href={product.pdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-800 text-sm font-semibold transition"
                >
                  <FileDown className="w-4 h-4 text-[#a8161e]" />
                  Download Product Catalogue PDF
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Full Specification Table */}
        {product.detailTable && (
          <div className="rounded-2xl bg-white border border-zinc-200 overflow-hidden">
            <div className="px-6 py-4 bg-zinc-50 border-b border-zinc-200 text-zinc-950 font-bold text-base">
              Engineering Specification Table
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-zinc-50/50 border-b border-zinc-200 text-zinc-500">
                  <tr>
                    {product.detailTable.headers.map((h) => (
                      <th key={h} className="px-6 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {product.detailTable.rows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50">
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className={`px-6 py-3 ${ci === 0 ? 'font-mono-tech font-bold text-zinc-950' : 'text-zinc-700'}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border border-zinc-200 p-6 space-y-3">
            <h2 className="text-lg font-bold text-zinc-950">Key Features</h2>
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
            <h2 className="text-lg font-bold text-zinc-950">Industrial &amp; OEM Applications</h2>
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
