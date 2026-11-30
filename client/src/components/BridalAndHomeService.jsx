import React, { useState } from 'react';
import { useSalon } from '../context/SalonContext';
import { Sparkles, CheckCircle2, Circle, MapPin, Truck, Calendar, User, Clock, ShieldCheck } from 'lucide-react';
import bridalImg from '../assets/hero.jpg';

export const BridalAndHomeService = () => {
  const { bridalPackageProgress, setBridalPackageProgress, homeServiceTracker, setHomeServiceTracker, startBookingWithService, services, setSelectedServiceDetail } = useSalon();
  
  const [activeTabSection, setActiveTabSection] = useState('bridal'); // 'bridal' | 'home'

  const bridalService = services?.find(s => s.id === 'srv-15');
  const makeupService = services?.find(s => s.id === 'srv-16');

  const togglePackageStep = (index) => {
    setBridalPackageProgress(prev => prev.map((item, i) => i === index ? { ...item, completed: !item.completed } : item));
  };

  const completedCount = bridalPackageProgress.filter(p => p.completed).length;
  const progressPercent = Math.round((completedCount / bridalPackageProgress.length) * 100);

  return (
    <section className="py-12 bg-dark-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs font-bold text-rose-400 uppercase tracking-widest">ROYAL BEAUTY & CONVENIENCE</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">Bridal Packages & Home Services</h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Experience royal bridal transformations and luxury spa treatments delivered straight to your doorstep.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center space-x-3 border-b border-dark-800 pb-4">
          <button
            onClick={() => setActiveTabSection('bridal')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTabSection === 'bridal' ? 'bg-gradient-to-r from-gold-500 to-rose-500 text-dark-900 shadow-lg' : 'bg-dark-800 text-gray-400 hover:text-white'
            }`}
          >
            👰 Royal Bridal Package & Makeup (#43-45)
          </button>
          <button
            onClick={() => setActiveTabSection('home')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTabSection === 'home' ? 'bg-gradient-to-r from-gold-500 to-rose-500 text-dark-900 shadow-lg' : 'bg-dark-800 text-gray-400 hover:text-white'
            }`}
          >
            🏠 Home Beauty Service & Tracking (#46-47)
          </button>
        </div>

        {/* TAB 1: BRIDAL PACKAGE & MAKEUP */}
        {activeTabSection === 'bridal' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Bridal Package Details (Section 43 & 44) */}
            <div className="glass-card-gold rounded-3xl p-6 sm:p-8 border border-gold-500/30 space-y-6">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-rose-500/20 text-rose-300 text-[10px] font-bold rounded-full uppercase tracking-wider">
                  ALL-INCLUSIVE LUXURY
                </span>
                <span className="text-2xl font-serif font-bold text-gradient-gold">₹18,999</span>
              </div>

              <div>
                <h3 className="text-2xl font-serif font-bold text-white">ROYAL BRIDAL BEAUTY PACKAGE</h3>
                <p className="text-xs text-gray-300 mt-1">Complete pre-bridal & wedding day styling by master artist Riya.</p>
              </div>

              {/* Package Progress Checklist (Section 44) */}
              <div className="space-y-3 bg-dark-900/90 p-5 rounded-2xl border border-dark-700">
                <div className="flex justify-between items-center text-xs font-bold text-gray-200">
                  <span>Package Progress Checklist</span>
                  <span className="text-gold-400">{progressPercent}% Completed</span>
                </div>

                <div className="w-full bg-dark-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-gold-500 to-rose-500 h-full transition-all duration-300" style={{ width: `${progressPercent}%` }}></div>
                </div>

                <div className="space-y-2 pt-2">
                  {bridalPackageProgress.map((item, idx) => (
                    <div 
                      key={idx}
                      onClick={() => togglePackageStep(idx)}
                      className="flex items-center justify-between p-3 rounded-xl bg-dark-800/60 cursor-pointer hover:bg-dark-800 transition-colors text-xs"
                    >
                      <div className="flex items-center space-x-2.5">
                        {item.completed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-gray-500 shrink-0" />
                        )}
                        <span className={item.completed ? "text-gray-300 line-through" : "text-white font-semibold"}>
                          {item.name}
                        </span>
                      </div>
                      <span className={`text-[10px] font-bold ${item.completed ? "text-emerald-400" : "text-amber-400"}`}>
                        {item.completed ? "Done ✓" : "Pending ○"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => {
                    if (bridalService) {
                      setSelectedServiceDetail(bridalService);
                    } else {
                      startBookingWithService({ title: 'Royal Bridal Beauty Package', price: 18999, duration: 240, category: 'Bridal' });
                    }
                  }}
                  className="w-full py-3.5 bg-dark-800 hover:bg-dark-700 text-gold-400 font-bold text-xs rounded-xl border border-gold-500/40 transition-colors"
                >
                  ⚙️ CUSTOMIZE
                </button>
                <button 
                  onClick={() => {
                    if (bridalService) {
                      startBookingWithService(bridalService, bridalService.options, bridalService.price);
                    } else {
                      startBookingWithService({ title: 'Royal Bridal Beauty Package', price: 18999, duration: 240, category: 'Bridal' });
                    }
                  }}
                  className="w-full py-3.5 bg-gradient-to-r from-gold-500 to-rose-500 text-dark-900 font-bold text-xs rounded-xl shadow-xl shadow-gold-500/20"
                >
                  BOOK FULL (₹18,999)
                </button>
              </div>
            </div>

            {/* Makeup Booking Section 45 */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-dark-700 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-gold-400 uppercase tracking-widest">SIGNATURE HD MAKEUP</span>
                <h3 className="text-2xl font-serif font-bold text-white">BRIDAL HD MAKEUP SESSION</h3>
                <p className="text-xs text-gray-400">Duration: 3 Hours • Price: ₹8,000</p>
              </div>

              <div className="p-4 bg-dark-900 rounded-2xl border border-dark-700 space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-rose-500/20 text-rose-300 font-bold flex items-center justify-center">
                    R
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-xs">Senior Artist: Riya</h4>
                    <p className="text-[11px] text-gold-400">⭐ 4.8 (280+ Brides Styled)</p>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-gray-300 pt-2 border-t border-dark-800">
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-gold-400" /> Waterproof HD Airbrush Makeup</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-gold-400" /> Premium Mink Eyelashes & Brow Shaping</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-gold-400" /> Custom Hair Updo & Saree / Dupatta Draping</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => {
                    if (makeupService) {
                      setSelectedServiceDetail(makeupService);
                    } else {
                      startBookingWithService({ title: 'Bridal HD Makeup Session', price: 8000, duration: 180, category: 'Bridal' });
                    }
                  }}
                  className="w-full py-3.5 bg-dark-800 hover:bg-dark-700 text-gold-400 font-bold text-xs rounded-xl border border-gold-500/40 transition-colors"
                >
                  ⚙️ CUSTOMIZE
                </button>
                <button 
                  onClick={() => {
                    if (makeupService) {
                      startBookingWithService(makeupService, makeupService.options, makeupService.price);
                    } else {
                      startBookingWithService({ title: 'Bridal HD Makeup Session', price: 8000, duration: 180, category: 'Bridal' });
                    }
                  }}
                  className="w-full py-3.5 bg-dark-800 hover:bg-dark-700 text-white font-bold text-xs rounded-xl border border-gold-500/30 transition-colors"
                >
                  BOOK FULL (₹8,000)
                </button>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: HOME BEAUTY SERVICE & TRACKING (Section 46 & 47) */}
        {activeTabSection === 'home' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Home Service Selector (Section 46) */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-dark-700 space-y-6">
              <div>
                <h3 className="text-xl font-serif font-bold text-white">HOME BEAUTY SERVICE</h3>
                <p className="text-xs text-gray-400">Select services & get salon experts at your doorstep.</p>
              </div>

              <div className="space-y-3 text-xs">
                {['Makeup', 'Hair Styling', 'Facial & Glow', 'Body Waxing', 'Spa Manicure'].map(srv => (
                  <label key={srv} className="flex items-center justify-between p-3 rounded-xl bg-dark-900 border border-dark-700 cursor-pointer">
                    <span className="text-white font-semibold">{srv}</span>
                    <input type="checkbox" defaultChecked className="accent-gold-500 w-4 h-4" />
                  </label>
                ))}
              </div>

              <div className="p-4 bg-dark-900/80 rounded-xl border border-dark-700 space-y-2 text-xs">
                <div className="flex justify-between text-gray-300">
                  <span>Selected Services Subtotal:</span>
                  <span>₹3,500</span>
                </div>
                <div className="flex justify-between text-rose-400 font-semibold">
                  <span>Travel & Hygiene Fee:</span>
                  <span>+ ₹300</span>
                </div>
                <div className="pt-2 border-t border-dark-800 flex justify-between text-sm font-serif font-bold text-gold-400">
                  <span>TOTAL ESTIMATE:</span>
                  <span>₹3,800</span>
                </div>
              </div>

              <button 
                onClick={() => alert('Home Service Appointment Scheduled!')}
                className="w-full py-3.5 bg-gradient-to-r from-gold-500 to-rose-500 text-dark-900 font-bold text-xs rounded-xl shadow-lg"
              >
                REQUEST HOME APPOINTMENT
              </button>
            </div>

            {/* Home Staff Live Tracker (Section 47) */}
            <div className="glass-card-gold rounded-3xl p-6 sm:p-8 border border-gold-500/30 space-y-6">
              <div className="flex items-center space-x-3">
                <Truck className="w-6 h-6 text-gold-400 animate-pulse" />
                <div>
                  <h3 className="text-xl font-serif font-bold text-white">LIVE HOME STAFF TRACKER</h3>
                  <p className="text-xs text-gray-300">Assigned Artist: <strong className="text-gold-400">{homeServiceTracker.artist}</strong></p>
                </div>
              </div>

              <div className="p-4 bg-dark-900 rounded-2xl border border-dark-700 text-xs space-y-1">
                <span className="text-gray-400 block">Delivery Address:</span>
                <span className="text-white font-bold block">{homeServiceTracker.address}</span>
              </div>

              {/* Progress Timeline */}
              <div className="space-y-4 pt-2">
                {homeServiceTracker.steps.map((step, idx) => (
                  <div key={idx} className="flex items-center space-x-3 text-xs">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] ${
                      step.done ? 'bg-emerald-500 text-dark-900' : 'bg-dark-800 text-gray-500 border border-dark-700'
                    }`}>
                      {step.done ? '✓' : idx + 1}
                    </div>
                    <span className={step.done ? 'text-white font-bold' : 'text-gray-500'}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
