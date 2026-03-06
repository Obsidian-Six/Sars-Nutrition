
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Beaker, ChevronRight, Binary } from "lucide-react";

const div = motion.div;
console.log(div)


const ProductGrid = ({ activeCategory, PRODUCT_DATA }) => {
  const navigate = useNavigate();
  
  // Ensure we get the correct array from our data structure
  const products = PRODUCT_DATA[activeCategory] || [];

  // Helper to create a URL-friendly slug
  const createSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="grid grid-cols-1 xl:grid-cols-2 gap-8 p-6 font-['Inter']"
    >
      {products.length > 0 ? (
        products.map((product, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            whileHover={{ y: -5 }}
            onClick={() => navigate(`/product/${createSlug(product.name)}`)}
            className="group relative bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden flex h-72 cursor-pointer shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.1)] hover:border-emerald-500/30 transition-all duration-500"
          >
            {/* Laboratory Scanline Effect */}
            <div className="absolute inset-0 bg-linnear-to-b from-emerald-500/0 via-emerald-500/5 to-emerald-500/0 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-[1.5s] pointer-events-none" />

            {/* Left Side: Technical Data */}
            <div className="w-3/5 p-8 md:p-10 flex flex-col justify-between relative z-10">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em]">
                    Analysis Grade: SARS A++
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-3 tracking-tighter leading-tight uppercase group-hover:text-emerald-700 transition-colors">
                  {product.name}
                </h3>

                <p className="text-[10px]  text-slate-400 uppercase tracking-widest line-clamp-2 leading-relaxed italic opacity-80">
                  "{product.tagline}"
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span className="flex items-center gap-2 text-emerald-600 font-black text-[9px] uppercase tracking-[0.3em] bg-emerald-50 px-4 py-2 rounded-full group-hover:bg-emerald-600 group-hover:text-white transition-all">
                  Open Dossier <ChevronRight size={12} />
                </span>
                <Binary size={16} className="text-slate-200 group-hover:text-emerald-200 transition-colors" />
              </div>
            </div>

            {/* Right Side: Specimen Visualization */}
            <div className="w-2/5 bg-slate-50 relative flex items-center justify-center border-l border-slate-100 overflow-hidden">
              <div className="absolute inset-0 opacity-[0.03] rotate-12 scale-150 pointer-events-none text-slate-900">
                <Beaker size={200} />
              </div>

              <div className="relative w-3/4 h-3/4 flex items-center justify-center">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain filter contrast-[1.05] drop-shadow-2xl group-hover:scale-110 transition-transform duration-700"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <Beaker className="text-slate-200" size={32} />
                    <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest">No Specimen</span>
                  </div>
                )}
              </div>

              {/* UI Corner Framing */}
              <div className="absolute top-6 right-6 w-4 h-4 border-t border-r border-slate-200" />
              <div className="absolute bottom-6 left-6 w-4 h-4 border-b border-l border-slate-200" />
            </div>
          </motion.div>
        ))
      ) : (
        <div className="col-span-full py-20 text-center">
          <p className="text-slate-300 font-black uppercase tracking-widest text-sm">Initializing Laboratory Data...</p>
        </div>
      )}
    </motion.div>
  );
};


export default ProductGrid;