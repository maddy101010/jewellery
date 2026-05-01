'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function RefundPolicy() {
  return (
    <div className="bg-black min-h-screen pt-32">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-serif mb-12">Returns & Refunds</h1>
        <div className="space-y-8 text-white/60 font-light leading-relaxed">
          <section>
            <h2 className="text-xl font-serif text-white mb-4">1. Our Commitment</h2>
            <p>We stand behind the craftsmanship of every AMOU piece. If you are not completely satisfied with your selection, we offer a seamless return process within 30 days of delivery.</p>
          </section>
          <section>
            <h2 className="text-xl font-serif text-white mb-4">2. Return Conditions</h2>
            <p>Items must be returned in their original, unworn condition with all luxury packaging and tags intact. Any signs of wear or damage will disqualify the item for a full refund.</p>
          </section>
          <section>
            <h2 className="text-xl font-serif text-white mb-4">3. Refund Process</h2>
            <p>Once your return is received and inspected at our London hub, we will notify you of the status. Approved refunds are processed back to the original payment method within 5-7 business days.</p>
          </section>
          <section>
            <h2 className="text-xl font-serif text-white mb-4">4. Liftime Warranty</h2>
            <p>All AMOU jewelry comes with a lifetime warranty against tarnishing and manufacturing defects. This does not cover physical damage from accidents or improper care.</p>
          </section>
        </div>
      </div>
      <Footer />
    </div>
  );
}
