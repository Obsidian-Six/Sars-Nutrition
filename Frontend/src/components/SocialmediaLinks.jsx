import React from 'react';
import { Linkedin, Instagram, Facebook, MessageCircle } from 'lucide-react';

const SocialMediaLinks = () => {
  const socialPlatforms = [
    { name: 'LinkedIn', icon: <Linkedin className="w-5 h-5 md:w-6 md:h-6" />, brand: 'SARS' },
    { name: 'Instagram', icon: <Instagram className="w-5 h-5 md:w-6 md:h-6" />, brand: 'SARS' },
    { name: 'Facebook', icon: <Facebook className="w-5 h-5 md:w-6 md:h-6" />, brand: 'SARS' },
    { name: 'WeChat', icon: <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />, brand: 'SARS' },
  ];

  return (
    <section className="py-12 md:py-16 bg-white text-center font-sans overflow-hidden">
      <h2 className="text-xl md:text-2xl font-medium text-gray-800 mb-10 md:mb-12 px-4">
        SARS on social media
      </h2>
      
      {/* - On mobile: grid-cols-2 (2 items per row)
          - On tablet: grid-cols-4 (all in one row)
          - On desktop: flex with large gap 
      */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:flex lg:justify-center gap-y-10 gap-x-4 md:gap-12 px-6 max-w-5xl mx-auto">
        {socialPlatforms.map((platform, index) => (
          <div key={index} className="flex flex-col items-center group cursor-pointer">
            {/* Icon Circle - Adjusted size for mobile (w-12) to desktop (w-14) */}
            <div className="w-12 h-12 md:w-14 md:h-14 bg-black rounded-full flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-emerald-600 mb-3 md:mb-4 shadow-sm">
              {platform.icon}
            </div>
            
            {/* Labels */}
            <span className="text-xs md:text-sm font-bold text-gray-900 leading-tight">
              {platform.name}
            </span>
            <span className="text-[9px] md:text-[10px] text-gray-500 uppercase tracking-widest mt-1">
              {platform.brand}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SocialMediaLinks;