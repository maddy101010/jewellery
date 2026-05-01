'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { useCart } from '@/lib/cart-context';
import { Product } from '@/lib/mock-data';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-luxury-gray">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
          <button 
            onClick={() => addToCart(product)}
            className="bg-white text-black p-3 rounded-full hover:bg-gold hover:text-black transition-colors"
          >
            <ShoppingBag size={20} />
          </button>
          <button className="bg-white text-black p-3 rounded-full hover:bg-gold hover:text-black transition-colors">
            <Heart size={20} />
          </button>
        </div>
      </div>
      
      <div className="mt-4 flex justify-between items-start">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-white/50 mb-1">{product.subcategory}</p>
          <Link href={`/product/${product.id}`} className="block">
            <h3 className="text-lg font-serif group-hover:text-gold transition-colors">{product.name}</h3>
          </Link>
        </div>
        <p className="font-medium text-gold">${product.price}</p>
      </div>
    </motion.div>
  );
}
