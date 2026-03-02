
import React from 'react';
import Card from '@/components/Card';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/data/translations';
import servicesContent from '@/data/servicesContent';

const Solutions = () => {
  const { language } = useLanguage();
  const t = translations[language].solutions;

  
  return (
    <section id="solutions" className="py-24 bg-white relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#0745d5]/5 to-transparent pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight text-[#353535] uppercase tracking-tight">
            {t.title} <span className="text-[#0745d5] drop-shadow-sm">{t.titleHighlight}</span>
          </h2>
          <p className="text-xl md:text-2xl text-[#353535] max-w-3xl mt-4 font-medium">{t.description}</p>
          <div className="flex flex-wrap gap-3 mt-8">
            {t.filterTags.map((tag) => (
              <button key={tag} className="px-5 py-2 border border-[#353535]/20 bg-[#353535] rounded-full text-white text-lg font-semibold cursor-default uppercase tracking-wide hover:bg-[#353535]/80 transition-colors duration-300">
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap -m-4 items-stretch">
          {servicesContent.services.map((service) => (
            <Card key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
