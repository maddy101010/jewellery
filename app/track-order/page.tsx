'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion, AnimatePresence } from 'motion/react';
import { Package, Truck, CheckCircle2, Search, MapPin, Clock } from 'lucide-react';

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('');
  const [isTracked, setIsTracked] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsTracked(true);
    }, 1500);
  };

  const steps = [
    { label: 'Order Confirmed', time: 'May 01, 2026 - 10:30 AM', status: 'completed' },
    { label: 'In Preparation', time: 'May 01, 2026 - 02:15 PM', status: 'completed' },
    { label: 'Carrier Pickup', time: 'May 02, 2026 - 09:00 AM', status: 'active' },
    { label: 'Out for Delivery', time: 'Expecting Tomorrow', status: 'pending' },
    { label: 'Delivered', time: 'Expecting Tomorrow', status: 'pending' },
  ];

  return (
    <div className="bg-black min-h-screen pt-32">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 mb-32">
        <header className="mb-20 text-center max-w-2xl mx-auto">
          <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-4 block font-bold">Logistics</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-6 italic">Secure Tracking</h1>
          <p className="text-white/40 font-light leading-relaxed">
            Follow the journey of your AMOU essentials across the globe. Enter your unique tracking ID provided in your confirmation concierge.
          </p>
        </header>

        <div className="max-w-2xl mx-auto">
           <form onSubmit={handleTrack} className="flex flex-col md:flex-row gap-4 mb-20 bg-luxury-gray/30 p-8 border border-white/10">
              <div className="relative flex-grow">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                 <input 
                  required
                  type="text" 
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="Order ID / Tracking Number" 
                  className="w-full bg-black border border-white/10 pl-12 pr-6 py-4 text-sm focus:outline-none focus:border-gold/50"
                 />
              </div>
              <button 
                type="submit"
                disabled={loading}
                className="bg-gold text-black px-10 py-4 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold-light transition-all flex items-center justify-center min-w-[200px]"
              >
                {loading ? <span className="animate-pulse">Locating...</span> : 'Track Status'}
              </button>
           </form>

           <AnimatePresence>
              {isTracked && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-12"
                >
                   <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                      <div className="flex flex-col">
                         <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-2">Status</span>
                         <span className="text-gold font-bold uppercase tracking-widest text-xs">In Transit</span>
                      </div>
                      <div className="flex flex-col">
                         <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-2">Estimate</span>
                         <span className="text-white font-bold uppercase tracking-widest text-xs">May 04, 2026</span>
                      </div>
                      <div className="flex flex-col">
                         <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-2">Carrier</span>
                         <span className="text-white font-bold uppercase tracking-widest text-xs">DHL Luxury</span>
                      </div>
                      <div className="flex flex-col">
                         <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-2">Location</span>
                         <span className="text-white font-bold uppercase tracking-widest text-xs">London Hub</span>
                      </div>
                   </div>

                   {/* Vertical Timeline */}
                   <div className="space-y-0 relative">
                      <div className="absolute left-[15px] top-4 bottom-4 w-[1px] bg-white/10" />
                      
                      {steps.map((step, index) => (
                        <div key={index} className="flex relative pl-12 pb-12 last:pb-0">
                           <div className={`absolute left-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all z-10 ${
                             step.status === 'completed' ? 'bg-gold border-gold text-black' :
                             step.status === 'active' ? 'bg-black border-gold text-gold animate-pulse shadow-[0_0_10px_rgba(212,175,55,0.3)]' :
                             'bg-black border-white/10 text-white/10'
                           }`}>
                              {step.status === 'completed' ? <CheckCircle2 size={16} /> : 
                               step.status === 'active' ? <Truck size={16} /> : <Clock size={16} />}
                           </div>
                           <div className="flex flex-col">
                              <h4 className={`text-sm font-bold uppercase tracking-widest ${step.status === 'pending' ? 'text-white/20' : 'text-white'}`}>
                                 {step.label}
                              </h4>
                              <p className={`text-[10px] tracking-widest mt-2 ${step.status === 'pending' ? 'text-white/10' : 'text-white/40'}`}>
                                 {step.time}
                              </p>
                           </div>
                        </div>
                      ))}
                   </div>

                   <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                      <div className="flex items-center space-x-4">
                         <MapPin className="text-gold/60" size={20} />
                         <span className="text-xs text-white/50 tracking-wider">Destination: Chelsea, London, UK</span>
                      </div>
                      <Link href="/contact" className="text-[10px] uppercase tracking-widest text-gold font-bold border-b border-gold/30 hover:border-gold transition-all">Support Needed?</Link>
                   </div>
                </motion.div>
              )}
           </AnimatePresence>
        </div>
      </div>
      <Footer />
    </div>
  );
}
