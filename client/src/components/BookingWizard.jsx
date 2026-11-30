import React, { useState } from 'react';
import { useSalon } from '../context/SalonContext';
import { 
  Scissors, MapPin, Calendar, Clock, User, PlusCircle, CheckCircle2, 
  CreditCard, Tag, ArrowRight, ArrowLeft, Sparkles, QrCode, Check
} from 'lucide-react';
import { stylistsList } from './StylistDirectory';

const availableBranches = [
  { id: 'br-1', name: 'Kothrud', distance: '2.1 km', address: 'Karve Road, Pune' },
  { id: 'br-2', name: 'Baner', distance: '5.2 km', address: 'High Street Arcade, Pune' },
  { id: 'br-3', name: 'Viman Nagar', distance: '8.4 km', address: 'Phoenix Lane, Pune' },
  { id: 'br-4', name: 'Hinjewadi', distance: '12.0 km', address: 'Phase 1 Tech Park, Pune' }
];

const dateSlots = [
  '15 September', '16 September', '17 September', '18 September'
];

const timeSlots = [
  '10:00 AM', '11:30 AM', '2:00 PM', '4:30 PM', '6:00 PM', '7:30 PM'
];

export const BookingWizard = () => {
  const { 
    bookingStep, setBookingStep, 
    bookingData, setBookingData, 
    setConfirmedBooking, setActiveTab 
  } = useSalon();

  const [couponInput, setCouponInput] = useState('SALON20');
  const [couponApplied, setCouponApplied] = useState(true);

  // Compute Financial Totals
  const servicePrice = bookingData.service?.price || 1200;
  const addonsTotal = bookingData.addons
    .filter(a => a.selected)
    .reduce((sum, a) => sum + a.price, 0);
  
  const subtotal = servicePrice + addonsTotal;
  const discountAmount = couponApplied ? 150 : 0;
  const gst = Math.round((subtotal - discountAmount) * 0.18);
  const grandTotal = (subtotal - discountAmount) + gst;

  const handleNextStep = async () => {
    if (bookingStep < 9) {
      setBookingStep(bookingStep + 1);
    } else {
      // Confirm Booking with Selected Options and Dynamic Price
      const selectedOpts = bookingData.service?.selectedOptions || 
        (bookingData.service?.options || []).filter(o => o.defaultSelected) || [];

      const newBooking = {
        bookingId: 'SAL' + Math.floor(10000 + Math.random() * 90000),
        service: bookingData.service?.title || 'Hair Spa',
        serviceId: bookingData.service?.id || 'srv-1',
        servicePrice: servicePrice,
        selectedOptions: selectedOpts,
        stylist: bookingData.stylist?.name || 'Aisha',
        date: bookingData.date,
        time: bookingData.timeSlot,
        branch: bookingData.branch?.name || 'Kothrud',
        subtotal,
        discount: discountAmount,
        gst,
        total: grandTotal,
        status: 'Confirmed'
      };

      // Call backend API for server-side validation & queue entry
      try {
        const response = await fetch('http://localhost:5000/api/appointments/book', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            serviceId: bookingData.service?.id,
            serviceTitle: bookingData.service?.title,
            servicePrice: servicePrice,
            selectedOptions: selectedOpts,
            customerName: bookingData.customer?.name,
            stylistName: bookingData.stylist?.name,
            branchName: bookingData.branch?.name,
            timeSlot: bookingData.timeSlot,
            date: bookingData.date,
            addons: bookingData.addons,
            coupon: couponApplied ? 'SALON20' : '',
            discount: discountAmount
          })
        });
        if (response.ok) {
          const result = await response.json();
          if (result.booking) {
            newBooking.bookingId = result.booking.bookingId || newBooking.bookingId;
            newBooking.total = result.booking.total || newBooking.total;
          }
        }
      } catch (err) {
        console.log('Backend booking notice:', err.message);
      }

      setConfirmedBooking(newBooking);
      setBookingStep(10);
    }
  };

  const handlePrevStep = () => {
    if (bookingStep > 1) setBookingStep(bookingStep - 1);
  };

  const toggleAddon = (id) => {
    setBookingData(prev => ({
      ...prev,
      addons: prev.addons.map(a => a.id === id ? { ...a, selected: !a.selected } : a)
    }));
  };

  return (
    <section className="py-12 bg-dark-900 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Step Indicator Header */}
        <div className="mb-8 text-center">
          <span className="text-xs font-bold text-gold-400 uppercase tracking-widest">
            STEP {bookingStep} OF 10
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
            {bookingStep === 1 && "1. 📅 SELECT SERVICE"}
            {bookingStep === 2 && "2. 💇 CHOOSE PROFESSIONAL"}
            {bookingStep === 3 && "3. 🏢 SELECT SALON BRANCH"}
            {bookingStep === 4 && "4. ⏰ SELECT DATE & TIME"}
            {bookingStep === 5 && "5. 👤 CUSTOMER DETAILS"}
            {bookingStep === 6 && "6. 🧴 SELECT ADD-ONS"}
            {bookingStep === 7 && "7. 🛒 BOOKING CART"}
            {bookingStep === 8 && "8. 🏷️ PROMO CODE / COUPON"}
            {bookingStep === 9 && "9. 💳 PAYMENT METHOD"}
            {bookingStep === 10 && "10. 🎉 BOOKING CONFIRMATION"}
          </h2>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-dark-800 h-2 rounded-full mb-10 overflow-hidden border border-dark-700">
          <div 
            className="bg-gradient-to-r from-gold-500 to-rose-500 h-full transition-all duration-300"
            style={{ width: `${(bookingStep / 10) * 100}%` }}
          ></div>
        </div>

        {/* Wizard Main Card Container */}
        <div className="glass-card-gold rounded-3xl p-6 sm:p-10 border border-gold-500/30 shadow-2xl">
          
          {/* STEP 1: SELECT SERVICE */}
          {bookingStep === 1 && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-dark-900 border border-gold-500/30 flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-xl font-serif font-bold text-white">{bookingData.service?.title}</h3>
                    {bookingData.service?.selectedOptions && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gold-500/20 text-gold-400 border border-gold-500/30">
                        {bookingData.service.selectedOptions.length} Items Selected
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">{bookingData.service?.duration} Mins • Dynamic Custom Selection</p>
                </div>
                <div className="text-2xl font-serif font-bold text-gold-400">
                  ₹{servicePrice.toLocaleString('en-IN')}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-gray-300 uppercase">Selected Service Treatments:</h4>
                  <span className="text-[11px] text-gray-400 font-medium">Individual Prices Included:</span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(bookingData.service?.selectedOptions || bookingData.service?.options || (bookingData.service?.includes || []).map((name, i) => ({ id: `inc-${i}`, name, price: Math.round(servicePrice / (bookingData.service?.includes?.length || 1)) }))).map((opt, i) => (
                    <div key={opt.id || i} className="flex items-center justify-between text-xs text-gray-200 bg-dark-900/80 p-3 rounded-xl border border-dark-700/80">
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className="font-medium">{opt.name}</span>
                      </div>
                      <span className="text-gold-400 font-mono font-semibold text-[11px]">
                        ₹{opt.price?.toLocaleString('en-IN') || '0'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: SELECT STAFF */}
          {bookingStep === 2 && (
            <div className="space-y-4">
              <p className="text-xs text-gray-400">Choose your preferred master artist or select Any Available:</p>
              
              <div 
                onClick={() => setBookingData(prev => ({ ...prev, stylist: { id: 'st-any', name: 'Any Available Professional', role: 'First Available Artist', rating: 4.9 } }))}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                  bookingData.stylist?.id === 'st-any' ? 'bg-gold-500/20 border-gold-400 text-white' : 'bg-dark-900 border-dark-700 text-gray-300 hover:border-gold-500/40'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center font-bold">
                    ⚡
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Any Available Professional</h4>
                    <p className="text-xs text-gray-400">Quickest service assignment on arrival</p>
                  </div>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${bookingData.stylist?.id === 'st-any' ? 'border-gold-400 bg-gold-400' : 'border-gray-500'}`}>
                  {bookingData.stylist?.id === 'st-any' && <Check className="w-3 h-3 text-dark-900 stroke-[3]" />}
                </div>
              </div>

              {stylistsList.map(st => (
                <div 
                  key={st.id}
                  onClick={() => setBookingData(prev => ({ ...prev, stylist: st }))}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                    bookingData.stylist?.id === st.id ? 'bg-gold-500/20 border-gold-400 text-white' : 'bg-dark-900 border-dark-700 text-gray-300 hover:border-gold-500/40'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <img src={st.image} alt={st.name} className="w-12 h-12 rounded-full object-cover border border-gold-500/30" />
                    <div>
                      <h4 className="font-bold text-sm text-white">{st.name}</h4>
                      <p className="text-xs text-rose-400">{st.role} • ⭐ {st.rating}</p>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${bookingData.stylist?.id === st.id ? 'border-gold-400 bg-gold-400' : 'border-gray-500'}`}>
                    {bookingData.stylist?.id === st.id && <Check className="w-3 h-3 text-dark-900 stroke-[3]" />}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* STEP 3: SELECT BRANCH */}
          {bookingStep === 3 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {availableBranches.map(br => (
                <div
                  key={br.id}
                  onClick={() => setBookingData(prev => ({ ...prev, branch: br }))}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                    bookingData.branch?.id === br.id ? 'bg-gold-500/20 border-gold-400 text-white' : 'bg-dark-900 border-dark-700 text-gray-300 hover:border-gold-500/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-serif font-bold text-lg text-white">{br.name}</h4>
                    <span className="text-xs font-bold text-gold-400 bg-gold-500/10 px-2 py-0.5 rounded-md">
                      {br.distance}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    {br.address}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* STEP 4: DATE & TIME */}
          {bookingStep === 4 && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-3">Select Date</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {dateSlots.map(dt => (
                    <button
                      key={dt}
                      onClick={() => setBookingData(prev => ({ ...prev, date: dt }))}
                      className={`p-3 rounded-xl text-xs font-bold border transition-all ${
                        bookingData.date === dt ? 'bg-gold-500 text-dark-900 border-gold-400' : 'bg-dark-900 text-gray-300 border-dark-700 hover:border-gold-500/40'
                      }`}
                    >
                      {dt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-3">Available Time Slots</h4>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                  {timeSlots.map(ts => (
                    <button
                      key={ts}
                      onClick={() => setBookingData(prev => ({ ...prev, timeSlot: ts }))}
                      className={`py-3 rounded-xl text-xs font-semibold border transition-all ${
                        bookingData.timeSlot === ts ? 'bg-rose-500 text-white border-rose-400 shadow-md' : 'bg-dark-900 text-gray-300 border-dark-700 hover:border-rose-500/40'
                      }`}
                    >
                      {ts}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: CUSTOMER DETAILS */}
          {bookingStep === 5 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-300 uppercase block mb-1">Full Name</label>
                <input 
                  type="text"
                  value={bookingData.customer.name}
                  onChange={(e) => setBookingData(prev => ({ ...prev, customer: { ...prev.customer, name: e.target.value } }))}
                  className="w-full bg-dark-900 border border-dark-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 uppercase block mb-1">Phone Number</label>
                <input 
                  type="text"
                  value={bookingData.customer.phone}
                  onChange={(e) => setBookingData(prev => ({ ...prev, customer: { ...prev.customer, phone: e.target.value } }))}
                  className="w-full bg-dark-900 border border-dark-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 uppercase block mb-1">Email Address</label>
                <input 
                  type="email"
                  value={bookingData.customer.email}
                  onChange={(e) => setBookingData(prev => ({ ...prev, customer: { ...prev.customer, email: e.target.value } }))}
                  className="w-full bg-dark-900 border border-dark-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 uppercase block mb-1">Gender</label>
                <select
                  value={bookingData.customer.gender}
                  onChange={(e) => setBookingData(prev => ({ ...prev, customer: { ...prev.customer, gender: e.target.value } }))}
                  className="w-full bg-dark-900 border border-dark-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-gold-500"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          )}

          {/* STEP 6: ADD-ONS */}
          {bookingStep === 6 && (
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider">Enhance Your Experience with Add-ons:</h4>
              <div className="space-y-3">
                {bookingData.addons.map(ad => (
                  <div
                    key={ad.id}
                    onClick={() => toggleAddon(ad.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                      ad.selected ? 'bg-gold-500/20 border-gold-400 text-white' : 'bg-dark-900 border-dark-700 text-gray-400 hover:border-gold-500/30'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${ad.selected ? 'border-gold-400 bg-gold-400' : 'border-gray-500'}`}>
                        {ad.selected && <Check className="w-3 h-3 text-dark-900 stroke-[3]" />}
                      </div>
                      <span className="font-bold text-sm text-white">{ad.title}</span>
                    </div>
                    <span className="font-serif font-bold text-gold-400 text-sm">+ ₹{ad.price}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 7: BOOKING CART */}
          {bookingStep === 7 && (
            <div className="space-y-4">
              <div className="p-4 bg-dark-900 rounded-2xl border border-dark-700 space-y-3">
                <div className="flex justify-between text-sm text-white font-bold pb-2 border-b border-dark-800">
                  <div>
                    <span>{bookingData.service?.title}</span>
                    <span className="block text-[11px] text-gray-400 font-normal">
                      Customized ({bookingData.service?.selectedOptions?.length || bookingData.service?.includes?.length || 0} treatments included)
                    </span>
                  </div>
                  <span>₹{servicePrice}</span>
                </div>

                {/* Selected Options Mini Breakdown */}
                {bookingData.service?.selectedOptions && bookingData.service.selectedOptions.length > 0 && (
                  <div className="py-2 border-b border-dark-800/80 space-y-1">
                    <span className="text-[10px] text-gold-400 uppercase font-bold tracking-wider block mb-1">
                      Included Custom Treatments:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {bookingData.service.selectedOptions.map(opt => (
                        <span key={opt.id} className="text-[11px] bg-dark-800 text-gray-300 px-2 py-0.5 rounded border border-dark-700">
                          {opt.name} <strong className="text-gold-400">₹{opt.price}</strong>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {bookingData.addons.filter(a => a.selected).map(a => (
                  <div key={a.id} className="flex justify-between text-xs text-gray-300">
                    <span>+ {a.title}</span>
                    <span>₹{a.price}</span>
                  </div>
                ))}

                <div className="pt-3 border-t border-dark-800 space-y-1 text-xs">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal:</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {couponApplied && (
                    <div className="flex justify-between text-emerald-400 font-semibold">
                      <span>Promo Code (SALON20):</span>
                      <span>- ₹150</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-400">
                    <span>GST (18%):</span>
                    <span>₹{gst}</span>
                  </div>
                  <div className="flex justify-between text-base font-serif font-bold text-gold-400 pt-2 border-t border-dark-700">
                    <span>TOTAL AMOUNT:</span>
                    <span>₹{grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 8: COUPON */}
          {bookingStep === 8 && (
            <div className="space-y-6">
              <div className="p-4 bg-dark-900 rounded-2xl border border-gold-500/30 flex items-center gap-3">
                <Tag className="w-5 h-5 text-gold-400 shrink-0" />
                <input 
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Enter Promo Code"
                  className="w-full bg-transparent text-sm text-white font-mono uppercase focus:outline-none"
                />
                <button
                  onClick={() => setCouponApplied(true)}
                  className="px-4 py-2 bg-gold-500 text-dark-900 font-bold rounded-xl text-xs hover:bg-gold-400 transition-colors"
                >
                  APPLY
                </button>
              </div>

              {couponApplied && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center justify-between">
                  <span>SALON20 Applied — 20% OFF (Saved ₹150)</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
              )}
            </div>
          )}

          {/* STEP 9: PAYMENT */}
          {bookingStep === 9 && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">Select Payment Method:</h4>
              {['UPI (Google Pay / PhonePe)', 'Credit / Debit Card', 'Net Banking', 'Cash at Salon', 'Gift Card / Membership Credits'].map(pm => (
                <div
                  key={pm}
                  onClick={() => setBookingData(prev => ({ ...prev, paymentMethod: pm }))}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                    bookingData.paymentMethod === pm ? 'bg-gold-500/20 border-gold-400 text-white' : 'bg-dark-900 border-dark-700 text-gray-300 hover:border-gold-500/30'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <CreditCard className="w-4 h-4 text-gold-400" />
                    <span className="font-bold text-xs">{pm}</span>
                  </div>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${bookingData.paymentMethod === pm ? 'border-gold-400 bg-gold-400' : 'border-gray-500'}`}>
                    {bookingData.paymentMethod === pm && <div className="w-1.5 h-1.5 bg-dark-900 rounded-full" />}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* STEP 10: CONFIRMATION */}
          {bookingStep === 10 && (
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">BOOKING CONFIRMED ✓</span>
                <h3 className="text-2xl font-serif font-bold text-white mt-1">
                  ID: <span className="text-gold-400 font-mono">{confirmedBooking.bookingId}</span>
                </h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-dark-900 rounded-2xl border border-dark-700 text-left text-xs">
                <div>
                  <span className="text-gray-500 block">Service</span>
                  <span className="text-white font-bold">{confirmedBooking.service}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Stylist</span>
                  <span className="text-white font-bold">{confirmedBooking.stylist}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Date & Time</span>
                  <span className="text-white font-bold">{confirmedBooking.date} • {confirmedBooking.time}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Salon Branch</span>
                  <span className="text-white font-bold">{confirmedBooking.branch}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Total Paid</span>
                  <span className="text-gold-400 font-serif font-bold text-sm">₹{confirmedBooking.total}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Status</span>
                  <span className="text-emerald-400 font-bold">Confirmed</span>
                </div>
              </div>

              {/* Confirmed Options List */}
              {confirmedBooking.selectedOptions && confirmedBooking.selectedOptions.length > 0 && (
                <div className="p-4 bg-dark-900/90 rounded-2xl border border-gold-500/20 text-left space-y-2">
                  <span className="text-[10px] text-gold-400 font-bold uppercase tracking-wider block">
                    Confirmed Custom Treatments ({confirmedBooking.selectedOptions.length}):
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {confirmedBooking.selectedOptions.map(opt => (
                      <div key={opt.id} className="flex items-center justify-between p-2 rounded-lg bg-dark-800 text-gray-200">
                        <span className="flex items-center">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-1.5" />
                          {opt.name}
                        </span>
                        <span className="font-mono text-gold-400/90 text-[11px]">₹{opt.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* QR Code view */}
              <div className="p-4 bg-white rounded-2xl inline-block shadow-xl">
                <QrCode className="w-24 h-24 text-dark-900 mx-auto" />
                <span className="text-[10px] text-dark-900 font-mono font-bold block mt-1">SCAN AT RECEPTION</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => alert('Appointment added to Google / Apple Calendar!')}
                  className="flex-1 py-3 bg-dark-800 hover:bg-dark-700 text-white text-xs font-bold rounded-xl border border-dark-700 transition-colors"
                >
                  📅 ADD TO CALENDAR
                </button>
                <button
                  onClick={() => setActiveTab('queue')}
                  className="flex-1 py-3 bg-gradient-to-r from-gold-500 to-rose-500 hover:from-gold-400 hover:to-rose-400 text-dark-900 text-xs font-bold rounded-xl shadow-lg transition-all"
                >
                  VIEW LIVE RECEPTION QUEUE
                </button>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          {bookingStep < 10 && (
            <div className="flex items-center justify-between pt-8 border-t border-dark-800 mt-8">
              <button
                onClick={handlePrevStep}
                disabled={bookingStep === 1}
                className="flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold text-gray-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>BACK</span>
              </button>

              <button
                onClick={handleNextStep}
                className="flex items-center space-x-2 px-8 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-rose-500 hover:from-gold-400 hover:to-rose-400 text-dark-900 font-bold text-xs shadow-lg shadow-gold-500/20 transition-all"
              >
                <span>{bookingStep === 9 ? "CONFIRM & PAY" : "CONTINUE"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};
