'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, Package, Mail } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function OrderConfirmationPage() {
  const [orderNumber, setOrderNumber] = useState('');

  useEffect(() => {
    setOrderNumber(Math.random().toString(36).substring(2, 9).toUpperCase());
  }, []);

  return (
    <div className="bg-black min-h-screen pt-32">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <motion.div
           initial={{ scale: 0.8, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           transition={{ type: 'spring', damping: 20 }}
           className="mb-12"
        >
          <div className="w-24 h-24 bg-gold rounded-full flex items-center justify-center mx-auto mb-8 luxury-shadow">
             <CheckCircle2 size={48} className="text-black" />
          </div>
          <span className="text-gold text-[10px] uppercase tracking-[0.5em] mb-4 block font-bold">Transaction Successful</span>
          <h1 className="text-5xl md:text-6xl font-serif mb-6 italic">Welcome to the Club</h1>
          <p className="text-white/50 font-light leading-relaxed mb-10 max-w-lg mx-auto">
             Your order <span className="text-white font-bold tracking-widest">#{orderNumber || 'LOADING...'}</span> has been received and is being prepared for transit. A confirmation has been sent to your registered concierge.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
           <div className="bg-luxury-gray/30 border border-white/5 p-8 flex flex-col items-center">
              <Package size={24} className="text-gold/60 mb-4" />
              <h4 className="text-[10px] uppercase tracking-widest font-bold mb-2">Track Your Package</h4>
              <p className="text-xs text-white/40 mb-6">Real-time GPS tracking for your luxury delivery.</p>
              <Link href="/track-order" className="text-[9px] uppercase tracking-widest font-bold border-b border-gold pb-1 hover:text-gold transition-colors">
                Track Shipment
              </Link>
           </div>
           <div className="bg-luxury-gray/30 border border-white/5 p-8 flex flex-col items-center">
              <Mail size={24} className="text-gold/60 mb-4" />
              <h4 className="text-[10px] uppercase tracking-widest font-bold mb-2">Order Support</h4>
              <p className="text-xs text-white/40 mb-6">Our global concierge is ready to assist you 24/7.</p>
              <Link href="/contact" className="text-[9px] uppercase tracking-widest font-bold border-b border-gold pb-1 hover:text-gold transition-colors">
                Contact Concierge
              </Link>
           </div>
        </div>

        <Link 
          href="/shop"
          className="bg-gold text-black px-12 py-5 text-xs uppercase tracking-[0.3em] font-bold hover:bg-gold-light transition-all inline-flex items-center group"
        >
          Return to Boutique
          <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
      <Footer />
    </div>
  );
}
