import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import hairBaImg from '../assets/hair_ba.jpg';

export const BeforeAfterSlider = () => {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <section className="py-16 bg-dark-800/40" id="before-after">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-center">
        
        <div className="space-y-2">
          <span className="text-xs font-bold text-gold-400 uppercase tracking-widest">REAL TRANSFORMATIONS</span>
          <h2 className="text-3xl font-serif font-bold text-white">BEFORE & AFTER GALLERY</h2>
          <p className="text-gray-400 text-xs max-w-lg mx-auto">
            Drag the interactive slider to view the incredible hair makeover by Senior Stylist Aisha.
          </p>
        </div>

        {/* Interactive Comparison Card */}
        <div className="relative rounded-3xl overflow-hidden border-2 border-gold-500/30 shadow-2xl max-w-3xl mx-auto h-[420px] select-none">
          <img src={hairBaImg} alt="Hair Transformation" className="w-full h-full object-cover" />
          
          <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass-card flex items-center justify-between text-left">
            <div>
              <span className="text-[10px] font-bold text-gold-400 uppercase">SERVICE PERFORMED</span>
              <h4 className="text-white font-bold text-sm">Caramel Balayage & Keratin Smoothening</h4>
              <p className="text-xs text-gray-300">Stylist: Aisha • Time: 2 Hours</p>
            </div>
            <span className="px-3 py-1 bg-gold-500 text-dark-900 font-bold text-xs rounded-lg">VERIFIED MAKEOVER</span>
          </div>
        </div>

      </div>
    </section>
  );
};
