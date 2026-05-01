'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'motion/react';

export default function AboutPage() {
  return (
    <div className="bg-black min-h-screen pt-32">
      <Navbar />
      
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-4 block font-bold">The Heritage</span>
            <h1 className="text-6xl md:text-8xl font-serif mb-10 italic">Redefining Masculinity</h1>
            <p className="text-lg text-white/50 font-light leading-relaxed mb-8">
              Founded in 2024, AMOU was born from a simple observation: modern men&apos;s accessories were either overly complicated or lacked soulful quality.
            </p>
            <p className="text-white/40 font-light leading-relaxed">
              We set out to create pieces that speak without shouting. Our jewelry is designed for the leader, the creator, and the man who understands that power lies in the quiet details. Based between London and Milan, our design house combines industrial precision with artisan craftsmanship.
            </p>
          </div>
          <div className="relative aspect-[3/4] overflow-hidden lg:rotate-2">
            <Image 
              src="https://picsum.photos/seed/amou-heritage/800/1000?grayscale"
              alt="AMOU Workshop"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-luxury-gray/20 py-32 border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
           <div className="flex justify-center mb-20 text-center">
              <div className="max-w-3xl">
                <h2 className="text-4xl md:text-5xl font-serif mb-8">Our Philosophy</h2>
                <div className="h-[1px] w-20 bg-gold mx-auto mb-10" />
                <p className="text-lg text-white/60 font-light leading-relaxed italic">
                  &quot;Jewelry is the final signature of a man&apos;s character.&quot;
                </p>
              </div>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
              <div>
                 <span className="text-5xl font-serif text-gold/20 mb-6 block">01</span>
                 <h3 className="text-lg font-serif mb-4 uppercase tracking-widest">Minimalist Boldness</h3>
                 <p className="text-xs text-white/40 leading-relaxed">We remove the unnecessary to amplify the essential. Every curve and link is intentional.</p>
              </div>
              <div>
                 <span className="text-5xl font-serif text-gold/20 mb-6 block">02</span>
                 <h3 className="text-lg font-serif mb-4 uppercase tracking-widest">Unrivaled Quality</h3>
                 <p className="text-xs text-white/40 leading-relaxed">Using 316L Stainless Steel and high-micron gold plating, our jewelry is built for lifetimes, not seasons.</p>
              </div>
              <div>
                 <span className="text-5xl font-serif text-gold/20 mb-6 block">03</span>
                 <h3 className="text-lg font-serif mb-4 uppercase tracking-widest">Global Community</h3>
                 <p className="text-xs text-white/40 leading-relaxed">From London to Tokyo, the AMOU man is recognized by his appreciation for the finer details.</p>
              </div>
           </div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
           <div className="order-2 lg:order-1 relative h-[600px] group">
              <Image 
                src="https://picsum.photos/seed/amou-craft/800/1000?grayscale"
                alt="Craftsmanship"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -right-10 bg-black p-10 border border-white/5 hidden lg:block">
                 <p className="text-3xl font-serif mb-2">Hand Polished</p>
                 <p className="text-[10px] uppercase tracking-widest text-gold text-right">Every single piece.</p>
              </div>
           </div>
           <div className="order-1 lg:order-2">
              <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-4 block font-bold">The Process</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-10">Obsessive Precision</h2>
              <p className="text-white/50 font-light leading-relaxed mb-10">
                Our pieces undergo a rigorous 12-stage finishing process. From the initial 3D modeling of each link to the final hand-polishing with chamois leather, no detail is too small for our attention.
              </p>
              <div className="space-y-6">
                 {['Metals sourced from certified suppliers', 'Triple-layer 18K gold physical vapor deposition', 'Tarnish-free and hypoallergenic', 'Stress-tested clasps for maximum security'].map(point => (
                   <div key={point} className="flex items-center space-x-4 border-b border-white/5 pb-4">
                      <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                      <span className="text-xs uppercase tracking-widest text-white/60">{point}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
