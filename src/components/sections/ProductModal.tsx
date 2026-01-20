/**
 * Komponen Product Modal untuk Website BibitUnggul
 * Komponen ini menampilkan modal detail produk dengan informasi lengkap
 */

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Star, 
  Check, 
  Droplets, 
  Sun,
  MessageCircle
} from 'lucide-react';
import { Product } from '@/types';
import { useWhatsApp } from '@/hooks';
import { formatCurrency } from '@/utils';

interface ProductModalProps {
  /** Produk yang akan ditampilkan di modal */
  product: Product | null;
  /** Function untuk menutup modal */
  onClose: () => void;
}

/**
 * Komponen Product Modal
 * Menampilkan modal detail produk dengan gambar, informasi lengkap, dan tombol aksi
 */
export default function ProductModal({ product, onClose }: ProductModalProps) {
  const { orderProduct } = useWhatsApp();

  const handleOrder = () => {
    if (product) {
      orderProduct(product.name);
    }
  };

  if (!product) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <div className="relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition"
            >
              <X className="w-6 h-6" />
            </button>
            
            {/* Product Image */}
            <img 
              src={product.image}
              alt={product.name}
              className="w-full h-96 object-cover"
            />
          </div>
          
          {/* Product Details */}
          <div className="p-8">
            {/* Category and Badge */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-sm bg-gray-100 text-gray-600 px-3 py-1 rounded-full font-medium">
                {product.category}
              </span>
              <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                {product.badge}
              </span>
            </div>
            
            {/* Product Name */}
            <h2 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h2>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating) 
                        ? 'text-yellow-500 fill-current' 
                        : 'text-gray-300'
                    }`} 
                  />
                ))}
              </div>
              <span className="text-lg font-bold">{product.rating}</span>
              <span className="text-sm text-gray-500">({product.reviews} ulasan)</span>
            </div>
            
            {/* Description */}
            <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>
            
            {/* Features */}
            <div className="mb-6">
              <h3 className="font-bold text-gray-800 mb-3 text-lg">Keunggulan:</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-700">
                    <Check className="w-5 h-5 text-green-600" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Care Information */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Droplets className="w-5 h-5 text-blue-500" />
                  <span className="font-semibold text-gray-800">Perawatan</span>
                </div>
                <p className="text-sm text-gray-600">{product.care}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Sun className="w-5 h-5 text-yellow-500" />
                  <span className="font-semibold text-gray-800">Cahaya</span>
                </div>
                <p className="text-sm text-gray-600">{product.light}</p>
              </div>
            </div>
            
            {/* Harvest Info */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-2 text-lg">Estimasi Panen:</h3>
              <p className="text-gray-700">{product.harvest}</p>
            </div>
            
            {/* Soil Info */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-2 text-lg">Kebutuhan Tanah:</h3>
              <p className="text-gray-700">{product.soil}</p>
            </div>
            
            {/* Price and Stock */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-4xl font-bold text-green-700">
                  {formatCurrency(product.price)}
                </span>
                <div className="text-sm text-red-500 font-medium">
                  Tersisa {product.stock} bibit
                </div>
              </div>
            </div>
            
            {/* Order Button */}
            <button 
              onClick={handleOrder}
              className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-4 rounded-lg hover:from-green-700 hover:to-green-800 transition font-bold flex items-center justify-center gap-2 text-lg"
            >
              <MessageCircle className="w-6 h-6" />
              Pesan via WhatsApp
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}