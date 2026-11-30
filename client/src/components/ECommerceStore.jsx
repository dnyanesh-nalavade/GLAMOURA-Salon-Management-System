import React, { useState } from 'react';
import { useSalon } from '../context/SalonContext';
import { ShoppingBag, Plus, Sparkles, CheckCircle2, X } from 'lucide-react';

const productsCatalog = [
  { id: 'p-1', name: 'Hydrating Keratin Shampoo 500ml', category: 'Hair Care', price: 650, rating: 4.9, image: '🧴', description: 'Nourishes dry and frizzy hair with organic keratin and argan oils.' },
  { id: 'p-2', name: 'Deep Repair Hair Mask 250g', category: 'Hair Care', price: 900, rating: 4.8, image: '💆', description: 'Intense moisture restore mask for colored & heat-treated hair.' },
  { id: 'p-3', name: 'Argan Hair Serum 100ml', category: 'Hair Care', price: 450, rating: 4.9, image: '✨', description: 'Instant glass shine finish with UV thermal damage protection.' },
  { id: 'p-4', name: 'Hyaluronic Acid Face Serum', category: 'Skin Care', price: 1250, rating: 4.9, image: '🧴', description: 'Plumps skin and locks 72-hour deep cellular moisture.' },
  { id: 'p-5', name: 'Matte Liquid Lipstick Set', category: 'Makeup', price: 1400, rating: 4.7, image: '💄', description: '12-hour waterproof transfer-proof velvet nude palette.' },
  { id: 'p-6', name: 'Luxury Gel Nail Polish Trio', category: 'Nail Care', price: 850, rating: 4.8, image: '💅', description: 'High gloss gel finish requiring no UV lamp cure.' }
];

export const ECommerceStore = () => {
  const { cart, setCart, addToCart } = useSalon();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [checkoutStep, setCheckoutStep] = useState(false);

  const filteredProducts = selectedCategory === 'All' 
    ? productsCatalog 
    : productsCatalog.filter(p => p.category === selectedCategory);

  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="py-12 bg-dark-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="text-xs font-bold text-gold-400 uppercase tracking-widest">LUXURY BOUTIQUE</span>
            <h2 className="text-3xl font-serif font-bold text-white">GLAMOURA SALON E-COMMERCE</h2>
          </div>

          <div className="flex items-center space-x-2">
            {['All', 'Hair Care', 'Skin Care', 'Makeup', 'Nail Care'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat ? 'bg-gold-500 text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Products Grid (2 Cols) */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredProducts.map(p => (
              <div key={p.id} className="glass-card p-6 rounded-2xl border border-dark-700 hover:border-gold-500/30 transition-all flex flex-col justify-between">
                <div>
                  <div className="text-4xl mb-3 text-center py-6 bg-dark-900 rounded-xl border border-dark-800">{p.image}</div>
                  <span className="text-[10px] font-bold text-gold-400 uppercase tracking-wider">{p.category}</span>
                  <h3 className="text-base font-serif font-bold text-white mt-1">{p.name}</h3>
                  <p className="text-xs text-gray-400 mt-1">{p.description}</p>
                </div>

                <div className="pt-4 border-t border-dark-800 flex items-center justify-between mt-4">
                  <span className="text-lg font-serif font-bold text-gold-400">₹{p.price}</span>
                  <button 
                    onClick={() => addToCart(p)}
                    className="px-4 py-2 bg-gradient-to-r from-gold-500 to-rose-500 text-dark-900 font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-md"
                  >
                    <Plus className="w-4 h-4" />
                    <span>ADD TO CART</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart & Checkout Side Panel */}
          <div className="glass-card-gold p-6 rounded-3xl border border-gold-500/30 space-y-6 h-fit">
            <div className="flex items-center justify-between border-b border-dark-700 pb-3">
              <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-gold-400" />
                <span>YOUR CART ({cart.length})</span>
              </h3>
              <span className="text-xs text-gold-400 font-mono font-bold">₹{cartSubtotal}</span>
            </div>

            {cart.length === 0 ? (
              <p className="text-xs text-gray-400 text-center py-6">Your cart is empty. Add products to get home delivery!</p>
            ) : (
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {cart.map(item => (
                  <div key={item.id} className="p-3 bg-dark-900 rounded-xl border border-dark-700 flex items-center justify-between text-xs">
                    <div>
                      <h4 className="font-bold text-white">{item.name}</h4>
                      <p className="text-gray-400">Qty: {item.quantity} × ₹{item.price}</p>
                    </div>
                    <span className="font-serif font-bold text-gold-400">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
            )}

            {cart.length > 0 && !checkoutStep && (
              <button 
                onClick={() => setCheckoutStep(true)}
                className="w-full py-3 bg-gold-500 text-dark-900 font-bold text-xs rounded-xl shadow-lg hover:bg-gold-400"
              >
                PROCEED TO CHECKOUT
              </button>
            )}

            {checkoutStep && (
              <div className="space-y-3 pt-2 border-t border-dark-700 text-xs">
                <h4 className="font-bold text-white">Delivery Preference:</h4>
                <div className="flex gap-2">
                  <button className="flex-1 py-2 bg-gold-500 text-dark-900 font-bold rounded-lg text-[11px]">Home Delivery</button>
                  <button className="flex-1 py-2 bg-dark-800 text-gray-300 font-bold rounded-lg text-[11px]">Store Pickup</button>
                </div>
                <button 
                  onClick={() => { alert('Order Placed Successfully!'); setCart([]); setCheckoutStep(false); }}
                  className="w-full py-3 bg-emerald-500 text-dark-900 font-bold text-xs rounded-xl shadow-lg"
                >
                  PAY & PLACE ORDER (₹{cartSubtotal})
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
