'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Animated Background */}
          <motion.div 
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.1 }}
            className="absolute inset-0 bg-[url('https://picsum.photos/seed/amou-loading/1920/1080?grayscale')] bg-cover bg-center"
          />

          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <h1 className="text-6xl md:text-8xl font-serif tracking-[0.4em] font-light luxury-text-gradient mb-2">AMOU</h1>
              <div className="h-[1px] w-0 bg-gold my-6 transition-all duration-[2000ms] ease-out" style={{ width: isVisible ? '100%' : '0' }} />
              <p className="text-[10px] uppercase tracking-[0.8em] text-white/30 ml-2">Power in Every Detail</p>
            </motion.div>
            
            <motion.div 
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="absolute -bottom-20 w-48 h-[1px] bg-gold/20"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
