import React, { useState } from 'react';
import { useSalon } from '../context/SalonContext';
import { 
  User, Award, Gift, Calendar, Sparkles, CreditCard, Share2, 
  Clock, ShieldCheck, Heart, Tag, CheckCircle2, ChevronRight, History
} from 'lucide-react';

export const CustomerDashboard = () => {
  const { customerProfile, setCustomerProfile, setActiveTab } = useSalon();

  const [giftCardAmount, setGiftCardAmount] = useState(1000);
  const [redeemCode, setRedeemCode] = useState('');
  const [redeemSuccess, setRedeemSuccess] = useState(false);
  const [activeDashTab, setActiveDashTab] = useState('overview'); // 'overview' | 'membership' | 'rewards' | 'giftcards'

  return (
    <section className="py-12 bg-dark-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Customer Header Profile Card */}
        <div className="glass-card-gold rounded-3xl p-6 sm:p-8 border border-gold-500/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-400 to-rose-500 p-0.5 shadow-lg">
              <div className="w-full h-full bg-dark-900 rounded-[14px] flex items-center justify-center text-gold-400 text-xl font-bold font-serif">
                RS
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-2xl font-serif font-bold text-white">{customerProfile.name}</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-gold-500 text-dark-900 text-[10px] font-bold uppercase tracking-wider">
                  👑 {customerProfile.membershipTier} VIP
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">{customerProfile.phone} • {customerProfile.email}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2 bg-dark-900/90 rounded-2xl border border-dark-700 text-center">
              <span className="text-[10px] text-gray-400 block uppercase font-bold">Loyalty Points</span>
              <span className="text-lg font-serif font-bold text-gold-400">{customerProfile.loyaltyPoints}</span>
            </div>
            <div className="px-4 py-2 bg-dark-900/90 rounded-2xl border border-dark-700 text-center">
              <span className="text-[10px] text-gray-400 block uppercase font-bold">Wallet Credits</span>
              <span className="text-lg font-serif font-bold text-emerald-400">₹{customerProfile.membershipCredits}</span>
            </div>
            <div className="px-4 py-2 bg-dark-900/90 rounded-2xl border border-dark-700 text-center">
              <span className="text-[10px] text-gray-400 block uppercase font-bold">Total Visits</span>
              <span className="text-lg font-serif font-bold text-rose-400">{customerProfile.visitsCount}</span>
            </div>
          </div>
        </div>

        {/* Section 41: Birthday Offer Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-500/20 via-gold-500/10 to-transparent border border-rose-500/30 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold text-xl">
              🎂
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">HAPPY BIRTHDAY MONTH OFFER!</h4>
              <p className="text-xs text-gray-300">Enjoy <strong>25% OFF</strong> on any luxury beauty treatment. Valid for 7 days.</p>
            </div>
          </div>
          <button 
            onClick={() => setActiveTab('booking')}
            className="px-4 py-2 bg-rose-500 hover:bg-rose-400 text-white text-xs font-bold rounded-xl shadow-md transition-colors"
          >
            CLAIM 25% OFF
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-2 border-b border-dark-800 pb-3 overflow-x-auto">
          <button 
            onClick={() => setActiveDashTab('overview')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeDashTab === 'overview' ? 'bg-gold-500 text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'}`}
          >
            📊 My Salon Overview (#33-35)
          </button>
          <button 
            onClick={() => setActiveDashTab('membership')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeDashTab === 'membership' ? 'bg-gold-500 text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'}`}
          >
            💎 Gold Membership (#36-37)
          </button>
          <button 
            onClick={() => setActiveDashTab('rewards')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeDashTab === 'rewards' ? 'bg-gold-500 text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'}`}
          >
            🎁 Loyalty & Referral (#40-42)
          </button>
          <button 
            onClick={() => setActiveDashTab('giftcards')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeDashTab === 'giftcards' ? 'bg-gold-500 text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'}`}
          >
            💳 Gift Cards (#38-39)
          </button>
        </div>

        {/* TAB 1: OVERVIEW & APPOINTMENT HISTORY (Section 33-35, 23 Beauty Profile) */}
        {activeDashTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left 2 Cols: Upcoming & History */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Upcoming Appointments */}
              <div className="glass-card p-6 rounded-2xl border border-dark-700 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-gold-400" />
                    <span>UPCOMING APPOINTMENTS</span>
                  </h3>
                  <button onClick={() => setActiveTab('booking')} className="text-xs font-bold text-gold-400 hover:underline">+ New Booking</button>
                </div>

                <div className="space-y-3">
                  <div className="p-4 bg-dark-900 rounded-xl border border-gold-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="text-sm font-bold text-white">Hair Spa Treatment</h4>
                      <p className="text-xs text-gray-400">Stylist: Aisha • Kothrud Branch</p>
                      <span className="text-xs text-gold-400 font-semibold block mt-1">🗓️ 20 Oct 2026 — 4:30 PM</span>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-3 py-1.5 bg-dark-800 text-xs font-semibold text-gray-300 rounded-lg border border-dark-700 hover:text-white">Reschedule</button>
                      <button className="px-3 py-1.5 bg-dark-800 text-xs font-semibold text-rose-400 rounded-lg border border-dark-700 hover:text-rose-300">Cancel</button>
                    </div>
                  </div>

                  <div className="p-4 bg-dark-900 rounded-xl border border-dark-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="text-sm font-bold text-white">Hydra Facial Glow</h4>
                      <p className="text-xs text-gray-400">Specialist: Neha • Baner Branch</p>
                      <span className="text-xs text-gold-400 font-semibold block mt-1">🗓️ 25 Oct 2026 — 6:00 PM</span>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-3 py-1.5 bg-dark-800 text-xs font-semibold text-gray-300 rounded-lg border border-dark-700 hover:text-white">Reschedule</button>
                      <button className="px-3 py-1.5 bg-dark-800 text-xs font-semibold text-rose-400 rounded-lg border border-dark-700 hover:text-rose-300">Cancel</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 35: Appointment History */}
              <div className="glass-card p-6 rounded-2xl border border-dark-700 space-y-4">
                <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
                  <History className="w-5 h-5 text-rose-400" />
                  <span>COMPLETED APPOINTMENT HISTORY</span>
                </h3>
                <div className="space-y-2 text-xs">
                  {[
                    { title: 'Haircut & Styling', date: '12 Aug 2026', price: '₹800', stylist: 'Aisha' },
                    { title: 'Hair Spa', date: '20 Jul 2026', price: '₹1,200', stylist: 'Aisha' },
                    { title: 'Global Hair Color', date: '05 Jun 2026', price: '₹3,200', stylist: 'Aisha' },
                    { title: 'Deep Pore Facial', date: '15 May 2026', price: '₹1,500', stylist: 'Neha' }
                  ].map((hist, i) => (
                    <div key={i} className="p-3 bg-dark-900/60 rounded-xl border border-dark-700 flex justify-between items-center text-gray-300">
                      <div>
                        <span className="font-bold text-white block">{hist.title}</span>
                        <span className="text-[11px] text-gray-400">{hist.date} • {hist.stylist}</span>
                      </div>
                      <span className="font-serif font-bold text-gold-400">{hist.price}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Col: Section 23 Beauty Profile */}
            <div className="space-y-6">
              <div className="glass-card-gold p-6 rounded-2xl border border-gold-500/30 space-y-4">
                <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-gold-400" />
                  <span>BEAUTY PROFILE</span>
                </h3>

                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Hair Type</span>
                    <span className="text-white font-bold">{customerProfile.hairType}</span>
                  </div>
                  <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Skin Type</span>
                    <span className="text-white font-bold">{customerProfile.skinType}</span>
                  </div>
                  <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Allergy Notes</span>
                    <span className="text-rose-400 font-bold">{customerProfile.allergyNotes}</span>
                  </div>
                  <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Preferred Products</span>
                    <span className="text-white font-bold">{customerProfile.preferredProducts}</span>
                  </div>
                  <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Last Color Applied</span>
                    <span className="text-gold-400 font-bold">{customerProfile.lastColor}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: MEMBERSHIP (Section 36 & 37) */}
        {activeDashTab === 'membership' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Silver Tier */}
            <div className="glass-card p-6 rounded-2xl border border-dark-700 space-y-4">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">TIER 1</span>
              <h3 className="text-2xl font-serif font-bold text-gray-300">SILVER</h3>
              <div className="text-2xl font-serif font-bold text-white">₹2,499 <span className="text-xs text-gray-400 font-sans font-normal">/ Year</span></div>
              <ul className="space-y-2 text-xs text-gray-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> 10% Service Discount</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> 5% Product Discount</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Birthday Special Offer</li>
              </ul>
              <button className="w-full py-2.5 bg-dark-800 text-gray-300 font-bold text-xs rounded-xl border border-dark-700">SELECT SILVER</button>
            </div>

            {/* Gold Tier (Current) */}
            <div className="glass-card-gold p-6 rounded-2xl border-2 border-gold-500 shadow-xl space-y-4 relative">
              <span className="absolute top-4 right-4 px-2.5 py-0.5 bg-gold-500 text-dark-900 text-[10px] font-bold rounded-full">ACTIVE TIER</span>
              <span className="text-xs font-bold text-gold-400 uppercase tracking-widest">TIER 2</span>
              <h3 className="text-2xl font-serif font-bold text-gold-400">GOLD VIP</h3>
              <div className="text-2xl font-serif font-bold text-white">₹4,999 <span className="text-xs text-gray-400 font-sans font-normal">/ Year</span></div>
              <ul className="space-y-2 text-xs text-gray-200">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-gold-400" /> 15% Service Discount</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-gold-400" /> 10% Product Discount</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-gold-400" /> Priority Slot Booking</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-gold-400" /> 1 Free Hair Spa / Year</li>
              </ul>
              <button className="w-full py-2.5 bg-gold-500 text-dark-900 font-bold text-xs rounded-xl">RENEW GOLD</button>
            </div>

            {/* Platinum Tier */}
            <div className="glass-card p-6 rounded-2xl border border-dark-700 space-y-4">
              <span className="text-xs font-bold text-rose-400 uppercase tracking-widest">TIER 3</span>
              <h3 className="text-2xl font-serif font-bold text-rose-300">PLATINUM</h3>
              <div className="text-2xl font-serif font-bold text-white">₹9,999 <span className="text-xs text-gray-400 font-sans font-normal">/ Year</span></div>
              <ul className="space-y-2 text-xs text-gray-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-rose-400" /> 25% Service Discount</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-rose-400" /> 15% Product Discount</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-rose-400" /> Dedicated Personal Stylist</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-rose-400" /> Free Home Beauty Service</li>
              </ul>
              <button className="w-full py-2.5 bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs rounded-xl">UPGRADE TO PLATINUM</button>
            </div>
          </div>
        )}

        {/* TAB 3: REWARDS & REFERRAL (Section 40 & 42) */}
        {activeDashTab === 'rewards' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Loyalty Rewards Redemption */}
            <div className="glass-card p-6 rounded-2xl border border-dark-700 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-serif font-bold text-white">LOYALTY REWARDS PROGRAM</h3>
                <span className="text-xs font-bold text-gold-400">Current: {customerProfile.loyaltyPoints} Pts</span>
              </div>
              <p className="text-xs text-gray-400">1 Salon Visit = 10 Loyalty Points earned automatically.</p>

              <div className="space-y-3 pt-2">
                <div className="p-4 bg-dark-900 rounded-xl border border-dark-700 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white">₹100 OFF Discount Coupon</h4>
                    <span className="text-[10px] text-gold-400">Cost: 500 Points</span>
                  </div>
                  <button className="px-3 py-1.5 bg-gold-500 text-dark-900 text-xs font-bold rounded-lg">REDEEM</button>
                </div>

                <div className="p-4 bg-dark-900 rounded-xl border border-dark-700 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white">₹250 OFF Discount Coupon</h4>
                    <span className="text-[10px] text-gold-400">Cost: 1,000 Points</span>
                  </div>
                  <button className="px-3 py-1.5 bg-gold-500 text-dark-900 text-xs font-bold rounded-lg">REDEEM</button>
                </div>

                <div className="p-4 bg-dark-900 rounded-xl border border-gold-500/30 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white">FREE Hydra Facial Treatment</h4>
                    <span className="text-[10px] text-rose-400">Cost: 2,500 Points</span>
                  </div>
                  <button className="px-3 py-1.5 bg-gradient-to-r from-gold-500 to-rose-500 text-dark-900 text-xs font-bold rounded-lg">REDEEM</button>
                </div>
              </div>
            </div>

            {/* Referral Program */}
            <div className="glass-card-gold p-6 rounded-2xl border border-gold-500/30 space-y-4">
              <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
                <Share2 className="w-5 h-5 text-gold-400" />
                <span>REFER A FRIEND</span>
              </h3>
              <p className="text-xs text-gray-300">
                Share your unique invite link with friends. They get <strong>₹300 OFF</strong> on their first visit, and you receive <strong>500 Loyalty Points</strong>!
              </p>

              <div className="p-3 bg-dark-900 rounded-xl border border-dark-700 flex items-center justify-between font-mono text-xs text-gold-400">
                <span>https://glamoura.com/ref/RAHUL300</span>
                <button 
                  onClick={() => alert('Referral link copied to clipboard!')}
                  className="px-3 py-1 bg-gold-500 text-dark-900 font-sans font-bold text-[11px] rounded-md"
                >
                  COPY
                </button>
              </div>

              <button 
                onClick={() => alert('Invite sent via WhatsApp!')}
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-dark-900 font-bold text-xs rounded-xl shadow-md transition-colors"
              >
                📲 INVITE VIA WHATSAPP
              </button>
            </div>

          </div>
        )}

        {/* TAB 4: GIFT CARDS (Section 38 & 39) */}
        {activeDashTab === 'giftcards' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Buy Gift Card */}
            <div className="glass-card p-6 rounded-2xl border border-dark-700 space-y-4">
              <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
                <Gift className="w-5 h-5 text-gold-400" />
                <span>BUY A SALON GIFT CARD</span>
              </h3>
              
              <div className="grid grid-cols-4 gap-2">
                {[500, 1000, 2500, 5000].map(amt => (
                  <button
                    key={amt}
                    onClick={() => setGiftCardAmount(amt)}
                    className={`py-2 rounded-xl text-xs font-bold border ${giftCardAmount === amt ? 'bg-gold-500 text-dark-900 border-gold-400' : 'bg-dark-900 text-gray-300 border-dark-700'}`}
                  >
                    ₹{amt}
                  </button>
                ))}
              </div>

              <button 
                onClick={() => alert(`Gift Card of ₹${giftCardAmount} Purchased Successfully! Code: SALON-GIFT-${Math.floor(1000+Math.random()*9000)}`)}
                className="w-full py-3 bg-gradient-to-r from-gold-500 to-rose-500 text-dark-900 font-bold text-xs rounded-xl shadow-lg"
              >
                BUY GIFT CARD (₹{giftCardAmount})
              </button>
            </div>

            {/* Redeem Gift Card */}
            <div className="glass-card p-6 rounded-2xl border border-dark-700 space-y-4">
              <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
                <Tag className="w-5 h-5 text-rose-400" />
                <span>REDEEM GIFT CARD</span>
              </h3>

              <div className="flex gap-2">
                <input 
                  type="text"
                  placeholder="Enter SALON-XXXX Code"
                  value={redeemCode}
                  onChange={(e) => setRedeemCode(e.target.value.toUpperCase())}
                  className="w-full bg-dark-900 border border-dark-700 rounded-xl px-4 py-2.5 text-xs text-white uppercase focus:outline-none focus:border-gold-500"
                />
                <button 
                  onClick={() => setRedeemSuccess(true)}
                  className="px-4 py-2.5 bg-rose-500 text-white font-bold text-xs rounded-xl hover:bg-rose-400 transition-colors"
                >
                  REDEEM
                </button>
              </div>

              {redeemSuccess && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-300 space-y-1">
                  <div className="font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> GIFT CARD REDEEMED!
                  </div>
                  <p>Initial Balance: ₹1,000 | Used: ₹700 | Remaining Balance: <strong className="text-gold-400">₹300</strong></p>
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
