import React, { useState } from 'react';
import { useSalon } from '../context/SalonContext';
import { 
  TrendingUp, DollarSign, Package, Users, AlertTriangle, 
  Send, BarChart3, PieChart, ShieldAlert, CheckCircle2, RefreshCw, 
  Sparkles, Sliders, Plus, Trash2, Edit3, Save, ArrowLeft, Check
} from 'lucide-react';
import { defaultServicesData } from '../data/servicesData';

export const AdminErpDashboard = () => {
  const { inventoryList, setInventoryList, services, updateServiceOptions, setActiveRole, setActiveTab } = useSalon();
  const [adminTab, setAdminTab] = useState('erp'); // 'erp' | 'services' | 'inventory' | 'revenue' | 'analytics' | 'crm'

  const [campaignMessage, setCampaignMessage] = useState("We miss you! Get 20% OFF your next visit to Glamoura.");
  const [campaignSent, setCampaignSent] = useState(false);

  // Services & Dynamic Pricing Admin State
  const activeServices = services && services.length > 0 ? services : defaultServicesData;
  const [selectedServiceId, setSelectedServiceId] = useState(activeServices[0]?.id || 'srv-1');
  
  // Local working copy of options for currently selected service
  const currentService = activeServices.find(s => s.id === selectedServiceId) || activeServices[0];
  const [editingOptions, setEditingOptions] = useState(currentService?.options || []);
  const [newOptionName, setNewOptionName] = useState('');
  const [newOptionPrice, setNewOptionPrice] = useState('');
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  // Update editing options when service selection changes
  const handleSelectService = (serviceId) => {
    setSelectedServiceId(serviceId);
    const srv = activeServices.find(s => s.id === serviceId);
    if (srv) {
      setEditingOptions(srv.options ? [...srv.options] : []);
      setSaveSuccessMsg('');
    }
  };

  // Option price change
  const handleOptionPriceChange = (optionId, price) => {
    setEditingOptions(prev => prev.map(opt => 
      opt.id === optionId ? { ...opt, price: Math.max(0, Number(price) || 0) } : opt
    ));
    setSaveSuccessMsg('');
  };

  // Option name change
  const handleOptionNameChange = (optionId, name) => {
    setEditingOptions(prev => prev.map(opt => 
      opt.id === optionId ? { ...opt, name } : opt
    ));
    setSaveSuccessMsg('');
  };

  // Delete option
  const handleDeleteOption = (optionId) => {
    if (editingOptions.length <= 1) {
      alert('A service must have at least one option.');
      return;
    }
    setEditingOptions(prev => prev.filter(opt => opt.id !== optionId));
    setSaveSuccessMsg('');
  };

  // Add new option
  const handleAddOption = (e) => {
    e.preventDefault();
    if (!newOptionName.trim()) return;
    const priceNum = Number(newOptionPrice) || 0;
    const newOpt = {
      id: `opt-${selectedServiceId}-${Date.now()}`,
      name: newOptionName.trim(),
      price: priceNum,
      defaultSelected: true
    };
    setEditingOptions(prev => [...prev, newOpt]);
    setNewOptionName('');
    setNewOptionPrice('');
    setSaveSuccessMsg('');
  };

  // Save options and price to context and backend
  const handleSaveOptions = async () => {
    const computedSum = editingOptions.reduce((sum, opt) => sum + (Number(opt.price) || 0), 0);
    await updateServiceOptions(selectedServiceId, editingOptions, computedSum);
    setSaveSuccessMsg(`✓ Saved! All options updated & base price balanced to ₹${computedSum.toLocaleString('en-IN')}`);
    setTimeout(() => setSaveSuccessMsg(''), 4000);
  };

  // Auto-balance: sync base price to sum of options
  const optionsSum = editingOptions.reduce((sum, opt) => sum + (Number(opt.price) || 0), 0);
  const isSumMatching = optionsSum === currentService.price;

  const createPurchaseOrder = (id) => {
    setInventoryList(prev => prev.map(item => item.id === id ? { ...item, stock: item.stock + 20, status: 'Good' } : item));
    alert('Purchase Order Created! +20 Units Restocked.');
  };

  return (
    <section className="py-12 bg-dark-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header Title with Back to Customer View CTA */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center space-x-3 mb-1">
              <span className="text-xs font-bold text-gold-400 uppercase tracking-widest">EXECUTIVE OVERVIEW</span>
              <button
                onClick={() => {
                  setActiveRole('customer');
                  setActiveTab('home');
                }}
                className="text-xs text-rose-400 hover:text-rose-300 font-semibold flex items-center space-x-1 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Customer View</span>
              </button>
            </div>
            <h2 className="text-3xl font-serif font-bold text-white">GLAMOURA SALON ERP & ANALYTICS</h2>
          </div>
          <span className="px-3 py-1 bg-gold-500/20 text-gold-400 rounded-full text-xs font-bold border border-gold-500/30">
            Enterprise Multi-Branch License
          </span>
        </div>

        {/* Section 80: Admin ERP Dashboard Top Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
          <div className="p-4 bg-dark-800 rounded-2xl border border-dark-700">
            <span className="text-[10px] text-gray-400 block font-bold uppercase">Total Customers</span>
            <span className="text-2xl font-serif font-bold text-white">8,420</span>
          </div>
          <div className="p-4 bg-dark-800 rounded-2xl border border-dark-700">
            <span className="text-[10px] text-gray-400 block font-bold uppercase">Today Revenue</span>
            <span className="text-2xl font-serif font-bold text-emerald-400">₹1.04L</span>
          </div>
          <div className="p-4 bg-dark-800 rounded-2xl border border-dark-700">
            <span className="text-[10px] text-gray-400 block font-bold uppercase">Monthly Revenue</span>
            <span className="text-2xl font-serif font-bold text-gold-400">₹20.2L</span>
          </div>
          <div className="p-4 bg-dark-800 rounded-2xl border border-dark-700">
            <span className="text-[10px] text-gray-400 block font-bold uppercase">Active Members</span>
            <span className="text-2xl font-serif font-bold text-rose-400">1,280</span>
          </div>
          <div className="p-4 bg-dark-800 rounded-2xl border border-dark-700">
            <span className="text-[10px] text-gray-400 block font-bold uppercase">Average Rating</span>
            <span className="text-2xl font-serif font-bold text-amber-400">4.8 ⭐</span>
          </div>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="flex space-x-2 border-b border-dark-800 pb-3 overflow-x-auto">
          <button 
            onClick={() => setAdminTab('erp')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${adminTab === 'erp' ? 'bg-gold-500 text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'}`}
          >
            🏢 Executive Overview (#80)
          </button>
          <button 
            onClick={() => setAdminTab('services')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${adminTab === 'services' ? 'bg-gold-500 text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'}`}
          >
            💇 Services & Dynamic Pricing (#Admin Control)
          </button>
          <button 
            onClick={() => setAdminTab('inventory')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${adminTab === 'inventory' ? 'bg-gold-500 text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'}`}
          >
            🧴 Inventory & Low Stock (#58-61)
          </button>
          <button 
            onClick={() => setAdminTab('revenue')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${adminTab === 'revenue' ? 'bg-gold-500 text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'}`}
          >
            💰 Revenue & Expenses (#62-64)
          </button>
          <button 
            onClick={() => setAdminTab('analytics')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${adminTab === 'analytics' ? 'bg-gold-500 text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'}`}
          >
            📊 Service Analytics & Retention (#65-68)
          </button>
          <button 
            onClick={() => setAdminTab('crm')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${adminTab === 'crm' ? 'bg-gold-500 text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'}`}
          >
            📲 CRM & Marketing Campaign (#69-73)
          </button>
        </div>

        {/* TAB: SERVICES & DYNAMIC PRICING ADMIN CONTROL */}
        {adminTab === 'services' && (
          <div className="space-y-6">
            <div className="glass-card-gold p-6 sm:p-8 rounded-3xl border border-gold-500/30 space-y-6">
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-dark-700/80 pb-6">
                <div>
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gold-500/20 text-gold-400 text-[10px] font-bold uppercase tracking-wider mb-2">
                    <Sliders className="w-3.5 h-3.5" />
                    <span>ADMIN CONTROL PANEL</span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-white">
                    Customizable Service Options & Pricing Manager
                  </h3>
                  <p className="text-xs text-gray-300 mt-1">
                    Add, edit, and remove included options for all 16 salon services and set individual option pricing.
                  </p>
                </div>

                {/* Service Dropdown Selector */}
                <div className="w-full md:w-80">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    Select Service to Manage:
                  </label>
                  <select
                    value={selectedServiceId}
                    onChange={(e) => handleSelectService(e.target.value)}
                    className="w-full bg-dark-900 border border-gold-500/40 rounded-xl px-4 py-2.5 text-xs font-bold text-white focus:outline-none focus:border-gold-400"
                  >
                    {activeServices.map(srv => (
                      <option key={srv.id} value={srv.id}>
                        [{srv.category}] {srv.title} — ₹{srv.price}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Selected Service Quick Info Banner */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-dark-900/90 border border-dark-700 text-xs">
                <div>
                  <span className="text-gray-400 block font-bold">Category</span>
                  <span className="text-white font-semibold">{currentService.category}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-bold">Duration</span>
                  <span className="text-white font-semibold">{currentService.duration} Minutes</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-bold">Base Service Price</span>
                  <span className="text-gold-400 font-bold font-serif text-sm">
                    ₹{currentService.price.toLocaleString('en-IN')}
                  </span>
                </div>
                <div>
                  <span className="text-gray-400 block font-bold">Sum of Options</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-emerald-400 font-bold font-serif text-sm">
                      ₹{optionsSum.toLocaleString('en-IN')}
                    </span>
                    {isSumMatching ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300">
                        ✓ Balanced
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300">
                        Diff: ₹{Math.abs(optionsSum - currentService.price)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Options Table */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                    Included Options & Pricing Breakdown ({editingOptions.length} items):
                  </h4>
                  <span className="text-xs text-gray-400">
                    Ensure the sum of all default options equals the service price.
                  </span>
                </div>

                <div className="space-y-2.5">
                  {editingOptions.map((opt, index) => (
                    <div 
                      key={opt.id} 
                      className="p-3.5 bg-dark-900 rounded-xl border border-dark-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center space-x-3 w-full sm:w-2/3">
                        <span className="text-xs font-mono text-gold-400/80 font-bold w-6">#{index + 1}</span>
                        <input
                          type="text"
                          value={opt.name}
                          onChange={(e) => handleOptionNameChange(opt.id, e.target.value)}
                          className="w-full bg-dark-800 border border-dark-600 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-gold-500"
                          placeholder="Option name"
                        />
                      </div>

                      <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
                        <div className="flex items-center space-x-1.5">
                          <span className="text-xs text-gray-400 font-semibold">₹</span>
                          <input
                            type="number"
                            min="0"
                            step="50"
                            value={opt.price}
                            onChange={(e) => handleOptionPriceChange(opt.id, e.target.value)}
                            className="w-28 bg-dark-800 border border-dark-600 rounded-lg px-3 py-1.5 text-xs text-gold-400 font-mono font-bold focus:outline-none focus:border-gold-500"
                            placeholder="Price"
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDeleteOption(opt.id)}
                          className="p-1.5 text-gray-400 hover:text-rose-400 hover:bg-dark-800 rounded-lg transition-colors"
                          title="Remove Option"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add New Option Inline Form */}
                <form onSubmit={handleAddOption} className="p-4 bg-dark-800/80 rounded-2xl border border-dashed border-dark-600 flex flex-col sm:flex-row items-center gap-3">
                  <input
                    type="text"
                    value={newOptionName}
                    onChange={(e) => setNewOptionName(e.target.value)}
                    placeholder="New Option Name (e.g. Scalp Scrub, Toner)..."
                    className="flex-1 bg-dark-900 border border-dark-700 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                  />
                  <div className="flex items-center space-x-2 w-full sm:w-auto">
                    <span className="text-xs text-gray-400 font-semibold">₹</span>
                    <input
                      type="number"
                      min="0"
                      step="50"
                      value={newOptionPrice}
                      onChange={(e) => setNewOptionPrice(e.target.value)}
                      placeholder="Price"
                      className="w-28 bg-dark-900 border border-dark-700 rounded-xl px-3 py-2 text-xs text-gold-400 font-mono font-bold focus:outline-none focus:border-gold-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-dark-700 hover:bg-dark-600 text-gold-400 font-bold text-xs rounded-xl flex items-center space-x-1 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Option</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Action Buttons & Save */}
              <div className="pt-4 border-t border-dark-700/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-gray-300">
                  Total Calculated Price from Options: <strong className="text-gold-400 text-sm font-serif">₹{optionsSum.toLocaleString('en-IN')}</strong>
                </div>

                <div className="flex items-center space-x-3 w-full sm:w-auto">
                  {saveSuccessMsg && (
                    <span className="text-xs text-emerald-400 font-bold flex items-center space-x-1">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{saveSuccessMsg}</span>
                    </span>
                  )}
                  <button
                    onClick={handleSaveOptions}
                    className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-gold-500 to-rose-500 hover:from-gold-400 hover:to-rose-400 text-dark-900 font-bold text-xs rounded-xl shadow-lg flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5"
                  >
                    <Save className="w-4 h-4" />
                    <span>SAVE & SYNC OPTIONS</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 1: EXECUTIVE OVERVIEW (Section 80) */}
        {adminTab === 'erp' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card p-6 rounded-2xl border border-dark-700 space-y-4">
              <h3 className="text-xl font-serif font-bold text-white">TODAY'S FINANCIAL BREAKDOWN</h3>
              <div className="space-y-3 text-xs">
                <div className="p-4 bg-dark-900 rounded-xl border border-dark-700 flex justify-between">
                  <span className="text-gray-300">Services Total Revenue</span>
                  <span className="text-white font-bold font-serif text-sm">₹86,500</span>
                </div>
                <div className="p-4 bg-dark-900 rounded-xl border border-dark-700 flex justify-between">
                  <span className="text-gray-300">Retail Product Sales</span>
                  <span className="text-white font-bold font-serif text-sm">₹18,400</span>
                </div>
                <div className="p-4 bg-dark-900 rounded-xl border border-gold-500/30 flex justify-between text-gold-400 font-bold">
                  <span>GROSS COMBINED TODAY</span>
                  <span className="font-serif text-lg">₹1,04,900</span>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-dark-700 space-y-4">
              <h3 className="text-xl font-serif font-bold text-white">BRANCH PERFORMANCE</h3>
              <div className="space-y-2 text-xs">
                {[
                  { name: 'Kothrud', rev: '₹7.8L', status: 'Highest Revenue' },
                  { name: 'Baner', rev: '₹6.2L', status: 'Optimal' },
                  { name: 'Viman Nagar', rev: '₹4.4L', status: 'Growing' },
                  { name: 'Hinjewadi', rev: '₹1.8L', status: 'New Location' }
                ].map(b => (
                  <div key={b.name} className="p-3 bg-dark-900 rounded-xl border border-dark-700 flex justify-between items-center text-gray-300">
                    <span className="font-bold text-white">{b.name}</span>
                    <span className="text-gold-400 font-bold">{b.rev}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: INVENTORY & LOW STOCK (Section 58-61) */}
        {adminTab === 'inventory' && (
          <div className="space-y-6">
            
            {/* Section 60: Low Stock Alert Warning Box */}
            <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-amber-300">⚠️ LOW STOCK ALERTS DETECTED</h4>
                  <p className="text-xs text-gray-300">Keratin Treatment & Facial Serums below minimum threshold (10 units).</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-3xl border border-dark-700 space-y-4">
              <h3 className="text-xl font-serif font-bold text-white">INVENTORY & BATCH MONITOR</h3>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-dark-700 text-gray-400 font-bold uppercase">
                      <th className="pb-3">Product Name</th>
                      <th className="pb-3">Batch ID</th>
                      <th className="pb-3">Expiry</th>
                      <th className="pb-3">Stock Qty</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-800 text-gray-300">
                    {inventoryList.map(item => (
                      <tr key={item.id} className="hover:bg-dark-800/40">
                        <td className="py-3.5 font-bold text-white">{item.name}</td>
                        <td className="py-3.5 font-mono text-gold-400">{item.batch}</td>
                        <td className="py-3.5">{item.expiry}</td>
                        <td className="py-3.5 font-bold">{item.stock} / {item.min} min</td>
                        <td className="py-3.5">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            item.status === 'Good' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300 animate-pulse'
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="py-3.5 text-right">
                          {item.status === 'Low Stock' && (
                            <button
                              onClick={() => createPurchaseOrder(item.id)}
                              className="px-3 py-1 bg-gold-500 text-dark-900 font-bold rounded-lg text-[10px] hover:bg-gold-400"
                            >
                              ORDER STOCK
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: REVENUE & EXPENSES (Section 62-64) */}
        {adminTab === 'revenue' && (
          <div className="space-y-6">
            
            {/* Section 64: Monthly Revenue Categories */}
            <div className="glass-card-gold p-6 rounded-3xl border border-gold-500/30 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-serif font-bold text-white">MONTHLY REVENUE CATEGORIES (TOTAL: ₹20.2L)</h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center text-xs">
                <div className="p-4 bg-dark-900 rounded-xl border border-dark-700">
                  <span className="text-gray-400 block font-bold uppercase">Hair Services</span>
                  <span className="text-xl font-serif font-bold text-gold-400">₹8.2L</span>
                </div>
                <div className="p-4 bg-dark-900 rounded-xl border border-dark-700">
                  <span className="text-gray-400 block font-bold uppercase">Skin & Facial</span>
                  <span className="text-xl font-serif font-bold text-rose-400">₹4.1L</span>
                </div>
                <div className="p-4 bg-dark-900 rounded-xl border border-dark-700">
                  <span className="text-gray-400 block font-bold uppercase">Bridal Makeup</span>
                  <span className="text-xl font-serif font-bold text-amber-400">₹3.8L</span>
                </div>
                <div className="p-4 bg-dark-900 rounded-xl border border-dark-700">
                  <span className="text-gray-400 block font-bold uppercase">Nails & Art</span>
                  <span className="text-xl font-serif font-bold text-emerald-400">₹2.4L</span>
                </div>
                <div className="p-4 bg-dark-900 rounded-xl border border-dark-700">
                  <span className="text-gray-400 block font-bold uppercase">Retail Store</span>
                  <span className="text-xl font-serif font-bold text-purple-400">₹1.7L</span>
                </div>
              </div>
            </div>

            {/* Section 63: Expenses */}
            <div className="glass-card p-6 rounded-3xl border border-dark-700 space-y-4">
              <h3 className="text-xl font-serif font-bold text-white">MONTHLY OPERATING EXPENSES</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {[
                  { title: 'Rent & Leases', amt: '₹3,50,000' },
                  { title: 'Staff Payroll & Salaries', amt: '₹6,20,000' },
                  { title: 'Products & Supplies', amt: '₹2,80,000' },
                  { title: 'Electricity & Utilities', amt: '₹85,000' },
                  { title: 'Marketing & Ad Campaigns', amt: '₹60,000' },
                  { title: 'Equipment Maintenance', amt: '₹40,000' }
                ].map(exp => (
                  <div key={exp.title} className="p-4 bg-dark-900 rounded-xl border border-dark-700">
                    <span className="text-gray-400 block">{exp.title}</span>
                    <span className="text-base font-bold text-rose-400 mt-1 block">{exp.amt}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: ANALYTICS & RETENTION (Section 65-68) */}
        {adminTab === 'analytics' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Service & Retention Analytics */}
            <div className="glass-card p-6 rounded-2xl border border-dark-700 space-y-4">
              <h3 className="text-lg font-serif font-bold text-white">TOP PERFORMING SERVICES (%)</h3>
              <div className="space-y-3 text-xs">
                {[
                  { name: 'Haircut & Styling', pct: 28 },
                  { name: 'Balayage & Hair Color', pct: 18 },
                  { name: 'Hydra Facial', pct: 15 },
                  { name: 'Premium Hair Spa', pct: 12 },
                  { name: 'Bridal Makeup', pct: 10 }
                ].map(s => (
                  <div key={s.name} className="space-y-1">
                    <div className="flex justify-between text-gray-300">
                      <span>{s.name}</span>
                      <span className="text-gold-400 font-bold">{s.pct}%</span>
                    </div>
                    <div className="w-full bg-dark-900 h-2 rounded-full overflow-hidden">
                      <div className="bg-gold-500 h-full" style={{ width: `${s.pct * 3}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer Retention & No Show Rate (Section 67 & 68) */}
            <div className="glass-card p-6 rounded-2xl border border-dark-700 space-y-4">
              <h3 className="text-lg font-serif font-bold text-white">RETENTION & APPOINTMENT STATUS</h3>
              
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
                  <span className="text-gray-400 block text-[10px]">30-Day Retention</span>
                  <span className="text-lg font-bold text-emerald-400">72%</span>
                </div>
                <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
                  <span className="text-gray-400 block text-[10px]">60-Day Retention</span>
                  <span className="text-lg font-bold text-gold-400">54%</span>
                </div>
                <div className="p-3 bg-dark-900 rounded-xl border border-dark-700">
                  <span className="text-gray-400 block text-[10px]">90-Day Retention</span>
                  <span className="text-lg font-bold text-rose-400">42%</span>
                </div>
              </div>

              <div className="p-4 bg-dark-900 rounded-xl border border-dark-700 space-y-2 text-xs">
                <span className="font-bold text-white block">Appointment Attendance Breakdown:</span>
                <div className="flex justify-between text-gray-300">
                  <span>Completed Appointments:</span>
                  <span className="text-emerald-400 font-bold">91%</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Cancelled Appointments:</span>
                  <span className="text-amber-400 font-bold">5%</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>No-Show Appointments:</span>
                  <span className="text-rose-400 font-bold">4%</span>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 5: CRM & CAMPAIGNS (Section 69-73) */}
        {adminTab === 'crm' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Section 69 & 70 Marketing Campaigns */}
            <div className="glass-card-gold p-6 rounded-3xl border border-gold-500/30 space-y-4">
              <h3 className="text-xl font-serif font-bold text-white flex items-center gap-2">
                <Send className="w-5 h-5 text-gold-400" />
                <span>SMS / WHATSAPP MARKETING CAMPAIGN</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-gray-300 font-bold block mb-1">Target Audience Segment</label>
                  <select className="w-full bg-dark-900 border border-dark-700 rounded-xl px-4 py-2.5 text-white">
                    <option value="inactive">Inactive Customers (1,920 Audience)</option>
                    <option value="vip">VIP High Spenders (450 Audience)</option>
                    <option value="birthday">Birthday This Month (180 Audience)</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-300 font-bold block mb-1">Campaign Message</label>
                  <textarea 
                    rows="3"
                    value={campaignMessage}
                    onChange={(e) => setCampaignMessage(e.target.value)}
                    className="w-full bg-dark-900 border border-dark-700 rounded-xl p-3 text-white focus:outline-none focus:border-gold-500"
                  />
                </div>

                <button 
                  onClick={() => setCampaignSent(true)}
                  className="w-full py-3 bg-gradient-to-r from-gold-500 to-rose-500 text-dark-900 font-bold text-xs rounded-xl shadow-lg"
                >
                  🚀 LAUNCH CAMPAIGN TO 1,920 CUSTOMERS
                </button>

                {campaignSent && (
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-300 font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Campaign dispatched successfully to 1,920 recipients!</span>
                  </div>
                )}
              </div>
            </div>

            {/* Section 71-73: VIP & CRM Pipeline */}
            <div className="glass-card p-6 rounded-3xl border border-dark-700 space-y-4">
              <h3 className="text-xl font-serif font-bold text-white">VIP HIGHEST SPENDERS</h3>
              <div className="space-y-2 text-xs">
                {[
                  { name: 'Rahul Sharma', spent: '₹82,000', visits: 24, status: 'VIP Member' },
                  { name: 'Priya Patel', spent: '₹76,500', visits: 19, status: 'VIP Member' },
                  { name: 'Sneha Rao', spent: '₹68,200', visits: 16, status: 'VIP Member' }
                ].map(vip => (
                  <div key={vip.name} className="p-3.5 bg-dark-900 rounded-xl border border-dark-700 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-white">{vip.name}</h4>
                      <p className="text-gray-400 text-[11px]">{vip.visits} Total Visits</p>
                    </div>
                    <span className="font-serif font-bold text-gold-400 text-sm">{vip.spent}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
