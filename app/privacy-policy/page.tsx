'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function PrivacyPolicy() {
  return (
    <div className="bg-black min-h-screen pt-32">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-serif mb-12">Privacy Policy</h1>
        <div className="space-y-8 text-white/60 font-light leading-relaxed">
          <section>
            <h2 className="text-xl font-serif text-white mb-4">1. Collection of Personal Information</h2>
            <p>At AMOU, we value your privacy above all else. We collect personal information such as your name, email address, and shipping details primarily to fulfill your orders and provide a personalized luxury experience. Your data is encrypted and stored securely.</p>
          </section>
          <section>
            <h2 className="text-xl font-serif text-white mb-4">2. Use of Information</h2>
            <p>We use the information we collect to process transactions, send order confirmations, and occasionally share exclusive brand updates. We do not sell or trade your personal data with third-party marketers.</p>
          </section>
          <section>
            <h2 className="text-xl font-serif text-white mb-4">3. Data Security</h2>
            <p>We implement industry-standard security measures, including SSL encryption and secure payment gateways, to protect your personal information from unauthorized access or disclosure.</p>
          </section>
          <section>
            <h2 className="text-xl font-serif text-white mb-4">4. Cookies</h2>
            <p>Our website uses cookies to enhance your browsing experience, remember your bag contents, and analyze site traffic to improve our concierge services.</p>
          </section>
        </div>
      </div>
      <Footer />
    </div>
  );
}
