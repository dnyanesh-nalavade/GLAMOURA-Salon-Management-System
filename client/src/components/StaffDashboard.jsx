import React, { useState } from 'react';
import { useSalon } from '../context/SalonContext';
import { 
  User, Calendar, Clock, DollarSign, Award, CheckCircle2, 
  Percent, ShieldCheck, Briefcase, ChevronRight 
} from 'lucide-react';
import aishaImg from '../assets/aisha.jpg';

export const StaffDashboard = () => {
  const [staffTab, setStaffTab] = useState('myday'); // 'myday' | 'calendar' | 'commission' | 'attendance'

  return (
    <section className="py-12 bg-dark-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Staff Header Header Card */}
        <div className="glass-card-gold rounded-3xl p-6 border border-gold-500/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center space-x-4">
            <img src={aishaImg} alt="Aisha" className="w-16 h-16 rounded-2xl object-cover border-2 border-gold-500/40" />
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-2xl font-serif font-bold text-white">Aisha</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-bold">
                  Senior Hair Stylist
                </span>
              </div>
              <p className="text-xs text-gray-300 mt-0.5">Rating: <strong className="text-gold-400">4.9 ⭐</strong> | Shift: <strong>Morning (9 AM - 5 PM)</strong></p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3 text-center">
            <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
              <span className="text-[10px] text-gray-400 block font-bold uppercase">Appointments</span>
              <span className="text-lg font-serif font-bold text-white">10</span>
            </div>
            <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
              <span className="text-[10px] text-gray-400 block font-bold uppercase">Completed</span>
              <span className="text-lg font-serif font-bold text-emerald-400">6</span>
            </div>
            <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
              <span className="text-[10px] text-gray-400 block font-bold uppercase">Upcoming</span>
              <span className="text-lg font-serif font-bold text-amber-400">4</span>
            </div>
            <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
              <span className="text-[10px] text-gray-400 block font-bold uppercase">Revenue</span>
              <span className="text-lg font-serif font-bold text-gold-400">₹18,500</span>
            </div>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex space-x-2 border-b border-dark-800 pb-3 overflow-x-auto">
          <button 
            onClick={() => setStaffTab('myday')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${staffTab === 'myday' ? 'bg-gold-500 text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'}`}
          >
            📋 My Day (#48)
          </button>
          <button 
            onClick={() => setStaffTab('calendar')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${staffTab === 'calendar' ? 'bg-gold-500 text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'}`}
          >
            📅 Staff Calendar (#49)
          </button>
          <button 
            onClick={() => setStaffTab('commission')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${staffTab === 'commission' ? 'bg-gold-500 text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'}`}
          >
            💰 Commission & Tips (#50)
          </button>
          <button 
            onClick={() => setStaffTab('attendance')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${staffTab === 'attendance' ? 'bg-gold-500 text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'}`}
          >
            ⏱️ Attendance & Shift (#51-52)
          </button>
        </div>

        {/* TAB 1: MY DAY SCHEDULE (Section 48) */}
        {staffTab === 'myday' && (
          <div className="space-y-4">
            <h3 className="text-xl font-serif font-bold text-white">TODAY'S SCHEDULE</h3>
            <div className="space-y-3">
              {[
                { time: '10:00 AM', customer: 'Rahul Sharma', service: 'Hair Spa', status: 'Completed', chair: 'Chair 01' },
                { time: '11:30 AM', customer: 'Priya Patel', service: 'Hydra Facial', status: 'Completed', chair: 'Chair 02' },
                { time: '02:00 PM', customer: 'Sneha Rao', service: 'Balayage Color', status: 'Completed', chair: 'Chair 01' },
                { time: '04:30 PM', customer: 'Amit Verma', service: 'Keratin Smoothening', status: 'In Service', chair: 'Chair 01' },
                { time: '06:00 PM', customer: 'Neha Kulkarni', service: 'Haircut & Blowdry', status: 'Upcoming', chair: 'Chair 01' }
              ].map((item, i) => (
                <div key={i} className="p-4 bg-dark-800 rounded-2xl border border-dark-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center space-x-3">
                    <span className="font-mono text-gold-400 text-xs font-bold bg-dark-900 px-3 py-1.5 rounded-lg border border-dark-700">
                      {item.time}
                    </span>
                    <div>
                      <h4 className="font-bold text-white text-sm">{item.customer}</h4>
                      <p className="text-xs text-gray-400">{item.service} • {item.chair}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    item.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-300' :
                    item.status === 'In Service' ? 'bg-rose-500 text-white animate-pulse' : 'bg-amber-500/20 text-amber-300'
                  }`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: CALENDAR (Section 49) */}
        {staffTab === 'calendar' && (
          <div className="glass-card p-6 rounded-2xl border border-dark-700 space-y-4">
            <h3 className="text-xl font-serif font-bold text-white">WEEKLY CALENDAR VIEW</h3>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day, idx) => (
                <div key={day} className="p-4 bg-dark-900 rounded-xl border border-dark-700 space-y-2">
                  <span className="font-bold text-gold-400 uppercase block border-b border-dark-800 pb-1">{day}</span>
                  <div className="space-y-1 text-gray-300">
                    <p>10:00 AM — Rahul</p>
                    <p>11:30 AM — Priya</p>
                    <p>02:00 PM — Sneha</p>
                    <p>04:30 PM — Amit</p>
                    <p>06:00 PM — Neha</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: COMMISSION & TIPS (Section 50) */}
        {staffTab === 'commission' && (
          <div className="max-w-xl mx-auto glass-card-gold p-8 rounded-3xl border border-gold-500/30 space-y-6">
            <h3 className="text-2xl font-serif font-bold text-white text-center">MONTHLY COMMISSION</h3>

            <div className="space-y-3 text-xs bg-dark-900/90 p-5 rounded-2xl border border-dark-700">
              <div className="flex justify-between text-gray-300">
                <span>Total Services Handled:</span>
                <span>₹2,40,000</span>
              </div>
              <div className="flex justify-between text-gold-400 font-semibold">
                <span>Commission Percentage:</span>
                <span>20%</span>
              </div>
              <div className="flex justify-between text-emerald-400 font-semibold">
                <span>Calculated Commission:</span>
                <span>₹48,000</span>
              </div>
              <div className="flex justify-between text-rose-400 font-semibold">
                <span>Customer Tips Collected:</span>
                <span>₹6,500</span>
              </div>
              <div className="pt-3 border-t border-dark-700 flex justify-between text-base font-serif font-bold text-gold-400">
                <span>TOTAL TAKE HOME EARNINGS:</span>
                <span>₹54,500</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ATTENDANCE & SHIFT (Section 51 & 52) */}
        {staffTab === 'attendance' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Attendance (Section 51) */}
            <div className="glass-card p-6 rounded-2xl border border-dark-700 space-y-4">
              <h3 className="text-lg font-serif font-bold text-white">MONTHLY ATTENDANCE</h3>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
                  <span className="text-gray-400 block">Present Days</span>
                  <span className="text-lg font-bold text-emerald-400">22 Days</span>
                </div>
                <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
                  <span className="text-gray-400 block">Leave Days</span>
                  <span className="text-lg font-bold text-rose-400">2 Days</span>
                </div>
                <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
                  <span className="text-gray-400 block">Late Clock-in</span>
                  <span className="text-lg font-bold text-amber-400">1 Day</span>
                </div>
                <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
                  <span className="text-gray-400 block">Total Work Hours</span>
                  <span className="text-lg font-bold text-gold-400">176 Hours</span>
                </div>
              </div>
            </div>

            {/* Shift Management (Section 52) */}
            <div className="glass-card p-6 rounded-2xl border border-dark-700 space-y-4">
              <h3 className="text-lg font-serif font-bold text-white">SHIFT MANAGEMENT</h3>
              <div className="space-y-3 text-xs">
                <div className="p-4 bg-dark-900 rounded-xl border border-gold-500/30 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-white">Morning Shift</h4>
                    <p className="text-gray-400">9:00 AM – 5:00 PM</p>
                  </div>
                  <span className="text-gold-400 font-bold">12 Staff Members</span>
                </div>
                <div className="p-4 bg-dark-900 rounded-xl border border-dark-700 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-white">Evening Shift</h4>
                    <p className="text-gray-400">1:00 PM – 9:00 PM</p>
                  </div>
                  <span className="text-rose-400 font-bold">10 Staff Members</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
