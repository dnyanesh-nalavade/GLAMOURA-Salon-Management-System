import React, { useState } from 'react';
import { Database, Code, Shield, Key, Layers, Server } from 'lucide-react';

const mernSchemas = {
  USERS: {
    collection: 'users',
    fields: [
      { name: '_id', type: 'ObjectId', desc: 'Primary Key' },
      { name: 'name', type: 'String', desc: 'Full Name' },
      { name: 'email', type: 'String', desc: 'Unique Email Address' },
      { name: 'phone', type: 'String', desc: 'Phone Number' },
      { name: 'role', type: 'String', desc: 'Enum: Customer, Stylist, Reception, Admin' },
      { name: 'permissions', type: 'Array[String]', desc: 'Granular permissions' }
    ]
  },
  CUSTOMERS: {
    collection: 'customers',
    fields: [
      { name: '_id', type: 'ObjectId', desc: 'Primary Key' },
      { name: 'userId', type: 'ObjectId (Ref User)', desc: 'Reference to User' },
      { name: 'preferredStylistId', type: 'ObjectId (Ref Stylist)', desc: 'Preferred Artist' },
      { name: 'hairType', type: 'String', desc: 'Dry / Oily / Normal' },
      { name: 'skinType', type: 'String', desc: 'Combination / Sensitive' },
      { name: 'allergies', type: 'String', desc: 'Allergy Notes' },
      { name: 'loyaltyPoints', type: 'Number', desc: 'Accumulated Reward Points' },
      { name: 'membershipTier', type: 'String', desc: 'Silver / Gold / Platinum' },
      { name: 'walletCredits', type: 'Number', desc: 'Prepaid Wallet Cash' }
    ]
  },
  STAFF_STYLISTS: {
    collection: 'stylists',
    fields: [
      { name: '_id', type: 'ObjectId', desc: 'Primary Key' },
      { name: 'name', type: 'String', desc: 'Stylist Name' },
      { name: 'role', type: 'String', desc: 'Senior Hair Stylist / Makeup Artist' },
      { name: 'rating', type: 'Number', desc: '4.8 ⭐ Average' },
      { name: 'experienceYears', type: 'Number', desc: 'Years in Industry' },
      { name: 'specializations', type: 'Array[String]', desc: 'Balayage, Keratin, Makeup' },
      { name: 'monthlyRevenue', type: 'Number', desc: 'Monthly Generated Revenue' }
    ]
  },
  APPOINTMENTS: {
    collection: 'appointments',
    fields: [
      { name: '_id', type: 'ObjectId', desc: 'Primary Key' },
      { name: 'bookingId', type: 'String', desc: 'Unique Code (e.g. SAL10245)' },
      { name: 'customerId', type: 'ObjectId (Ref Customer)', desc: 'Customer Reference' },
      { name: 'stylistId', type: 'ObjectId (Ref Stylist)', desc: 'Stylist Reference' },
      { name: 'branchId', type: 'String', desc: 'Kothrud / Baner' },
      { name: 'date', type: 'Date', desc: 'Appointment Date' },
      { name: 'timeSlot', type: 'String', desc: '4:30 PM' },
      { name: 'status', type: 'String', desc: 'Confirmed / CheckedIn / InService / Completed' }
    ]
  },
  INVENTORY: {
    collection: 'inventories',
    fields: [
      { name: '_id', type: 'ObjectId', desc: 'Primary Key' },
      { name: 'productName', type: 'String', desc: 'Product Title' },
      { name: 'batchNumber', type: 'String', desc: 'Batch ID (HC2026)' },
      { name: 'stockQty', type: 'Number', desc: 'Current Units in Stock' },
      { name: 'minQtyAlert', type: 'Number', desc: 'Threshold for Low Stock' },
      { name: 'expiryDate', type: 'Date', desc: 'Batch Expiry' }
    ]
  },
  BILLING_TRANSACTIONS: {
    collection: 'bills',
    fields: [
      { name: '_id', type: 'ObjectId', desc: 'Primary Key' },
      { name: 'billId', type: 'String', desc: 'Tax Invoice ID' },
      { name: 'appointmentId', type: 'ObjectId (Ref Appointment)', desc: 'Associated Booking' },
      { name: 'subtotal', type: 'Number', desc: 'Pre-tax Subtotal' },
      { name: 'discountCode', type: 'String', desc: 'SALON20' },
      { name: 'gstAmount', type: 'Number', desc: '18% GST' },
      { name: 'totalPrice', type: 'Number', desc: 'Final Paid Amount' },
      { name: 'paymentStatus', type: 'String', desc: 'Paid / Pending / Refunded' }
    ]
  }
};

export const DatabaseSchemaViewer = () => {
  const [selectedModel, setSelectedModel] = useState('USERS');

  return (
    <section className="py-12 bg-dark-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-rose-400 uppercase tracking-widest">SECTION 81</span>
          <h2 className="text-3xl font-serif font-bold text-white">COMPLETE MERN DATABASE SCHEMAS</h2>
          <p className="text-gray-400 text-xs max-w-xl mx-auto">
            Interactive Mongoose Schema inspector for all database collections & relational indexes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Models Selector List */}
          <div className="space-y-2">
            {Object.keys(mernSchemas).map(modelKey => (
              <button
                key={modelKey}
                onClick={() => setSelectedModel(modelKey)}
                className={`w-full p-4 rounded-xl text-left text-xs font-bold transition-all flex items-center justify-between ${
                  selectedModel === modelKey ? 'bg-gold-500 text-dark-900 shadow-lg' : 'bg-dark-800 text-gray-300 hover:text-white border border-dark-700'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Database className="w-4 h-4" />
                  <span>{modelKey}</span>
                </div>
                <span className="font-mono text-[10px] opacity-80">db.{mernSchemas[modelKey].collection}</span>
              </button>
            ))}
          </div>

          {/* Schema Details Code Viewer */}
          <div className="lg:col-span-3 glass-card-gold p-6 sm:p-8 rounded-3xl border border-gold-500/30 space-y-6">
            <div className="flex items-center justify-between border-b border-dark-700 pb-4">
              <div>
                <h3 className="text-xl font-serif font-bold text-white">{selectedModel} SCHEMA MODEL</h3>
                <p className="text-xs text-gold-400 font-mono">Mongoose Collection: db.{mernSchemas[selectedModel].collection}</p>
              </div>
              <span className="px-3 py-1 bg-dark-900 rounded-lg text-xs font-mono font-bold text-emerald-400 border border-dark-700">
                MongoDB Validated
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-dark-700 text-gray-400 font-bold uppercase">
                    <th className="pb-3">Field Name</th>
                    <th className="pb-3">Data Type</th>
                    <th className="pb-3">Description & Validation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-800 text-gray-200">
                  {mernSchemas[selectedModel].fields.map((f, i) => (
                    <tr key={i} className="hover:bg-dark-800/50 font-mono">
                      <td className="py-3 text-gold-400 font-bold">{f.name}</td>
                      <td className="py-3 text-rose-300">{f.type}</td>
                      <td className="py-3 text-gray-300 font-sans text-[11px]">{f.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
