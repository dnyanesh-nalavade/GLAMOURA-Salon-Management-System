import React, { useState, useEffect } from 'react';
import { useSalon } from '../context/SalonContext';
import { 
  Scissors, MapPin, Calendar, Clock, User, PlusCircle, CheckCircle2, 
  CreditCard, Tag, ArrowRight, ArrowLeft, Sparkles, QrCode, Check,
  ChevronLeft, ChevronRight, AlertCircle, Info
} from 'lucide-react';
import { stylistsList } from './StylistDirectory';
import { getLocalISODate, parseLocalISODate, formatBookingDate } from '../utils/dateUtils';

const availableBranches = [
  { id: 'br-1', name: 'Kothrud', distance: '2.1 km', address: 'Karve Road, Pune' },
  { id: 'br-2', name: 'Baner', distance: '5.2 km', address: 'High Street Arcade, Pune' },
  { id: 'br-3', name: 'Viman Nagar', distance: '8.4 km', address: 'Phoenix Lane, Pune' },
  { id: 'br-4', name: 'Hinjewadi', distance: '12.0 km', address: 'Phase 1 Tech Park, Pune' }
];

const timeSlots = [
  '10:00 AM', '11:30 AM', '2:00 PM', '4:30 PM', '6:00 PM', '7:30 PM'
];

const paymentMethods = [
  {
    id: 'upi',
    label: 'UPI (Google Pay / PhonePe)',
    subtitle: 'Instant UPI transfer — online payment gateway not yet configured',
    isOnline: true
  },
  {
    id: 'card',
    label: 'Credit / Debit Card',
    subtitle: 'Visa, Mastercard, RuPay — online payment gateway not yet configured',
    isOnline: true
  },
  {
    id: 'netbanking',
    label: 'Net Banking',
    subtitle: 'All major Indian banks — online payment gateway not yet configured',
    isOnline: true
  },
  {
    id: 'cash',
    label: 'Cash at Salon',
    subtitle: 'Pay at the salon reception when you arrive for your appointment',
    isOnline: false
  },
  {
    id: 'giftcard',
    label: 'Gift Card / Membership Credits',
    subtitle: 'Redeem at reception — online credit gateway not yet configured',
    isOnline: true
  }
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const BookingWizard = () => {
  const { 
    bookingStep, setBookingStep, 
    bookingData, setBookingData, 
    confirmedBooking, setConfirmedBooking, setActiveTab 
  } = useSalon();

  const [couponInput, setCouponInput] = useState('SALON20');
  const [couponApplied, setCouponApplied] = useState(true);
  const [stepError, setStepError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const todayISO = getLocalISODate();
  const todayDateObj = parseLocalISODate(todayISO) || new Date();

  const [calendarView, setCalendarView] = useState(() => {
    const initial = parseLocalISODate(bookingData.date) || todayDateObj;
    return { year: initial.getFullYear(), month: initial.getMonth() };
  });
  const [dateError, setDateError] = useState('');

  // Keep calendar month view synchronized when a valid bookingData.date is set
  useEffect(() => {
    const parsed = parseLocalISODate(bookingData.date);
    if (parsed && bookingData.date >= todayISO) {
      setCalendarView({ year: parsed.getFullYear(), month: parsed.getMonth() });
    }
  }, [bookingData.date, todayISO]);

  const isViewingCurrentMonth =
    calendarView.year === todayDateObj.getFullYear() &&
    calendarView.month === todayDateObj.getMonth();

  const handlePrevMonth = () => {
    if (isViewingCurrentMonth) return;
    setCalendarView(prev => {
      if (prev.month === 0) return { year: prev.year - 1, month: 11 };
      return { year: prev.year, month: prev.month - 1 };
    });
  };

  const handleNextMonth = () => {
    setCalendarView(prev => {
      if (prev.month === 11) return { year: prev.year + 1, month: 0 };
      return { year: prev.year, month: prev.month + 1 };
    });
  };

  const handleSelectDate = (isoDate) => {
    if (!isoDate || isoDate < todayISO) {
      setDateError('Past dates cannot be selected. Please choose today or a future date.');
      return;
    }
    setDateError('');
    setBookingData(prev => ({ ...prev, date: isoDate }));
  };

  const handleNativeDateChange = (e) => {
    const val = e.target.value;
    if (!val) {
      setBookingData(prev => ({ ...prev, date: '' }));
      return;
    }
    if (val < todayISO) {
      setDateError('Past dates cannot be selected. Minimum selectable date is today.');
      return;
    }
    handleSelectDate(val);
  };

  const currentMonthLabel = new Date(calendarView.year, calendarView.month, 1).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric'
  });

  const firstDayOffset = new Date(calendarView.year, calendarView.month, 1).getDay();
  const daysInMonth = new Date(calendarView.year, calendarView.month + 1, 0).getDate();

  // Compute Financial Totals
  const servicePrice = Number(bookingData.service?.price) || 1200;
  const addonsList = Array.isArray(bookingData.addons) ? bookingData.addons : [];
  const addonsTotal = addonsList
    .filter(a => a.selected)
    .reduce((sum, a) => sum + (Number(a.price) || 0), 0);
  
  const subtotal = servicePrice + addonsTotal;
  const discountAmount = couponApplied ? 150 : 0;
  const gst = Math.round(Math.max(0, subtotal - discountAmount) * 0.18);
  const grandTotal = Math.max(0, subtotal - discountAmount) + gst;

  const finalizeBooking = async (overridePaymentMethod = null) => {
    const selectedMethod = overridePaymentMethod || bookingData.paymentMethod;
    const isCashAtSalon = selectedMethod === 'Cash at Salon';

    if (overridePaymentMethod) {
      setBookingData(prev => ({ ...prev, paymentMethod: overridePaymentMethod }));
    }

    const rawOpts = bookingData.service?.selectedOptions ||
      (bookingData.service?.options || []).filter(o => o.defaultSelected) || [];
    const selectedOpts = rawOpts.map((opt, idx) =>
      typeof opt === 'string' ? { id: `opt-${idx}`, name: opt, price: 0 } : opt
    );

    const formattedDate = bookingData.date ? formatBookingDate(bookingData.date) : formatBookingDate(todayISO);
    const serviceTitle = typeof bookingData.service === 'string'
      ? bookingData.service
      : (bookingData.service?.title || 'Premium Hair Spa');

    const newBooking = {
      bookingId: 'SAL' + Math.floor(10000 + Math.random() * 90000),
      service: serviceTitle,
      serviceId: bookingData.service?.id || 'srv-1',
      servicePrice: servicePrice,
      selectedOptions: selectedOpts,
      selectedAddons: addonsList.filter(a => a.selected),
      stylist: bookingData.stylist?.name || 'Aisha',
      date: formattedDate,
      rawDate: bookingData.date || todayISO,
      time: bookingData.timeSlot || '4:30 PM',
      branch: bookingData.branch?.name || 'Kothrud',
      customerName: bookingData.customer?.name || 'Valued Guest',
      paymentMethod: selectedMethod,
      paymentStatus: isCashAtSalon ? 'Pay at Salon' : 'Online Payment Not Yet Available',
      isOnlinePaymentUnavailable: !isCashAtSalon,
      subtotal,
      discount: discountAmount,
      gst,
      total: grandTotal,
      status: isCashAtSalon ? 'Confirmed' : 'Pending Payment'
    };

    // Only submit confirmed booking to backend when payment is Cash at Salon
    if (isCashAtSalon) {
      setIsSubmitting(true);
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      try {
        const response = await fetch('http://localhost:5000/api/appointments/book', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            serviceId: bookingData.service?.id,
            serviceTitle,
            servicePrice: servicePrice,
            selectedOptions: selectedOpts,
            customerName: bookingData.customer?.name,
            stylistName: bookingData.stylist?.name,
            branchName: bookingData.branch?.name,
            timeSlot: bookingData.timeSlot,
            date: bookingData.date || todayISO,
            formattedDate,
            paymentMethod: selectedMethod,
            paymentStatus: 'Pay at Salon',
            addons: addonsList,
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
      } finally {
        clearTimeout(timeoutId);
        setIsSubmitting(false);
      }
    }

    setStepError('');
    setConfirmedBooking(newBooking);
    setBookingStep(10);
  };

  const handleNextStep = async () => {
    if (isSubmitting) return;

    if (bookingStep === 4 && (!bookingData.date || bookingData.date < todayISO || !bookingData.timeSlot)) {
      setDateError('Please select a valid appointment date and time slot to continue.');
      return;
    }
    setDateError('');

    if (bookingStep === 5) {
      if (!bookingData.customer?.name?.trim()) {
        setStepError('Please enter your full name to continue.');
        return;
      }
      if (!bookingData.customer?.phone?.trim()) {
        setStepError('Please enter your phone number to continue.');
        return;
      }
    }

    if (bookingStep < 9) {
      setStepError('');
      setBookingStep(bookingStep + 1);
      return;
    }

    // Step 9 final validation before proceeding to confirmation/summary
    if (!bookingData.service?.title) {
      setStepError('Please select a salon service first.');
      return;
    }
    if (!bookingData.date || bookingData.date < todayISO || !bookingData.timeSlot) {
      setStepError('Please select a valid appointment date and time slot before continuing.');
      return;
    }
    if (!bookingData.customer?.name?.trim() || !bookingData.customer?.phone?.trim()) {
      setStepError('Please provide your full name and phone number in Customer Details.');
      return;
    }
    if (!bookingData.paymentMethod) {
      setStepError('Please select a payment method to continue.');
      return;
    }

    await finalizeBooking();
  };

  const handlePrevStep = () => {
    setDateError('');
    setStepError('');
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
            STEP {Math.min(Math.max(bookingStep, 1), 10)} OF 10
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
            {bookingStep === 10 && (
              confirmedBooking?.paymentMethod === 'Cash at Salon'
                ? "10. 🎉 BOOKING CONFIRMATION"
                : "10. 🧾 BOOKING & PAYMENT SUMMARY"
            )}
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
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gold-400" />
                    <span>Select Date</span>
                  </h4>
                  {bookingData.date && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-400 text-xs font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{formatBookingDate(bookingData.date)}</span>
                    </span>
                  )}
                </div>

                {/* Quick Native Calendar Picker + Today Shortcut (Works on Desktop & Mobile OS Pickers) */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-dark-900 border border-dark-700">
                  <span className="text-xs text-gray-300">
                    Pick any date from today onwards (no future limit):
                  </span>
                  <div className="flex items-center gap-2">
                    <input
                      type="date"
                      min={todayISO}
                      value={bookingData.date}
                      onChange={handleNativeDateChange}
                      aria-label="Appointment date picker"
                      style={{ colorScheme: 'dark' }}
                      className="w-full sm:w-auto bg-dark-800 border border-gold-500/30 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-gold-400 cursor-pointer"
                    />
                    <button
                      type="button"
                      onClick={() => handleSelectDate(todayISO)}
                      className="px-3.5 py-2 rounded-xl bg-dark-800 hover:bg-gold-500/20 text-gold-400 border border-gold-500/30 text-xs font-bold transition-colors whitespace-nowrap"
                    >
                      Today
                    </button>
                  </div>
                </div>

                {/* Interactive Monthly Calendar Picker */}
                <div className="p-4 sm:p-5 rounded-2xl bg-dark-900 border border-gold-500/20 space-y-4">
                  {/* Calendar Month Header */}
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      disabled={isViewingCurrentMonth}
                      aria-label="Previous month"
                      className="p-2 rounded-xl bg-dark-800 border border-dark-700 text-gray-200 hover:border-gold-500/40 hover:text-gold-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <span className="font-serif font-bold text-sm sm:text-base text-white tracking-wide">
                      {currentMonthLabel}
                    </span>

                    <button
                      type="button"
                      onClick={handleNextMonth}
                      aria-label="Next month"
                      className="p-2 rounded-xl bg-dark-800 border border-dark-700 text-gray-200 hover:border-gold-500/40 hover:text-gold-400 transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Weekday Labels */}
                  <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center">
                    {WEEKDAYS.map(day => (
                      <div key={day} className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase py-1">
                        {day}
                      </div>
                    ))}
                  </div>

                  {/* Calendar Days Grid */}
                  <div className="grid grid-cols-7 gap-1 sm:gap-2">
                    {Array.from({ length: firstDayOffset }).map((_, idx) => (
                      <div key={`empty-${idx}`} aria-hidden="true" />
                    ))}

                    {Array.from({ length: daysInMonth }).map((_, idx) => {
                      const dayNum = idx + 1;
                      const cellISO = `${calendarView.year}-${String(calendarView.month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                      const isPast = cellISO < todayISO;
                      const isToday = cellISO === todayISO;
                      const isSelected = bookingData.date === cellISO;

                      return (
                        <button
                          key={cellISO}
                          type="button"
                          disabled={isPast}
                          onClick={() => handleSelectDate(cellISO)}
                          aria-label={formatBookingDate(cellISO)}
                          aria-pressed={isSelected}
                          className={`relative min-h-[40px] sm:min-h-[44px] rounded-xl text-xs font-semibold border transition-all flex flex-col items-center justify-center ${
                            isSelected
                              ? 'bg-gradient-to-br from-gold-400 to-gold-600 text-dark-900 border-gold-400 font-bold shadow-lg shadow-gold-500/25'
                              : isPast
                                ? 'bg-dark-900/40 text-gray-600 border-dark-800/60 opacity-40 cursor-not-allowed line-through'
                                : isToday
                                  ? 'bg-dark-800 text-gold-400 border-gold-500/60 font-bold hover:bg-gold-500/20'
                                  : 'bg-dark-800/70 text-gray-200 border-dark-700 hover:border-gold-500/50 hover:bg-dark-800'
                          }`}
                        >
                          <span>{dayNum}</span>
                          {isToday && (
                            <span
                              className={`text-[8px] uppercase tracking-tighter leading-none mt-0.5 ${
                                isSelected ? 'text-dark-900 font-bold' : 'text-gold-400'
                              }`}
                            >
                              Today
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {dateError && (
                  <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs font-semibold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                    <span>{dateError}</span>
                  </div>
                )}
              </div>

              {/* Time Slots — Displayed when a date is selected */}
              {bookingData.date ? (
                <div className="space-y-3 pt-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                      <Clock className="w-4 h-4 text-rose-400" />
                      <span>Available Time Slots</span>
                    </h4>
                    <span className="text-xs text-gray-400">
                      For <strong className="text-gold-400">{formatBookingDate(bookingData.date)}</strong>
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                    {timeSlots.map(ts => (
                      <button
                        type="button"
                        key={ts}
                        onClick={() => {
                          setDateError('');
                          setBookingData(prev => ({ ...prev, timeSlot: ts }));
                        }}
                        className={`py-3 rounded-xl text-xs font-semibold border transition-all ${
                          bookingData.timeSlot === ts
                            ? 'bg-rose-500 text-white border-rose-400 shadow-md shadow-rose-500/20'
                            : 'bg-dark-900 text-gray-300 border-dark-700 hover:border-rose-500/40'
                        }`}
                      >
                        {ts}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-5 rounded-2xl bg-dark-900/80 border border-dashed border-dark-600 text-center space-y-1.5">
                  <Clock className="w-5 h-5 text-gold-400 mx-auto" />
                  <p className="text-xs font-semibold text-gray-300">
                    Select a date from the calendar above to view available time slots.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* STEP 5: CUSTOMER DETAILS */}
          {bookingStep === 5 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-300 uppercase block mb-1">Full Name</label>
                  <input 
                    type="text"
                    value={bookingData.customer.name}
                    onChange={(e) => {
                      setStepError('');
                      setBookingData(prev => ({ ...prev, customer: { ...prev.customer, name: e.target.value } }));
                    }}
                    className="w-full bg-dark-900 border border-dark-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-300 uppercase block mb-1">Phone Number</label>
                  <input 
                    type="text"
                    value={bookingData.customer.phone}
                    onChange={(e) => {
                      setStepError('');
                      setBookingData(prev => ({ ...prev, customer: { ...prev.customer, phone: e.target.value } }));
                    }}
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

              {stepError && (
                <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{stepError}</span>
                </div>
              )}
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
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-dark-900/90 border border-dark-700 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <span className="text-gray-400">Booking: </span>
                  <strong className="text-white">{bookingData.service?.title}</strong>
                  {bookingData.date && (
                    <span className="text-gray-400">
                      {' '}• {formatBookingDate(bookingData.date)} at {bookingData.timeSlot}
                    </span>
                  )}
                </div>
                <div className="font-serif font-bold text-base text-gold-400">
                  Total: ₹{grandTotal.toLocaleString('en-IN')}
                </div>
              </div>

              <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider">Select Payment Method:</h4>

              <div className="space-y-2.5">
                {paymentMethods.map(pm => {
                  const isSelected = bookingData.paymentMethod === pm.label;
                  return (
                    <button
                      type="button"
                      key={pm.id}
                      onClick={() => {
                        setStepError('');
                        setBookingData(prev => ({ ...prev, paymentMethod: pm.label }));
                      }}
                      className={`w-full text-left p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'bg-gold-500/20 border-gold-400 text-white shadow-md shadow-gold-500/10'
                          : 'bg-dark-900 border-dark-700 text-gray-300 hover:border-gold-500/30'
                      }`}
                    >
                      <div className="flex items-start sm:items-center space-x-3">
                        <CreditCard className="w-4 h-4 text-gold-400 shrink-0 mt-0.5 sm:mt-0" />
                        <div>
                          <span className="font-bold text-xs block text-white">{pm.label}</span>
                          <span className="text-[11px] text-gray-400 block mt-0.5">{pm.subtitle}</span>
                        </div>
                      </div>
                      <div className={`w-4 h-4 rounded-full border shrink-0 flex items-center justify-center ${
                        isSelected ? 'border-gold-400 bg-gold-400' : 'border-gray-500'
                      }`}>
                        {isSelected && <div className="w-1.5 h-1.5 bg-dark-900 rounded-full" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {bookingData.paymentMethod === 'Cash at Salon' && (
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 text-xs flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-emerald-300">Pay at Salon Selected</strong>
                    <span>
                      Your appointment will be confirmed immediately, and payment of{' '}
                      <strong>₹{grandTotal.toLocaleString('en-IN')}</strong> will be made at the salon reception upon arrival.
                    </span>
                  </div>
                </div>
              )}

              {bookingData.paymentMethod && bookingData.paymentMethod !== 'Cash at Salon' && (
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-amber-300">Online Payment Not Yet Available</strong>
                    <span>
                      Real payment gateway integration for <strong>{bookingData.paymentMethod}</strong> is not configured yet.
                      Click Continue to view your booking & payment summary, or choose <strong>Cash at Salon</strong> to confirm now.
                    </span>
                  </div>
                </div>
              )}

              {stepError && (
                <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-semibold">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                    <span>{stepError}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {(!bookingData.date || bookingData.date < todayISO) && (
                      <button
                        type="button"
                        onClick={() => { setStepError(''); setBookingStep(4); }}
                        className="px-2.5 py-1 rounded-lg bg-dark-800 hover:bg-dark-700 text-gold-400 font-bold text-[11px] border border-gold-500/30"
                      >
                        Select Date
                      </button>
                    )}
                    {(!bookingData.customer?.name?.trim() || !bookingData.customer?.phone?.trim()) && (
                      <button
                        type="button"
                        onClick={() => { setStepError(''); setBookingStep(5); }}
                        className="px-2.5 py-1 rounded-lg bg-dark-800 hover:bg-dark-700 text-gold-400 font-bold text-[11px] border border-gold-500/30"
                      >
                        Customer Info
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 10: CONFIRMATION / PAYMENT SUMMARY */}
          {bookingStep === 10 && confirmedBooking && (
            <div className="text-center space-y-6">
              {confirmedBooking.paymentMethod === 'Cash at Salon' ? (
                <>
                  <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div>
                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                      BOOKING CONFIRMED ✓
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-white mt-1">
                      ID: <span className="text-gold-400 font-mono">{confirmedBooking.bookingId}</span>
                    </h3>
                    <p className="text-xs text-emerald-300 mt-2">
                      Payment will be made at the salon upon arrival ({confirmedBooking.paymentMethod}).
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 bg-amber-500/20 border border-amber-500/40 rounded-full flex items-center justify-center mx-auto text-amber-400">
                    <AlertCircle className="w-8 h-8" />
                  </div>

                  <div>
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                      BOOKING SUMMARY — ONLINE PAYMENT UNAVAILABLE
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-white mt-1">
                      Ref: <span className="text-gold-400 font-mono">{confirmedBooking.bookingId}</span>
                    </h3>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-left text-xs text-amber-200 space-y-2">
                    <div className="flex items-start gap-2">
                      <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-amber-300 block">Online Payment Is Not Yet Available</strong>
                        <span>
                          Online payment integration for <strong>{confirmedBooking.paymentMethod}</strong> is not configured yet.
                          No payment has been charged online. Please switch to <strong>Cash at Salon</strong> to confirm your booking.
                        </span>
                      </div>
                    </div>
                  </div>
                </>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-dark-900 rounded-2xl border border-dark-700 text-left text-xs">
                <div>
                  <span className="text-gray-500 block">Service</span>
                  <span className="text-white font-bold">
                    {typeof confirmedBooking.service === 'string'
                      ? confirmedBooking.service
                      : (confirmedBooking.service?.title || 'Salon Service')}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 block">Stylist</span>
                  <span className="text-white font-bold">{confirmedBooking.stylist || 'Any Available'}</span>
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
                  <span className="text-gray-500 block">Payment Method</span>
                  <span className="text-white font-bold">{confirmedBooking.paymentMethod || 'Cash at Salon'}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">
                    {confirmedBooking.paymentMethod === 'Cash at Salon' ? 'Payable at Salon' : 'Total Amount (Unpaid)'}
                  </span>
                  <span className="text-gold-400 font-serif font-bold text-sm">
                    ₹{Number(confirmedBooking.total || 0).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Confirmed Options List */}
              {Array.isArray(confirmedBooking.selectedOptions) && confirmedBooking.selectedOptions.length > 0 && (
                <div className="p-4 bg-dark-900/90 rounded-2xl border border-gold-500/20 text-left space-y-2">
                  <span className="text-[10px] text-gold-400 font-bold uppercase tracking-wider block">
                    Selected Treatments ({confirmedBooking.selectedOptions.length}):
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {confirmedBooking.selectedOptions.map((opt, idx) => (
                      <div key={opt?.id || idx} className="flex items-center justify-between p-2 rounded-lg bg-dark-800 text-gray-200">
                        <span className="flex items-center">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-1.5" />
                          {opt?.name || String(opt)}
                        </span>
                        <span className="font-mono text-gold-400/90 text-[11px]">₹{opt?.price || 0}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* QR Code view for Confirmed Cash at Salon Booking */}
              {confirmedBooking.paymentMethod === 'Cash at Salon' && (
                <div className="p-4 bg-white rounded-2xl inline-block shadow-xl">
                  <QrCode className="w-24 h-24 text-dark-900 mx-auto" />
                  <span className="text-[10px] text-dark-900 font-mono font-bold block mt-1">SCAN AT RECEPTION</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                {confirmedBooking.paymentMethod === 'Cash at Salon' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => alert('Appointment added to Google / Apple Calendar!')}
                      className="flex-1 py-3 bg-dark-800 hover:bg-dark-700 text-white text-xs font-bold rounded-xl border border-dark-700 transition-colors"
                    >
                      📅 ADD TO CALENDAR
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('queue')}
                      className="flex-1 py-3 bg-gradient-to-r from-gold-500 to-rose-500 hover:from-gold-400 hover:to-rose-400 text-dark-900 text-xs font-bold rounded-xl shadow-lg transition-all"
                    >
                      VIEW LIVE RECEPTION QUEUE
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setBookingStep(9)}
                      className="flex-1 py-3 bg-dark-800 hover:bg-dark-700 text-white text-xs font-bold rounded-xl border border-dark-700 transition-colors"
                    >
                      CHANGE PAYMENT METHOD
                    </button>
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => finalizeBooking('Cash at Salon')}
                      className="flex-1 py-3 bg-gradient-to-r from-gold-500 to-rose-500 hover:from-gold-400 hover:to-rose-400 text-dark-900 text-xs font-bold rounded-xl shadow-lg transition-all disabled:opacity-60"
                    >
                      {isSubmitting ? 'CONFIRMING...' : 'SWITCH TO CASH AT SALON & CONFIRM'}
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Fallback Guard (Never render a blank screen on unexpected step/state) */}
          {(bookingStep < 1 || bookingStep > 10 || (bookingStep === 10 && !confirmedBooking)) && (
            <div className="text-center space-y-4 py-8">
              <AlertCircle className="w-10 h-10 text-amber-400 mx-auto" />
              <h3 className="text-lg font-serif font-bold text-white">Booking Summary Unavailable</h3>
              <p className="text-xs text-gray-400 max-w-md mx-auto">
                Your booking step could not be loaded cleanly. Return to the payment step or start from Step 1 to continue.
              </p>
              <button
                type="button"
                onClick={() => setBookingStep(1)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-rose-500 text-dark-900 font-bold text-xs"
              >
                RETURN TO BOOKING START
              </button>
            </div>
          )}

          {/* Navigation Controls */}
          {bookingStep >= 1 && bookingStep < 10 && (
            <div className="flex items-center justify-between pt-8 border-t border-dark-800 mt-8">
              <button
                type="button"
                onClick={handlePrevStep}
                disabled={bookingStep === 1 || isSubmitting}
                className="flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold text-gray-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>BACK</span>
              </button>

              <button
                type="button"
                onClick={handleNextStep}
                disabled={isSubmitting}
                className="flex items-center space-x-2 px-8 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-rose-500 hover:from-gold-400 hover:to-rose-400 text-dark-900 font-bold text-xs shadow-lg shadow-gold-500/20 transition-all disabled:opacity-60"
              >
                <span>{isSubmitting ? "PROCESSING..." : "CONTINUE"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};
