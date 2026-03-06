import React from 'react';

const SustainabilitySection = () => {
  const cards = [
    { title: "Reduce our environmental footprint", image: "/images/factory.jpg" },
    { title: "Minimize impacts with LCA insights", image: "/images/chicks.jpg" },
    { title: "Ensure a responsible behavior", image: "/images/team.jpg" },
    { title: "Strengthen Adisseo governance", image: "/images/governance.jpg" }
  ];

  return (
    <section className="bg-white py-16 px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-black mb-8">Safety & Sustainability</h2>
        <p className="max-w-5xl text-[#333] text-[17px] leading-relaxed mb-8">
          Over the years, Adisseo has changed, developed, and grown, putting safety and sustainability as top
          priorities. Safety of our people, safety of our plants, safety of our research centres, safety of our products... we
          never do any compromise with safety! We also believe that sustainability is not just a goal; it's our
          responsibility. That's why we're constantly striving to minimize our environmental footprint and create
          solutions for our customers that promote the well-being of both animals and the planet.
        </p>
        <button className="bg-[#a51231] hover:bg-[#800e26] text-white font-bold py-[10px] px-6 rounded-[4px] transition-colors mb-12">
          Learn more
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm flex flex-col h-full">
              <div className="h-56">
                <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 h-28 flex items-start">
                <h3 className="text-xl font-bold text-black leading-[1.3]">
                  {card.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;