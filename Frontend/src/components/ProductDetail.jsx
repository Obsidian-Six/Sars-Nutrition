import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, Beaker, ArrowLeft, Microscope, Binary, 
  CheckCircle2, Zap, FlaskConical, Globe, Info 
} from 'lucide-react';
import PRODUCT_DATA from './ProductsData';

const normalizeToSlug = (name) => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-') 
    .replace(/(^-|-$)+/g, ''); 
};

const getProductBySlug = (slug) => {
  for (const category in PRODUCT_DATA) {
    const found = PRODUCT_DATA[category].find(
      (p) => normalizeToSlug(p.name) === slug
    );
    if (found) return found;
  }
  return null;
};

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const product = useMemo(() => getProductBySlug(productId), [productId]);

  if (!product) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-white font-sans">
        <h2 className="text-3xl font-bold text-green-900 uppercase tracking-tight">Analysis Not Found</h2>
        <button onClick={() => navigate('/products')} className="mt-6 flex items-center gap-2 text-emerald-600 font-semibold uppercase text-[10px] tracking-[0.3em] hover:text-green-900 transition-colors">
          <ArrowLeft size={14} /> Return to Laboratory
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen font-sans selection:bg-emerald-500/20 pt-20 pb-20 overflow-x-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-stone-50 blur-[100px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <nav className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 text-stone-400 hover:text-green-900 transition-all font-semibold uppercase text-[10px] tracking-[0.3em]"
          >
            <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" />
            Back to Analysis
          </button>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* LEFT: Technical Dossier */}
          <div className="lg:col-span-7">
            <header className="mb-10">
              <div className="flex items-center gap-3 text-green-800 font-bold text-[9px] uppercase tracking-[0.4em] mb-6">
                <span className="w-8 h-[1px] bg-green-800"></span>
                Grade: SARS Certified
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-green-950 mb-6 tracking-tight leading-none uppercase">
                {product.name}
              </h1>
              <div className="relative pl-6 border-l-[1px] border-stone-200 py-1">
                <p className="text-lg md:text-xl font-medium text-stone-500 leading-snug italic">
                  "{product.tagline}"
                </p>
              </div>
            </header>

            <div className="space-y-12">
              {/* DESCRIPTION */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <Microscope size={16} className="text-green-700" />
                  <h2 className="text-[10px] font-bold text-green-900 uppercase tracking-[0.2em]">Nutritional Mechanism</h2>
                </div>
                <p className="text-base text-stone-600 leading-relaxed">
                  {product.desc}
                </p>
              </section>

              {/* BENEFITS LIST */}
              <section className="bg-stone-50 p-8 border-l-2 border-green-800 rounded-sm">
                <div className="flex items-center gap-2 mb-6">
                  <Zap size={16} className="text-green-700" />
                  <h2 className="text-[10px] font-bold text-green-900 uppercase tracking-[0.2em]">Key Advantages</h2>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {(product.benefits || []).map((benefit, index) => (
                    <div key={index} className="flex gap-3">
                      <CheckCircle2 size={14} className="text-emerald-600 mt-1 shrink-0" />
                      <p className="text-stone-600 text-sm leading-relaxed">{benefit}</p>
                    </div>
                  ))}
                  {(!product.benefits || product.benefits.length === 0) && (
                    <p className="text-stone-500 text-sm">No specific benefits listed for this product.</p>
                  )}
                </div>
              </section>

              {/* DATA GRID */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-8 bg-stone-50 border border-stone-100 rounded-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <FlaskConical size={16} className="text-green-700" />
                    <h3 className="font-bold text-green-900 text-[9px] uppercase tracking-[0.2em]">Application Matrix</h3>
                  </div>
                  <ul className="space-y-2">
                    {(product.applications || []).map((app, idx) => (
                      <li key={idx} className="text-stone-500 text-[11px] font-bold uppercase tracking-wider flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-green-800 rounded-full"></span>
                        {app}
                      </li>
                    ))}
                    {(!product.applications || product.applications.length === 0) && (
                      <li className="text-stone-400 text-[11px]">No application data available.</li>
                    )}
                  </ul>
                </div>

                <div className="p-8 bg-green-900 text-white rounded-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <ShieldCheck size={16} className="text-emerald-400" />
                    <h3 className="font-bold text-[9px] uppercase tracking-[0.2em]">Quality Protocol</h3>
                  </div>
                  <p className="text-emerald-50/70 text-[11px] leading-relaxed font-semibold uppercase">
                    {product.technical_context || 'No technical context provided.'}
                  </p>
                </div>
              </div>

              {/* ADDITIONAL INFO FOOTER */}
              {product.additional_info && (
                <section className="border-t border-stone-100 pt-8">
                  <div className="flex gap-4 items-start">
                    <Info size={18} className="text-stone-300 mt-1 shrink-0" />
                    <p className="text-sm text-stone-400 italic leading-relaxed">
                      {product.additional_info}
                    </p>
                  </div>
                </section>
              )}
            </div>
          </div>

          {/* RIGHT: Visual Reference */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="relative aspect-[4/5] bg-stone-50 border border-stone-200 flex items-center justify-center p-12 group overflow-hidden">
                <div className="absolute top-6 right-6 text-stone-200/50 group-hover:text-green-100 transition-colors">
                  <Binary size={60} />
                </div>

                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain mix-blend-multiply transition-transform duration-1000 group-hover:scale-105"
                  />
                ) : (
                  <div className="font-bold text-stone-200 text-3xl uppercase tracking-tighter rotate-12 select-none">
                    Specimen
                  </div>
                )}

                <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-stone-300" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-stone-300" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;