/**
 * Data Layanan untuk Website BibitUnggul
 * File ini berisi semua data layanan yang ditawarkan
 */

import { Service } from '@/types';

// ========================================
// DATA LAYANAN
// ========================================

/**
 * Array layanan yang ditawarkan oleh BibitUnggul
 * Setiap layanan memiliki icon, deskripsi, dan warna tema
 */
export const services: Service[] = [
  {
    icon: "Target",
    title: "Konsultasi Gratis",
    description: "Tim ahli kami siap membantu Anda memilih bibit yang tepat dan memberikan panduan perawatan.",
    color: "text-blue-600"
  },
  {
    icon: "Truck",
    title: "Pengiriman Aman",
    description: "Packing khusus dengan teknologi modern untuk memastikan bibit sampai dalam kondisi sempurna.",
    color: "text-green-600"
  },
  {
    icon: "RefreshCw",
    title: "Garansi 7 Hari",
    description: "Jaminan penggantian jika bibit tidak tumbuh dalam 7 hari pertama.",
    color: "text-orange-600"
  },
  {
    icon: "Headphones",
    title: "Support 24/7",
    description: "Customer service siap membantu Anda kapan saja untuk pertanyaan seputar perawatan.",
    color: "text-purple-600"
  }
];

// ========================================
// DATA STATISTIK PERUSAHAAN
// ========================================

/**
 * Data statistik untuk menampilkan performance perusahaan
 */
export const stats = [
  { 
    number: "10,000+", 
    label: "Bibit Terjual", 
    icon: "TrendingUp" 
  },
  { 
    number: "98%", 
    label: "Kepuasan Pelanggan", 
    icon: "Users" 
  },
  { 
    number: "7+", 
    label: "Tahun Pengalaman", 
    icon: "Award" 
  },
  { 
    number: "50+", 
    label: "Jenis Bibit", 
    icon: "Leaf" 
  }
];

// ========================================
// DATA TIM/AHLI
// ========================================

/**
 * Data tim ahli pertanian
 */
export const teamMembers = [
  {
    name: "Ahmad Hidayat",
    position: "Head Agronomist",
    initials: "AH",
    experience: "15+ tahun",
    specialization: "Agronomi dan pembibitan"
  },
  {
    name: "Siti Puspita",
    position: "Plant Pathologist",
    initials: "SP",
    experience: "10+ tahun",
    specialization: "Kesehatan tanaman dan pengendalian hama"
  },
  {
    name: "Budi Rahman",
    position: "Horticulture Expert",
    initials: "BR",
    experience: "12+ tahun",
    specialization: "Budidaya hortikultura dan tanaman buah"
  },
  {
    name: "Dewi Lestari",
    position: "Soil Scientist",
    initials: "DL",
    experience: "8+ tahun",
    specialization: "Analisis tanah dan nutrisi tanaman"
  }
];

// ========================================
// DATA PROMO & DISKON
// ========================================

/**
 * Data promo dan diskon yang sedang berlangsung
 */
export const promotions = {
  main: {
    title: "Diskon 20% Paket Bibit Pemula",
    description: "Khusus Minggu Ini - Penawaran Terbatas!",
    discount: 20,
    validUntil: "2 Hari 14 Jam 37 Menit",
    code: "PEMULA20"
  },
  packages: [
    {
      name: "Paket Kebun Mini",
      originalPrice: 150000,
      discountPrice: 120000,
      items: ["5 Bibit Sayur", "1 Pupuk Organik", "Panduan Tanam"],
      savings: "Hemat 20%"
    },
    {
      name: "Paket Bibit Buah Rumahan",
      originalPrice: 200000,
      discountPrice: 160000,
      items: ["3 Bibit Buah", "Media Tanam", "Pupuk NPK"],
      savings: "Hemat 20%"
    },
    {
      name: "Paket Sayur Organik Starter",
      originalPrice: 180000,
      discountPrice: 144000,
      items: ["6 Bibit Sayur", "Pupuk Organik", "Pestisida Alami"],
      savings: "Hemat 20%"
    }
  ]
};

// ========================================
// FUNGSI UTILITAS LAYANAN
// ========================================

/**
 * Mendapatkan layanan berdasarkan nama
 * @param title - Nama layanan yang dicari
 * @returns Layanan atau null jika tidak ditemukan
 */
export const getServiceByTitle = (title: string): Service | null => {
  return services.find(service => service.title === title) || null;
};

/**
 * Mendapatkan statistik berdasarkan label
 * @param label - Label statistik yang dicari
 * @returns Statistik atau null jika tidak ditemukan
 */
export const getStatByLabel = (label: string) => {
  return stats.find(stat => stat.label === label) || null;
};

/**
 * Mendapatkan anggota tim berdasarkan posisi
 * @param position - Posisi yang dicari
 * @returns Anggota tim atau null jika tidak ditemukan
 */
export const getTeamMemberByPosition = (position: string) => {
  return teamMembers.find(member => 
    member.position.toLowerCase().includes(position.toLowerCase())
  ) || null;
};

/**
 * Mendapatkan promo dengan diskon terbesar
 * @returns Paket promo dengan diskon tertinggi
 */
export const getBiggestDiscount = () => {
  return promotions.packages.reduce((biggest, pkg) => {
    const discount = pkg.originalPrice - pkg.discountPrice;
    const biggestDiscount = biggest.originalPrice - biggest.discountPrice;
    return discount > biggestDiscount ? pkg : biggest;
  });
};

/**
 * Mendapatkan total penghematan dari promo
 * @returns Total nominal penghematan dari semua promo
 */
export const getTotalSavings = () => {
  return promotions.packages.reduce((total, pkg) => {
    return total + (pkg.originalPrice - pkg.discountPrice);
  }, 0);
};