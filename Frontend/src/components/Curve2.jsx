import React from "react";

export default function Curve2() {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center overflow-hidden bg-white">
      
      {/* BACKGROUND - ADAPTIVE DISPLAY */}
      <div className="absolute inset-0">
        {/* Desktop Curve */}
        <svg
          viewBox="0 0 1440 700"
          preserveAspectRatio="none"
          className="hidden md:block w-full h-full"
        >
          <defs>
            <clipPath id="heroCurve2" clipPathUnits="objectBoundingBox">
              <path d="
                M 0 0.2
                Q 0.5 -0.05 1 0.2
                L 1 0.8
                Q 0.5 1.05 0 0.8
                Z
              " />
            </clipPath>
          </defs>
          <image
            href="https://plus.unsplash.com/premium_vector-1697729780111-058eea198643?q=80&w=1024&auto=format&fit=crop"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#heroCurve2)"
          />
        </svg>

        {/* Mobile Background */}
        <div 
          className="block md:hidden absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://plus.unsplash.com/premium_vector-1697729780111-058eea198643?q=80&w=1024&auto=format&fit=crop')` 
          }}
        />
      </div>

      {/* --- NEUTRAL OVERLAY (No more green shit) --- */}
      <div className="absolute inset-0 z-0 bg-black/60 md:[clip-path:url(#heroCurve2)] bg-gradient-to-r from-black via-black/40 to-transparent"></div>

      {/* CONTENT - REFINED PC LOOK */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-8 md:px-24">
        <div className="max-w-xl md:max-w-2xl">
          
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <span className="h-[1px] w-8 bg-emerald-500"></span>
            <span className="text-emerald-500 text-[10px] uppercase tracking-[0.4em] font-bold">Our Vision</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight text-white leading-[1.1] mb-6 md:mb-8 tracking-tight">
            Building a <br />
            <span className="font-semibold text-white italic">Future-Ready</span> Org
          </h2>

          <div className="text-white/90">
            <p className="text-base md:text-lg lg:text-xl leading-relaxed font-light border-l border-white/20 pl-6 md:pl-8 py-2 text-slate-300">
              At <span className="font-normal text-white">SARS Nutrition India</span>, 
              we are not just participating in the market — we are architecting an 
              ecosystem focused on <span className="text-emerald-400">innovation</span> and long-term 
              value creation in the poultry sector.
            </p>
          </div>

          {/* Decorative Bottom Detail - Clean & Minimal */}
          <div className="mt-12 flex gap-12">
             <div className="flex flex-col">
                <span className="text-white font-light text-2xl tracking-tighter">01.</span>
                <span className="text-[9px] text-slate-500 uppercase tracking-[0.2em] mt-1 font-bold">Innovation</span>
             </div>
             <div className="flex flex-col">
                <span className="text-white font-light text-2xl tracking-tighter">02.</span>
                <span className="text-[9px] text-slate-500 uppercase tracking-[0.2em] mt-1 font-bold">Scale</span>
             </div>
             <div className="flex flex-col">
                <span className="text-white font-light text-2xl tracking-tighter">03.</span>
                <span className="text-[9px] text-slate-500 uppercase tracking-[0.2em] mt-1 font-bold">Value</span>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}