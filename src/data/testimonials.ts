/**
 * Data Testimoni untuk Website BibitUnggul
 * File ini berisi semua data testimoni pelanggan
 */

import { Testimonial } from '@/types';

// ========================================
// DATA TESTIMONI PELANGGAN
// ========================================

/**
 * Array testimoni dari pelanggan yang puas
 * Data ini bisa diambil dari API atau database di production
 */
export const testimonials: Testimonial[] = [
  {
    name: "Budi Santoso",
    role: "Petani Komersial",
    rating: 5,
    message: "Bibit dari BibitUnggul sangat berkualitas! Sudah 6 bulan ditanam, pertumbuhannya pesat dan sehat. Hasil panen melampaui ekspektasi.",
    avatar: "/customer-testimonial.jpg",
    result: "Panen pertama 3 bulan lebih awal"
  },
  {
    name: "Siti Nurhaliza",
    role: "Hobby Gardener",
    rating: 5,
    message: "Sebagai pemula, saya sangat terbantu dengan panduan dari tim BibitUnggul. Bibitnya sehat dan mudah perawatannya.",
    avatar: "/customer-testimonial.jpg",
    result: "Berhasil menanam 10 jenis sayuran"
  },
  {
    name: "Ahmad Fauzi",
    role: "Pemula Berkebun",
    rating: 5,
    message: "Pelayanan sangat ramah, pengiriman cepat dan packing aman. Recommended untuk yang mau mulai berkebun!",
    avatar: "/customer-testimonial.jpg",
    result: "Kebun rumah yang subur"
  },
  {
    name: "Dewi Lestari",
    role: "Owner Kebun Organik",
    rating: 5,
    message: "Kualitas bibit sangat konsisten dan sehat. Tim support juga sangat responsif dalam membantu masalah pertanian saya.",
    avatar: "/customer-testimonial.jpg",
    result: "Produktivitas naik 40%"
  },
  {
    name: "Rudi Hermawan",
    role: "Penghobi Tanaman Hias",
    rating: 5,
    message: "Koleksi tanaman hias saya jadi makin lengkap dengan bibit dari BibitUnggul. Semua tumbuh dengan baik dan sehat.",
    avatar: "/customer-testimonial.jpg",
    result: "30+ tanaman hias koleksi"
  }
];

// ========================================
// FUNGSI UTILITAS TESTIMONI
// ========================================

/**
 * Mendapatkan testimoni berdasarkan rating
 * @param rating - Rating yang dicari (1-5)
 * @returns Array testimoni dengan rating tersebut
 */
export const getTestimonialsByRating = (rating: number): Testimonial[] => {
  return testimonials.filter(testimonial => testimonial.rating === rating);
};

/**
 * Mendapatkan testimoni dengan rating 5 bintang
 * @returns Array testimoni bintang 5
 */
export const getFiveStarTestimonials = (): Testimonial[] => {
  return getTestimonialsByRating(5);
};

/**
 * Mendapatkan testimoni berdasarkan role
 * @param role - Role/jabatan yang dicari
 * @returns Array testimoni dengan role tersebut
 */
export const getTestimonialsByRole = (role: string): Testimonial[] => {
  return testimonials.filter(testimonial => 
    testimonial.role.toLowerCase().includes(role.toLowerCase())
  );
};

/**
 * Mendapatkan rata-rata rating
 * @returns Rata-rata rating dari semua testimoni
 */
export const getAverageRating = (): number => {
  const totalRating = testimonials.reduce((sum, testimonial) => sum + testimonial.rating, 0);
  return totalRating / testimonials.length;
};

/**
 * Mendapatkan persentase testimoni 5 bintang
 * @returns Persentase testimoni dengan rating 5
 */
export const getFiveStarPercentage = (): number => {
  const fiveStarCount = getFiveStarTestimonials().length;
  return (fiveStarCount / testimonials.length) * 100;
};

/**
 * Mendapatkan testimoni acak untuk ditampilkan
 * @param count - Jumlah testimoni yang diinginkan
 * @returns Array testimoni acak
 */
export const getRandomTestimonials = (count: number = 3): Testimonial[] => {
  const shuffled = [...testimonials].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

/**
 * Mencari testimoni berdasarkan nama
 * @param name - Nama pelanggan yang dicari
 * @returns Testimoni atau null jika tidak ditemukan
 */
export const getTestimonialByName = (name: string): Testimonial | null => {
  return testimonials.find(testimonial => 
    testimonial.name.toLowerCase().includes(name.toLowerCase())
  ) || null;
};