/**
 * Komponen Hero Section untuk Website BibitUnggul
 * Komponen ini menampilkan hero section dengan gambar dan CTA
 */

'use client';

import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  ArrowRight, 
  Check, 
  ChevronDown 
} from 'lucide-react';
import { useSmoothScroll, useWhatsApp } from '@/hooks';

/**
 * Komponen Hero Section
 * Menampilkan hero section dengan background gambar dan call-to-action
 */
export default function HeroSection() {
  const { scrollToSection } = useSmoothScroll();
  const { consultation } = useWhatsApp();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image dengan Overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/70 to-green-800/70 z-10"></div>
        <img 
          src="/hero-greenhouse.jpg" 
          alt="Modern greenhouse with healthy plants"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Content */}
      <div className="relative z-20 text-center text-white px-4 max-w-5xl mx-auto">
        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
        >
          Bibit Tanaman Unggul untuk
          <span className="text-green-300"> Kebun & Usaha Anda</span>
        </motion.h1>
        
        {/* Subheadline */}
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl lg:text-3xl mb-8 text-green-100 max-w-3xl mx-auto"
        >
          Tumbuh lebih cepat • Lebih sehat • Bersertifikat & terjamin
        </motion.p>
        
        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <button 
            onClick={() => scrollToSection('products')}
            className="bg-white text-green-800 px-8 py-4 rounded-lg font-semibold hover:bg-green-50 transition transform hover:scale-105 flex items-center justify-center gap-2"
          >
            Lihat Produk
            <ArrowRight className="w-5 h-5" />
          </button>
          <button 
            onClick={consultation}
            className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            Chat Konsultasi
          </button>
        </motion.div>
        
        {/* Trust Badges */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-8 text-sm"
        >
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
            <Check className="w-5 h-5 text-green-300" />
            <span>100% bibit sehat</span>
          </div>
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
            <Check className="w-5 h-5 text-green-300" />
            <span>Garansi hidup 7 hari</span>
          </div>
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
            <Check className="w-5 h-5 text-green-300" />
            <span>Pengiriman aman</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}