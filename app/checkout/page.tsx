'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { ChevronLeft, ShieldCheck, CreditCard, Wallet, Truck, Info } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/firebase-auth';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user, signIn, loading } = useAuth();
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      signIn();
      return;
    }
    
    setIsProcessing(true);
    
    const target = e.target as any;
    const shippingInfo = {
      firstName: target[1].value,
      lastName: target[2].value,
      email: target[3].value,
      address: target[4].value,
      city: target[5].value,
      postalCode: target[6].value,
      country: target[7].value,
    };

    try {
      await addDoc(collection(db, 'orders'), {
        userId: user.uid,
        items: cart,
        total: cartTotal,
        shippingInfo,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });

      clearCart();
      router.push('/order-confirmation');
    } catch (error) {
      console.error("Order placement failed:", error);
      alert("Failed to place order. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (loading) return null;

  if (cart.length === 0) {
    if (typeof window !== 'undefined') router.push('/cart');
    return null;
  }

  return (
    <div className="bg-black min-h-screen pt-32 pb-12">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6">
        <Link href="/cart" className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-white/40 hover:text-gold mb-12">
          <ChevronLeft size={14} />
          <span>Back to bag</span>
        </Link>

        {!user && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 bg-gold/10 border border-gold/20 p-6 flex flex-col md:flex-row items-center justify-between"
          >
            <div className="flex items-center mb-4 md:mb-0">
               <Info size={20} className="text-gold mr-4" />
               <p className="text-sm text-white/80">Membership is required for luxury fulfillment. Sign in to complete your purchase.</p>
            </div>
            <button 
              onClick={signIn}
              className="bg-gold text-black px-8 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-gold-light transition-all"
            >
              Sign In to Order
            </button>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Shipping Info */}
          <div className="space-y-12">
            <section>
              <h2 className="text-2xl font-serif mb-8 border-b border-white/5 pb-4">Shipping Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input 
                  required
                  placeholder="First Name"
                  className="bg-luxury-gray/50 border border-white/10 px-6 py-4 text-sm focus:outline-none focus:border-gold/50"
                />
                <input 
                  required
                  placeholder="Last Name"
                  className="bg-luxury-gray/50 border border-white/10 px-6 py-4 text-sm focus:outline-none focus:border-gold/50"
                />
                <input 
                  required
                  type="email"
                  placeholder="Email Address"
                  className="bg-luxury-gray/50 border border-white/10 px-6 py-4 text-sm focus:outline-none focus:border-gold/50 md:col-span-2"
                />
                <input 
                  required
                  placeholder="Street Address"
                  className="bg-luxury-gray/50 border border-white/10 px-6 py-4 text-sm focus:outline-none focus:border-gold/50 md:col-span-2"
                />
                <input 
                  required
                  placeholder="City"
                  className="bg-luxury-gray/50 border border-white/10 px-6 py-4 text-sm focus:outline-none focus:border-gold/50"
                />
                <input 
                  required
                  placeholder="Postal Code"
                  className="bg-luxury-gray/50 border border-white/10 px-6 py-4 text-sm focus:outline-none focus:border-gold/50"
                />
                <select 
                   className="bg-luxury-gray/50 border border-white/10 px-6 py-4 text-sm focus:outline-none focus:border-gold/50 md:col-span-2 appearance-none text-white/70"
                >
                   <option value="uk">United Kingdom</option>
                   <option value="us">United States</option>
                   <option value="fr">France</option>
                   <option value="it">Italy</option>
                </select>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-serif mb-8 border-b border-white/5 pb-4">Payment Method</h2>
              <div className="space-y-4">
                {[
                  { id: 'card', name: 'Credit / Debit Card', icon: <CreditCard size={18} /> },
                  { id: 'upi', name: 'UPI Payment', icon: <Wallet size={18} /> },
                  { id: 'cod', name: 'Cash on Delivery', icon: <Truck size={18} /> },
                ].map((method) => (
                  <label 
                    key={method.id}
                    className={`flex items-center justify-between p-6 border transition-all cursor-pointer ${
                      paymentMethod === method.id ? 'border-gold bg-gold/5' : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <input 
                        type="radio" 
                        name="payment" 
                        checked={paymentMethod === method.id}
                        onChange={() => setPaymentMethod(method.id)}
                        className="accent-gold"
                      />
                      <span className="text-sm font-medium">{method.name}</span>
                    </div>
                    <div className="text-white/40">{method.icon}</div>
                  </label>
                ))}
              </div>
            </section>
          </div>

          {/* Bag Summary */}
          <div className="lg:sticky lg:top-32 h-fit">
            <div className="bg-luxury-gray border border-white/5 p-8">
              <h2 className="text-xl font-serif mb-8 border-b border-white/10 pb-4">In Your Bag</h2>
              <div className="space-y-6 mb-10 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
                {cart.map((item) => (
                  <div key={item.id} className="flex space-x-4">
                    <div className="relative w-16 h-20 bg-black flex-shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="text-xs font-bold uppercase tracking-widest">{item.name}</h4>
                      <p className="text-[10px] text-white/40 mt-1">QTY: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-medium text-gold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 mb-10 pt-6 border-t border-white/10">
                 <div className="flex justify-between text-sm text-white/50">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between text-sm text-white/50">
                    <span>Luxury Shipping</span>
                    <span className="text-gold">COMPLIMENTARY</span>
                 </div>
                 <div className="flex justify-between text-lg font-serif pt-4 text-white">
                    <span>Total Amount</span>
                    <span className="text-gold">${cartTotal.toFixed(2)}</span>
                 </div>
              </div>

              <button 
                disabled={isProcessing}
                type="submit"
                className={`w-full py-5 text-[10px] uppercase tracking-[0.3em] font-bold transition-all relative overflow-hidden ${
                  isProcessing ? 'bg-gold/50 cursor-wait' : 'bg-gold text-black hover:bg-gold-light'
                }`}
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center">
                    <span className="animate-pulse">Authorizing...</span>
                  </div>
                ) : 'Complete Purchase'}
              </button>

              <div className="mt-8 flex items-center justify-center space-x-2 text-[10px] uppercase tracking-widest text-white/30">
                <ShieldCheck size={14} className="text-gold/50" />
                <span>Secure Checkout Guaranteed</span>
              </div>
            </div>
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
}
