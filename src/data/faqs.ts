/**
 * Data FAQ untuk Website BibitUnggul
 * File ini berisi semua pertanyaan yang sering diajukan
 */

import { FAQ } from '@/types';

// ========================================
// DATA FREQUENTLY ASKED QUESTIONS
// ========================================

/**
 * Array FAQ (Frequently Asked Questions)
 * Pertanyaan-pertanyaan yang sering diajukan oleh pelanggan
 */
export const faqs: FAQ[] = [
  {
    question: "Apakah bibit dijamin tumbuh?",
    answer: "Ya, kami memberikan garansi hidup 7 hari sejak tanggal penerimaan. Jika bibit tidak tumbuh atau mati dalam periode tersebut, kami akan ganti dengan yang baru. Kami juga menyediakan panduan perawatan lengkap."
  },
  {
    question: "Bagaimana pengiriman agar bibit tidak rusak?",
    answer: "Kami menggunakan packing khusus dengan media tanam yang lembab dan kotak yang kuat. Bibit dikemas dengan hati-hati menggunakan teknologi vacuum sealed untuk menjaga kesegaran hingga sampai tujuan."
  },
  {
    question: "Apakah tersedia pembelian grosir?",
    answer: "Ya, kami menerima pembelian grosir dengan harga khusus. Minimal pembelian 50 bibit untuk mendapatkan harga grosir. Kami juga menyediakan konsultasi gratis untuk proyek skala besar."
  },
  {
    question: "Berapa lama pengiriman?",
    answer: "Untuk area Jabodetabek: 1-2 hari kerja. Luar Jabodetabek: 2-4 hari kerja. Kami menggunakan ekspedisi terpercaya dengan tracking real-time."
  },
  {
    question: "Apakah ada panduan perawatan?",
    answer: "Tentu! Setiap pembelian mendapatkan panduan perawatan lengkap berupa e-book dan video tutorial. Tim kami juga siap membantu via WhatsApp untuk konsultasi gratis."
  },
  {
    question: "Bagaimana cara memesan bibit?",
    answer: "Cara pemesanan sangat mudah: 1) Pilih produk yang diinginkan, 2) Klik tombol 'Pesan via WhatsApp', 3) Isi form pesan yang muncul, 4) Tim kami akan mengkonfirmasi dan memproses pesanan Anda."
  },
  {
    question: "Apakah bibit sudah tersertifikasi?",
    answer: "Ya, semua bibit kami sudah melalui proses sertifikasi dari Dinas Pertanian. Kami juga memiliki izin usaha resmi dan sudah beroperasi lebih dari 7 tahun."
  },
  {
    question: "Metode pembayaran apa saja yang tersedia?",
    answer: "Kami menerima pembayaran via transfer bank (BCA, Mandiri, BNI, BRI), e-wallet (GoPay, OVO, DANA), dan COD untuk area tertentu dengan syarat dan ketentuan berlaku."
  },
  {
    question: "Bagaimana jika bibit mati setelah 7 hari?",
    answer: "Untuk kasus di luar garansi 7 hari, kami tetap akan membantu menganalisis penyebab kematian bibit dan memberikan solusi. Kami juga menawarkan diskon 20% untuk pembelian berikutnya."
  },
  {
    question: "Apakah ada program loyalitas untuk pelanggan setia?",
    answer: "Ya, kami memiliki program loyalitas 'BibitUnggul Rewards' dengan benefit: poin dari setiap pembelian, diskon khusus member, gratis ongkir untuk pembelian tertentu, dan akses early bird untuk produk baru."
  }
];

// ========================================
// FUNGSI UTILITAS FAQ
// ========================================

/**
 * Mencari FAQ berdasarkan kata kunci
 * @param query - Kata kunci pencarian
 * @returns Array FAQ yang cocok dengan kata kunci
 */
export const searchFAQs = (query: string): FAQ[] => {
  const lowercaseQuery = query.toLowerCase();
  return faqs.filter(faq => 
    faq.question.toLowerCase().includes(lowercaseQuery) ||
    faq.answer.toLowerCase().includes(lowercaseQuery)
  );
};

/**
 * Mendapatkan FAQ berdasarkan index
 * @param index - Index FAQ yang dicari
 * @returns FAQ atau null jika index tidak valid
 */
export const getFAQByIndex = (index: number): FAQ | null => {
  return index >= 0 && index < faqs.length ? faqs[index] : null;
};

/**
 * Mendapatkan FAQ acak untuk ditampilkan
 * @param count - Jumlah FAQ yang diinginkan
 * @returns Array FAQ acak
 */
export const getRandomFAQs = (count: number = 5): FAQ[] => {
  const shuffled = [...faqs].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

/**
 * Mendapatkan FAQ yang paling relevan berdasarkan kategori
 * @param category - Kategori pertanyaan (misal: 'pengiriman', 'pembayaran', 'garansi')
 * @returns Array FAQ yang relevan dengan kategori
 */
export const getFAQsByCategory = (category: string): FAQ[] => {
  const categoryKeywords = {
    pengiriman: ['pengiriman', 'kirim', 'rusak', 'packing'],
    pembayaran: ['pembayaran', 'bayar', 'harga', 'grosir'],
    garansi: ['garansi', 'jaminan', 'tumbuh', 'mati', 'rusak'],
    pemesanan: ['pesan', 'beli', 'order', 'cara'],
    sertifikasi: ['sertifikat', 'izin', 'resmi', 'legal']
  };

  const keywords = categoryKeywords[category as keyof typeof categoryKeywords] || [];
  
  return faqs.filter(faq => 
    keywords.some(keyword => 
      faq.question.toLowerCase().includes(keyword) ||
      faq.answer.toLowerCase().includes(keyword)
    )
  );
};

/**
 * Mendapatkan panjang rata-rata jawaban FAQ
 * @returns Jumlah karakter rata-rata dari semua jawaban
 */
export const getAverageAnswerLength = (): number => {
  const totalLength = faqs.reduce((sum, faq) => sum + faq.answer.length, 0);
  return Math.round(totalLength / faqs.length);
};

/**
 * Mendapatkan FAQ dengan jawaban terpanjang
 * @returns FAQ dengan jawaban terpanjang
 */
export const getLongestFAQ = (): FAQ => {
  return faqs.reduce((longest, faq) => 
    faq.answer.length > longest.answer.length ? faq : longest
  );
};

/**
 * Mendapatkan FAQ dengan jawaban terpendek
 * @returns FAQ dengan jawaban terpendek
 */
export const getShortestFAQ = (): FAQ => {
  return faqs.reduce((shortest, faq) => 
    faq.answer.length < shortest.answer.length ? faq : shortest
  );
};