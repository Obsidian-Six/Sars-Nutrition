import React from "react";

export default function Curve() {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center overflow-hidden bg-white">
      
      {/* BACKGROUND IMAGE LAYER */}
      <div className="absolute inset-0">
        {/* SVG Curve - Desktop Only */}
        <svg
          viewBox="0 0 1440 700"
          preserveAspectRatio="none"
          className="hidden md:block w-full h-full"
        >
          <defs>
            <clipPath id="heroCurve" clipPathUnits="objectBoundingBox">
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
            href="https://plus.unsplash.com/premium_vector-1697729816538-9c0753bc28f0?q=80&w=1203&auto=format&fit=crop"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#heroCurve)"
          />
        </svg>

        {/* Mobile-Only Background */}
        <div 
          className="block md:hidden absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://plus.unsplash.com/premium_vector-1697729816538-9c0753bc28f0?q=80&w=1203&auto=format&fit=crop')` 
          }}
        />
      </div>

      {/* --- NEUTRAL OVERLAY (Replaced Green with Black/Zinc) --- */}
      {/* This uses a smooth black gradient so the image looks natural on the right */}
      <div className="absolute inset-0 z-0 bg-black/60 md:[clip-path:url(#heroCurve)] bg-gradient-to-r from-black via-black/40 to-transparent"></div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-8 md:px-24">
        <div className="max-w-xl md:max-w-2xl">
          
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <span className="h-[1px] w-8 bg-emerald-500"></span>
            <span className="text-emerald-500 text-[10px] uppercase tracking-[0.4em] font-bold">The Evolution</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight text-white leading-[1.1] mb-6 md:mb-8 tracking-tight">
            The Journey of <br />
            <span className="font-semibold text-white italic">SARS Nutrition</span>
          </h2>

          <div className="space-y-6">
            <p className="text-base md:text-lg text-slate-300 leading-relaxed font-light">
              Our journey began in 2019 with core nutritional solutions. 
              As the industry evolved, <span className="text-white font-normal underline decoration-emerald-500/50 underline-offset-8">we led the change</span>, 
              shifting from basic additives to precision bio-science.
            </p>

            {/* Quote Box - Neutral & Clean */}
            <div className="border-l border-white/20 pl-6 py-2">
              <p className="text-sm md:text-base text-slate-400 italic leading-relaxed">
                "Today, we deliver high-value specialty solutions designed to optimize 
                feed efficiency and measurable economic growth."
              </p>
            </div>
          </div>

          {/* Timeline - Using White/Zinc for a cleaner look */}
          <div className="mt-10 md:mt-12 flex items-center gap-4">
            <div className="text-white text-[10px] font-bold tracking-widest">EST. 2019</div>
            <div className="h-[1px] flex-1 bg-white/10">
                <div className="h-full bg-emerald-600 w-1/3 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
            </div>
            <div className="text-slate-400 text-[10px] font-bold tracking-widest uppercase">Ongoing</div>
          </div>
        </div>
      </div>
    </section>
  );
}