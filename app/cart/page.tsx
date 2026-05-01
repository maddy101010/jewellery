'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCart } from '@/lib/cart-context';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <div className="bg-black min-h-screen pt-32">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 mb-32">
        <header className="mb-16">
          <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-4 block">Bag</span>
          <h1 className="text-5xl md:text-7xl font-serif">Your Selection</h1>
        </header>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-8">
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex items-center space-x-6 pb-8 border-b border-white/5"
                  >
                    <div className="relative w-24 h-32 flex-shrink-0 bg-luxury-gray">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-grow flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div>
                        <h3 className="text-lg font-serif mb-1">{item.name}</h3>
                        <p className="text-[10px] uppercase tracking-widest text-white/40 mb-4">SKU: AM-{item.id.toUpperCase()}</p>
                        <div className="flex items-center space-x-4 border border-white/10 w-fit p-0.5">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center hover:text-gold transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-6 text-center text-xs">{item.quantity}</span>
                          <button 
                             onClick={() => updateQuantity(item.id, item.quantity + 1)}
                             className="w-8 h-8 flex items-center justify-center hover:text-gold transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between md:flex-col md:items-end md:justify-center space-y-2">
                        <p className="font-medium text-gold">${(item.price * item.quantity).toFixed(2)}</p>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-white/30 hover:text-red-500 transition-colors p-2"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-luxury-gray/30 p-8 border border-white/5 sticky top-32">
                <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-8 border-b border-white/10 pb-4">Order Summary</h4>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm text-white/60">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-white/60">
                    <span>Shipping</span>
                    <span className="text-gold">FREE</span>
                  </div>
                  <div className="flex justify-between text-sm text-white/60">
                    <span>Tax</span>
                    <span>Calculated at checkout</span>
                  </div>
                </div>

                <div className="flex justify-between text-lg font-serif pt-6 border-t border-white/10 mb-10">
                  <span>Total</span>
                  <span className="text-gold">${cartTotal.toFixed(2)}</span>
                </div>

                <Link 
                  href="/checkout"
                  className="w-full bg-gold text-black py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-gold-light transition-all flex items-center justify-center mb-6"
                >
                  Proceed to Checkout
                  <ArrowRight size={16} className="ml-2" />
                </Link>

                <div className="space-y-4">
                   <div className="flex items-center space-x-3 text-[10px] uppercase tracking-widest text-white/40">
                      <ShieldCheck size={14} className="text-gold" />
                      <span>Complimentary Luxury Packaging</span>
                   </div>
                   <div className="flex items-center space-x-3 text-[10px] uppercase tracking-widest text-white/40">
                      <Truck size={14} className="text-gold" />
                      <span>Insured Worldwide Shipping</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-32 border border-white/5 bg-luxury-gray/10">
             <ShoppingBag size={48} className="mx-auto text-white/10 mb-8" />
             <h2 className="text-2xl font-serif mb-4">Your bag is currently empty.</h2>
             <p className="text-white/40 mb-12 max-w-xs mx-auto text-sm leading-relaxed">
                Discover pieces designed to define your character. Explore our curated collections.
             </p>
             <Link 
              href="/shop"
              className="bg-gold text-black px-12 py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-gold-light transition-all inline-block"
             >
                Start Shopping
             </Link>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
