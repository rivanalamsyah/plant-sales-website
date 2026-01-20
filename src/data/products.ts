/**
 * Data Produk untuk Website BibitUnggul
 * File ini berisi semua data produk yang digunakan dalam aplikasi
 */

import { Product } from '@/types';

// ========================================
// DATA PRODUK UNGGULAN
// ========================================

/**
 * Array produk bibit tanaman yang tersedia
 * Data ini bisa diambil dari API di production
 */
export const products: Product[] = [
  {
    id: 1,
    name: "Bibit Alpukat Miki Premium",
    category: "Bibit Buah",
    price: 45000,
    rating: 4.9,
    reviews: 127,
    stock: 12,
    badge: "Best Seller",
    image: "/avocado-seedling.jpg",
    description: "Bibit alpukat unggul varietas Miki dengan buah besar, daging tebal, dan produktivitas tinggi. Cocok untuk perkebunan skala rumahan hingga komersial.",
    features: [
      "Buah besar 500-800g", 
      "Daging tebal tidak berserat", 
      "Produktif usia 2-3 tahun", 
      "Tahan penyakit"
    ],
    care: "Siram 2x sehari, pupuk NPK sebulan sekali",
    harvest: "Mulai berbuah tahun ke-2-3",
    soil: "Tanah gembur pH 6-7",
    light: "Cahaya matahari penuh 6-8 jam/hari"
  },
  {
    id: 2,
    name: "Bibit Cabai Keriting Organik",
    category: "Bibit Sayur",
    price: 15000,
    rating: 4.8,
    reviews: 89,
    stock: 25,
    badge: "Organic",
    image: "/chili-seedling.jpg",
    description: "Bibit cabai keriting organik dengan hasil melimpah dan rasa pedas yang pas. Dibudidayakan tanpa pestisida kimia.",
    features: [
      "Hasil 2-3kg/tanaman", 
      "Tahan penyakit", 
      "Panen 60-70 HST", 
      "100% organik"
    ],
    care: "Siram pagi dan sore, hindari genangan",
    harvest: "Mulai panen 60-70 hari setelah tanam",
    soil: "Tanah subur dengan kompos",
    light: "Cahaya matahari 5-6 jam/hari"
  },
  {
    id: 3,
    name: "Monstera Deliciosa Premium",
    category: "Tanaman Hias",
    price: 75000,
    rating: 5.0,
    reviews: 203,
    stock: 8,
    badge: "Limited Edition",
    image: "/monstera-plant.jpg",
    description: "Tanaman hias premium dengan daun unik dan menarik. Perfect untuk dekorasi interior dan outdoor.",
    features: [
      "Daun besar dan unik", 
      "Mudah perawatan", 
      "Tahan ruangan", 
      "Nilai estetika tinggi"
    ],
    care: "Siram saat tanah kering, semprot daun 2x/minggu",
    harvest: "Tumbuh 2-3 daun baru/bulan",
    soil: "Media tanam porous (pakis, arang, kompos)",
    light: "Cahaya teduh 50-70%"
  },
  {
    id: 4,
    name: "Bibit Jeruk Nipis Unggul",
    category: "Bibit Buah",
    price: 35000,
    rating: 4.7,
    reviews: 156,
    stock: 18,
    badge: "Best Seller",
    image: "/garden-success.jpg",
    description: "Bibit jeruk nipis unggul dengan produktivitas tinggi dan buah asam yang sempurna. Sangat cocok untuk lahan terbatas.",
    features: [
      "Hasil panen melimpah", 
      "Buah asam sempurna", 
      "Produktif usia 1-2 tahun", 
      "Cocok untuk pot besar"
    ],
    care: "Siram rutin, pupuk NPK bulanan",
    harvest: "Mulai berbuah tahun ke-1-2",
    soil: "Tanah subur pH 6-7.5",
    light: "Cahaya matahari penuh 6-8 jam/hari"
  },
  {
    id: 5,
    name: "Bibit Bayam Merah Organik",
    category: "Bibit Sayur",
    price: 12000,
    rating: 4.6,
    reviews: 94,
    stock: 35,
    badge: "Organic",
    image: "/chili-seedling.jpg",
    description: "Bibit bayam merah organik dengan kandungan gizi tinggi. Tumbuh cepat dan siap panen dalam 4-5 minggu.",
    features: [
      "Panen dalam 4-5 minggu", 
      "Kandungan zat besi tinggi", 
      "100% organik", 
      "Hasil berlimpah"
    ],
    care: "Siram 1x sehari, cukup cahaya matahari",
    harvest: "Mulai panen 4-5 minggu setelah tanam",
    soil: "Tanah subur dengan pupuk organik",
    light: "Cahaya matahari 4-5 jam/hari"
  },
  {
    id: 6,
    name: "Bibit Bunga Matahari Hybrid",
    category: "Tanaman Hias",
    price: 18000,
    rating: 4.8,
    reviews: 142,
    stock: 22,
    badge: "Best Seller",
    image: "/hero-greenhouse.jpg",
    description: "Bibit bunga matahari hybrid dengan bunga besar dan warna cerah. Cocok untuk taman, pot, dan dekorasi.",
    features: [
      "Bunga besar hingga 25cm", 
      "Warna cerah menarik", 
      "Tumbuh cepat", 
      "Tahan berbagai kondisi"
    ],
    care: "Siram rutin, pastikan drainage baik",
    harvest: "Berbunga 60-70 hari setelah tanam",
    soil: "Tanah gembur dengan drainase baik",
    light: "Cahaya matahari penuh 6-8 jam/hari"
  },
  {
    id: 7,
    name: "Philodendron Brasil Varian Emas",
    category: "Tanaman Premium",
    price: 85000,
    rating: 4.9,
    reviews: 178,
    stock: 6,
    badge: "Limited Edition",
    image: "/monstera-plant.jpg",
    description: "Tanaman premium Philodendron dengan varian emas yang eksklusif. Tanaman langka untuk koleksi premium Anda.",
    features: [
      "Daun emas berkilau", 
      "Pertumbuhan lambat tapi stabil", 
      "Tanaman langka", 
      "Nilai investasi tinggi"
    ],
    care: "Siram saat tanah mulai kering, hindari genangan",
    harvest: "Tumbuh 1-2 daun baru/bulan",
    soil: "Media tanam premium (arang, pakis, kompos)",
    light: "Cahaya terang tidak langsung"
  },
  {
    id: 8,
    name: "Anggrek Dendrobium Super Putih",
    category: "Tanaman Premium",
    price: 95000,
    rating: 5.0,
    reviews: 95,
    stock: 4,
    badge: "Limited Edition",
    image: "/garden-success.jpg",
    description: "Anggrek Dendrobium premium dengan bunga putih bersih yang menawan. Cocok untuk kolektor dan dekorasi upscale.",
    features: [
      "Bunga putih sempurna", 
      "Mekar 2-3 bulan", 
      "Aroma harum alami", 
      "Koleksi eksklusif"
    ],
    care: "Siram 2x seminggu, butuh ventilasi baik",
    harvest: "Berbunga setiap musim dengan perawatan optimal",
    soil: "Media tanam khusus anggrek (sabut kelapa, arang)",
    light: "Cahaya terang 50-70%, hindari sinar langsung"
  }
];

// ========================================
// FUNGSI UTILITAS PRODUK
// ========================================

/**
 * Mendapatkan produk berdasarkan ID
 * @param id - ID produk yang dicari
 * @returns Produk atau null jika tidak ditemukan
 */
export const getProductById = (id: number): Product | null => {
  return products.find(product => product.id === id) || null;
};

/**
 * Mendapatkan produk berdasarkan kategori
 * @param category - Nama kategori
 * @returns Array produk dalam kategori tersebut
 */
export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};

/**
 * Mendapatkan produk best seller
 * @returns Array produk best seller
 */
export const getBestSellerProducts = (): Product[] => {
  return products.filter(product => product.badge === "Best Seller");
};

/**
 * Mendapatkan produk organik
 * @returns Array produk organik
 */
export const getOrganicProducts = (): Product[] => {
  return products.filter(product => product.badge === "Organic");
};

/**
 * Mencari produk berdasarkan nama
 * @param query - Kata kunci pencarian
 * @returns Array produk yang cocok
 */
export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery)
  );
};

/**
 * Mendapatkan produk dengan stok terbatas
 * @returns Array produk dengan stok <= 10
 */
export const getLowStockProducts = (): Product[] => {
  return products.filter(product => product.stock <= 10);
};

/**
 * Mengurutkan produk berdasarkan harga
 * @param order - 'asc' untuk naik, 'desc' untuk turun
 * @returns Array produk yang sudah diurutkan
 */
export const sortProductsByPrice = (order: 'asc' | 'desc' = 'asc'): Product[] => {
  return [...products].sort((a, b) => 
    order === 'asc' ? a.price - b.price : b.price - a.price
  );
};

/**
 * Mengurutkan produk berdasarkan rating
 * @returns Array produk yang sudah diurutkan
 */
export const sortProductsByRating = (): Product[] => {
  return [...products].sort((a, b) => b.rating - a.rating);
};

/**
 * Mendapatkan harga minimum produk
 * @returns Harga termurah
 */
export const getMinPrice = (): number => {
  return Math.min(...products.map(p => p.price));
};

/**
 * Mendapatkan harga maksimum produk
 * @returns Harga termahal
 */
export const getMaxPrice = (): number => {
  return Math.max(...products.map(p => p.price));
};

/**
 * Mendapatkan rata-rata rating produk
 * @returns Rata-rata rating
 */
export const getAverageRating = (): number => {
  const totalRating = products.reduce((sum, product) => sum + product.rating, 0);
  return totalRating / products.length;
};