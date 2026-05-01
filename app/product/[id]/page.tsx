'use client';

import React, { useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Heart, ShieldCheck, Truck, RotateCcw, Share2, Plus, Minus, Check } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { getProductById, getRelatedProducts } from '@/lib/mock-data';
import { useCart } from '@/lib/cart-context';
import { notFound } from 'next/navigation';

export default function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = getProductById(id);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');
  const [isAdded, setIsAdded] = useState(false);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
       addToCart(product);
    }
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="bg-black min-h-screen pt-32">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumbs */}
        <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-white/30 mb-12">
          <Link href="/" className="hover:text-gold">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-gold">Shop</Link>
          <span>/</span>
          <Link href={`/shop?category=${product.category}`} className="hover:text-gold capitalize">{product.category}</Link>
          <span>/</span>
          <span className="text-white/60">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32">
          {/* Image Gallery */}
          <div className="space-y-4">
             <div className="relative aspect-[4/5] overflow-hidden bg-luxury-gray cursor-zoom-in group">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-150 origin-center"
                  priority
                  referrerPolicy="no-referrer"
                />
             </div>
             <div className="grid grid-cols-4 gap-4">
               {[1, 2, 3, 4].map((i) => (
                 <div key={i} className="relative aspect-square overflow-hidden bg-luxury-gray opacity-50 hover:opacity-100 transition-opacity cursor-pointer border border-transparent hover:border-gold">
                    <Image
                      src={`https://picsum.photos/seed/amou-${id}-${i}/400/400?grayscale`}
                      alt={`${product.name} detail`}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                 </div>
               ))}
             </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-10">
              <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-4 block font-bold">{product.subcategory}</span>
              <h1 className="text-4xl md:text-5xl font-serif mb-6">{product.name}</h1>
              <p className="text-2xl font-light text-white/90 mb-8">${product.price}</p>
              <p className="text-white/50 font-light leading-relaxed mb-10 text-sm">
                {product.description}
              </p>
            </div>

            {/* Selection */}
            <div className="space-y-8 mb-12">
               <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-white/40 mb-4">Quantity</h4>
                  <div className="flex items-center space-x-6 border border-white/10 w-fit p-1 bg-black">
                     <button 
                        onClick={() => setQuantity(q => Math.max(1, q - 1))}
                        className="w-10 h-10 flex items-center justify-center hover:text-gold transition-colors"
                     >
                        <Minus size={14} />
                     </button>
                     <span className="w-8 text-center text-sm font-medium">{quantity}</span>
                     <button 
                        onClick={() => setQuantity(q => q + 1)}
                        className="w-10 h-10 flex items-center justify-center hover:text-gold transition-colors"
                     >
                        <Plus size={14} />
                     </button>
                  </div>
               </div>

               <div className="flex space-x-4">
                  <button 
                    onClick={handleAddToCart}
                    className={`flex-grow h-14 uppercase tracking-[0.2em] text-xs font-bold transition-all flex items-center justify-center ${
                      isAdded ? 'bg-green-600 text-white' : 'bg-gold text-black hover:bg-gold-light'
                    }`}
                  >
                    {isAdded ? (
                       <><Check size={18} className="mr-2" /> Added to Bag</>
                    ) : (
                       <><ShoppingBag size={18} className="mr-2" /> Add to Bag</>
                    )}
                  </button>
                  <button className="w-14 h-14 border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all">
                    <Heart size={20} />
                  </button>
               </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 border-y border-white/5 py-8 mb-12">
               <div className="flex flex-col items-center text-center space-y-3">
                  <Truck size={20} className="text-gold/60" />
                  <span className="text-[9px] uppercase tracking-[0.1em] text-white/50">Free Express<br/>Shipping</span>
               </div>
               <div className="flex flex-col items-center text-center space-y-3">
                  <ShieldCheck size={20} className="text-gold/60" />
                  <span className="text-[9px] uppercase tracking-[0.1em] text-white/50">Lifetime Warranty<br/>On Finish</span>
               </div>
               <div className="flex flex-col items-center text-center space-y-3">
                  <RotateCcw size={20} className="text-gold/60" />
                  <span className="text-[9px] uppercase tracking-[0.1em] text-white/50">30 Day Returns<br/>Easy Process</span>
               </div>
            </div>

            {/* Tabs */}
            <div className="space-y-6">
               <div className="flex space-x-8 border-b border-white/5 pb-4">
                 {['details', 'materials', 'care'].map(tab => (
                   <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-[10px] uppercase tracking-[0.2em] font-bold transition-colors ${activeTab === tab ? 'text-gold' : 'text-white/40 hover:text-white/70'}`}
                   >
                     {tab}
                   </button>
                 ))}
               </div>
               <div className="py-4">
                  {activeTab === 'details' && (
                    <ul className="space-y-3">
                      {product.features.map(f => (
                         <li key={f} className="flex items-center text-xs text-white/60">
                            <span className="w-1.5 h-1.5 bg-gold mr-3 rounded-full opacity-50" /> {f}
                         </li>
                      ))}
                    </ul>
                  )}
                  {activeTab === 'materials' && (
                    <p className="text-xs text-white/60 leading-relaxed">
                      This piece is forged from {product.materials.join(' and ')}. Our metals are hypoallergenic, tarnish-proof, and sweat-resistant, ensuring they maintain their luster through daily metropolitan life and extreme conditions.
                    </p>
                  )}
                  {activeTab === 'care' && (
                    <p className="text-xs text-white/60 leading-relaxed">
                      To maintain the pristine condition of your AMOU piece, simply wipe it with the included micro-fiber polishing cloth after use. Avoid chemicals but don&apos;t worry about water—our steel is built for the elements.
                    </p>
                  )}
               </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mb-32">
            <div className="flex items-end justify-between mb-12">
               <div>
                  <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-4 block">Selection</span>
                  <h2 className="text-3xl font-serif">Complete The Look</h2>
               </div>
               <Link href="/shop" className="text-[10px] uppercase tracking-widest text-white/40 hover:text-gold border-b border-transparent hover:border-gold transition-all">View All</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      <Footer />
    </div>
  );
}
