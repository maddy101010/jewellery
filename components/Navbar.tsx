'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingBag, Search, Menu, X, User, Heart, Crown, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/firebase-auth';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const { user, isAdmin, signIn, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Shop All', href: '/shop' },
    { name: 'Chains', href: '/shop?category=chains' },
    { name: 'Bracelets', href: '/shop?category=bracelets' },
    { name: 'Sets', href: '/shop?category=sets' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-black/90 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-white hover:text-gold transition-colors"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={24} />
        </button>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.slice(1, 4).map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[11px] uppercase tracking-[0.2em] font-medium text-white/70 hover:text-white transition-colors"
            >
              {link.name}
            </Link>
          ))}
          {isAdmin && (
            <Link
              href="/admin"
              className="text-[11px] uppercase tracking-[0.2em] font-bold text-gold flex items-center space-x-1"
            >
              <Crown size={12} />
              <span>Elite Access</span>
            </Link>
          )}
        </div>

        {/* Logo */}
        <Link href="/" className="flex flex-col items-center">
          <span className="text-3xl font-serif tracking-[0.3em] font-light luxury-text-gradient">AMOU</span>
          <span className="text-[8px] uppercase tracking-[0.5em] text-white/50 -mt-1">Paris • Milan • London</span>
        </Link>

        {/* Actions */}
        <div className="flex items-center space-x-6">
          <button className="hidden md:block text-white/70 hover:text-white transition-colors">
            <Search size={20} />
          </button>
          <Link href="/wishlist" className="hidden md:block text-white/70 hover:text-white transition-colors relative">
            <Heart size={20} />
          </Link>
          <div className="relative">
            <button 
              onClick={() => user ? setShowUserMenu(!showUserMenu) : signIn()}
              className="text-white/70 hover:text-white transition-colors flex items-center"
            >
              <User size={20} />
            </button>
            <AnimatePresence>
              {showUserMenu && user && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-4 w-48 bg-black border border-white/10 p-4 luxury-shadow"
                >
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-3 ml-2">Logged in as</p>
                  <p className="text-xs font-medium mb-4 ml-2 truncate">{user.displayName || user.email}</p>
                  <div className="space-y-2">
                    <Link href="/orders" className="block text-[10px] uppercase tracking-[0.2em] p-2 hover:bg-white/5 hover:text-gold transition-all">My Orders</Link>
                    {isAdmin && <Link href="/admin" className="block text-[10px] uppercase tracking-[0.2em] p-2 hover:bg-white/5 text-gold transition-all">Elite Dashboard</Link>}
                    <button 
                      onClick={() => { logout(); setShowUserMenu(false); }}
                      className="w-full text-left text-[10px] uppercase tracking-[0.2em] p-2 hover:bg-white/5 text-red-500 flex items-center"
                    >
                      <LogOut size={12} className="mr-2" />
                      Sign Out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <Link href="/cart" className="text-white/70 hover:text-white transition-colors relative">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-black z-[60] flex flex-col p-10"
          >
            <div className="flex justify-between items-center mb-16">
              <span className="text-2xl font-serif tracking-[0.2em] font-light">AMOU</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-white">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col space-y-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-serif hover:text-gold transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="mt-auto pt-10 border-t border-white/10 flex flex-col space-y-4">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">Follow Us</p>
              <div className="flex space-x-6">
                <span className="text-xs uppercase tracking-widest text-white hover:text-gold cursor-pointer transition-colors">Instagram</span>
                <span className="text-xs uppercase tracking-widest text-white hover:text-gold cursor-pointer transition-colors">Pinterest</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
