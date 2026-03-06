import React from "react";
import { motion } from "framer-motion";
import {ChevronRight } from "lucide-react";
import SocialMediaLinks from "./SocialmediaLinks";
import WhatSetsSARSApart from "./WhatSetSarsApart";
import Curve from "./Curve";
import Curve2 from "./Curve2";

// --- REUSABLE COMPONENTS ---
const SectionHeading = ({ subtitle, title, light = false }) => (
  <div className="mb-6 md:mb-8">
    <div className="flex items-center gap-3 mb-3">
      <span className={`h-[1px] w-6 ${light ? 'bg-green-400' : 'bg-green-600'}`}></span>
      <span className={`font-bold text-[10px] md:text-[11px] uppercase tracking-widest ${light ? 'text-green-400' : 'text-green-700'}`}>
        {subtitle}
      </span>
    </div>
    <h2 className={`text-3xl md:text-5xl font-bold tracking-tight ${light ? 'text-white' : 'text-slate-900'}`}>
      {title}
    </h2>
  </div>
);

const AboutPage = () => {
  return (
    <div id="about" className="bg-white min-h-screen font-sans selection:bg-green-100 overflow-x-hidden">

      {/* --- HERO SECTION --- */}
      <section className="pt-12 md:pt-20 pb-16 px-6 md:px-12 lg:px-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Grid logic: 
              - mobile: 1 column (image hidden via hidden class below)
              - lg: 12 columns
          */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Text Content */}
            <motion.div
              className="lg:col-span-7"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-2 mb-6">
                <span className="w-8 h-[2px] bg-emerald-500"></span>
                <p className="text-emerald-600 font-bold text-[10px] md:text-xs uppercase tracking-widest italic">
                  “Nutrition Reimagined — Raising the Benchmark”
                </p>
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 mb-6 md:mb-8 leading-[1.1]">
                Performance Driven <br />
                <span className="text-emerald-600 italic font-medium">Excellence</span>
              </h2>

              <div className="space-y-6 text-slate-600 leading-relaxed text-base md:text-lg lg:text-xl max-w-2xl">
                <p className="border-l-4 border-emerald-500 pl-5 py-1">
                  <span className="font-bold text-slate-900">SARS Nutrition India Pvt. Ltd.</span> is a fast-growing,
                  performance-driven company operating in the poultry and animal nutrition industry.
                </p>
                <p className="md:pl-6">
                  Built on resilience and strategic thinking, the company has demonstrated
                  strong multi-fold growth with consistent year-on-year expansion in
                  turnover and a rapidly strengthening distribution network.
                </p>
              </div>

              {/* Stats / Features */}
              <div className="mt-10 flex flex-col sm:flex-row gap-8 items-start sm:items-center border-t border-slate-100 pt-8">
                <div>
                  <div className="text-2xl md:text-3xl font-black text-slate-900 leading-none">Multi-Fold</div>
                  <div className="text-[10px] md:text-[11px] uppercase font-bold text-slate-400 tracking-widest mt-1">Growth Span</div>
                </div>
                <div className="h-10 w-[1px] bg-slate-200 hidden sm:block"></div>
                <div>
                  <div className="text-2xl md:text-3xl font-black text-slate-900 leading-none">Premium</div>
                  <div className="text-[10px] md:text-[11px] uppercase font-bold text-slate-400 tracking-widest mt-1">Service Standards</div>
                </div>
              </div>
            </motion.div>

            {/* Right Side Image:
                - 'hidden lg:block' means it disappears on mobile/tablet 
                - Only shows on Large screens (1024px+)
            */}
            <div className="hidden lg:block lg:col-span-5 relative">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative z-10"
              >
                <div className="relative group">
                  <div className="absolute -inset-4 border-2 border-emerald-100 rounded-2xl group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500"></div>
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl border-4 border-white">
                    <img
                      src="https://images.unsplash.com/photo-1730230262726-8fd5360abfba?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0"
                      alt="Advanced Poultry Research"
                      className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-emerald-900/90 backdrop-blur-md p-6 rounded-xl border border-white/10">
                      <div className="flex items-center gap-4">
                        <div className="bg-emerald-500 p-3 rounded-lg shrink-0">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                        <div>
                          <div className="text-white font-bold text-lg leading-tight">Science-Backed</div>
                          <div className="text-emerald-400 text-xs font-bold uppercase tracking-tighter mt-1">Reliable Nutrition Solutions</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
              <div className="absolute -top-10 -right-20 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -z-10 opacity-60"></div>
            </div>

          </div>
        </div>
      </section>

      <Curve />

      <WhatSetsSARSApart />

      {/* --- STRATEGIC ROADMAP --- */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-24 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl md:rounded-3xl p-8 md:p-16 lg:p-20 shadow-sm border border-slate-100 flex flex-col lg:flex-row gap-12 items-start">
            <div className="lg:w-1/2">
               <SectionHeading subtitle="Roadmap" title="Future Ready Strategy" />
            </div>
            <div className="lg:w-1/2">
              <p className="text-slate-600 font-medium leading-relaxed text-base md:text-lg">
                Our strategic roadmap goes beyond distribution. We are steadily progressing toward establishing our own manufacturing facilities — strengthening quality control, enhancing operational efficiency, and positioning the company for both domestic leadership and international export opportunities.
              </p>
              <div className="mt-8 flex items-center gap-4 text-emerald-600 font-bold text-sm uppercase tracking-widest cursor-pointer group">
                 Explore Manufacturing <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Curve2 />
      <SocialMediaLinks />

    </div>
  );
};

export default AboutPage;