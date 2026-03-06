import React from 'react';
import * as Icons from 'lucide-react'; // Import all icons as an object
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { solutionData } from './data';

const Solutions = () => {
  return (
    <section id="solutions" className="relative bg-white py-24 px-6 overflow-hidden">
      {/* Background soft accent */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-50 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-emerald-600 font-bold text-xs uppercase tracking-[0.4em] mb-4 block">
            Livestock Performance
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter uppercase">
            NUTRITIONAL <span className="text-emerald-600">SOLUTIONS.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {solutionData.map((item, index) => {
            // DYNAMIC ICON PICKER: This converts "ShieldAlert" string to the <ShieldAlert /> component
            const LucideIcon = Icons[item.iconName] || Icons.HelpCircle;

            return (
              <Link key={item.id} to={`/solutions/${item.id}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group relative h-64 md:h-80 cursor-pointer rounded-3xl overflow-hidden bg-slate-50 border border-slate-100 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-900/5"
                >
                  {/* Subtle hover gradient based on the data.js colors but lightened */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white to-emerald-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative h-full p-8 md:p-10 flex flex-col z-20">
                    <div className="flex justify-between items-start mb-auto">
                      <div className="p-4 bg-white shadow-sm rounded-2xl group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 text-emerald-600">
                        <LucideIcon size={32} strokeWidth={1.5} />
                      </div>
                      <Icons.ChevronRight className="text-slate-300 group-hover:text-emerald-600 transform group-hover:translate-x-2 transition-all w-6 h-6" />
                    </div>

                    <div className="mt-8">
                      <h4 className="text-emerald-600 font-bold text-[10px] md:text-xs tracking-widest mb-2 uppercase">
                        {item.subtitle}
                      </h4>
                      <h3 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight mb-3 uppercase">
                        {item.title}
                      </h3>
                      <p className="text-slate-500 group-hover:text-slate-700 text-sm md:text-base max-w-sm leading-relaxed transition-colors line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Corner decorative element */}
                  <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-emerald-100/20 rounded-full blur-3xl group-hover:bg-emerald-100/40 transition-all" />
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Solutions;