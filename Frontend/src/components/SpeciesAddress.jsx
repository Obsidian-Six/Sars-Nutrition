import React from 'react';
import { ArrowUpRight } from "lucide-react";

const SpeciesAddress = () => {
  const speciesData = [
    {
      title: "Poultry",
      image: "https://images.unsplash.com/photo-1742206594477-15139139c0df?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2NpZW50aXN0JTIwaW4lMjBsYWJ8ZW58MHx8MHx8fDA%3D",
      // image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=800",
      description: "Securing and supporting a sustainable poultry industry through nutritional solutions that optimize growth and gut integrity."
    },
    {
      title: "Swine",
      // image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=800",
      image: "https://media.istockphoto.com/id/1413603540/photo/doctor-researcher-or-scientist-browsing-the-internet-on-a-tablet-for-information-while.webp?a=1&b=1&s=612x612&w=0&k=20&c=3gR1O1ouJJr5dleMv2nnisjvpjcyjlMvrEesiltJjtk=",
      description: "Precision-engineered solutions designed to support swine at every physiological stage, maximizing herd profitability."
    },
    {
      title: "Ruminants",
      image: "https://images.unsplash.com/photo-1707944745860-4615eb585a41?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHNjaWVudGlzdCUyMGluJTIwbGFifGVufDB8fDB8fHww",
      // image: "https://plus.unsplash.com/premium_photo-1661817528388-af8b214ca091?w=500&auto=format&fit=crop&q=60",
      description: "High-quality bioactive compounds to efficiently meet the complex metabolic and nutritional needs of cattle and sheep."
    },
    {
      title: "Aquaculture",
      image: "https://plus.unsplash.com/premium_photo-1676325102583-0839e57d7a1f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHNjaWVudGlzdCUyMGluJTIwbGFifGVufDB8fDB8fHww",
      // image: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&q=80&w=800",
      description: "Supporting growth in the fast-evolving aquatic sector with sustainable additives that ensure water quality and species health."
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-24 bg-white font-['Inter']">
      {/* Header Section */}
      <div className="mb-16 max-w-2xl">
        <div className="flex items-center gap-2 mb-4">
          <span className="h-[1px] w-8 bg-emerald-500"></span>
          <span className="text-emerald-600 font-bold text-[10px] uppercase tracking-[0.4em]">Global Scope</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-6 tracking-tight uppercase">
          The species we <span className="text-emerald-500 ">address.</span>
        </h2>
        <p className="text-slate-500 text-sm leading-relaxed font-medium">
          Sars Nutrition is fully integrated into the production chain, delivering laboratory-tested 
          additives for specialized livestock. Discover our species-specific solutions 
          designed to address key metabolic challenges.
        </p>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {speciesData.map((item, index) => (
          <div key={index} className="group flex flex-col h-full">
            {/* Image Container with Lab Framing */}
            <div className="relative h-64 mb-6 overflow-hidden rounded-sm border border-slate-100">
               
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              />
            </div>
            
            {/* Content Container */}
            <div className="grow">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <h3 className="text-lg font-semibold text-slate-900 uppercase tracking-tight group-hover:text-emerald-600 transition-colors">
                    {item.title}
                </h3>
              </div>
              <p className="text-slate-500 text-[13px] leading-relaxed font-medium">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SpeciesAddress;