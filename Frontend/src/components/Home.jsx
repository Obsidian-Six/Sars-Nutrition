import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Solutions from "./Solutions/Solutions";
import ImpactSection from "./ImpactSection";
import SpeciesAddress from "./SpeciesAddress";

const HomePage = () => {
    const navigate = useNavigate();

    const heroImage = "https://i.pinimg.com/originals/ac/a4/4a/aca44a83c8026833ddb09fdd51f450c6.jpg";

    return (
        <div id="home" className="relative w-full min-h-screen bg-white font-['Inter'] overflow-x-hidden">

            {/* --- CINEMATIC HERO SECTION --- */}
            {/* Mobile: 80vh height | PC: Full screen (100vh) */}
            <header className="relative w-full h-[80vh] md:h-screen flex items-center overflow-hidden bg-black">

                {/* Background Layer */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 opacity-80 md:opacity-90">
                        <img
                            src={heroImage}
                            alt="Livestock Precision Science"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="absolute inset-0 bg-black/40"></div>
                    <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/70 via-black/20 to-transparent"></div>
                </div>

                {/* Mobile: py-4 (Decreased) | PC: py-0 (Centered by flex-center) */}
                {/* --- HERO CONTENT - SLIGHTLY RIGHT ALIGNED --- */}
                <main className="relative z-10 w-full px-6 sm:px-12 md:px-24 py-4 md:py-0">
                    <div className="max-w-7xl mx-auto flex justify-start">

                        {/* md:ml-[20%] -> This pushes the box 20% away from the left wall.
           Adjust this percentage to move it more or less.
        */}
                        <div className="max-w-4xl flex flex-col items-start md:ml-[9%] lg:ml-[4%]">

                            {/* Subtitle */}
                            <div className="overflow-hidden mb-2 md:mb-4">
                                <div className="flex items-center gap-3 animate-reveal-up">
                                    <div className="h-[1px] w-6 md:w-10 bg-emerald-500"></div>
                                    <span className="text-emerald-400 font-semibold text-[9px] md:text-[10px] uppercase tracking-[0.4em]">
                                        Next-Gen Bio-Sciences
                                    </span>
                                </div>
                            </div>

                            {/* Main Heading */}
                            <h1 className="text-5xl sm:text-6xl md:text-8xl font-extralight leading-[0.95] md:leading-[0.9] text-white uppercase mb-4 md:mb-8 tracking-tight">
                                <span className="block animate-reveal-up-delay-1">WE GO</span>
                                <span className="block text-emerald-500 font-semibold animate-reveal-up-delay-2">BEYOND</span>
                            </h1>

                            {/* Description Block */}
                            <div className="border-l-2 border-emerald-500/50 pl-5 md:pl-8 mb-6 md:mb-10 animate-reveal-up-delay-3">
                                <p className="max-w-lg text-slate-200 text-base md:text-xl leading-relaxed font-light tracking-wide">
                                    Redefining precision nutrition. We enhance
                                    <span className="text-white font-normal ml-1"> metabolic efficiency</span>
                                    <br className="hidden md:block" /> through sustainable additives.
                                </p>
                            </div>

                            {/* CTA Button */}
                            <div className="w-full sm:w-auto animate-reveal-up-delay-4">
                                <button
                                    onClick={() => navigate("/products")}
                                    className="group relative w-full sm:w-auto flex items-center justify-between sm:justify-start gap-8 bg-white/5 backdrop-blur-md border border-white/20 hover:border-emerald-500 text-white px-8 py-3 md:py-4 transition-all duration-500 overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-emerald-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                                    <span className="relative z-10 font-medium uppercase text-[10px] tracking-[0.3em]">Explore Solutions</span>
                                    <ArrowUpRight size={18} className="relative z-10 text-emerald-400 group-hover:text-white transition-all duration-500" />
                                </button>
                            </div>
                        </div>
                    </div>
                </main>

                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/10 z-20">
                    <div className="h-full bg-emerald-500/60 w-1/2 md:w-1/4"></div>
                </div>
            </header>

            {/* --- BODY SECTIONS --- */}
            {/* Reduced mobile padding from py-12 to py-8 */}
            <section className="relative z-20 bg-white py-8 md:py-20">
                <Solutions />
            </section>

            <div className="py-8 md:py-20">
                <SpeciesAddress />
            </div>

            <section className="bg-slate-50 py-8 md:py-20">
                <ImpactSection />
            </section>

            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes reveal-up {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-reveal-up { animation: reveal-up 1s cubic-bezier(0.2, 1, 0.3, 1) forwards; }
                .animate-reveal-up-delay-1 { animation: reveal-up 1s 0.2s cubic-bezier(0.2, 1, 0.3, 1) forwards; opacity: 0; }
                .animate-reveal-up-delay-2 { animation: reveal-up 1s 0.4s cubic-bezier(0.2, 1, 0.3, 1) forwards; opacity: 0; }
                .animate-reveal-up-delay-3 { animation: reveal-up 1s 0.6s cubic-bezier(0.2, 1, 0.3, 1) forwards; opacity: 0; }
                .animate-reveal-up-delay-4 { animation: reveal-up 1s 0.8s cubic-bezier(0.2, 1, 0.3, 1) forwards; opacity: 0; }
            `}} />
        </div>
    );
};

export default HomePage;