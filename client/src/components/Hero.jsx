import React from 'react';
import { useSalon } from '../context/SalonContext';
import { Calendar, Sparkles, Star, Award, ShieldCheck, ArrowRight } from 'lucide-react';
import heroImg from '../assets/hero.jpg';

export const Hero = () => {
  const { setActiveTab } = useSalon();

  return (
    <div className="relative overflow-hidden bg-dark-900 pt-8 pb-16 lg:py-24">
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-dark-800 border border-gold-500/30 text-gold-400 text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Pune's Most Rated Luxury Salon</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight text-white leading-tight">
              LOOK GOOD.<br />
              <span className="text-gradient-gold">FEEL CONFIDENT.</span>
            </h1>

            <p className="text-lg text-gray-300 max-w-2xl font-light leading-relaxed">
              Premium Beauty & Salon Services crafted by master stylists. Experience bespoke hair transformations, rejuvenating facial therapies, luxury nail art & flawless bridal makeup.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button 
                onClick={() => setActiveTab('services')}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 rounded-xl bg-gradient-to-r from-gold-500 to-rose-500 hover:from-gold-400 hover:to-rose-400 text-dark-900 font-bold text-base shadow-xl shadow-gold-500/20 transform hover:-translate-y-0.5 transition-all"
              >
                <span>EXPLORE SERVICES</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Badges */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-dark-800">
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start text-gold-400 space-x-1">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-bold text-white text-lg">4.9 / 5</span>
                </div>
                <p className="text-xs text-gray-400 mt-0.5">8,420+ Verified Reviews</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start text-rose-400 space-x-1">
                  <Award className="w-4 h-4" />
                  <span className="font-bold text-white text-lg">4 Branches</span>
                </div>
                <p className="text-xs text-gray-400 mt-0.5">Kothrud, Baner, Viman Nagar</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start text-emerald-400 space-x-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="font-bold text-white text-lg">100% Safe</span>
                </div>
                <p className="text-xs text-gray-400 mt-0.5">Sanitized & Certified Experts</p>
              </div>
            </div>

          </div>

          {/* Right Visual Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gold-500/20 group">
              <img 
                src={heroImg} 
                alt="Luxury Salon Interior" 
                className="w-full h-[460px] object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent opacity-80"></div>
              
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass-card-gold flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gold-400 uppercase tracking-widest">SPECIAL OFFER</span>
                  <h4 className="text-white font-bold text-sm">20% OFF FIRST BOOKING</h4>
                  <p className="text-[11px] text-gray-300">Use promo code <span className="font-mono text-gold-400 font-bold">SALON20</span> at checkout</p>
                </div>
                <button 
                  onClick={() => setActiveTab('booking')}
                  className="px-3 py-1.5 bg-gold-500 text-dark-900 text-xs font-bold rounded-lg hover:bg-gold-400 transition-colors"
                >
                  CLAIM
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
