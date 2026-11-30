export const defaultServicesData = [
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
