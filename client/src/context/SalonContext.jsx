import React, { createContext, useContext, useState, useEffect } from 'react';
import { defaultServicesData } from '../data/servicesData';
import { getLocalISODate, formatBookingDate } from '../utils/dateUtils';

export const SalonContext = createContext();

export const SalonProvider = ({ children }) => {
  // Navigation & Role State
  const [activeRole, setActiveRole] = useState('customer'); // 'customer' | 'reception' | 'stylist' | 'admin'
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'services' | 'stylists' | 'booking' | 'queue' | 'dashboard' | 'ecommerce' | 'membership' | 'bridal' | 'schema'
  const [selectedServiceDetail, setSelectedServiceDetail] = useState(null);
  const [selectedStylistProfile, setSelectedStylistProfile] = useState(null);

  // Dynamic Services Catalog State
  const [services, setServices] = useState(defaultServicesData);

  // Booking Engine State
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    service: {
      id: 'srv-1',
      title: 'Premium Hair Spa',
      price: 1200,
      basePrice: 1200,
      duration: 60,
      includes: ['Hair Wash', 'Scalp Massage', 'Deep Conditioning', 'Steam Therapy', 'Nourishing Hair Mask'],
      options: [
        { id: 'opt-1-1', name: 'Hair Wash', price: 200, defaultSelected: true },
        { id: 'opt-1-2', name: 'Scalp Massage', price: 300, defaultSelected: true },
        { id: 'opt-1-3', name: 'Deep Conditioning', price: 250, defaultSelected: true },
        { id: 'opt-1-4', name: 'Steam Therapy', price: 150, defaultSelected: true },
        { id: 'opt-1-5', name: 'Nourishing Hair Mask', price: 300, defaultSelected: true }
      ],
      selectedOptions: [
        { id: 'opt-1-1', name: 'Hair Wash', price: 200, defaultSelected: true },
        { id: 'opt-1-2', name: 'Scalp Massage', price: 300, defaultSelected: true },
        { id: 'opt-1-3', name: 'Deep Conditioning', price: 250, defaultSelected: true },
        { id: 'opt-1-4', name: 'Steam Therapy', price: 150, defaultSelected: true },
        { id: 'opt-1-5', name: 'Nourishing Hair Mask', price: 300, defaultSelected: true }
      ]
    },
    stylist: { id: 'st-1', name: 'Aisha', role: 'Senior Hair Stylist', rating: 4.9 },
    branch: { id: 'br-1', name: 'Kothrud', distance: '2.1 km' },
    date: '',
    timeSlot: '4:30 PM',
    customer: { name: 'Rahul Sharma', phone: '+91 98765 43210', email: 'rahul.s@example.com', gender: 'Male', birthday: '14 Oct' },
    addons: [
      { id: 'ad-1', title: 'Scalp Massage', price: 300, selected: true },
      { id: 'ad-2', title: 'Hair Serum', price: 150, selected: true },
      { id: 'ad-3', title: 'Deep Conditioning', price: 250, selected: false }
    ],
    coupon: 'SALON20',
    discount: 150,
    paymentMethod: ''
  });

  const [confirmedBooking, setConfirmedBooking] = useState({
    bookingId: 'SAL10245',
    service: 'Premium Hair Spa',
    selectedOptions: [
      { id: 'opt-1-1', name: 'Hair Wash', price: 200 },
      { id: 'opt-1-2', name: 'Scalp Massage', price: 300 },
      { id: 'opt-1-3', name: 'Deep Conditioning', price: 250 },
      { id: 'opt-1-4', name: 'Steam Therapy', price: 150 },
      { id: 'opt-1-5', name: 'Nourishing Hair Mask', price: 300 }
    ],
    stylist: 'Aisha',
    date: formatBookingDate(getLocalISODate()),
    time: '4:30 PM',
    branch: 'Kothrud',
    paymentMethod: 'Cash at Salon',
    paymentStatus: 'Pay at Salon',
    subtotal: 1650,
    discount: 150,
    gst: 270,
    total: 1770,
    status: 'Confirmed'
  });

  // Customer Profile & Beauty Profile State
  const [customerProfile, setCustomerProfile] = useState({
    name: 'Rahul Sharma',
    phone: '+91 98765 43210',
    email: 'rahul.s@example.com',
    preferredStylist: 'Aisha',
    preferredHairStyle: 'Layer Cut',
    hairType: 'Dry',
    skinType: 'Combination',
    colorPreference: 'Caramel Brown',
    allergyNotes: 'Sensitive to strong ammonium fragrances',
    preferredProducts: 'Keratin Hydrating Shampoo, Repair Mask',
    lastColor: 'Caramel Brown (05 Jun)',
    visitsCount: 18,
    loyaltyPoints: 2450,
    membershipTier: 'Gold',
    membershipCredits: 1250,
    totalSavings: 4820
  });

  // Live Queue & Reception Floor State
  const [queue, setQueue] = useState([
    { id: 'q-101', bookingId: 'SAL10245', customer: 'Rahul Sharma', service: 'Hair Spa', stylist: 'Aisha', status: 'Waiting', timeSlot: '4:30 PM', chair: 'Chair 01' },
    { id: 'q-102', bookingId: 'SAL10246', customer: 'Priya Patel', service: 'Hydra Facial', stylist: 'Neha', status: 'In Service', timeSlot: '4:00 PM', chair: 'Chair 02' },
    { id: 'q-103', bookingId: 'SAL10247', customer: 'Sneha Rao', service: 'Keratin Smoothening', stylist: 'Riya', status: 'Completed', timeSlot: '2:30 PM', chair: 'Chair 03' }
  ]);

  // Active Service Timer for Stylist/Queue
  const [timerState, setTimerState] = useState({
    active: false,
    startedAt: '4:35 PM',
    seconds: 2538, // 42 min 18 sec
    serviceName: 'Premium Hair Spa',
    customerName: 'Rahul Sharma',
    stylistName: 'Aisha',
    expectedMins: 60
  });

  // E-Commerce Cart State
  const [cart, setCart] = useState([
    { id: 'p-1', name: 'Hydrating Keratin Shampoo 500ml', price: 650, quantity: 1, image: '🧴' },
    { id: 'p-2', name: 'Repair Hair Mask 250g', price: 900, quantity: 1, image: '💆' }
  ]);

  // Inventory & Batch Alert State
  const [inventoryList, setInventoryList] = useState([
    { id: 'inv-1', name: 'Shampoo (Hydrating Keratin)', stock: 18, min: 10, batch: 'HC2026', expiry: 'Nov 2027', price: 650, status: 'Good' },
    { id: 'inv-2', name: 'Keratin Hair Mask', stock: 12, min: 8, batch: 'HM1099', expiry: 'Jan 2028', price: 900, status: 'Good' },
    { id: 'inv-3', name: 'Argan Oil Serum', stock: 24, min: 10, batch: 'AS5542', expiry: 'Aug 2027', price: 450, status: 'Good' },
    { id: 'inv-4', name: 'Keratin Treatment Complex', stock: 4, min: 10, batch: 'KT8831', expiry: 'Dec 2026', price: 3400, status: 'Low Stock' },
    { id: 'inv-5', name: 'Hyaluronic Acid Facial Cream', stock: 6, min: 8, batch: 'FS4410', expiry: 'Mar 2027', price: 1250, status: 'Low Stock' }
  ]);

  // Bridal Package Progress State
  const [bridalPackageProgress, setBridalPackageProgress] = useState([
    { name: 'Pre-Bridal Facial', completed: true },
    { name: 'Hair Spa', completed: true },
    { name: 'Luxury Manicure', completed: true },
    { name: 'Spa Pedicure', completed: false },
    { name: 'Full Body Waxing', completed: false },
    { name: 'Bridal HD Makeup', completed: false }
  ]);

  // Home Service Live Tracking
  const [homeServiceTracker, setHomeServiceTracker] = useState({
    artist: 'Riya',
    service: 'Bridal Makeup',
    address: 'Flat 402, Sunshine Towers, Kothrud',
    travelFee: 300,
    steps: [
      { label: 'Assigned', done: true },
      { label: 'On Way', done: true },
      { label: 'Arrived', done: true },
      { label: 'Service Started', done: false },
      { label: 'Completed', done: false }
    ]
  });

  // Ticking Timer Effect
  useEffect(() => {
    let interval = null;
    if (timerState.active) {
      interval = setInterval(() => {
        setTimerState(prev => ({ ...prev, seconds: prev.seconds + 1 }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerState.active]);

  const toggleTimer = () => {
    setTimerState(prev => ({ ...prev, active: !prev.active }));
  };

  const formatTimer = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // Helper: Calculate price for selected options of a service
  const calculateServicePrice = (service, selectedOptionIds) => {
    if (!service || !Array.isArray(service.options)) return service ? service.price : 0;
    if (!selectedOptionIds || selectedOptionIds.length === 0) {
      return service.options.reduce((sum, opt) => sum + (Number(opt.price) || 0), 0);
    }
    return service.options
      .filter(opt => selectedOptionIds.includes(opt.id) || selectedOptionIds.includes(opt.name))
      .reduce((sum, opt) => sum + (Number(opt.price) || 0), 0);
  };

  // Admin function: update service options and pricing
  const updateServiceOptions = async (serviceId, updatedOptions, newPrice) => {
    const computedPrice = updatedOptions.reduce((sum, opt) => sum + (Number(opt.price) || 0), 0);
    const finalPrice = newPrice !== undefined && Number(newPrice) > 0 ? Number(newPrice) : computedPrice;

    setServices(prev => prev.map(srv => {
      if (srv.id === serviceId) {
        return {
          ...srv,
          options: updatedOptions,
          includes: updatedOptions.map(o => o.name),
          price: finalPrice
        };
      }
      return srv;
    }));

    // Attempt backend sync
    try {
      await fetch(`http://localhost:5000/api/services/${serviceId}/options`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ options: updatedOptions, price: finalPrice })
      });
    } catch (err) {
      // Backend might be offline or dev mode; local context is updated
      console.log('Backend sync notice:', err.message);
    }
  };

  // Start booking with customized service & selected options
  const startBookingWithService = (service, selectedOptions = null, customPrice = null) => {
    const finalOptions = selectedOptions && selectedOptions.length > 0 
      ? selectedOptions 
      : (service.options || (service.includes || []).map((inc, i) => ({ id: `opt-${i}`, name: inc, price: Math.round(service.price / (service.includes.length || 1)), defaultSelected: true })));

    const finalPrice = customPrice !== null && customPrice !== undefined 
      ? customPrice 
      : (finalOptions.reduce((sum, opt) => sum + (Number(opt.price) || 0), 0) || service.price);

    const customizedService = {
      ...service,
      price: finalPrice,
      basePrice: service.price || finalPrice,
      selectedOptions: finalOptions,
      options: service.options || finalOptions
    };

    setBookingData(prev => ({
      ...prev,
      service: customizedService
    }));

    setBookingStep(1);
    setActiveTab('booking');
  };

  return (
    <SalonContext.Provider value={{
      activeRole, setActiveRole,
      activeTab, setActiveTab,
      services, setServices, updateServiceOptions, calculateServicePrice,
      selectedServiceDetail, setSelectedServiceDetail,
      selectedStylistProfile, setSelectedStylistProfile,
      bookingStep, setBookingStep,
      bookingData, setBookingData,
      confirmedBooking, setConfirmedBooking,
      customerProfile, setCustomerProfile,
      queue, setQueue,
      timerState, setTimerState, toggleTimer, formatTimer,
      cart, setCart, addToCart,
      inventoryList, setInventoryList,
      bridalPackageProgress, setBridalPackageProgress,
      homeServiceTracker, setHomeServiceTracker,
      startBookingWithService
    }}>
      {children}
    </SalonContext.Provider>
  );
};

export const useSalon = () => useContext(SalonContext);
