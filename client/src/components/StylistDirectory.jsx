import React, { useState } from 'react';
import { useSalon } from '../context/SalonContext';
import { Star, Award, Calendar, Filter, Sparkles, UserCheck } from 'lucide-react';
import aishaImg from '../assets/aisha.jpg';

export const stylistsList = [
  { 
    id: 'st-1', 
    name: 'Aisha', 
    role: 'Senior Hair Stylist', 
    rating: 4.9, 
    reviewsCount: 340, 
    experience: '8 Years', 
    gender: 'Female', 
    availability: 'Available', 
    specialization: ['Hair Color', 'Balayage', 'Hair Styling', 'Keratin'],
    image: aishaImg
  },
  { 
    id: 'st-2', 
    name: 'Riya', 
    role: 'Makeup & Bridal Artist', 
    rating: 4.8, 
    reviewsCount: 280, 
    experience: '6 Years', 
    gender: 'Female', 
    availability: 'In Service', 
    specialization: ['Bridal HD Makeup', 'Engagement Makeup', 'Pre-Bridal Package', 'Hair Updo'],
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80'
  },
  { 
    id: 'st-3', 
    name: 'Neha', 
    role: 'Skin Specialist', 
    rating: 4.9, 
    reviewsCount: 410, 
    experience: '7 Years', 
    gender: 'Female', 
    availability: 'Available', 
    specialization: ['Hydra Facial', 'Skin Polishing', 'Acne Treatment', 'De-Tan & Bleach'],
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80'
  },
  { 
    id: 'st-4', 
    name: 'Vikram', 
    role: 'Master Barber & Hair Stylist', 
    rating: 4.7, 
    reviewsCount: 215, 
    experience: '9 Years', 
    gender: 'Male', 
    availability: 'Available', 
    specialization: ['Men Haircut', 'Beard Sculpting', 'Scalp Treatment', 'Hair Wash'],
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80'
  }
];

export const StylistDirectory = () => {
  const { setSelectedStylistProfile, setBookingData, setBookingStep, setActiveTab } = useSalon();
  
  // Filter States
  const [filterGender, setFilterGender] = useState('All');
  const [filterService, setFilterService] = useState('All');
  const [filterRating, setFilterRating] = useState('All');

  const filteredStylists = stylistsList.filter(s => {
    const matchGender = filterGender === 'All' || s.gender === filterGender;
    const matchService = filterService === 'All' || s.specialization.some(sp => sp.toLowerCase().includes(filterService.toLowerCase()));
    const matchRating = filterRating === 'All' || s.rating >= parseFloat(filterRating);
    return matchGender && matchService && matchRating;
  });

  const bookWithStylist = (stylist) => {
    setBookingData(prev => ({ ...prev, stylist }));
    setBookingStep(2);
    setActiveTab('booking');
  };

  return (
    <section className="py-16 bg-dark-800/40" id="stylists">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold text-gold-400 uppercase tracking-widest">CREATIVE MASTERS</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">OUR EXPERTS</h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Book appointments directly with Pune's top certified beauty artists and senior hair sculptors.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="glass-card p-4 rounded-2xl mb-10 flex flex-wrap items-center justify-between gap-4 border border-dark-700">
          <div className="flex items-center space-x-2 text-gold-400 font-semibold text-xs uppercase tracking-wider">
            <Filter className="w-4 h-4" />
            <span>Filter Experts:</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Gender Filter */}
            <select
              value={filterGender}
              onChange={(e) => setFilterGender(e.target.value)}
              className="bg-dark-900 text-xs font-semibold text-gray-300 border border-dark-700 rounded-xl px-3 py-2 focus:outline-none focus:border-gold-500"
            >
              <option value="All">All Genders</option>
              <option value="Female">Female Stylists</option>
              <option value="Male">Male Stylists</option>
            </select>

            {/* Specialization Filter */}
            <select
              value={filterService}
              onChange={(e) => setFilterService(e.target.value)}
              className="bg-dark-900 text-xs font-semibold text-gray-300 border border-dark-700 rounded-xl px-3 py-2 focus:outline-none focus:border-gold-500"
            >
              <option value="All">All Specializations</option>
              <option value="Hair">Hair & Balayage</option>
              <option value="Makeup">Makeup & Bridal</option>
              <option value="Skin">Facial & Skin</option>
            </select>

            {/* Rating Filter */}
            <select
              value={filterRating}
              onChange={(e) => setFilterRating(e.target.value)}
              className="bg-dark-900 text-xs font-semibold text-gray-300 border border-dark-700 rounded-xl px-3 py-2 focus:outline-none focus:border-gold-500"
            >
              <option value="All">All Ratings</option>
              <option value="4.8">4.8★ & Above</option>
              <option value="4.9">4.9★ Only</option>
            </select>
          </div>
        </div>

        {/* Stylists Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredStylists.map(st => (
            <div 
              key={st.id}
              className="glass-card rounded-2xl overflow-hidden hover:border-gold-500/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image */}
                <div className="relative h-64 overflow-hidden bg-dark-900">
                  <img 
                    src={st.image} 
                    alt={st.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/20 to-transparent"></div>
                  
                  {/* Availability Badge */}
                  <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    st.availability === 'Available' 
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  }`}>
                    ● {st.availability}
                  </span>

                  {/* Rating */}
                  <div className="absolute bottom-3 left-3 bg-dark-900/90 backdrop-blur-sm border border-gold-500/30 text-white px-2.5 py-1 rounded-xl flex items-center space-x-1 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 text-gold-400 fill-current" />
                    <span>{st.rating}</span>
                    <span className="text-gray-400 text-[10px]">({st.reviewsCount})</span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-white group-hover:text-gold-400 transition-colors">
                      {st.name}
                    </h3>
                    <p className="text-xs font-medium text-rose-400">{st.role}</p>
                  </div>

                  <div className="flex items-center text-xs text-gray-300 space-x-2">
                    <Award className="w-3.5 h-3.5 text-gold-400" />
                    <span>Experience: <strong className="text-white">{st.experience}</strong></span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {st.specialization.map((spec, i) => (
                      <span key={i} className="text-[10px] bg-dark-700/80 text-gray-300 px-2 py-0.5 rounded-md">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 pt-0 flex items-center gap-2">
                <button
                  onClick={() => setSelectedStylistProfile(st)}
                  className="flex-1 py-2.5 rounded-xl text-xs font-semibold bg-dark-700 hover:bg-dark-600 text-gray-200 transition-colors text-center"
                >
                  Profile
                </button>
                <button
                  onClick={() => bookWithStylist(st)}
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold text-dark-900 bg-gradient-to-r from-gold-500 to-rose-500 hover:from-gold-400 hover:to-rose-400 transition-all text-center shadow-md shadow-gold-500/10"
                >
                  Book
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
