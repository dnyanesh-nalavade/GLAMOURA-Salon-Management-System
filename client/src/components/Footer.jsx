import React from 'react';
import { useSalon } from '../context/SalonContext';
import { Scissors, MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, Award } from 'lucide-react';

export const Footer = () => {
  const { setActiveRole } = useSalon();
  return (
    <footer className="bg-dark-900 border-t border-dark-700/80 text-gray-400 text-sm mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400 to-rose-500 p-0.5">
                <div className="w-full h-full bg-dark-900 rounded-[10px] flex items-center justify-center">
                  <Scissors className="w-4 h-4 text-gold-400 transform -rotate-45" />
                </div>
              </div>
              <span className="text-xl font-serif font-bold text-gradient-gold">GLAMOURA</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              LOOK GOOD. FEEL CONFIDENT. Premium Beauty & Salon Services tailored to perfection with state-of-the-art styling and luxury care.
            </p>
            <div className="flex space-x-3 text-gray-400">
              <a href="#" className="p-2 bg-dark-800 rounded-lg hover:text-gold-400 transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-dark-800 rounded-lg hover:text-gold-400 transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-dark-800 rounded-lg hover:text-gold-400 transition-colors"><Twitter className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Branches */}
          <div className="space-y-3">
            <h4 className="text-white font-serif font-semibold tracking-wide text-base">Our Luxury Branches</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center space-x-2 text-gray-300">
                <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                <span><strong>Kothrud:</strong> Karve Road (2.1 km)</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-300">
                <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                <span><strong>Baner:</strong> High Street Arcade (5.2 km)</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-300">
                <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                <span><strong>Viman Nagar:</strong> Phoenix Lane (8.4 km)</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-300">
                <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                <span><strong>Hinjewadi:</strong> Phase 1 Mall (12.0 km)</span>
              </li>
            </ul>
          </div>

          {/* Quick Services */}
          <div className="space-y-3">
            <h4 className="text-white font-serif font-semibold tracking-wide text-base">Popular Treatments</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-gold-400 transition-colors">Premium Hair Spa & Steam</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Caramel Balayage & Glossing</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Keratin Smoothening</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Hydra Facial & Skin Polishing</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Bridal HD Makeup & Draping</a></li>
            </ul>
          </div>

          {/* Hours & Contact */}
          <div className="space-y-3">
            <h4 className="text-white font-serif font-semibold tracking-wide text-base">Working Hours</h4>
            <div className="flex items-start space-x-2 text-xs text-gray-300">
              <Clock className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
              <div>
                <p>Monday - Sunday</p>
                <p className="text-gold-400 font-semibold">9:00 AM - 9:00 PM</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-xs text-gray-300 pt-2">
              <Phone className="w-3.5 h-3.5 text-gold-400 shrink-0" />
              <span>+91 9307594274</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-gray-300">
              <Mail className="w-3.5 h-3.5 text-gold-400 shrink-0" />
              <span>support@glamoura.com</span>
            </div>
          </div>

        </div>

        <div className="border-t border-dark-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
          <p>© 2026 GLAMOURA Beauty & Salon Management Platform. All rights reserved.</p>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <button
              onClick={() => {
                setActiveRole('admin');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-gray-500 hover:text-gold-400 transition-colors text-[11px] underline underline-offset-4"
            >
              🔒 Admin & Staff Portal
            </button>
            <div className="flex items-center space-x-2 text-gold-400/80">
              <Award className="w-4 h-4" />
              <span>Voted #1 Luxury Salon in Pune</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
