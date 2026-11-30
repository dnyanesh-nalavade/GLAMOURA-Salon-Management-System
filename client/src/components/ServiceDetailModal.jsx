import React, { useState, useEffect } from 'react';
import { useSalon } from '../context/SalonContext';
import { X, Clock, Check, Sparkles, Calendar, CheckSquare, Square, RotateCcw } from 'lucide-react';

export const ServiceDetailModal = () => {
  const { selectedServiceDetail, setSelectedServiceDetail, startBookingWithService } = useSalon();

  // Normalize options array from selected service
  const serviceOptions = selectedServiceDetail
    ? (selectedServiceDetail.options || (selectedServiceDetail.includes || []).map((name, idx) => ({
        id: `opt-${idx}`,
        name,
        price: Math.round(selectedServiceDetail.price / (selectedServiceDetail.includes.length || 1)),
        defaultSelected: true
      })))
    : [];

  // All options selected by default
  const [selectedOptionIds, setSelectedOptionIds] = useState([]);

  useEffect(() => {
    if (selectedServiceDetail) {
      const allIds = serviceOptions.map(opt => opt.id);
      setSelectedOptionIds(allIds);
    }
  }, [selectedServiceDetail]);

  if (!selectedServiceDetail) return null;

  // Toggle option selection
  const toggleOption = (id) => {
    setSelectedOptionIds(prev => {
      if (prev.includes(id)) {
        if (prev.length === 1) {
          alert('At least one service option must remain selected.');
          return prev;
        }
        return prev.filter(optId => optId !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Reset to all options
  const selectAllOptions = () => {
    setSelectedOptionIds(serviceOptions.map(opt => opt.id));
  };

  // Dynamic Price Calculation
  const selectedOptions = serviceOptions.filter(opt => selectedOptionIds.includes(opt.id));
  const calculatedPrice = selectedOptions.reduce((sum, opt) => sum + (Number(opt.price) || 0), 0);
  const baseFullPrice = serviceOptions.reduce((sum, opt) => sum + (Number(opt.price) || 0), 0) || selectedServiceDetail.price;
  const isCustomized = selectedOptions.length < serviceOptions.length;
  const savedAmount = Math.max(0, baseFullPrice - calculatedPrice);

  const handleBookNow = () => {
    const customizedService = {
      ...selectedServiceDetail,
      price: calculatedPrice,
      basePrice: baseFullPrice,
      selectedOptions: selectedOptions,
      options: serviceOptions
    };
    setSelectedServiceDetail(null);
    startBookingWithService(customizedService, selectedOptions, calculatedPrice);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-xl glass-card-gold rounded-3xl p-6 sm:p-8 shadow-2xl border border-gold-500/30 overflow-hidden my-8">
        
        {/* Close Button */}
        <button 
          onClick={() => setSelectedServiceDetail(null)}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-white rounded-full bg-dark-800/80 hover:bg-dark-700 transition-colors z-10"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 mb-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gold-500/20 text-gold-400 text-[10px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            <span>{selectedServiceDetail.category} SERVICE CUSTOMIZATION</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-wide">
            {selectedServiceDetail.title}
          </h2>

          <p className="text-gray-300 text-xs leading-relaxed">
            {selectedServiceDetail.description}
          </p>
        </div>

        {/* Duration & Real-time Dynamic Price Display */}
        <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-dark-900/90 border border-gold-500/20 mb-6">
          <div>
            <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">Estimated Duration</span>
            <div className="flex items-center text-white font-semibold text-sm mt-1">
              <Clock className="w-4 h-4 text-gold-400 mr-2" />
              <span>{selectedServiceDetail.duration} Minutes</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">Custom Price</span>
              {isCustomized && (
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                  Save ₹{savedAmount}
                </span>
              )}
            </div>
            <div className="flex items-baseline space-x-2 mt-0.5">
              <span className="text-2xl font-serif font-bold text-gradient-gold">
                ₹{calculatedPrice.toLocaleString('en-IN')}
              </span>
              {isCustomized && (
                <span className="text-xs text-gray-500 line-through">
                  ₹{baseFullPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Customizable Options Section */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs font-bold text-gray-200 uppercase tracking-wider">
                Select Included Treatments:
              </h4>
              <p className="text-[11px] text-gray-400">
                Check or uncheck individual treatments to personalize your service and dynamic price.
              </p>
            </div>
            {isCustomized && (
              <button
                type="button"
                onClick={selectAllOptions}
                className="text-[11px] text-gold-400 hover:text-gold-300 flex items-center space-x-1 font-semibold"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Select All</span>
              </button>
            )}
          </div>

          <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
            {serviceOptions.map((opt) => {
              const isChecked = selectedOptionIds.includes(opt.id);
              return (
                <div
                  key={opt.id}
                  onClick={() => toggleOption(opt.id)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    isChecked
                      ? 'bg-dark-900/90 border-gold-500/40 text-white shadow-sm'
                      : 'bg-dark-900/40 border-dark-700/60 text-gray-500 hover:border-dark-600'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                        isChecked
                          ? 'bg-gradient-to-br from-gold-500 to-rose-500 border-gold-400 text-dark-900'
                          : 'border-dark-600 bg-dark-800'
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                    <div>
                      <span className={`text-xs font-semibold ${isChecked ? 'text-white' : 'text-gray-400'}`}>
                        {opt.name}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`font-serif text-xs font-bold ${
                      isChecked ? 'text-gold-400' : 'text-gray-600 line-through'
                    }`}
                  >
                    + ₹{opt.price.toLocaleString('en-IN')}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="p-3 bg-dark-900/60 rounded-xl border border-dark-800 flex items-center justify-between text-xs text-gray-300">
            <span>Selected Options: <strong>{selectedOptions.length} of {serviceOptions.length}</strong></span>
            <span className="text-gold-400 font-bold">Total: ₹{calculatedPrice.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={handleBookNow}
          className="w-full flex items-center justify-center space-x-2 py-4 rounded-xl bg-gradient-to-r from-gold-500 to-rose-500 hover:from-gold-400 hover:to-rose-400 text-dark-900 font-bold text-sm shadow-xl shadow-gold-500/20 transition-all transform hover:-translate-y-0.5"
        >
          <Calendar className="w-4 h-4" />
          <span>BOOK NOW (₹{calculatedPrice.toLocaleString('en-IN')})</span>
        </button>

      </div>
    </div>
  );
};
