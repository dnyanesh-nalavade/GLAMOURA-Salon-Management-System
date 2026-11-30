import React from 'react';
import { useSalon } from '../context/SalonContext';
import { Sparkles, Calendar, User, ShoppingBag, Shield, Clock, LayoutGrid, Scissors } from 'lucide-react';

export const Navbar = () => {
  const { activeRole, setActiveRole, activeTab, setActiveTab, cart, timerState } = useSalon();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-dark-900/90 backdrop-blur-md border-b border-dark-700/60 transition-all py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Bar: Left Spacer, Center Logo, Right Action Icons */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4 md:gap-0">
          
          {/* Left Column (Spacer for Desktop Centering) */}
          <div className="hidden md:flex items-center justify-start"></div>

          {/* Center Column: Logo & Salon Name */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center justify-center space-x-3 cursor-pointer group py-1"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 via-gold-500 to-rose-500 p-0.5 shadow-lg group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-dark-900 rounded-[10px] flex items-center justify-center">
                <Scissors className="w-5 h-5 text-gold-400 transform -rotate-45" />
              </div>
            </div>
            <div className="text-center">
              <span className="text-2xl font-serif font-bold tracking-wider text-gradient-gold block leading-none">GLAMOURA</span>
              <span className="block text-[10px] tracking-[0.2em] text-gray-400 uppercase font-semibold mt-1">Luxury Salon & ERP</span>
            </div>
          </div>

          {/* Right Column: Actions & Role Switcher */}
          <div className="flex items-center justify-center md:justify-end space-x-3">
            
            {/* Live Service Timer Indicator */}
            {timerState.active && (
              <button 
                onClick={() => setActiveTab('queue')}
                className="hidden sm:flex items-center space-x-2 bg-rose-500/10 border border-rose-500/30 text-rose-300 px-3 py-1.5 rounded-full text-xs font-medium animate-pulse"
              >
                <Clock className="w-3.5 h-3.5 text-rose-400" />
                <span>Timer Ticking ({Math.floor(timerState.seconds/60)}m)</span>
              </button>
            )}

            {/* Store Cart Icon */}
            {activeRole === 'customer' && (
              <button 
                onClick={() => setActiveTab('ecommerce')}
                className="relative p-2 text-gray-300 hover:text-gold-400 bg-dark-800 rounded-xl border border-dark-700 transition-colors"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalCartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                    {totalCartCount}
                  </span>
                )}
              </button>
            )}

            {/* Customer Account Dashboard Button */}
            {activeRole === 'customer' && (
              <button 
                onClick={() => setActiveTab('dashboard')}
                className={`p-2 rounded-xl border transition-all ${activeTab === 'dashboard' ? 'text-gold-400 bg-gold-500/10 border-gold-500/40' : 'text-gray-300 hover:text-gold-400 bg-dark-800 border-dark-700'}`}
              >
                <User className="w-5 h-5" />
              </button>
            )}

            {/* Clickable Customer View Button (No Dropdown) */}
            <button
              onClick={() => {
                setActiveRole('customer');
                setActiveTab('home');
              }}
              className="bg-dark-800 hover:bg-dark-700 text-xs font-semibold text-gold-400 border border-gold-500/30 hover:border-gold-400 rounded-xl px-3 py-2 transition-all shadow-md flex items-center space-x-1.5 cursor-pointer transform hover:-translate-y-0.5"
            >
              <span>👤 Customer View</span>
            </button>

          </div>
        </div>

        {/* Navigation Links Directly BELOW Logo (Customer View) */}
        {activeRole === 'customer' && (
          <nav className="flex items-center justify-center space-x-2 md:space-x-4 pt-3 mt-3 border-t border-dark-800/80 overflow-x-auto no-scrollbar">
            <button 
              onClick={() => setActiveTab('home')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'home' ? 'text-gold-400 bg-dark-800 border border-gold-500/20 shadow-sm' : 'text-gray-300 hover:text-white'}`}
            >
              Home
            </button>
            <button 
              onClick={() => setActiveTab('services')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'services' ? 'text-gold-400 bg-dark-800 border border-gold-500/20 shadow-sm' : 'text-gray-300 hover:text-white'}`}
            >
              Services
            </button>
            <button 
              onClick={() => setActiveTab('stylists')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'stylists' ? 'text-gold-400 bg-dark-800 border border-gold-500/20 shadow-sm' : 'text-gray-300 hover:text-white'}`}
            >
              Experts
            </button>
            <button 
              onClick={() => setActiveTab('bridal')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'bridal' ? 'text-gold-400 bg-dark-800 border border-gold-500/20 shadow-sm' : 'text-gray-300 hover:text-white'}`}
            >
              Bridal & Home
            </button>
            <button 
              onClick={() => setActiveTab('ecommerce')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'ecommerce' ? 'text-gold-400 bg-dark-800 border border-gold-500/20 shadow-sm' : 'text-gray-300 hover:text-white'}`}
            >
              Store
            </button>
          </nav>
        )}

      </div>
    </header>
  );
};
