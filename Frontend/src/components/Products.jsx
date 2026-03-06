import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PRODUCT_DATA from './ProductsData';
import {
  Beaker, Pill, Activity, Layers,
  ChevronRight, ArrowLeft, CheckCircle2, ShieldCheck,
  FlaskConical, Binary, Microscope, Dna, Mail, Zap
} from "lucide-react";



const ProductDetailView = ({ product, onBack, activeCategory }) => (
  <div className="animate-in fade-in slide-in-from-right-6 duration-700 font-['Montserrat'] selection:bg-red-500/20">
    {/* High-Precision Navigation */}
      <nav className="flex items-center gap-4 mb-12">
      <button 
        onClick={onBack} 
        className="flex items-center text-slate-400 font-bold hover:text-red-600 transition-all text-[10px] uppercase tracking-[0.2em] group"
      >
        <ArrowLeft size={14} className="mr-2 group-hover:-translate-x-1 transition-transform" />
        Product Index
      </button>
      <span className="text-slate-200 text-xs">/</span>
      <span className="text-slate-400 font-black text-[10px] uppercase tracking-[0.2em]">{activeCategory}</span>
    </nav>

    <div className="grid grid-cols-1 xl:grid-cols-12 gap-16">
      {/* Left Column: Scientific Analysis */}
      <div className="xl:col-span-7">
        <header className="mb-10">
          <div className="flex items-center gap-3 text-red-600 font-black tracking-[0.3em] text-[10px] uppercase mb-6">
            <ShieldCheck size={16} /> Bioactive Compound Dossier
          </div>
          <h1 className="text-6xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tighter uppercase leading-[0.85]">
            {product.name}
          </h1>
            <p className="text-2xl font-medium text-slate-700 leading-tight kemin-tracking border-l-4 border-red-600 pl-6">
            "We operate at the cellular level to unlock the genetic potential of livestock."
          </p>
        </header>

        <div className="space-y-12 mt-12">
          <section className="bg-white border border-slate-100 p-10 rounded-[2.5rem] shadow-sm">
            <h3 className="text-[11px] font-bold text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-3">
              <Microscope size={20} className="text-red-600" /> Nutritional Mechanism
            </h3>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              {product.desc}
            </p>
          </section>

          

          <section className="bg-slate-900 p-10 rounded-[2.5rem] text-white">
            <h3 className="text-[11px] font-bold text-red-500 uppercase tracking-widest mb-6 flex items-center gap-3">
              <Dna size={20} /> Clinical Context
            </h3>
            <p className="text-slate-300 font-medium text-xs uppercase leading-relaxed tracking-widest opacity-80">
              {product.technical_context}
            </p>
          </section>
        </div>
      </div>

      {/* Right Column: Physical Specimen & Action */}
      <div className="xl:col-span-5">
        <div className="sticky top-8 space-y-8">
          <div className="aspect-square bg-white rounded-[3rem] border border-slate-100 flex items-center justify-center p-16 shadow-2xl shadow-slate-200/50 relative overflow-hidden group">
            {/* Corner UI Framing */}
            <div className="absolute top-12 right-12 w-8 h-8 border-t-2 border-r-2 border-slate-100" />
            <div className="absolute bottom-12 left-12 w-8 h-8 border-b-2 border-l-2 border-slate-100" />
            
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-contain filter drop-shadow-2xl group-hover:scale-110 transition-transform duration-1000" 
            />
            
            <div className="absolute bottom-10 right-10 opacity-10">
              <Binary size={60} className="text-slate-900" />
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
);

const ProductsPage = () => {
  const [activeCategory, setActiveCategory] = useState("Amino Acids");
  const navigate = useNavigate();

  const icons = {
    "Amino Acids": <Layers size={18} />,
    "Vitamins": <Activity size={18} />,
    "Antibiotics / Anti-Cocci": <Pill size={18} />,
    "Other Additives": <Beaker size={18} />,
  };

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
  };

  const normalizeToSlug = (name) =>
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/(^-|-$)+/g, '');

  return (
    <div className="bg-white min-h-screen font-sans selection:bg-emerald-500/20">
      <div className="max-w-400 mx-auto px-6 py-12">

        {/* Main Layout Grid */}
        <div className="flex flex-col lg:flex-row gap-12 items-start">

          {/* SIDEBAR: Always Open "Megamenu" */}
          <aside className="lg:w-80 w-full sticky top-12">
            <header className="mb-12">
              <div className="flex items-center gap-2 mb-2">
                <span className="h-[1.5px] w-6 bg-emerald-500"></span>
                <span className="text-emerald-600 font-semibold text-[9px] uppercase tracking-[0.4em]">SARS Nutrition</span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 tracking-tighter uppercase leading-none">
                Animal <br />
                <span className="text-emerald-500 font-semibold">Science.</span>
              </h1>
            </header>

            <div className="space-y-2 bg-slate-50/50 p-3 rounded-[2.5rem] border border-slate-100">
              <h2 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] px-5 py-3">Laboratory Index</h2>
              {Object.keys(PRODUCT_DATA).map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`w-full flex items-center justify-between p-5 rounded-2xl text-[10px] font-semibold uppercase tracking-widest transition-all duration-300 ${activeCategory === cat
                      ? "bg-slate-900 text-white shadow-2xl shadow-slate-200 translate-x-2"
                      : "text-slate-400 hover:bg-white hover:text-emerald-600"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={activeCategory === cat ? "text-emerald-400" : ""}>{icons[cat]}</span>
                    {cat}
                  </div>
                  <ChevronRight size={14} className={activeCategory === cat ? "opacity-100" : "opacity-0"} />
                </button>
              ))}
            </div>

            <div className="mt-8 px-6">
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em] leading-relaxed">
                All specimens are processed under ISO quality protocols.
              </p>
            </div>
          </aside>

          {/* MAIN CONTENT AREA */}
          <main className="flex-1 min-h-[80vh]">
            <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
              <div className="mb-12 pb-6 border-b border-slate-100 flex justify-between items-end">
                <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">
                  {activeCategory} <span className="text-emerald-500">/</span>
                </h2>
                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                  {PRODUCT_DATA[activeCategory].length} Results Found
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {PRODUCT_DATA[activeCategory].map((product, idx) => (
                  <div
                    key={idx}
                    onClick={() => navigate(`/product/${normalizeToSlug(product.name)}`)}
                    className="group bg-white rounded-[2.5rem] border border-slate-100 flex h-64 cursor-pointer hover:shadow-2xl hover:border-emerald-500/30 transition-all duration-500 overflow-hidden"
                  >
                      <div className="w-3/5 p-8 flex flex-col justify-between">
                        <div>
                                      <div className="flex items-center gap-2 mb-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                        <span className="text-[8px] font-semibold text-emerald-600/50 uppercase tracking-[0.3em]">Certified Grade</span>
                                      </div>
                                      <h3 className="text-xl font-bold text-slate-900 uppercase tracking-tighter leading-tight group-hover:text-emerald-600 transition-colors">
                                        {product.name}
                                      </h3>
                                      <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest mt-4 line-clamp-2">
                                        "{product.tagline}"
                                      </p>
                        </div>
                        <div className="flex items-center text-emerald-600 font-semibold text-[9px] uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                          Access Dossier <ChevronRight size={12} className="ml-1" />
                        </div>
                      </div>

                      <div className="w-2/5 bg-slate-50 relative flex items-center justify-center border-l border-slate-100 overflow-hidden">
                        <div className="absolute inset-0 opacity-[0.03] scale-150 rotate-12 text-slate-900"><FlaskConical size={100} /></div>
                        {product.image ? (
                          <img src={product.image} alt={product.name} className="w-24 h-32 object-contain filter contrast-105 drop-shadow-lg group-hover:scale-110 transition-transform duration-700" />
                        ) : (
                          <div className="text-[8px] font-black text-slate-300 uppercase tracking-widest">Specimen</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;