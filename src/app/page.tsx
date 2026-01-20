/**
 * Halaman Utama Website BibitUnggul
 * Halaman ini menampilkan landing page lengkap dengan semua section
 */

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, 
  ChevronUp, 
  Star, 
  Check, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ArrowRight,
  MessageCircle,
  Headphones,
  RefreshCw,
  Truck,
  Target,
  BookOpen,
  TreePine,
  Sprout,
  Flower2,
  Crown
} from 'lucide-react';

// Import Components
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/sections/ProductCard';
import ProductModal from '@/components/sections/ProductModal';
import HeroSection from '@/components/sections/HeroSection';
import StatsSection from '@/components/sections/StatsSection';

// Import Data dan Hooks
import { products, categories, testimonials, faqs, services, navigationItems } from '@/data';
import { useFAQAccordion, useWhatsApp, useSmoothScroll } from '@/hooks';
import { formatCurrency } from '@/utils';

// Helper function untuk mapping icon names ke icon components
const getIconComponent = (iconName: string) => {
  const iconMap: { [key: string]: any } = {
    'TreePine': TreePine,
    'Sprout': Sprout,
    'Flower2': Flower2,
    'Crown': Crown,
    'Target': Target,
    'Truck': Truck,
    'RefreshCw': RefreshCw,
    'Headphones': Headphones,
  };
  return iconMap[iconName] || TreePine;
};

/**
 * Halaman Utama
 * Menampilkan landing page lengkap dengan hero, produk, layanan, dll
 */
export default function Home() {
  const { expandedIndex, toggle } = useFAQAccordion();
  const { orderProduct } = useWhatsApp();
  const { scrollToSection } = useSmoothScroll();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Filter produk berdasarkan kategori yang dipilih
  const filteredProducts = selectedCategory 
    ? products.filter(product => product.category === selectedCategory)
    : products;

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <HeroSection />

      {/* Stats Section */}
      <StatsSection />

      {/* Categories Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Kategori Unggulan</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Temukan berbagai jenis bibit tanaman berkualitas untuk kebutuhan Anda</p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category, index) => {
              const Icon = getIconComponent(category.icon);
              const isSelected = selectedCategory === category.name;
              return (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  onClick={() => setSelectedCategory(isSelected ? null : category.name)}
                  className={`bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer border-2 group ${
                    isSelected 
                      ? 'border-green-500 bg-green-50' 
                      : 'border-green-100 hover:border-green-300'
                  }`}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition ${
                      isSelected
                        ? 'bg-gradient-to-br from-green-300 to-green-400'
                        : 'bg-gradient-to-br from-green-100 to-green-200'
                    }`}>
                      <Icon className={`w-8 h-8 ${isSelected ? 'text-white' : 'text-green-700'}`} />
                    </div>
                    <h3 className={`font-bold mb-2 ${isSelected ? 'text-green-700' : 'text-gray-800'}`}>{category.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{category.description}</p>
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                      isSelected
                        ? 'bg-green-300 text-green-800'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {category.count} produk
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {selectedCategory ? `Produk ${selectedCategory}` : 'Produk Terlaris'}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              {selectedCategory ? `Pilihan terbaik dari kategori ${selectedCategory}` : 'Bibit pilihan terbaik dengan kualitas terjamin'}
            </p>
            {selectedCategory && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => setSelectedCategory(null)}
                className="mt-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition"
              >
                ✕ Tampilkan Semua Produk
              </motion.button>
            )}
          </motion.div>
          
          {filteredProducts.length > 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProducts.map((product, index) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  index={index}
                  onDetailClick={setSelectedProduct}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-gray-600 text-lg">Tidak ada produk untuk kategori ini.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Layanan Kami</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Solusi lengkap untuk kebutuhan pertanian Anda</p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const getServiceIcon = (iconName: string) => {
                switch (iconName) {
                  case 'Target':
                    return Target;
                  case 'Truck':
                    return Truck;
                  case 'RefreshCw':
                    return RefreshCw;
                  case 'Headphones':
                    return Headphones;
                  default:
                    return Target;
                }
              };
              
              const Icon = getServiceIcon(service.icon);
              
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all text-center group"
                >
                  <div className={`w-20 h-20 bg-gradient-to-br ${service.color.replace('text-', 'from-')}-100 to-${service.color.replace('text-', 'from-')}-200 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition`}>
                    <Icon className={`w-10 h-10 ${service.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Testimoni Pelanggan</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Apa kata mereka tentang bibit kami</p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img 
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.message}"</p>
                <div className="text-green-600 font-medium text-sm">
                  {testimonial.result}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Pertanyaan yang sering diajukan oleh pelanggan kami</p>
          </motion.div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition"
                >
                  <h3 className="font-semibold text-gray-800 text-lg">{faq.question}</h3>
                  {expandedIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                
                <AnimatePresence>
                  {expandedIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-6 pb-6"
                    >
                      <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Hubungi Kami</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Siap membantu Anda menemukan bibit yang tepat</p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Informasi Kontak</h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-green-700" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Telepon</p>
                    <p className="text-gray-600">+62 812-3456-7890</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-green-700" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Email</p>
                    <p className="text-gray-600">info@bibitunggul.com</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-green-700" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Alamat</p>
                    <p className="text-gray-600">Jl. Kebun Bibit No. 123, Bogor, Jawa Barat</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-green-700" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Jam Operasional</p>
                    <p className="text-gray-600">Senin - Sabtu: 08:00 - 17:00</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl shadow-xl p-8 text-white"
            >
              <h3 className="text-2xl font-bold mb-4">Pesan Bibit Sekarang!</h3>
              <p className="text-green-100 mb-8 text-lg">
                Dapatkan konsultasi gratis dan penawaran terbaik untuk kebutuhan pertanian Anda
              </p>
              
              <button 
                onClick={() => orderProduct('produk pilihan')}
                className="w-full bg-white text-green-700 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition flex items-center justify-center gap-3 text-lg mb-6"
              >
                <MessageCircle className="w-6 h-6" />
                Chat WhatsApp
              </button>
              
              <div className="border-t border-green-500 pt-6">
                <p className="text-green-100 mb-4 font-semibold">Keunggulan Kami:</p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    <span>Respon Cepat</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    <span>Harga Terbaik</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    <span>Kualitas Terjamin</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    <span>Pengiriman Aman</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}