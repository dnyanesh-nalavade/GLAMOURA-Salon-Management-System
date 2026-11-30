import React, { useState } from 'react';
import { Star, CheckCircle2, ChevronDown, ChevronUp, LifeBuoy, Send } from 'lucide-react';

export const ReviewsAndFaq = () => {
  const [openFaq, setOpenFaq] = useState(0);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCreated, setTicketCreated] = useState(false);

  const reviews = [
    { name: 'Ananya Roy', review: 'Amazing service! Aisha did a fantastic job on my Balayage. Highly recommended!', rating: 5, date: '02 Sep 2026' },
    { name: 'Meera Kulkarni', review: 'The Hydra Facial gave an instant glow. Neha is very skilled and professional.', rating: 5, date: '28 Aug 2026' },
    { name: 'Pooja Sharma', review: 'Riya did my Bridal makeup and I received endless compliments. Perfection!', rating: 5, date: '15 Aug 2026' }
  ];

  const faqs = [
    { q: 'Do I need an appointment before visiting?', a: 'While walk-in customers are welcome, booking an appointment in advance guarantees no wait time and your preferred stylist.' },
    { q: 'Can I cancel or reschedule my booking?', a: 'Yes, you can cancel or reschedule up to 2 hours prior to your slot directly from your Customer Dashboard.' },
    { q: 'How early should I arrive at the salon?', a: 'We recommend arriving 10 minutes early for check-in and complimentary refreshments.' },
    { q: 'Do you offer home beauty services?', a: 'Yes! We bring salon experts to your home for bridal makeup, hair styling, facials, and manicures.' },
    { q: 'Can I choose my specific stylist?', a: 'Absoluting! You can select your favorite master artist (Aisha, Riya, Neha, Vikram) during booking.' }
  ];

  return (
    <section className="py-16 bg-dark-900" id="faq">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section 76: Reviews */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-gold-400 uppercase tracking-widest">TESTIMONIALS</span>
            <h2 className="text-3xl font-serif font-bold text-white">REVIEWS & EXPERIENCES</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <div key={i} className="glass-card p-6 rounded-2xl border border-dark-700 space-y-3">
                <div className="flex text-gold-400">
                  {[...Array(r.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-gray-300 italic">"{r.review}"</p>
                <div className="pt-3 border-t border-dark-800 flex justify-between items-center text-xs">
                  <span className="font-bold text-white">{r.name}</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Verified</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 77: FAQ */}
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-widest">GOT QUESTIONS?</span>
            <h2 className="text-3xl font-serif font-bold text-white">FREQUENTLY ASKED QUESTIONS</h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="glass-card rounded-2xl border border-dark-700 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="w-full p-4 text-left font-semibold text-sm text-white flex justify-between items-center hover:text-gold-400 transition-colors"
                >
                  <span>{faq.q}</span>
                  {openFaq === i ? <ChevronUp className="w-4 h-4 text-gold-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                </button>

                {openFaq === i && (
                  <div className="p-4 pt-0 text-xs text-gray-300 border-t border-dark-800/60 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Section 78: Support Ticket */}
        <div className="max-w-xl mx-auto glass-card-gold p-8 rounded-3xl border border-gold-500/30 text-center space-y-4">
          <LifeBuoy className="w-8 h-8 text-gold-400 mx-auto" />
          <h3 className="text-2xl font-serif font-bold text-white">NEED HELP? CREATE SUPPORT TICKET</h3>
          
          <div className="space-y-3 text-xs text-left">
            <select className="w-full bg-dark-900 border border-dark-700 rounded-xl px-4 py-3 text-white">
              <option value="Booking">Booking Issue</option>
              <option value="Payment">Payment & Refund</option>
              <option value="Membership">Membership Inquiry</option>
              <option value="HomeService">Home Service Request</option>
            </select>

            <textarea 
              rows="3"
              placeholder="Describe your query..."
              value={ticketSubject}
              onChange={(e) => setTicketSubject(e.target.value)}
              className="w-full bg-dark-900 border border-dark-700 rounded-xl p-3 text-white focus:outline-none"
            />

            <button 
              onClick={() => { setTicketCreated(true); setTicketSubject(''); }}
              className="w-full py-3 bg-gradient-to-r from-gold-500 to-rose-500 text-dark-900 font-bold text-xs rounded-xl shadow-lg"
            >
              SUBMIT SUPPORT TICKET
            </button>

            {ticketCreated && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-300 font-semibold text-center">
                Ticket #TK-9942 Created! Our support team will reply within 15 mins.
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
