import React from "react";

const WhatSetsSARSApart = () => {
  const cards = [
    {
      title: "High-Value Partnerships",
      desc: "Strong association with high-value customers and leading livestock businesses across the country.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCI9FOKM4LPA-YO4UiCUEX8MOPZ1D349JZgA&s"
    },
    {
      title: "Agile Market Strategy",
      desc: "Market-responsive strategy and agile operations to adapt quickly to evolving nutritional needs.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeHM57xGC0RX2jy2vf5OiGGBGgVKdCn7qWEg&s"
    },
    {
      title: "Pan-India Presence",
      desc: "Expanding presence across All India markets, delivering excellence to every corner of the nation.",
      img: "https://static.wixstatic.com/media/7a9266_8389ca012b2548babd3786b6d0ad25ed~mv2_d_1500_1500_s_2.jpg/v1/fit/w_2500,h_1330,al_c/7a9266_8389ca012b2548babd3786b6d0ad25ed~mv2_d_1500_1500_s_2.jpg"
    },
    {
      title: "Sustainable Growth",
      desc: "Deep commitment to long-term sustainable growth for our partners and the environment.",
      img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=400&auto=format&fit=crop"
    },
  ];

  return (
    <section className="w-full bg-white py-12 md:py-20 px-4 sm:px-6 md:px-12 lg:px-24 font-sans overflow-hidden">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-10 md:mb-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
          What Sets <span className="text-emerald-600 font-extrabold tracking-tight">SARS</span> Apart
          <span className="block text-lg md:text-2xl font-light text-gray-400 mt-2">
            - a snapshot of our commitment to excellence
          </span>
        </h2>
        <p className="mt-4 md:mt-6 text-gray-600 max-w-5xl text-base md:text-lg leading-relaxed">
          At SARS Nutrition, we reimagine animal nutrition by raising the benchmark in quality and service. 
          Our unique approach combines market-responsive strategies with high-performance products to 
          ensure the long-term success of the poultry and livestock sectors.
        </p>
      </div>

      {/* Main Grid Layout - Stacks on mobile/tablet (grid-cols-1) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">

        {/* Large Feature Card */}
        <div className="group bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 rounded-sm overflow-hidden flex flex-col">
          {/* Height reduced on mobile (h-[280px]) vs Desktop (h-[450px]) */}
          <div className="relative h-[280px] sm:h-[350px] md:h-[450px] overflow-hidden">
            <img
              src="https://sermowire.com/get/files/image/galleries/Animal_Nutrition_sermowire_jpeg_copy.jpeg"
              alt="Premium Performance Nutrition"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-emerald-600 text-white px-3 py-1 text-[10px] md:text-xs font-bold uppercase tracking-widest">
              Premium Nutrition
            </div>
          </div>
          <div className="p-6 md:p-10 flex-grow border-t border-gray-50">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">Performance-Oriented Products</h3>
            <p className="text-gray-600 text-sm md:text-lg leading-relaxed">
              Our core focus remains on delivering premium, performance-oriented products. 
              By leveraging advanced science, we help optimize feed efficiency and animal health 
              to drive maximum productivity for our high-value customers.
            </p>
          </div>
        </div>

        {/* Right Side Cards - 1 column on mobile, 2 columns from 'sm' breakpoint up */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="group bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 rounded-sm p-6 md:p-8 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <h4 className="font-bold text-base md:text-lg text-gray-900 pr-4 leading-tight mb-3 group-hover:text-emerald-700 transition-colors">
                  {card.title}
                </h4>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed mb-6">
                  {card.desc}
                </p>
              </div>
              
              {/* Card Image Thumbnail - Fixed height for consistency */}
              <div className="h-28 md:h-32 w-full bg-gray-100 overflow-hidden rounded-sm mt-auto">
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhatSetsSARSApart;