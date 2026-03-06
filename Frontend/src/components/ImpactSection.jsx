import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ShieldCheck, Leaf, Beaker } from 'lucide-react';

const ImpactCard = ({ icon: Icon, title, value, description, context, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
    className="relative group bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-emerald-900/5 transition-all duration-500"
  >
    <div className="absolute inset-0 bg-emerald-50/30 opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity pointer-events-none" />
    
    <div className="w-12 h-12 md:w-14 md:h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
      <Icon className="w-6 h-6 md:w-7 md:h-7" />
    </div>

    <div className="relative">
      <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-1 tracking-tight">
        {value}
      </h3>
      <h4 className="text-[10px] md:text-xs font-bold text-emerald-600 uppercase tracking-[0.2em] mb-3">
        {title}
      </h4>
      <p className="text-slate-500 leading-relaxed text-sm mb-4">
        {description}
      </p>
      
      {/* Context area with reduced visual weight */}
      <div className="pt-4 border-t border-slate-100">
        <span className="text-[9px] font-semibold text-slate-400/80 uppercase tracking-widest block mb-1">
          Scientific Context:
        </span>
        <p className="text-slate-500 text-xs font-normal italic leading-relaxed">
          {context}
        </p>
      </div>
    </div>
  </motion.div>
);

const ImpactSection = () => {
  const impacts = [
    { icon: TrendingUp, title: "Feed Efficiency", value: "+15%", description: "Enhancement in FCR through optimized enzyme activity.", context: "Reduces nutrient waste by up to 12%.", delay: 0.1 },
    { icon: ShieldCheck, title: "Pathogen Control", value: "99.9%", description: "Efficacy in neutralizing feed-borne bacterial loads.", context: "Ensures feed hygiene and gut stability.", delay: 0.15 },
    { icon: Beaker, title: "Amino Purity", value: "98%", description: "Concentration levels of essential amino acid additives.", context: "Supports rapid protein synthesis.", delay: 0.2 },
    { icon: Leaf, title: "Sustainable", value: "100%", description: "Phytogenic solutions replacing traditional AGPs.", context: "Meets global export health standards.", delay: 0.25 }
  ];

  return (
    <section className="py-16 md:py-32 bg-slate-50 text-slate-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-emerald-100/40 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[30%] h-[30%] bg-blue-50/50 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h4 className="text-emerald-600 font-bold tracking-[0.3em] uppercase text-xs mb-4">
                Global Quality Standards
              </h4>
              <h2 className="text-4xl md:text-7xl font-black text-slate-900 uppercase tracking-tighter leading-[0.95]">
                Bridging Science & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Animal Wellness.</span>
              </h2>
            </motion.div>
          </div>
          
          <div className="lg:col-span-4 flex items-end">
            <motion.div 
              initial={{ opacity: 0 }} 
              whileInView={{ opacity: 1 }} 
              transition={{ delay: 0.3 }} 
              viewport={{ once: true }}
              className="bg-white border-l-4 border-emerald-500 p-6 shadow-sm rounded-r-2xl"
            >
              <p className="text-slate-500 text-lg font-medium leading-relaxed">
                "Our additives unlock the genetic potential of livestock through precision biochemistry."
              </p>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {impacts.map((item, index) => (
            <ImpactCard key={index} {...item} />
          ))}
        </div>
        
        <div className="mt-24 pt-12 border-t border-slate-200 flex flex-wrap justify-between items-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
            <div className="text-xl font-black tracking-tighter text-slate-800">AJINOMOTO</div>
            <div className="text-xl font-black tracking-tighter text-slate-800">EVONIK</div>
            <div className="text-xl font-black tracking-tighter text-slate-800">MEIHUA</div>
            <div className="text-xl font-black tracking-tighter text-slate-800">ADISSEO</div>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;