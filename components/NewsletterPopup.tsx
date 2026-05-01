'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasSeenPopup = localStorage.getItem('amou_newsletter_popup');
    if (!hasSeenPopup) {
      const timer = setTimeout(() => setIsOpen(true), 15000); // 15 seconds
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('amou_newsletter_popup', 'true');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 sm:p-0">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-4xl bg-black border border-white/10 flex flex-col md:flex-row overflow-hidden luxury-shadow"
          >
            <button 
              onClick={handleClose} 
              className="absolute top-4 right-4 z-20 text-white/50 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            {/* Left Image */}
            <div className="w-full md:w-1/2 h-[200px] md:h-auto relative bg-luxury-gray">
              <Image 
                src="https://picsum.photos/seed/amou-newsletter/800/1000?grayscale" 
                alt="Luxury Collection" 
                fill 
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gold/10" />
            </div>

            {/* Right Content */}
            <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col justify-center text-center md:text-left">
              <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-4 block font-bold">Exclusive Access</span>
              <h2 className="text-4xl font-serif mb-6 leading-tight">Elevate Your <br/><span className="italic underline underline-offset-8 decoration-gold/30">Signature</span> Style</h2>
              <p className="text-sm text-white/50 mb-8 font-light leading-relaxed">
                Join our inner circle and receive <span className="text-white font-bold">10% OFF</span> your first selection, plus early access to limited edition drops.
              </p>
              
              <form onSubmit={(e) => { e.preventDefault(); handleClose(); }} className="space-y-4">
                 <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                    <input 
                      required
                      type="email" 
                      placeholder="Email Address" 
                      className="w-full bg-luxury-gray border border-white/10 pl-12 pr-6 py-4 text-xs focus:outline-none focus:border-gold/50"
                    />
                 </div>
                 <button 
                  type="submit"
                  className="w-full bg-gold text-black py-4 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold-light transition-all flex items-center justify-center group"
                 >
                   Claim Invitation
                   <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                 </button>
              </form>
              <p className="mt-8 text-[9px] uppercase tracking-widest text-white/20 font-light">No spam. Only prestige. Unsubscribe anytime.</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
