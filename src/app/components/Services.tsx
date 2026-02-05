import React from 'react';
import { ArrowRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useData, IconRenderer } from '../context/DataContext';

const Services = () => {
  const { services } = useData();

  return (
    <section id="services" className="py-24 md:py-32 px-6 bg-zinc-950/50 text-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeading number="01 / WHAT WE DO" title="Our Core Services" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={service.id}
              className="group p-8 border border-zinc-800 bg-black hover:border-[#00FFD1] transition-all duration-500 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-0 bg-[#00FFD1] group-hover:h-full transition-all duration-500" />
              
              <div className={`mb-6 p-4 rounded-full bg-zinc-900 inline-block text-white group-hover:text-[#00FFD1] transition-colors`}>
                <IconRenderer type={service.iconType} className="w-6 h-6" />
              </div>
              
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                {service.desc}
              </p>

              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 text-[#00FFD1]">
                Learn More <ArrowRight size={12} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
