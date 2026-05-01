'use client';

import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="flex flex-col">
              <span className="text-3xl font-serif tracking-[0.3em] font-light luxury-text-gradient">AMOU</span>
              <span className="text-[8px] uppercase tracking-[0.5em] text-white/40 -mt-1">Paris • Milan • London</span>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Defining the modern man through premium aesthetics and uncompromising quality. Our jewelry is more than an accessory—it&apos;s a statement of power.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all">
                <Instagram size={18} />
              </Link>
              <Link href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all">
                <Facebook size={18} />
              </Link>
              <Link href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all">
                <Twitter size={18} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold text-xs uppercase tracking-[0.2em] font-bold mb-8">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'Shop All', 'Chains', 'Bracelets', 'Gift Sets', 'About Us'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(' ', '-')}`} className="text-sm text-white/50 hover:text-gold transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-gold text-xs uppercase tracking-[0.2em] font-bold mb-8">Support</h4>
            <ul className="space-y-4">
              {['Track Order', 'Shipping Policy', 'Returns & Refunds', 'Privacy Policy', 'Contact Support', 'FAQs'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(' & ', '-').replace(' ', '-')}`} className="text-sm text-white/50 hover:text-gold transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold text-xs uppercase tracking-[0.2em] font-bold mb-8">Global Concierge</h4>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4">
                <MapPin size={20} className="text-gold mt-1 flex-shrink-0" />
                <span className="text-sm text-white/50 leading-snug">
                  12th Avenue, Luxury District<br />London, United Kingdom
                </span>
              </li>
              <li className="flex items-center space-x-4">
                <Phone size={20} className="text-gold flex-shrink-0" />
                <span className="text-sm text-white/50">+44 20 7946 0123</span>
              </li>
              <li className="flex items-center space-x-4">
                <Mail size={20} className="text-gold flex-shrink-0" />
                <span className="text-sm text-white/50">concierge@amou.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-white/30">
          <p>© 2026 AMOU LUXURY. ALL RIGHTS RESERVED.</p>
          <div className="mt-4 md:mt-0 flex space-x-8">
            <Link href="/privacy-policy" className="hover:text-gold transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-gold transition-colors">Terms</Link>
            <Link href="/refund-policy" className="hover:text-gold transition-colors">Refunds</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
