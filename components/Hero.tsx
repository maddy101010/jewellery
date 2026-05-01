'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://picsum.photos/seed/amou-luxury/1920/1080?grayscale"
          alt="Luxury Men's Jewelry"
          fill
          className="object-cover scale-105"
          priority
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-2xl"
        >
          <span className="text-gold text-[12px] uppercase tracking-[0.4em] mb-4 block font-medium">New Collection 2026</span>
          <h1 className="text-6xl md:text-8xl mb-8 leading-[0.9] font-serif font-light">
            Power in <br />
            <span className="italic">Every Detail</span>
          </h1>
          <p className="text-lg text-white/60 mb-10 max-w-md font-light leading-relaxed">
            Premium Chains & Bracelets for Modern Men. Crafted for those who understand that details define the character.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <Link 
              href="/shop" 
              className="bg-gold text-black px-10 py-4 text-xs uppercase tracking-widest font-bold hover:bg-gold-light transition-all flex items-center justify-center group"
            >
              Shop Collection
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/about" 
              className="border border-white/30 text-white px-10 py-4 text-xs uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-all flex items-center justify-center"
            >
              The Brand
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Hero Accent */}
      <div className="absolute bottom-10 right-10 z-10 hidden lg:block">
        <div className="flex items-center space-x-4">
          <div className="h-[1px] w-20 bg-white/30" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/50">Luxury Essentials for the Modern Man</span>
        </div>
      </div>
    </section>
  );
}
