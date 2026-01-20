/**
 * Komponen Product Card untuk Website BibitUnggul
 * Komponen ini menampilkan kartu produk dengan interaksi lengkap
 */

'use client';

import { motion } from 'framer-motion';
import { 
  Star, 
  MessageCircle, 
  Zap
} from 'lucide-react';

import { Product } from '@/types';
import { useWhatsApp } from '@/hooks';
import { formatCurrency } from '@/utils';

interface ProductCardProps {
  /** Data produk yang akan ditampilkan */
  product: Product;
  /** Index untuk animasi stagger */
  index?: number;
  /** Apakah menampilkan tombol detail */
  showDetailButton?: boolean;
  /** Callback saat detail diklik */
  onDetailClick?: (product: Product) => void;
}

/**
 * Komponen Product Card
 * Menampilkan kartu produk dengan gambar, informasi, dan tombol aksi
 */
export default function ProductCard({ 
  product, 
  index = 0, 
  showDetailButton = true,
  onDetailClick 
}: ProductCardProps) {
  const { orderProduct } = useWhatsApp();

  const handleOrder = () => {
    orderProduct(product.name);
  };

  const handleDetail = () => {
    if (onDetailClick) {
      onDetailClick(product);
    }
  };

  const getBadgeColor = (badge: string) => {
    switch (badge.toLowerCase()) {
      case 'best seller':
        return 'bg-gradient-to-r from-yellow-500 to-orange-500';
      case 'organic':
        return 'bg-gradient-to-r from-green-500 to-green-600';
      case 'limited edition':
        return 'bg-gradient-to-r from-purple-500 to-purple-600';
      default:
        return 'bg-gradient-to-r from-blue-500 to-blue-600';
    }
  };

  const getStockStatus = (stock: number) => {
    if (stock <= 5) return { color: 'text-red-500', text: 'Sisa Sedikit' };
    if (stock <= 10) return { color: 'text-orange-500', text: 'Terbatas' };
    return { color: 'text-green-500', text: 'Tersedia' };
  };

  const stockStatus = getStockStatus(product.stock);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
    >
      {/* Product Image */}
      <div className="relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-4 right-4">
          <span className={`${getBadgeColor(product.badge)} text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg`}>
            {product.badge}
          </span>
        </div>
        
        <div className="absolute top-4 left-4">
          <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Tersisa {product.stock}
          </span>
        </div>
      </div>
      
      {/* Product Info */}
      <div className="p-6">
        {/* Category and Rating */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full font-medium">
            {product.category}
          </span>
          <div className="flex items-center gap-1 ml-auto">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="text-sm font-bold">{product.rating}</span>
            <span className="text-xs text-gray-500">({product.reviews})</span>
          </div>
        </div>
        
        {/* Product Name */}
        <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">
          {product.name}
        </h3>
        
        {/* Description */}
        <p className="text-gray-600 mb-4 line-clamp-2">
          {product.description}
        </p>
        
        {/* Features Preview */}
        <div className="mb-4">
          <div className="grid grid-cols-2 gap-2 text-sm">
            {product.features.slice(0, 2).map((feature, idx) => (
              <div key={idx} className="flex items-center gap-1 text-gray-700">
                <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                <span className="line-clamp-1">{feature}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Price and Stock */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-3xl font-bold text-green-700">
              {formatCurrency(product.price)}
            </div>
            <div className={`text-sm font-medium ${stockStatus.color}`}>
              {stockStatus.text}
            </div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex gap-3">
          {showDetailButton && (
            <button 
              onClick={handleDetail}
              className="flex-1 bg-gray-100 text-gray-800 py-3 rounded-lg hover:bg-gray-200 transition font-medium"
            >
              Detail Produk
            </button>
          )}
          <button 
            onClick={handleOrder}
            className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-lg hover:from-green-700 hover:to-green-800 transition font-medium flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            Pesan WA
          </button>
        </div>
      </div>
    </motion.div>
  );
}