import React, { useState } from 'react';
import { useSalon } from '../context/SalonContext';
import { 
  Users, CheckCircle2, Clock, UserPlus, MapPin, 
  Armchair, Bell, Plus, ShieldCheck, Sparkles 
} from 'lucide-react';

export const ReceptionDashboard = () => {
  const { queue, setQueue } = useSalon();
  
  const [walkinName, setWalkinName] = useState('');
  const [walkinService, setWalkinService] = useState('Haircut');
  const [activeBranch, setActiveBranch] = useState('Kothrud');

  const handleAddWalkin = (e) => {
    e.preventDefault();
    if (!walkinName) return;
    const newItem = {
      id: 'q-' + Date.now(),
      bookingId: 'WALK' + Math.floor(100 + Math.random() * 900),
      customer: walkinName,
      service: walkinService,
      stylist: 'Any Available',
      status: 'Waiting',
      timeSlot: 'Immediate',
      chair: 'Chair 04'
    };
    setQueue(prev => [newItem, ...prev]);
    setWalkinName('');
    alert(`Walk-in guest ${walkinName} added to reception queue!`);
  };

  return (
    <section className="py-12 bg-dark-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header Stats Counter (Section 53) */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <span className="text-xs font-bold text-gold-400 uppercase tracking-widest">FRONT DESK & SALON FLOOR</span>
              <h2 className="text-3xl font-serif font-bold text-white">RECEPTION CONTROL DASHBOARD</h2>
            </div>
            
            {/* Section 56 Branch Selector */}
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-rose-400" />
              <select
                value={activeBranch}
                onChange={(e) => setActiveBranch(e.target.value)}
                className="bg-dark-800 text-xs font-bold text-gold-400 border border-gold-500/30 rounded-xl px-3 py-2 focus:outline-none"
              >
                <option value="Kothrud">Kothrud Branch</option>
                <option value="Baner">Baner Branch</option>
                <option value="Viman Nagar">Viman Nagar Branch</option>
                <option value="Hinjewadi">Hinjewadi Branch</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 text-center">
            <div className="p-4 bg-dark-800 rounded-2xl border border-dark-700">
              <span className="text-[10px] text-gray-400 block font-bold uppercase">Today Total</span>
              <span className="text-2xl font-serif font-bold text-white">82</span>
            </div>
            <div className="p-4 bg-dark-800 rounded-2xl border border-dark-700">
              <span className="text-[10px] text-gray-400 block font-bold uppercase">Checked In</span>
              <span className="text-2xl font-serif font-bold text-emerald-400">54</span>
            </div>
            <div className="p-4 bg-dark-800 rounded-2xl border border-dark-700">
              <span className="text-[10px] text-gray-400 block font-bold uppercase">Waiting</span>
              <span className="text-2xl font-serif font-bold text-amber-400">6</span>
            </div>
            <div className="p-4 bg-dark-800 rounded-2xl border border-dark-700">
              <span className="text-[10px] text-gray-400 block font-bold uppercase">In Service</span>
              <span className="text-2xl font-serif font-bold text-rose-400">12</span>
            </div>
            <div className="p-4 bg-dark-800 rounded-2xl border border-dark-700">
              <span className="text-[10px] text-gray-400 block font-bold uppercase">Completed</span>
              <span className="text-2xl font-serif font-bold text-gold-400">36</span>
            </div>
            <div className="p-4 bg-dark-800 rounded-2xl border border-dark-700">
              <span className="text-[10px] text-gray-400 block font-bold uppercase">No Show</span>
              <span className="text-2xl font-serif font-bold text-gray-500">4</span>
            </div>
          </div>
        </div>

        {/* SALON FLOOR CHAIR MANAGEMENT (Section 57) */}
        <div className="glass-card p-6 rounded-3xl border border-dark-700 space-y-4">
          <div className="flex items-center space-x-2 text-white font-serif font-bold text-xl">
            <Armchair className="w-6 h-6 text-gold-400" />
            <span>SALON FLOOR — ROOM & CHAIR MANAGEMENT</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 bg-dark-900 rounded-2xl border border-emerald-500/30 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-white text-base">Chair 01</h4>
                <p className="text-xs text-gray-400">Stylist: Aisha</p>
                <span className="text-xs font-bold text-emerald-400 block mt-1">● Available</span>
              </div>
              <button 
                onClick={() => alert('Assigned to Aisha at Chair 01')}
                className="px-3 py-1.5 bg-emerald-500 text-dark-900 font-bold text-xs rounded-lg"
              >
                ASSIGN
              </button>
            </div>

            <div className="p-5 bg-dark-900 rounded-2xl border border-rose-500/50 bg-rose-500/5 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-white text-base">Chair 02</h4>
                <p className="text-xs text-gray-400">Stylist: Riya</p>
                <span className="text-xs font-bold text-rose-400 block mt-1 animate-pulse">● In Service (Priya)</span>
              </div>
              <button className="px-3 py-1.5 bg-dark-800 text-gray-400 font-bold text-xs rounded-lg cursor-not-allowed">
                BUSY
              </button>
            </div>

            <div className="p-5 bg-dark-900 rounded-2xl border border-emerald-500/30 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-white text-base">Chair 03</h4>
                <p className="text-xs text-gray-400">Stylist: Neha</p>
                <span className="text-xs font-bold text-emerald-400 block mt-1">● Available</span>
              </div>
              <button 
                onClick={() => alert('Assigned to Neha at Chair 03')}
                className="px-3 py-1.5 bg-emerald-500 text-dark-900 font-bold text-xs rounded-lg"
              >
                ASSIGN
              </button>
            </div>
          </div>
        </div>

        {/* Walk-in & Waitlist Grid (Section 54 & 55) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Section 54: Walk-in Customer */}
          <div className="glass-card-gold p-6 sm:p-8 rounded-3xl border border-gold-500/30 space-y-4">
            <h3 className="text-xl font-serif font-bold text-white flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-gold-400" />
              <span>WALK-IN CUSTOMER ENTRY</span>
            </h3>

            <form onSubmit={handleAddWalkin} className="space-y-4 text-xs">
              <div>
                <label className="text-gray-300 font-bold uppercase block mb-1">Customer Name</label>
                <input 
                  type="text"
                  placeholder="e.g. Vikram Malhotra"
                  value={walkinName}
                  onChange={(e) => setWalkinName(e.target.value)}
                  className="w-full bg-dark-900 border border-dark-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="text-gray-300 font-bold uppercase block mb-1">Requested Service</label>
                <select
                  value={walkinService}
                  onChange={(e) => setWalkinService(e.target.value)}
                  className="w-full bg-dark-900 border border-dark-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500"
                >
                  <option value="Haircut">Haircut & Styling</option>
                  <option value="Hair Spa">Hair Spa</option>
                  <option value="Facial">Facial Cleanup</option>
                  <option value="Beard Sculpting">Beard Sculpting</option>
                </select>
              </div>

              <div className="p-3 bg-dark-900/80 rounded-xl border border-dark-700 flex justify-between text-gray-300">
                <span>Estimated Queue Wait Time:</span>
                <span className="text-gold-400 font-bold">20 Minutes</span>
              </div>

              <button 
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-gold-500 to-rose-500 text-dark-900 font-bold text-xs rounded-xl shadow-lg"
              >
                + ADD WALK-IN TO QUEUE
              </button>
            </form>
          </div>

          {/* Section 55: Waitlist */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-dark-700 space-y-4">
            <h3 className="text-xl font-serif font-bold text-white flex items-center gap-2">
              <Bell className="w-5 h-5 text-rose-400" />
              <span>CANCELLED SLOT WAITLIST</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-4 bg-dark-900 rounded-xl border border-dark-700 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white">Priya Patel</h4>
                  <p className="text-gray-400">Hair Color • Requested 6:00 PM Slot</p>
                </div>
                <button 
                  onClick={() => alert('SMS/WhatsApp Notification sent to Priya!')}
                  className="px-3 py-1.5 bg-rose-500 text-white font-bold rounded-lg text-[11px]"
                >
                  NOTIFY SLOT OPEN
                </button>
              </div>

              <div className="p-4 bg-dark-900 rounded-xl border border-dark-700 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white">Rahul Deshmukh</h4>
                  <p className="text-gray-400">Hydra Facial • Requested 6:30 PM Slot</p>
                </div>
                <button 
                  onClick={() => alert('SMS/WhatsApp Notification sent to Rahul!')}
                  className="px-3 py-1.5 bg-rose-500 text-white font-bold rounded-lg text-[11px]"
                >
                  NOTIFY SLOT OPEN
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
