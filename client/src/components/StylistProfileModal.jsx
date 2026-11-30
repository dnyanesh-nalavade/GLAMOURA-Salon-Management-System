import React from 'react';
import { useSalon } from '../context/SalonContext';
import { X, Star, Award, CheckCircle, Calendar, Sparkles } from 'lucide-react';

export const StylistProfileModal = () => {
  const { selectedStylistProfile, setSelectedStylistProfile, setBookingData, setBookingStep, setActiveTab } = useSalon();

  if (!selectedStylistProfile) return null;

  const st = selectedStylistProfile;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg glass-card-gold rounded-3xl p-6 sm:p-8 shadow-2xl border border-gold-500/30 overflow-hidden">
        
        {/* Close Button */}
        <button 
          onClick={() => setSelectedStylistProfile(null)}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-white rounded-full bg-dark-800/80 hover:bg-dark-700 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Profile Card Header */}
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-6">
          <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-gold-500/40 shadow-xl shrink-0">
            <img src={st.image} alt={st.name} className="w-full h-full object-cover" />
          </div>

          <div className="text-center sm:text-left space-y-1">
            <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-gold-500/20 text-gold-400 text-[10px] font-bold uppercase">
              <Sparkles className="w-3 h-3" />
              <span>MASTER ARTIST</span>
            </div>

            <h2 className="text-3xl font-serif font-bold text-white uppercase">{st.name}</h2>
            <p className="text-rose-400 text-xs font-semibold">{st.role}</p>

            <div className="flex items-center justify-center sm:justify-start space-x-2 pt-1 text-xs">
              <div className="flex items-center text-gold-400 font-bold">
                <Star className="w-4 h-4 fill-current mr-1" />
                <span>{st.rating} ⭐</span>
              </div>
              <span className="text-gray-500">•</span>
              <span className="text-gray-300">Experience: <strong>{st.experience}</strong></span>
            </div>
          </div>
        </div>

        {/* Specialization List */}
        <div className="space-y-3 mb-8">
          <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider">Specialization:</h4>
          <div className="grid grid-cols-2 gap-2.5">
            {st.specialization.map((spec, i) => (
              <div key={i} className="flex items-center p-3 rounded-xl bg-dark-900/80 border border-dark-700 text-xs text-white">
                <CheckCircle className="w-4 h-4 text-gold-400 mr-2 shrink-0" />
                <span>{spec}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Book CTA */}
        <button
          onClick={() => {
            const selectedSt = selectedStylistProfile;
            setSelectedStylistProfile(null);
            setBookingData(prev => ({ ...prev, stylist: selectedSt }));
            setBookingStep(2);
            setActiveTab('booking');
          }}
          className="w-full flex items-center justify-center space-x-2 py-4 rounded-xl bg-gradient-to-r from-gold-500 to-rose-500 hover:from-gold-400 hover:to-rose-400 text-dark-900 font-bold text-sm shadow-xl shadow-gold-500/20 transition-all"
        >
          <Calendar className="w-4 h-4" />
          <span>BOOK WITH {st.name.toUpperCase()}</span>
        </button>

      </div>
    </div>
  );
};
