'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { User, Mail, Lock, ArrowRight, Github, Chrome } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');

  return (
    <div className="bg-black min-h-screen pt-32 pb-20">
      <Navbar />
      <div className="max-w-md mx-auto px-6">
        <div className="text-center mb-12">
          <Link href="/" className="inline-flex flex-col items-center mb-8">
            <span className="text-4xl font-serif tracking-[0.3em] font-light luxury-text-gradient">AMOU</span>
            <span className="text-[8px] uppercase tracking-[0.5em] text-white/30 -mt-1">Paris • Milan • London</span>
          </Link>
          <h1 className="text-3xl font-serif mb-2 italic">Official Concierge</h1>
          <p className="text-white/40 text-xs uppercase tracking-widest font-light">Enter the inner circle of luxury</p>
        </div>

        <div className="bg-luxury-gray/30 border border-white/10 p-8 md:p-10 luxury-shadow">
          {/* Tabs */}
          <div className="flex border-b border-white/5 mb-10 overflow-hidden">
             <button 
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-4 text-[10px] uppercase tracking-widest font-bold transition-all relative ${activeTab === 'login' ? 'text-gold' : 'text-white/30 hover:text-white'}`}
             >
               Sign In
               {activeTab === 'login' && <motion.div layoutId="auth-tab" className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold" />}
             </button>
             <button 
              onClick={() => setActiveTab('signup')}
              className={`flex-1 py-4 text-[10px] uppercase tracking-widest font-bold transition-all relative ${activeTab === 'signup' ? 'text-gold' : 'text-white/30 hover:text-white'}`}
             >
               Register
               {activeTab === 'signup' && <motion.div layoutId="auth-tab" className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold" />}
             </button>
          </div>

          <form className="space-y-6">
            <AnimatePresence mode="wait">
              {activeTab === 'signup' && (
                <motion.div
                  key="signup-name" 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2"
                >
                  <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                    <input type="text" placeholder="John Doe" className="w-full bg-black border border-white/10 pl-12 pr-6 py-4 text-sm focus:outline-none focus:border-gold/50" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                <input type="email" placeholder="concierge@amou.com" className="w-full bg-black border border-white/10 pl-12 pr-6 py-4 text-sm focus:outline-none focus:border-gold/50" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold">Password</label>
                {activeTab === 'login' && (
                  <Link href="#" className="text-[9px] uppercase tracking-[0.1em] text-gold/60 hover:text-gold">Forgot?</Link>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                <input type="password" placeholder="••••••••" className="w-full bg-black border border-white/10 pl-12 pr-6 py-4 text-sm focus:outline-none focus:border-gold/50" />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full bg-gold text-black py-5 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold-light transition-all flex items-center justify-center group mt-4 shadow-xl"
            >
              {activeTab === 'login' ? 'Enter Boutique' : 'Create Account'}
              <ArrowRight size={16} className="ml-3 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-10 relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
            <div className="relative flex justify-center text-[9px] uppercase tracking-widest"><span className="bg-[#0A0A0A] px-4 text-white/20 font-bold">Or Connect With</span></div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
             <button className="flex items-center justify-center space-x-3 bg-black border border-white/10 py-4 hover:border-white/30 transition-all">
                <Chrome size={16} />
                <span className="text-[9px] uppercase tracking-widest font-bold">Google</span>
             </button>
             <button className="flex items-center justify-center space-x-3 bg-black border border-white/10 py-4 hover:border-white/30 transition-all">
                <Github size={16} />
                <span className="text-[9px] uppercase tracking-widest font-bold">Apple ID</span>
             </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
