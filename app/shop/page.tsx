'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/mock-data';
import { Filter, ChevronDown, SlidersHorizontal, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [allProducts, setAllProducts] = useState(products);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'products'));
        const firestoreData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        if (firestoreData.length > 0) {
          // Merge or replace
          setAllProducts(firestoreData as any);
        }
      } catch (error) {
        console.error("Error fetching shop products:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const categories = ['all', 'chains', 'bracelets', 'sets'];

  const filteredProducts = allProducts.filter((product) => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (product.subcategory && product.subcategory.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-black min-h-screen pt-32">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-16">
          <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-4 block">Official Boutique</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-8 capitalize">{activeCategory} Selection</h1>
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pt-8 border-t border-white/5">
            {/* Category Filters */}
            <div className="flex flex-wrap gap-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 text-[10px] uppercase tracking-widest transition-all ${
                    activeCategory === cat 
                    ? 'bg-gold text-black font-bold' 
                    : 'border border-white/10 text-white/50 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                <input 
                  type="text" 
                  placeholder="Search..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-luxury-gray border border-white/5 pl-10 pr-4 py-2 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-gold/50 w-64"
                />
              </div>
              <button 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-white/70 hover:text-white transition-colors"
              >
                <SlidersHorizontal size={16} />
                <span>Sort & Filter</span>
              </button>
            </div>
          </div>
        </header>

        <AnimatePresence>
          {isFilterOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-12 border-b border-white/5 pb-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                 <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-gold mb-4 font-bold">Sort By</h4>
                    <div className="flex flex-col space-y-3">
                       {['featured', 'price-low-high', 'price-high-low', 'newest'].map(option => (
                         <button 
                           key={option}
                           onClick={() => setSortBy(option)}
                           className={`text-xs text-left uppercase tracking-widest ${sortBy === option ? 'text-white' : 'text-white/40 hover:text-white/70'}`}
                         >
                           {option.replace(/-/g, ' ')}
                         </button>
                       ))}
                    </div>
                 </div>
                 <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-gold mb-4 font-bold">Material</h4>
                    <div className="flex flex-col space-y-3">
                       {['Stainless Steel', '18K Gold PVD', 'Premium Leather', 'Silver Plated'].map(mat => (
                         <label key={mat} className="flex items-center space-x-3 text-xs text-white/50 hover:text-white cursor-pointer">
                            <input type="checkbox" className="accent-gold h-3 w-3 bg-luxury-gray border-white/10" />
                            <span>{mat}</span>
                         </label>
                       ))}
                    </div>
                 </div>
                 <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-gold mb-4 font-bold">Price Range</h4>
                    <div className="flex flex-col space-y-3">
                       {['Under $100', '$100 - $200', '$200 - $500', 'Over $500'].map(range => (
                         <label key={range} className="flex items-center space-x-3 text-xs text-white/50 hover:text-white cursor-pointer">
                            <input type="radio" name="price" className="accent-gold h-3 w-3 bg-luxury-gray border-white/10" />
                            <span>{range}</span>
                         </label>
                       ))}
                    </div>
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mb-24">
           {filteredProducts.length > 0 ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
               {filteredProducts.map((product) => (
                 <ProductCard key={product.id} product={product} />
               ))}
             </div>
           ) : (
             <div className="py-24 text-center border border-white/5">
                <p className="text-white/40 text-sm uppercase tracking-widest">No products found for this selection.</p>
                <button 
                  onClick={() => {setActiveCategory('all'); setSearchQuery('');}}
                  className="mt-6 text-gold text-xs uppercase tracking-widest border-b border-gold"
                >
                  Clear all filters
                </button>
             </div>
           )}
        </div>

        {/* Featured Banner */}
        <section className="mb-24 py-20 px-8 bg-luxury-gray/30 border border-white/5 relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 group-hover:opacity-30 transition-opacity">
              <Image 
                src="https://picsum.photos/seed/amou-banner/800/600?grayscale" 
                alt="Banner" 
                fill 
                className="object-cover"
                referrerPolicy="no-referrer"
              />
           </div>
           <div className="relative z-10 max-w-lg">
              <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-4 block">Exclusive Offer</span>
              <h3 className="text-4xl font-serif mb-6 leading-tight">Unlock 10% Off Your First Purchase</h3>
              <p className="text-sm text-white/50 mb-8 font-light leading-relaxed">
                Join our inner circle and receive exclusive access to limited drops, styling tips for the modern man, and a celebratory discount on your first order.
              </p>
              <div className="flex">
                 <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="bg-black border border-white/10 px-6 py-4 text-xs flex-grow focus:outline-none focus:border-gold/50"
                 />
                 <button className="bg-gold text-black px-10 py-4 text-xs uppercase tracking-widest font-bold">JOIN</button>
              </div>
           </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="bg-black min-h-screen flex items-center justify-center"><span className="text-gold font-serif animate-pulse text-2xl tracking-[0.3em]">AMOU</span></div>}>
      <ShopContent />
    </Suspense>
  );
}
