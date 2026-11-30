import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Complete Mock Mongoose Models Schema Metadata Representation for API & UI Schema Inspector
const databaseSchemas = {
  USERS: {
    fields: ['_id', 'name', 'email', 'phone', 'role (Customer/Stylist/Reception/Admin)', 'createdAt'],
    indexes: ['email_1', 'phone_1']
  },
  CUSTOMERS: {
    fields: ['_id', 'userId', 'preferredStylistId', 'hairType', 'skinType', 'allergies', 'loyaltyPoints', 'membershipTier', 'walletCredits'],
    indexes: ['userId_1']
  },
  STAFF_STYLISTS: {
    fields: ['_id', 'name', 'role', 'rating', 'experienceYears', 'specializations', 'gender', 'shift', 'monthlyRevenue'],
    indexes: ['rating_-1', 'specializations_1']
  },
  APPOINTMENTS: {
    fields: ['_id', 'bookingId', 'customerId', 'stylistId', 'serviceId', 'selectedOptions', 'customPrice', 'branchId', 'date', 'timeSlot', 'status', 'additions', 'billingId'],
    indexes: ['bookingId_1', 'date_1_timeSlot_1']
  },
  INVENTORY: {
    fields: ['_id', 'productName', 'category', 'stockQty', 'minQtyAlert', 'batchNumber', 'expiryDate', 'unitPrice'],
    indexes: ['batchNumber_1', 'stockQty_1']
  },
  BILLING_TRANSACTIONS: {
    fields: ['_id', 'billId', 'appointmentId', 'subtotal', 'discountCode', 'gstAmount', 'totalPrice', 'paymentMethod', 'tipAmount', 'paymentStatus'],
    indexes: ['billId_1']
  }
};

// Initial Mock Data Stores with All 16 Services and Granular Dynamic Pricing Options
let services = [
  // Hair Category
  {
    id: 'srv-1',
    category: 'Hair',
    title: 'Premium Hair Spa',
    price: 1200,
    duration: 60,
    popular: true,
    description: 'Deep nourishing hair wash, scalp massage, intense moisture steam, mask & blowdry.',
    includes: ['Hair Wash', 'Scalp Massage', 'Deep Conditioning', 'Steam Therapy', 'Nourishing Hair Mask'],
    options: [
      { id: 'opt-1-1', name: 'Hair Wash', price: 200, defaultSelected: true },
      { id: 'opt-1-2', name: 'Scalp Massage', price: 300, defaultSelected: true },
      { id: 'opt-1-3', name: 'Deep Conditioning', price: 250, defaultSelected: true },
      { id: 'opt-1-4', name: 'Steam Therapy', price: 150, defaultSelected: true },
      { id: 'opt-1-5', name: 'Nourishing Hair Mask', price: 300, defaultSelected: true }
    ]
  },
  {
    id: 'srv-2',
    category: 'Hair',
    title: 'Balayage & Hair Styling',
    price: 4500,
    duration: 120,
    popular: true,
    description: 'Hand-painted dimensional balayage with high shine glossing glaze.',
    includes: ['Custom Tonal Balayage', 'Glossing Glaze Treatment', 'Blowdry & Wave Styling'],
    options: [
      { id: 'opt-2-1', name: 'Custom Tonal Balayage', price: 2800, defaultSelected: true },
      { id: 'opt-2-2', name: 'Glossing Glaze Treatment', price: 900, defaultSelected: true },
      { id: 'opt-2-3', name: 'Blowdry & Wave Styling', price: 800, defaultSelected: true }
    ]
  },
  {
    id: 'srv-3',
    category: 'Hair',
    title: 'Keratin Smoothening Treatment',
    price: 5800,
    duration: 150,
    popular: true,
    description: 'Frizz-free silk finish lasting up to 4-5 months.',
    includes: ['Clarifying Shampoo Wash', 'Keratin Seal Application', 'Infrared Flat Ironing Finish'],
    options: [
      { id: 'opt-3-1', name: 'Clarifying Shampoo Wash', price: 600, defaultSelected: true },
      { id: 'opt-3-2', name: 'Keratin Seal Application', price: 3400, defaultSelected: true },
      { id: 'opt-3-3', name: 'Infrared Flat Ironing Finish', price: 1800, defaultSelected: true }
    ]
  },
  {
    id: 'srv-4',
    category: 'Hair',
    title: 'Precision Haircut & Styling',
    price: 800,
    duration: 45,
    popular: false,
    description: 'Custom hair shape tailored to your face structure.',
    includes: ['Relaxing Hair Wash', 'Style Consultation & Haircut', 'Blowdry Styling'],
    options: [
      { id: 'opt-4-1', name: 'Relaxing Hair Wash', price: 200, defaultSelected: true },
      { id: 'opt-4-2', name: 'Style Consultation & Haircut', price: 400, defaultSelected: true },
      { id: 'opt-4-3', name: 'Blowdry Styling', price: 200, defaultSelected: true }
    ]
  },
  {
    id: 'srv-5',
    category: 'Hair',
    title: 'Scalp Detox & Hair Wash',
    price: 650,
    duration: 40,
    popular: false,
    description: 'Exfoliating scalp cleanser with essential oils.',
    includes: ['Purifying Tea Tree Wash', 'Exfoliating Scalp Scrub', 'Deep Conditioning Rinse'],
    options: [
      { id: 'opt-5-1', name: 'Purifying Tea Tree Wash', price: 200, defaultSelected: true },
      { id: 'opt-5-2', name: 'Exfoliating Scalp Scrub', price: 250, defaultSelected: true },
      { id: 'opt-5-3', name: 'Deep Conditioning Rinse', price: 200, defaultSelected: true }
    ]
  },
  {
    id: 'srv-6',
    category: 'Hair',
    title: 'Global Hair Color & Highlights',
    price: 3200,
    duration: 90,
    popular: false,
    description: 'Ammonia-free vibrant rich permanent tone application.',
    includes: ['Ammonia-Free Global Color', 'Zone Accent Highlights', 'Post-Color Radiance Mask'],
    options: [
      { id: 'opt-6-1', name: 'Ammonia-Free Global Color', price: 1800, defaultSelected: true },
      { id: 'opt-6-2', name: 'Zone Accent Highlights', price: 900, defaultSelected: true },
      { id: 'opt-6-3', name: 'Post-Color Radiance Mask', price: 500, defaultSelected: true }
    ]
  },

  // Skin Category
  {
    id: 'srv-7',
    category: 'Skin',
    title: 'Hydra-Facial & Glow Therapy',
    price: 2500,
    duration: 75,
    popular: true,
    description: 'Non-invasive vortex technology for pore extraction and deep hydration.',
    includes: ['Vortex Deep Pore Extraction', 'Hyaluronic Acid Infusion', 'LED Light Therapy', 'Soothing Cooling Mask'],
    options: [
      { id: 'opt-7-1', name: 'Vortex Deep Pore Extraction', price: 800, defaultSelected: true },
      { id: 'opt-7-2', name: 'Hyaluronic Acid Infusion', price: 700, defaultSelected: true },
      { id: 'opt-7-3', name: 'LED Light Therapy', price: 500, defaultSelected: true },
      { id: 'opt-7-4', name: 'Soothing Cooling Mask', price: 500, defaultSelected: true }
    ]
  },
  {
    id: 'srv-8',
    category: 'Skin',
    title: 'Deep Pore Skin Cleanup',
    price: 950,
    duration: 45,
    popular: false,
    description: 'Thorough blackhead extraction and soothing botanical mask.',
    includes: ['Steam & Deep Cleansing', 'Blackhead & Whitehead Extraction', 'Pure Botanical Clay Mask'],
    options: [
      { id: 'opt-8-1', name: 'Steam & Deep Cleansing', price: 300, defaultSelected: true },
      { id: 'opt-8-2', name: 'Blackhead & Whitehead Extraction', price: 350, defaultSelected: true },
      { id: 'opt-8-3', name: 'Pure Botanical Clay Mask', price: 300, defaultSelected: true }
    ]
  },
  {
    id: 'srv-9',
    category: 'Skin',
    title: 'O3+ Instant De-Tan Treatment',
    price: 1100,
    duration: 40,
    popular: false,
    description: 'Removes stubborn sun tan and restores natural skin radiance.',
    includes: ['O3+ Active De-Tan Pack', 'Vitamin C Radiance Massage', 'Protective SPF Shield Finish'],
    options: [
      { id: 'opt-9-1', name: 'O3+ Active De-Tan Pack', price: 450, defaultSelected: true },
      { id: 'opt-9-2', name: 'Vitamin C Radiance Massage', price: 400, defaultSelected: true },
      { id: 'opt-9-3', name: 'Protective SPF Shield Finish', price: 250, defaultSelected: true }
    ]
  },
  {
    id: 'srv-10',
    category: 'Skin',
    title: 'Diamond Skin Polishing',
    price: 3000,
    duration: 60,
    popular: false,
    description: 'Microdermabrasion resurfacing for hyperpigmentation.',
    includes: ['Diamond Microdermabrasion Peeling', 'Collagen Infusion Serum', 'Intense Brightening Mask'],
    options: [
      { id: 'opt-10-1', name: 'Diamond Microdermabrasion Peeling', price: 1400, defaultSelected: true },
      { id: 'opt-10-2', name: 'Collagen Infusion Serum', price: 900, defaultSelected: true },
      { id: 'opt-10-3', name: 'Intense Brightening Mask', price: 700, defaultSelected: true }
    ]
  },

  // Nails Category
  {
    id: 'srv-11',
    category: 'Nails',
    title: 'Luxury Spa Manicure & Pedicure',
    price: 1800,
    duration: 75,
    popular: true,
    description: 'Exfoliating salt scrub, paraffin wax dip, massage & gel polish.',
    includes: ['Aroma Foot & Hand Soak', 'Exfoliating Sea Salt Scrub', 'Warm Paraffin Wax Treatment', 'Long-Wear Gel Polish Finish'],
    options: [
      { id: 'opt-11-1', name: 'Aroma Foot & Hand Soak', price: 400, defaultSelected: true },
      { id: 'opt-11-2', name: 'Exfoliating Sea Salt Scrub', price: 400, defaultSelected: true },
      { id: 'opt-11-3', name: 'Warm Paraffin Wax Treatment', price: 500, defaultSelected: true },
      { id: 'opt-11-4', name: 'Long-Wear Gel Polish Finish', price: 500, defaultSelected: true }
    ]
  },
  {
    id: 'srv-12',
    category: 'Nails',
    title: 'Gel Nail Extensions & Art',
    price: 2200,
    duration: 90,
    popular: true,
    description: 'Custom acrylic or gel nail extensions with intricate hand-painted art.',
    includes: ['Nail Tip Extensions', 'Gel Overlay & Sculpting', '2 Accent Hand-Painted Nail Arts', 'High Gloss UV Top Coat'],
    options: [
      { id: 'opt-12-1', name: 'Nail Tip Extensions', price: 900, defaultSelected: true },
      { id: 'opt-12-2', name: 'Gel Overlay & Sculpting', price: 600, defaultSelected: true },
      { id: 'opt-12-3', name: '2 Accent Hand-Painted Nail Arts', price: 400, defaultSelected: true },
      { id: 'opt-12-4', name: 'High Gloss UV Top Coat', price: 300, defaultSelected: true }
    ]
  },

  // Beauty Category
  {
    id: 'srv-13',
    category: 'Beauty',
    title: 'Full Body Organic Waxing',
    price: 1500,
    duration: 60,
    popular: false,
    description: 'Painless RICA wax for velvet soft hairless skin.',
    includes: ['RICA Liposoluble Waxing', 'Post-Wax Soothing Aloe Lotion'],
    options: [
      { id: 'opt-13-1', name: 'RICA Liposoluble Waxing', price: 1100, defaultSelected: true },
      { id: 'opt-13-2', name: 'Post-Wax Soothing Aloe Lotion', price: 400, defaultSelected: true }
    ]
  },
  {
    id: 'srv-14',
    category: 'Beauty',
    title: 'Eyebrow Micro-Threading & Lash Lift',
    price: 850,
    duration: 45,
    popular: false,
    description: 'Precision brow shaping and natural eyelash curl enhancement.',
    includes: ['Precision Eyebrow Threading', 'Keratin Lash Lifting Perm', 'Deep Gloss Lash Tint'],
    options: [
      { id: 'opt-14-1', name: 'Precision Eyebrow Threading', price: 150, defaultSelected: true },
      { id: 'opt-14-2', name: 'Keratin Lash Lifting Perm', price: 450, defaultSelected: true },
      { id: 'opt-14-3', name: 'Deep Gloss Lash Tint', price: 250, defaultSelected: true }
    ]
  },

  // Bridal Category
  {
    id: 'srv-15',
    category: 'Bridal',
    title: 'Royal Bridal Beauty Package',
    price: 18999,
    duration: 240,
    popular: true,
    description: 'Complete luxury bridal head-to-toe pampering with HD Airbrush Makeup.',
    includes: ['Pre-Bridal Glow Facial', 'Moroccan Argan Hair Spa', 'Luxury Gel Nail Extensions', 'Royal HD Airbrush Bridal Makeup', 'Dupatta & Jewelry Draping'],
    options: [
      { id: 'opt-15-1', name: 'Pre-Bridal Glow Facial', price: 3500, defaultSelected: true },
      { id: 'opt-15-2', name: 'Moroccan Argan Hair Spa', price: 2500, defaultSelected: true },
      { id: 'opt-15-3', name: 'Luxury Gel Nail Extensions', price: 2500, defaultSelected: true },
      { id: 'opt-15-4', name: 'Royal HD Airbrush Bridal Makeup', price: 8500, defaultSelected: true },
      { id: 'opt-15-5', name: 'Dupatta & Jewelry Draping', price: 1999, defaultSelected: true }
    ]
  },
  {
    id: 'srv-16',
    category: 'Bridal',
    title: 'Engagement Glam Makeup',
    price: 8000,
    duration: 180,
    popular: false,
    description: 'Flawless long-lasting makeup with customized hair updo.',
    includes: ['Illuminating HD Skin Prep', 'Engagement Glam HD Makeup & Lashes', 'Couture Hair Styling & Updo'],
    options: [
      { id: 'opt-16-1', name: 'Illuminating HD Skin Prep', price: 1800, defaultSelected: true },
      { id: 'opt-16-2', name: 'Engagement Glam HD Makeup & Lashes', price: 4200, defaultSelected: true },
      { id: 'opt-16-3', name: 'Couture Hair Styling & Updo', price: 2000, defaultSelected: true }
    ]
  }
];

let stylists = [
  { id: 'st-1', name: 'Aisha', role: 'Senior Hair Stylist', rating: 4.9, experience: '8 Years', gender: 'Female', specializations: ['Hair Color', 'Balayage', 'Keratin'], availability: 'Available' },
  { id: 'st-2', name: 'Riya', role: 'Makeup & Bridal Artist', rating: 4.8, experience: '6 Years', gender: 'Female', specializations: ['Bridal Makeup', 'HD Styling', 'Draping'], availability: 'In Service' },
  { id: 'st-3', name: 'Neha', role: 'Skin Specialist', rating: 4.9, experience: '7 Years', gender: 'Female', specializations: ['Hydra Facial', 'Acne Care', 'Peels'], availability: 'Available' },
  { id: 'st-4', name: 'Vikram', role: 'Senior Stylist & Barber', rating: 4.7, experience: '9 Years', gender: 'Male', specializations: ['Beard Sculpting', 'Fade Haircuts', 'Scalp Care'], availability: 'Available' }
];

let branches = [
  { id: 'br-1', name: 'Kothrud', distance: '2.1 km', address: 'Plot 42, Karve Road, Pune', phone: '+91 98220 11223' },
  { id: 'br-2', name: 'Baner', distance: '5.2 km', address: 'High Street Arcade, Baner, Pune', phone: '+91 98220 44556' },
  { id: 'br-3', name: 'Viman Nagar', distance: '8.4 km', address: 'Phoenix Lane, Viman Nagar, Pune', phone: '+91 98220 77889' },
  { id: 'br-4', name: 'Hinjewadi', distance: '12.0 km', address: 'Phase 1 Tech Park Mall, Hinjewadi, Pune', phone: '+91 98220 99001' }
];

let queue = [
  { id: 'q-1', bookingId: 'SAL10245', customer: 'Rahul Sharma', service: 'Hair Spa', stylist: 'Aisha', status: 'Waiting', timeSlot: '4:30 PM', chair: 'Chair 01' },
  { id: 'q-2', bookingId: 'SAL10246', customer: 'Priya Patel', service: 'Hydra Facial', stylist: 'Neha', status: 'In Service', timeSlot: '4:00 PM', chair: 'Chair 02' },
  { id: 'q-3', bookingId: 'SAL10247', customer: 'Sneha Rao', service: 'Keratin Smoothening', stylist: 'Riya', status: 'Completed', timeSlot: '2:30 PM', chair: 'Chair 03' }
];

let inventory = [
  { id: 'inv-1', name: 'Hydrating Keratin Shampoo 500ml', stock: 18, min: 10, batch: 'HC2026', expiry: 'Nov 2027', price: 650, status: 'Good' },
  { id: 'inv-2', name: 'Repair Hair Mask 250g', stock: 12, min: 8, batch: 'HM1099', expiry: 'Jan 2028', price: 900, status: 'Good' },
  { id: 'inv-3', name: 'Argan Oil Nourishing Serum 100ml', stock: 24, min: 10, batch: 'AS5542', expiry: 'Aug 2027', price: 450, status: 'Good' },
  { id: 'inv-4', name: 'Keratin Treatment Complex', stock: 4, min: 10, batch: 'KT8831', expiry: 'Dec 2026', price: 3400, status: 'Low Stock' },
  { id: 'inv-5', name: 'Hyaluronic Acid Facial Serum', stock: 6, min: 8, batch: 'FS4410', expiry: 'Mar 2027', price: 1250, status: 'Low Stock' }
];

// Helper: Calculate price for selected options of a service
function calculateServicePrice(service, selectedOptionIds) {
  if (!service || !Array.isArray(service.options)) return service ? service.price : 0;
  if (!selectedOptionIds || selectedOptionIds.length === 0) {
    // If no option IDs specified, default to all options sum
    return service.options.reduce((sum, opt) => sum + (Number(opt.price) || 0), 0);
  }
  return service.options
    .filter(opt => selectedOptionIds.includes(opt.id) || selectedOptionIds.includes(opt.name))
    .reduce((sum, opt) => sum + (Number(opt.price) || 0), 0);
}

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'GLAMOURA Salon API active & connected.' });
});

app.get('/api/services', (req, res) => res.json(services));

// Admin: Update service options and pricing
app.put('/api/services/:id/options', (req, res) => {
  const { id } = req.params;
  const { options, price, duration, title, description } = req.body;

  const serviceIndex = services.findIndex(s => s.id === id);
  if (serviceIndex === -1) {
    return res.status(404).json({ success: false, message: 'Service not found' });
  }

  const existing = services[serviceIndex];
  const updatedOptions = Array.isArray(options) ? options : existing.options;
  
  // Calculate default full price as sum of options if options provided
  const computedPrice = updatedOptions.reduce((sum, opt) => sum + (Number(opt.price) || 0), 0);
  const finalPrice = price !== undefined && Number(price) > 0 ? Number(price) : computedPrice;

  services[serviceIndex] = {
    ...existing,
    title: title || existing.title,
    description: description || existing.description,
    duration: duration || existing.duration,
    options: updatedOptions,
    includes: updatedOptions.map(opt => opt.name),
    price: finalPrice
  };

  res.json({
    success: true,
    message: 'Service options updated successfully',
    service: services[serviceIndex]
  });
});

// Price validation endpoint
app.post('/api/services/validate-price', (req, res) => {
  const { serviceId, selectedOptionIds } = req.body;
  const service = services.find(s => s.id === serviceId);

  if (!service) {
    return res.status(404).json({ success: false, message: 'Service not found' });
  }

  const calculatedPrice = calculateServicePrice(service, selectedOptionIds);
  const selectedOptions = service.options.filter(
    opt => !selectedOptionIds || selectedOptionIds.includes(opt.id) || selectedOptionIds.includes(opt.name)
  );

  res.json({
    success: true,
    serviceId: service.id,
    serviceTitle: service.title,
    calculatedPrice,
    selectedOptionsCount: selectedOptions.length,
    selectedOptions
  });
});

app.get('/api/stylists', (req, res) => res.json(stylists));
app.get('/api/branches', (req, res) => res.json(branches));
app.get('/api/queue', (req, res) => res.json(queue));
app.get('/api/inventory', (req, res) => res.json(inventory));
app.get('/api/database-schemas', (req, res) => res.json(databaseSchemas));

// Booking with backend price validation
app.post('/api/appointments/book', (req, res) => {
  const booking = req.body;
  const service = services.find(s => s.id === (booking.serviceId || booking.service?.id));

  let verifiedServicePrice = Number(booking.servicePrice || booking.service?.price || 0);
  let verifiedSelectedOptions = [];

  if (service) {
    const rawOptions = booking.selectedOptions || booking.service?.selectedOptions;
    const selectedIds = booking.selectedOptionIds || booking.service?.selectedOptionIds || 
      (Array.isArray(rawOptions) ? rawOptions.map(o => o.id || o.name) : null);
    
    verifiedServicePrice = calculateServicePrice(service, selectedIds);
    verifiedSelectedOptions = service.options.filter(opt => 
      !selectedIds || selectedIds.includes(opt.id) || selectedIds.includes(opt.name)
    );
  }

  // Calculate verified add-ons
  const addonsTotal = Array.isArray(booking.addons)
    ? booking.addons.filter(a => a.selected).reduce((sum, a) => sum + (Number(a.price) || 0), 0)
    : 0;

  const verifiedSubtotal = verifiedServicePrice + addonsTotal;
  const discountAmount = booking.coupon === 'SALON20' || booking.discount > 0 ? (booking.discount || 150) : 0;
  const verifiedGst = Math.round(Math.max(0, verifiedSubtotal - discountAmount) * 0.18);
  const verifiedTotal = Math.max(0, verifiedSubtotal - discountAmount) + verifiedGst;

  const bookingId = 'SAL' + Math.floor(10000 + Math.random() * 90000);
  const newAppointment = {
    ...booking,
    id: bookingId,
    bookingId,
    servicePrice: verifiedServicePrice,
    service: {
      ...(booking.service || {}),
      price: verifiedServicePrice,
      selectedOptions: verifiedSelectedOptions
    },
    selectedOptions: verifiedSelectedOptions.length > 0 ? verifiedSelectedOptions : booking.selectedOptions,
    subtotal: verifiedSubtotal,
    discount: discountAmount,
    gst: verifiedGst,
    total: verifiedTotal,
    status: 'Confirmed',
    createdAt: new Date().toISOString()
  };
  
  // Automatically add to queue for reception
  queue.unshift({
    id: 'q-' + Date.now(),
    bookingId,
    customer: booking.customerName || (booking.customer && booking.customer.name) || 'Valued Guest',
    service: (service ? service.title : booking.serviceTitle) || 'Hair Spa',
    customPrice: verifiedServicePrice,
    stylist: booking.stylistName || (booking.stylist && booking.stylist.name) || 'Aisha',
    status: 'Waiting',
    timeSlot: booking.timeSlot || '4:30 PM',
    chair: 'Chair ' + Math.floor(1 + Math.random() * 4)
  });

  res.json({
    success: true,
    message: 'Booking confirmed with server-validated pricing',
    booking: newAppointment
  });
});

app.listen(PORT, () => {
  console.log(`GLAMOURA Express Server running on http://localhost:${PORT}`);
});
