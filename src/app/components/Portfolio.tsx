import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useData, PortfolioItem } from '../context/DataContext';

const CATEGORIES = ['All', 'Design', 'Coding', 'Automation', 'Contents'];

const Portfolio = () => {
  const { portfolioItems } = useData();
  const [activeTab, setActiveTab] = useState('All');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredPortfolio = activeTab === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeTab);

  return (
    <section id="portfolio" className="py-24 md:py-32 px-6 bg-black text-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <SectionHeading number="02 / SELECTED WORKS" title="Featured Projects" />
          
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-full text-sm transition-all cursor-pointer ${
                  activeTab === cat 
                    ? 'bg-[#00FFD1] text-black font-bold' 
                    : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPortfolio.map((item) => (
            <div 
              key={item.id} 
              className="group cursor-pointer"
              onClick={() => setSelectedItem(item)}
            >
              <div className="relative overflow-hidden aspect-[4/3] mb-4 bg-zinc-900 rounded-lg">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all z-10" />
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                {/* Overlay Tag */}
                <div className="absolute top-4 left-4 z-20 bg-black/70 backdrop-blur px-3 py-1 rounded text-xs font-mono text-[#00FFD1]">
                  {item.category}
                </div>
              </div>
              <h3 className="text-xl font-bold group-hover:text-[#00FFD1] transition-colors flex items-center gap-2 text-white">
                {item.title}
                <ArrowRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedItem && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300"
          onClick={() => setSelectedItem(null)}
        >
          <div 
            className="relative w-full max-w-5xl md:h-[600px] bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row animate-in zoom-in-95 duration-300" 
            onClick={e => e.stopPropagation()}
          >
            <button 
              className="absolute top-4 right-4 z-20 p-2 bg-black/50 rounded-full text-white hover:text-[#00FFD1] transition-colors"
              onClick={() => setSelectedItem(null)}
            >
              <X size={24} />
            </button>
            
            <div className="w-full md:w-1/2 h-64 md:h-full relative">
              <img 
                src={selectedItem.image} 
                alt={selectedItem.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent md:hidden" />
            </div>
            
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00FFD1]/30 bg-[#00FFD1]/10 self-start mb-6">
                <span className="w-2 h-2 rounded-full bg-[#00FFD1]" />
                <span className="text-xs text-[#00FFD1] uppercase tracking-widest font-bold">{selectedItem.category}</span>
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold mb-6 text-white leading-tight">{selectedItem.title}</h3>
              
              <p className="text-zinc-400 leading-relaxed mb-8 text-lg">
                {selectedItem.description}
              </p>
              
              <div className="mt-auto pt-8 border-t border-zinc-800">
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div>
                    <span className="block text-xs text-zinc-500 uppercase tracking-widest mb-1">Date</span>
                    <span className="text-white">Oct 2023</span>
                  </div>
                  <div>
                    <span className="block text-xs text-zinc-500 uppercase tracking-widest mb-1">Client</span>
                    <span className="text-white">Confidential</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
