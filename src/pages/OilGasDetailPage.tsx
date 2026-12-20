import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, FileDown, Send } from 'lucide-react';
import { OIL_GAS_PRODUCTS } from '../data/oilAndGas';
import { SmartImage } from '../components/SmartImage';
import { useEnquiry } from '../components/EnquiryContext';

export function OilGasDetailPage() {
  const { slug } = useParams();
  const product = OIL_GAS_PRODUCTS.find((p) => p.slug === slug);
  const { openEnquiry } = useEnquiry();

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-zinc-950">Product Not Found</h1>
        <Link to="/oil-and-gas" className="inline-flex items-center gap-2 text-[#a8161e] font-semibold text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Oil &amp; Gas Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-zinc-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          to="/oil-and-gas"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-600 hover:text-[#a8161e] transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Oil &amp; Gas Products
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
                    <SmartImage src={img} alt={`${product.title} view ${i + 2}`} className="w-full h-full" contain />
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

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200">
                <div className="text-xs text-zinc-500">Size Range</div>
                <div className="font-mono-tech text-sm font-bold text-zinc-900 mt-0.5">{product.sizeRange}</div>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200">
                <div className="text-xs text-zinc-500">Pressure Rating</div>
                <div className="font-mono-tech text-sm font-bold text-[#a8161e] mt-0.5">{product.pressureRange}</div>
              </div>
              {product.tempRange && (
                <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200">
                  <div className="text-xs text-zinc-500">Temperature</div>
                  <div className="font-mono-tech text-sm font-bold text-zinc-900 mt-0.5">{product.tempRange}</div>
                </div>
              )}
            </div>

            {product.operations && (
              <div className="text-sm text-zinc-700">
                <strong className="text-zinc-950">Actuation / Operations:</strong> {product.operations}
              </div>
            )}

            <div>
              <h3 className="text-xs font-mono-tech uppercase tracking-wider text-zinc-500 font-semibold mb-2">
                Compliance Standards
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.standards.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-800 text-xs font-medium"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() =>
                  openEnquiry({
                    productName: product.title,
                    division: 'Oil & Gas',
                    specSummary: `Size: ${product.sizeRange} | Pressure: ${product.pressureRange}`,
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-zinc-900 hover:bg-[#a8161e] text-white text-sm font-semibold transition cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Request Technical Quote
              </button>
              {product.pdfs.map((pdf) => (
                <a
                  key={pdf.url}
                  href={pdf.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-800 text-sm font-semibold transition"
                >
                  <FileDown className="w-4 h-4 text-[#a8161e]" />
                  {pdf.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Actuator Spec Table */}
        {product.specTable && product.specTableHeaders && (
          <div className="rounded-2xl bg-white border border-zinc-200 overflow-hidden">
            <div className="px-6 py-4 bg-zinc-50 border-b border-zinc-200 text-zinc-950 font-bold text-base">
              Model Sizing Matrix
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-zinc-50/50 border-b border-zinc-200 text-zinc-500">
                  <tr>
                    {product.specTableHeaders.map((h) => (
                      <th key={h} className="px-6 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {product.specTable.map((row, idx) => (
                    <tr key={`${row.model}-${idx}`}>
                      <td className="px-6 py-3 font-mono-tech font-bold text-zinc-950">{row.model}</td>
                      <td className="px-6 py-3 font-mono-tech text-zinc-700">{row.col2}</td>
                      <td className="px-6 py-3 font-mono-tech text-zinc-700">{row.col3}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border border-zinc-200 p-6 space-y-3">
            <h2 className="text-lg font-bold text-zinc-950">Engineering Features</h2>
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
            <h2 className="text-lg font-bold text-zinc-950">Target Applications</h2>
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
