'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Mail, Phone, MapPin, Send, Instagram, Facebook, Twitter } from 'lucide-react';
import { motion } from 'motion/react';

export default function ContactPage() {
  return (
    <div className="bg-black min-h-screen pt-32">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 mb-32">
        <header className="mb-20 text-center max-w-2xl mx-auto">
          <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-4 block font-bold">Contact Us</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-6 italic">Global Concierge</h1>
          <p className="text-white/40 font-light leading-relaxed">
            Whether you&apos;re looking for styling advice, tracking a shipment, or exploring a custom commission, our dedicated concierge team is at your service.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
             <div className="bg-luxury-gray/30 border border-white/5 p-10 flex flex-col items-center text-center group hover:border-gold/30 transition-all">
                <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-black transition-all">
                   <Mail size={20} />
                </div>
                <h3 className="text-[10px] uppercase tracking-widest font-bold mb-3 text-gold">Email Concierge</h3>
                <p className="text-sm text-white/60 mb-2">General Inquiry</p>
                <p className="text-white font-medium">concierge@amou.com</p>
             </div>
             
             <div className="bg-luxury-gray/30 border border-white/5 p-10 flex flex-col items-center text-center group hover:border-gold/30 transition-all">
                <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-black transition-all">
                   <Phone size={20} />
                </div>
                <h3 className="text-[10px] uppercase tracking-widest font-bold mb-3 text-gold">Global Phone</h3>
                <p className="text-sm text-white/60 mb-2">Mon-Fri 9am-6pm GMT</p>
                <p className="text-white font-medium">+44 20 7946 0123</p>
             </div>

             <div className="bg-luxury-gray/30 border border-white/5 p-10 flex flex-col items-center text-center group hover:border-gold/30 transition-all">
                <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-black transition-all">
                   <MapPin size={20} />
                </div>
                <h3 className="text-[10px] uppercase tracking-widest font-bold mb-3 text-gold">Headquarters</h3>
                <p className="text-xs text-white/50 leading-relaxed uppercase tracking-widest">
                  12th Avenue, Luxury District<br />London, United Kingdom
                </p>
             </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-luxury-gray/20 border border-white/5 p-10 lg:p-16">
             <h2 className="text-3xl font-serif mb-12">Submit an Inquiry</h2>
             <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="md:col-span-1 flex flex-col space-y-2">
                   <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold ml-1">Full Name</label>
                   <input type="text" placeholder="John Doe" className="bg-black border border-white/10 px-6 py-4 text-sm focus:outline-none focus:border-gold/50" />
                </div>
                <div className="md:col-span-1 flex flex-col space-y-2">
                   <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold ml-1">Email Address</label>
                   <input type="email" placeholder="john@example.com" className="bg-black border border-white/10 px-6 py-4 text-sm focus:outline-none focus:border-gold/50" />
                </div>
                <div className="md:col-span-2 flex flex-col space-y-2">
                   <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold ml-1">Subject</label>
                   <select className="bg-black border border-white/10 px-6 py-4 text-sm focus:outline-none focus:border-gold/50 text-white/60 appearance-none">
                      <option>General Inquiry</option>
                      <option>Order Status</option>
                      <option>Product Question</option>
                      <option>Wholesale Collaboration</option>
                   </select>
                </div>
                <div className="md:col-span-2 flex flex-col space-y-2">
                   <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold ml-1">Your Message</label>
                   <textarea rows={6} placeholder="How can we assist you today?" className="bg-black border border-white/10 px-6 py-4 text-sm focus:outline-none focus:border-gold/50 resize-none"></textarea>
                </div>
                <div className="md:col-span-2">
                   <button type="submit" className="w-full bg-gold text-black py-5 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold-light transition-all flex items-center justify-center group">
                      Send Inquiry
                      <Send size={16} className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                   </button>
                </div>
             </form>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
