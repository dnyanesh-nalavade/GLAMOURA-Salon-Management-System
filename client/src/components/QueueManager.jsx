import React, { useState } from 'react';
import { useSalon } from '../context/SalonContext';
import { 
  Clock, Play, Pause, CheckCircle2, QrCode, UserCheck, 
  RotateCcw, Star, DollarSign, HeartHandshake, ShieldCheck, Sparkles, Receipt
} from 'lucide-react';

export const QueueManager = () => {
  const { 
    queue, setQueue, 
    timerState, setTimerState, toggleTimer, formatTimer,
    confirmedBooking, customerProfile, setActiveTab 
  } = useSalon();

  const [selectedTip, setSelectedTip] = useState(100);
  const [customTip, setCustomTip] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [ratings, setRatings] = useState({ stylist: 5, service: 5, cleanliness: 5, overall: 5 });
  const [activeQueueTab, setActiveQueueTab] = useState('queue'); // 'queue' | 'timer' | 'bill' | 'review'

  const updateQueueStatus = (id, newStatus) => {
    setQueue(prev => prev.map(item => item.id === id ? { ...item, status: newStatus } : item));
    if (newStatus === 'In Service') {
      setTimerState(prev => ({ ...prev, active: true }));
      setActiveQueueTab('timer');
    }
  };

  return (
    <section className="py-12 bg-dark-900 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header Banner & Reminders (Section 16 & 17) */}
        <div className="glass-card-gold rounded-3xl p-6 border border-gold-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-0.5 rounded-full bg-gold-500/20 text-gold-400 text-[10px] font-bold uppercase">
              <Sparkles className="w-3 h-3" />
              <span>APPOINTMENT REMINDER</span>
            </div>
            <h3 className="text-xl font-serif font-bold text-white">YOUR APPOINTMENT IS TODAY</h3>
            <p className="text-xs text-gray-300">
              {confirmedBooking.service} with <strong className="text-rose-400">{confirmedBooking.stylist}</strong> at <strong className="text-gold-400">{confirmedBooking.time}</strong> ({confirmedBooking.branch} Branch)
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 bg-white rounded-xl text-center shadow-lg">
              <QrCode className="w-12 h-12 text-dark-900 mx-auto" />
              <span className="text-[9px] text-dark-900 font-mono font-bold block">SAL10245</span>
            </div>
            <div className="space-y-2">
              <button 
                onClick={() => alert('Check-in Request Sent to Reception!')}
                className="w-full px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-dark-900 font-bold rounded-xl text-xs flex items-center justify-center space-x-1.5 shadow-md"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>CHECK-IN NOW</span>
              </button>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 bg-dark-800 text-gray-300 text-[11px] font-semibold rounded-lg hover:text-white border border-dark-700">Reschedule</button>
                <button className="px-3 py-1.5 bg-dark-800 text-rose-400 text-[11px] font-semibold rounded-lg hover:text-rose-300 border border-dark-700">Cancel</button>
              </div>
            </div>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center justify-center space-x-2 border-b border-dark-800 pb-4 overflow-x-auto">
          <button 
            onClick={() => setActiveQueueTab('queue')}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${activeQueueTab === 'queue' ? 'bg-gold-500 text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'}`}
          >
            📋 Today's Queue (#18)
          </button>
          <button 
            onClick={() => setActiveQueueTab('timer')}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${activeQueueTab === 'timer' ? 'bg-rose-500 text-white' : 'bg-dark-800 text-gray-400 hover:text-white'}`}
          >
            ⏱️ Service Timer (#20)
          </button>
          <button 
            onClick={() => setActiveQueueTab('bill')}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${activeQueueTab === 'bill' ? 'bg-emerald-500 text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'}`}
          >
            💰 Service Bill & Tip (#28-30)
          </button>
          <button 
            onClick={() => setActiveQueueTab('review')}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${activeQueueTab === 'review' ? 'bg-amber-500 text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'}`}
          >
            ⭐ Review & Rebook (#31-32)
          </button>
        </div>

        {/* TAB 1: TODAY'S QUEUE (Section 18 & 19) */}
        {activeQueueTab === 'queue' && (
          <div className="space-y-6">
            <h3 className="text-xl font-serif font-bold text-white">TODAY'S LIVE SALON QUEUE</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {queue.map((item, idx) => (
                <div 
                  key={item.id}
                  className={`glass-card p-5 rounded-2xl border transition-all ${
                    item.status === 'In Service' ? 'border-rose-500/50 bg-rose-500/10' : 
                    item.status === 'Waiting' ? 'border-amber-500/40 bg-amber-500/5' : 'border-emerald-500/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-gold-400 font-mono">#{idx + 1} {item.bookingId}</span>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      item.status === 'In Service' ? 'bg-rose-500 text-white animate-pulse' :
                      item.status === 'Waiting' ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'
                    }`}>
                      {item.status}
                    </span>
                  </div>

                  <h4 className="text-lg font-serif font-bold text-white">{item.customer}</h4>
                  <p className="text-xs text-rose-400 font-semibold">{item.service} • {item.stylist}</p>
                  <p className="text-[11px] text-gray-400 mt-2">Time: {item.timeSlot} | Assigned: {item.chair}</p>

                  <div className="mt-4 pt-3 border-t border-dark-800 flex gap-2">
                    {item.status === 'Waiting' && (
                      <button 
                        onClick={() => updateQueueStatus(item.id, 'In Service')}
                        className="w-full py-2 bg-gradient-to-r from-gold-500 to-rose-500 text-dark-900 text-xs font-bold rounded-xl flex items-center justify-center space-x-1"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>START SERVICE</span>
                      </button>
                    )}
                    {item.status === 'In Service' && (
                      <button 
                        onClick={() => updateQueueStatus(item.id, 'Completed')}
                        className="w-full py-2 bg-emerald-500 text-dark-900 text-xs font-bold rounded-xl flex items-center justify-center space-x-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>COMPLETE SERVICE</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Section 21: Customer Preferences */}
            <div className="p-6 bg-dark-800/80 rounded-2xl border border-dark-700 space-y-3">
              <h4 className="text-xs font-bold text-gold-400 uppercase tracking-widest">CUSTOMER PREFERENCES (ID: SAL10245)</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
                  <span className="text-gray-500 block">Preferred Stylist</span>
                  <span className="text-white font-bold">{customerProfile.preferredStylist}</span>
                </div>
                <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
                  <span className="text-gray-500 block">Hair Style</span>
                  <span className="text-white font-bold">{customerProfile.preferredHairStyle}</span>
                </div>
                <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
                  <span className="text-gray-500 block">Hair Type</span>
                  <span className="text-white font-bold">{customerProfile.hairType}</span>
                </div>
                <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
                  <span className="text-gray-500 block">Notes</span>
                  <span className="text-rose-400 font-bold">{customerProfile.allergyNotes}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SERVICE TIMER (Section 20 & 27) */}
        {activeQueueTab === 'timer' && (
          <div className="max-w-xl mx-auto glass-card-gold rounded-3xl p-8 border border-gold-500/30 text-center space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold uppercase">
              <Clock className="w-3.5 h-3.5 text-rose-400 animate-spin" />
              <span>LIVE SERVICE TIMER</span>
            </div>

            <div>
              <h3 className="text-3xl font-serif font-bold text-white uppercase">{timerState.serviceName}</h3>
              <p className="text-xs text-gray-300 mt-1">Customer: <strong className="text-gold-400">{timerState.customerName}</strong> | Stylist: <strong>{timerState.stylistName}</strong></p>
            </div>

            <div className="py-8 bg-dark-900/90 rounded-2xl border border-gold-500/30 shadow-inner">
              <div className="text-6xl font-serif font-bold tracking-widest text-gradient-gold">
                {formatTimer(timerState.seconds)}
              </div>
              <p className="text-xs text-gray-400 mt-2 font-mono">Expected Duration: {timerState.expectedMins} Minutes</p>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={toggleTimer}
                className={`flex-1 py-3.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all ${
                  timerState.active ? 'bg-amber-500 text-dark-900 hover:bg-amber-400' : 'bg-emerald-500 text-dark-900 hover:bg-emerald-400'
                }`}
              >
                {timerState.active ? <><Pause className="w-4 h-4" /> <span>PAUSE TIMER</span></> : <><Play className="w-4 h-4" /> <span>RESUME TIMER</span></>}
              </button>

              <button 
                onClick={() => {
                  setTimerState(prev => ({ ...prev, active: false }));
                  setActiveQueueTab('bill');
                }}
                className="flex-1 py-3.5 bg-gradient-to-r from-gold-500 to-rose-500 text-dark-900 font-bold text-xs rounded-xl shadow-lg hover:from-gold-400 hover:to-rose-400 transition-all"
              >
                COMPLETE & GENERATE BILL
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: BILL & TIP (Section 28, 29, 30) */}
        {activeQueueTab === 'bill' && (
          <div className="max-w-xl mx-auto glass-card rounded-3xl p-8 border border-dark-700 space-y-6">
            <div className="flex items-center justify-between border-b border-dark-700 pb-4">
              <div className="flex items-center space-x-2 text-gold-400 font-bold text-base">
                <Receipt className="w-5 h-5" />
                <span>SALON TAX INVOICE BILL</span>
              </div>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-xs font-bold border border-emerald-500/30">
                Paid ✓
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-gray-300 font-bold">
                <span>{confirmedBooking.service}</span>
                <span>₹{(confirmedBooking.servicePrice || (confirmedBooking.subtotal - 450) || 1200).toLocaleString('en-IN')}</span>
              </div>

              {/* Dynamic options if present */}
              {confirmedBooking.selectedOptions && confirmedBooking.selectedOptions.length > 0 && (
                <div className="pl-3 border-l-2 border-gold-500/40 space-y-1 py-1 text-gray-400 text-[11px]">
                  {confirmedBooking.selectedOptions.map(opt => (
                    <div key={opt.id} className="flex justify-between">
                      <span>• {opt.name}</span>
                      <span>₹{opt.price}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex justify-between text-gray-300">
                <span>Scalp Massage Add-on</span>
                <span>₹300</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Hair Serum Add-on</span>
                <span>₹150</span>
              </div>
              {confirmedBooking.discount > 0 && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>Promo Discount (SALON20)</span>
                  <span>-₹{confirmedBooking.discount}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-400">
                <span>GST (18%)</span>
                <span>₹{confirmedBooking.gst || 270}</span>
              </div>

              <div className="pt-4 border-t border-dark-700 flex justify-between text-lg font-serif font-bold text-gold-400">
                <span>TOTAL AMOUNT PAID</span>
                <span>₹{(confirmedBooking.total || 1770).toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Section 30: TIP STYLIST */}
            <div className="p-4 bg-dark-900 rounded-2xl border border-dark-700 space-y-3">
              <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 text-rose-400" />
                TIP YOUR STYLIST (Aisha)
              </h4>
              <div className="grid grid-cols-4 gap-2">
                {[50, 100, 200].map(tip => (
                  <button
                    key={tip}
                    onClick={() => { setSelectedTip(tip); setCustomTip(''); }}
                    className={`py-2 rounded-xl text-xs font-bold border ${selectedTip === tip ? 'bg-gold-500 text-dark-900 border-gold-400' : 'bg-dark-800 text-gray-300 border-dark-700'}`}
                  >
                    ₹{tip}
                  </button>
                ))}
                <button
                  onClick={() => setSelectedTip(0)}
                  className={`py-2 rounded-xl text-xs font-bold border ${selectedTip === 0 ? 'bg-gold-500 text-dark-900 border-gold-400' : 'bg-dark-800 text-gray-300 border-dark-700'}`}
                >
                  Custom
                </button>
              </div>
              <button 
                onClick={() => { alert(`Thank you! ₹${selectedTip} Tip added for Aisha.`); setActiveQueueTab('review'); }}
                className="w-full py-2.5 bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs rounded-xl transition-colors"
              >
                ADD TIP & PROCEED TO REVIEW
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: REVIEW & REBOOK (Section 31 & 32) */}
        {activeQueueTab === 'review' && (
          <div className="max-w-xl mx-auto glass-card-gold rounded-3xl p-8 border border-gold-500/30 space-y-6 text-center">
            {!reviewSubmitted ? (
              <>
                <h3 className="text-2xl font-serif font-bold text-white">HOW WAS YOUR EXPERIENCE?</h3>
                <p className="text-xs text-gray-300">Rate Aisha & Glamoura Salon Services</p>

                <div className="space-y-4 bg-dark-900/80 p-5 rounded-2xl border border-dark-700 text-left">
                  {['stylist', 'service', 'cleanliness', 'overall'].map(cat => (
                    <div key={cat} className="flex items-center justify-between text-xs capitalize text-gray-200">
                      <span className="font-semibold">{cat}:</span>
                      <div className="flex space-x-1 text-gold-400 cursor-pointer">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star key={star} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => setReviewSubmitted(true)}
                  className="w-full py-3.5 bg-gradient-to-r from-gold-500 to-rose-500 text-dark-900 font-bold text-xs rounded-xl shadow-lg"
                >
                  SUBMIT REVIEW
                </button>
              </>
            ) : (
              <div className="space-y-6">
                <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white">THANK YOU FOR YOUR REVIEW!</h3>
                
                {/* Section 32: REBOOK */}
                <div className="p-5 bg-dark-900 rounded-2xl border border-gold-500/30 text-left space-y-3">
                  <div className="flex items-center space-x-2 text-rose-400 font-bold text-xs uppercase">
                    <RotateCcw className="w-4 h-4" />
                    <span>LOVE YOUR LOOK?</span>
                  </div>
                  <h4 className="text-lg font-serif font-bold text-white">Book your next Hair Spa</h4>
                  <p className="text-xs text-gray-400">Recommended Next Date: <strong className="text-gold-400">20 October 2026</strong></p>
                  
                  <button 
                    onClick={() => setActiveTab('booking')}
                    className="w-full py-3 bg-gold-500 text-dark-900 font-bold text-xs rounded-xl hover:bg-gold-400 transition-colors"
                  >
                    REBOOK NOW
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </section>
  );
};
