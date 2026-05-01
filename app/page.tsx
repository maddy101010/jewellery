'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import Footer from '@/components/Footer';
import { products } from '@/lib/mock-data';
import { Shield, Truck, CreditCard, Package, Star, ArrowRight, Instagram } from 'lucide-react';

export default function Home() {
  const categories = [
    { name: 'Signature Chains', image: 'https://picsum.photos/seed/amou-cat1/800/1000?grayscale', href: '/shop?category=chains' },
    { name: 'Premium Bracelets', image: 'https://picsum.photos/seed/amou-cat2/800/1000?grayscale', href: '/shop?category=bracelets' },
    { name: 'Gold Collection', image: 'https://picsum.photos/seed/amou-cat3/800/1000?grayscale', href: '/shop?category=gold' },
    { name: 'Combo Sets', image: 'https://picsum.photos/seed/amou-cat4/800/1000?grayscale', href: '/shop?category=sets' },
  ];

  return (
    <main className="min-h-screen bg-black overflow-hidden">
      <Navbar />
      <Hero />

      {/* Featured Collections */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-4 block">Curation</span>
          <h2 className="text-4xl md:text-5xl font-serif">Featured Collections</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-[4/5] overflow-hidden bg-luxury-gray"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500" />
              <div className="absolute bottom-10 left-0 right-0 text-center">
                <h3 className="text-2xl font-serif mb-4">{category.name}</h3>
                <Link 
                  href={category.href}
                  className="text-[10px] uppercase tracking-[0.3em] text-white hover:text-gold transition-colors inline-flex items-center"
                >
                  Explore <ArrowRight size={12} className="ml-2" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24 bg-luxury-gray/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 px-4">
            <div>
              <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-4 block">Essentials</span>
              <h2 className="text-4xl md:text-5xl font-serif">Best Sellers</h2>
            </div>
            <Link href="/shop" className="mt-6 md:mt-0 text-[10px] uppercase tracking-[0.3em] font-bold border-b border-gold pb-1 hover:text-gold transition-colors">
              View All Products
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose AMOU */}
      <section className="py-24 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12 text-center">
            {[
              { icon: <Shield size={32} />, title: 'Premium Materials', desc: 'Crafted with 316L Stainless Steel & 18K Gold' },
              { icon: <Star size={32} />, title: 'Luxury Finish', desc: 'Hand-polished to perfection by expert craftsmen' },
              { icon: <Truck size={32} />, title: 'Fast Delivery', desc: 'Secure worldwide shipping within 3-5 business days' },
              { icon: <CreditCard size={32} />, title: 'Secure Payments', desc: 'Encrypted UPI, Card & International payments' },
              { icon: <Package size={32} />, title: 'Elegant Packaging', desc: 'Signature hard-shell luxury gift boxes' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center group"
              >
                <div className="mb-6 text-white/40 group-hover:text-gold transition-colors duration-500">
                  {item.icon}
                </div>
                <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-3">{item.title}</h4>
                <p className="text-xs text-white/50 leading-relaxed max-w-[200px]">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Ethos */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5">
           <Image
            src="https://picsum.photos/seed/amou-bg/1920/1080?grayscale"
            alt="Texture"
            fill
            className="object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-serif mb-10 leading-tight">
            Designed for the man who doesn&apos;t <span className="italic">shout</span> to be heard.
          </h2>
          <div className="h-[1px] w-24 bg-gold mx-auto mb-10" />
          <p className="text-lg text-white/60 mb-12 font-light leading-relaxed">
            At AMOU, we believe that masculinity is found in the restraint of the details. Our design philosophy centers around high-quality materials and timeless silhouettes that complement the modern lifestyle.
          </p>
          <Link 
            href="/about" 
            className="text-[11px] uppercase tracking-[0.4em] font-bold py-4 px-12 border border-white/20 hover:border-gold hover:bg-gold hover:text-black transition-all"
          >
            The AMOU Story
          </Link>
        </div>
      </section>

      {/* Customer Reviews Slider - Simplified for now */}
      <section className="py-24 bg-luxury-gray/10">
         <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-4 block">Testimonials</span>
              <h2 className="text-4xl font-serif">What Our Men Say</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               {[
                 { name: "Julian R.", text: "The weight of the cuban chain is perfect. You can feel the quality immediately. Best purchase this year.", rating: 5 },
                 { name: "Marcus T.", text: "Minimal design that still makes a statement. I wear the steel bracelet every day, still looks brand new.", rating: 5 },
                 { name: "Elena K.", text: "Got the executive set for my husband. The packaging was so premium, he loved the unboxing experience.", rating: 5 }
               ].map((review, i) => (
                 <div key={i} className="p-8 border border-white/5 bg-black/40 luxury-shadow flex flex-col">
                    <div className="flex text-gold mb-6">
                       {[...Array(review.rating)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
                    </div>
                    <p className="text-white/70 italic mb-8 font-light leading-relaxed">&quot;{review.text}&quot;</p>
                    <p className="mt-auto text-[10px] uppercase tracking-[0.3em] font-bold text-white/40">{review.name}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Instagram Gallery */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 mb-12 flex items-end justify-between">
            <div>
              <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-4 block">Lifestyle</span>
              <h2 className="text-3xl md:text-4xl font-serif">As Seen On You</h2>
            </div>
            <Link href="#" className="text-[10px] uppercase tracking-widest text-white/50 hover:text-gold">@AMOU_OFFICIAL</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 h-[250px] md:h-[400px]">
           {[1,2,3,4,5,6].map(i => (
             <div key={i} className="relative w-full h-full group overflow-hidden">
                <Image 
                  src={`https://picsum.photos/seed/amou-ig-${i}/500/500?grayscale`} 
                  alt="Lifestyle" 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                   <Instagram className="text-white" size={24} />
                </div>
             </div>
           ))}
        </div>
      </section>

      <Footer />
      
      {/* Floating WhatsApp Support */}
      <Link 
        href="https://wa.me/your-number" 
        target="_blank"
        className="fixed bottom-8 right-8 w-14 h-14 bg-black border border-gold/30 rounded-full flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all z-40 luxury-shadow"
      >
        <span className="absolute -top-10 right-0 bg-black text-[10px] uppercase tracking-widest border border-gold/20 px-3 py-1 text-white whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">Contact Concierge</span>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.747-2.874-2.512-2.96-2.626-.087-.115-.708-.943-.708-1.799s.448-1.277.607-1.441c.159-.164.346-.205.461-.205s.23.004.331.009c.107.005.252-.04.394.303.144.351.491 1.2.534 1.289.043.089.072.191.014.303-.058.112-.087.181-.173.282-.087.101-.183.226-.262.303-.09.087-.185.182-.08.361.105.179.467.77.994 1.241.68.607 1.25.797 1.431.879.181.082.287.07.394-.051.107-.121.462-.537.585-.72.122-.183.245-.154.411-.093.167.061 1.061.5 1.246.593.185.093.303.136.346.21.043.073.043.424-.101.829z"/>
        </svg>
      </Link>
    </main>
  );
}
