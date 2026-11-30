import React, { useState } from 'react';
import { useSalon } from '../context/SalonContext';
import { Scissors, Sparkles, Clock, ChevronRight, CheckCircle, Search, Sliders } from 'lucide-react';
import { defaultServicesData } from '../data/servicesData';

export const ServiceCatalog = () => {
  const { services, setSelectedServiceDetail, startBookingWithService } = useSalon();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const catalogServices = services && services.length > 0 ? services : defaultServicesData;
  const categories = ['All', 'Hair', 'Skin', 'Nails', 'Beauty', 'Bridal'];

  const filteredServices = catalogServices.filter(service => {
    const matchesCategory = activeCategory === 'All' || service.category === activeCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-16 bg-dark-900" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold text-gold-400 uppercase tracking-widest">LUXURY MENU</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">Our Signature Salon Services</h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Choose from our specialized beauty treatments with custom option selection and real-time dynamic pricing.
          </p>
        </div>

        {/* Search & Category Filter Tabs */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-gold-500 to-rose-500 text-dark-900 shadow-md shadow-gold-500/20'
                    : 'bg-dark-800 text-gray-400 hover:text-white border border-dark-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              placeholder="Search Hair Spa, Facial..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-dark-800 border border-dark-700 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/50"
            />
          </div>

        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map(service => {
            const optionsCount = (service.options || []).length || (service.includes || []).length;
            return (
              <div 
                key={service.id}
                className="glass-card rounded-2xl p-6 hover:border-gold-500/30 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-full bg-dark-700 text-gold-400 uppercase">
                      {service.category}
                    </span>
                    {service.popular && (
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-rose-400" /> Popular
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-serif font-bold text-white group-hover:text-gold-400 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-400 text-xs mt-2 line-clamp-2 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Duration & Price */}
                  <div className="flex items-center space-x-4 my-4 py-3 border-y border-dark-800 text-xs">
                    <div className="flex items-center text-gray-300">
                      <Clock className="w-3.5 h-3.5 text-gold-400 mr-1.5" />
                      <span>{service.duration} Mins</span>
                    </div>
                    <div className="text-lg font-serif font-bold text-gold-400">
                      ₹{service.price.toLocaleString('en-IN')}
                    </div>
                  </div>

                  {/* Includes checklist peek */}
                  <div className="space-y-1.5 mb-6">
                    {(service.options || []).slice(0, 3).map((opt, idx) => (
                      <div key={idx} className="flex items-center justify-between text-[11px] text-gray-300">
                        <div className="flex items-center">
                          <CheckCircle className="w-3 h-3 text-emerald-400 mr-1.5 shrink-0" />
                          <span>{opt.name}</span>
                        </div>
                        <span className="text-[10px] font-mono text-gold-400/80">₹{opt.price}</span>
                      </div>
                    ))}
                    {optionsCount > 3 && (
                      <span className="text-[10px] text-gold-400 font-semibold pl-4 block">
                        +{optionsCount - 3} more customizable options included
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={() => setSelectedServiceDetail(service)}
                    className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-gold-400 bg-gold-500/10 hover:bg-gold-500/20 border border-gold-500/30 transition-colors text-center flex items-center justify-center space-x-1"
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Customize</span>
                  </button>
                  <button
                    onClick={() => startBookingWithService(service)}
                    className="flex-1 py-2.5 rounded-xl text-xs font-bold text-dark-900 bg-gradient-to-r from-gold-500 to-rose-500 hover:from-gold-400 hover:to-rose-400 transition-all text-center shadow-md shadow-gold-500/10"
                  >
                    Book Now
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
