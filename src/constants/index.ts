/**
 * Konstanta dan Konfigurasi Website BibitUnggul
 * File ini berisi semua nilai konstan yang digunakan dalam aplikasi
 */

// ========================================
// NAVIGASI
// ========================================

export const navigationItems = [
  { label: 'Beranda', target: 'home' },
  { label: 'Produk', target: 'products' },
  { label: 'Layanan', target: 'services' },
  { label: 'Testimoni', target: 'testimonials' },
  { label: 'Hubungi', target: 'contact' }
] as const;

export const footerNavigation = {
  categories: [
    { label: 'Bibit Sayuran', target: '#products' },
    { label: 'Bibit Buah', target: '#products' },
    { label: 'Bibit Tanaman Hias', target: '#products' },
    { label: 'Pupuk & Pestisida', target: '#products' },
    { label: 'Alat Pertanian', target: '#products' }
  ],
  services: [
    { label: 'Konsultasi Pertanian', target: '#services' },
    { label: 'Pengiriman Bibit', target: '#services' },
    { label: 'Panduan Menanam', target: '#services' },
    { label: 'Garansi Produk', target: '#services' }
  ],
  legal: [
    { label: 'Kebijakan Privasi', target: '#privacy' },
    { label: 'Syarat & Ketentuan', target: '#terms' },
    { label: 'Kebijakan Pengembalian', target: '#returns' }
  ],
  social: {
    facebook: 'https://facebook.com/bibitunggul',
    instagram: 'https://instagram.com/bibitunggul',
    twitter: 'https://twitter.com/bibitunggul'
  }
} as const;

// ========================================
// KONFIGURASI WEBSITE
// ========================================

export const SITE_CONFIG = {
  /** Nama website */
  name: 'BibitUnggul',
  /** Deskripsi website */
  description: 'Supplier bibit tanaman berkualitas dengan garansi kepuasan 100%',
  /** URL website */
  url: 'https://bibitunggul.com',
  /** Nomor WhatsApp */
  whatsapp: '+628123456789',
  /** Email kontak */
  email: 'info@bibitunggul.com',
  /** Alamat */
  address: 'Jl. Kebun Bibit No. 123, Bogor, Jawa Barat',
  /** Jam operasional */
  hours: {
    weekdays: 'Senin - Sabtu: 08:00 - 17:00',
    sunday: 'Minggu: Tutup',
    whatsapp: '24/7'
  }
} as const;

// ========================================
// WARNA TEMA
// ========================================

export const COLORS = {
  /** Warna hijau utama */
  primary: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d'
  },
  /** Warna hijau gelap */
  darkGreen: {
    50: '#f6f8f6',
    100: '#e8f0e8',
    200: '#d1e3d1',
    300: '#a3c7a3',
    400: '#6b9f6b',
    500: '#4a7c4a',
    600: '#3a5f3a',
    700: '#2f4f2f',
    800: '#243924',
    900: '#1a2e1a'
  },
  /** Warna sekunder */
  secondary: {
    50: '#fefce8',
    100: '#fef9c3',
    200: '#fef08a',
    300: '#fde047',
    400: '#facc15',
    500: '#eab308',
    600: '#ca8a04',
    700: '#a16207',
    800: '#854d0e',
    900: '#713f12'
  },
  /** Warna netral */
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717'
  }
} as const;

// ========================================
// BREAKPOINT RESPONSIVE
// ========================================

export const BREAKPOINTS = {
  /** Mobile kecil */
  sm: '640px',
  /** Mobile besar */
  md: '768px',
  /** Tablet kecil */
  lg: '1024px',
  /** Tablet besar */
  xl: '1280px',
  /** Desktop kecil */
  '2xl': '1536px'
} as const;

// ========================================
// ANIMASI
// ========================================

export const ANIMATIONS = {
  /** Durasi animasi singkat */
  fast: '0.2s',
  /** Durasi animasi normal */
  normal: '0.3s',
  /** Durasi animasi lambat */
  slow: '0.5s',
  /** Delay untuk animasi bertahap */
  stagger: 0.1,
  /** Delay untuk animasi scroll */
  scrollDelay: 0.8
} as const;

// ========================================
// PESAN WHATSAPP
// ========================================

export const WHATSAPP_MESSAGES = {
  /** Pesan untuk konsultasi umum */
  consultation: 'Halo, saya ingin konsultasi tentang bibit tanaman',
  /** Template pesan pemesanan */
  order: (productName: string) => 
    `Halo, saya ingin pesan bibit ${productName}. Mohon informasikan stock dan cara pemesanannya.`,
  /** Pesan untuk tanya lebih lanjut */
  askMore: 'Saya tertarik dengan produk Anda. Bisa beri informasi lebih lanjut?'
} as const;

// ========================================
// URL EKSTERNAL
// ========================================

export const EXTERNAL_URLS = {
  /** Base URL WhatsApp */
  whatsapp: 'https://wa.me',
  /** Nomor WhatsApp (tanpa +62) */
  whatsappNumber: '628123456789',
  /** URL Google Maps (placeholder) */
  maps: 'https://maps.google.com/?q=BibitUnggul+Bogor',
  /** URL Social Media */
  social: {
    facebook: 'https://facebook.com/bibitunggul',
    instagram: 'https://instagram.com/bibitunggul',
    twitter: 'https://twitter.com/bibitunggul'
  }
} as const;

// ========================================
// VALIDASI
// ========================================

export const VALIDATION = {
  /** Panjang minimum nama */
  nameMinLength: 3,
  /** Panjang maksimum nama */
  nameMaxLength: 50,
  /** Panjang minimum pesan */
  messageMinLength: 10,
  /** Panjang maksimum pesan */
  messageMaxLength: 500,
  /** Regex untuk validasi email */
  emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  /** Regex untuk validasi nomor telepon */
  phoneRegex: /^[+]?[\d\s-()]+$/
} as const;

// ========================================
// PAGINASI
// ========================================

export const PAGINATION = {
  /** Jumlah item per halaman */
  itemsPerPage: 9,
  /** Jumlah halaman maksimal yang ditampilkan */
  maxPages: 5
} as const;

// ========================================
// LOCAL STORAGE KEYS
// ========================================

export const STORAGE_KEYS = {
  /** Key untuk theme yang dipilih */
  theme: 'bibitunggul-theme',
  /** Key untuk data user yang disimpan */
  userData: 'bibitunggul-user',
  /** Key untuk cart/keranjang */
  cart: 'bibitunggul-cart',
  /** Key untuk preferensi */
  preferences: 'bibitunggul-preferences'
} as const;

// ========================================
// ERROR MESSAGES
// ========================================

export const ERROR_MESSAGES = {
  /** Error jaringan umum */
  network: 'Terjadi kesalahan jaringan. Silakan coba lagi.',
  /** Error server */
  server: 'Terjadi kesalahan pada server. Silakan coba beberapa saat lagi.',
  /** Error validasi form */
  validation: 'Mohon periksa kembali data yang Anda masukkan.',
  /** Error tidak ditemukan */
  notFound: 'Data yang Anda cari tidak ditemukan.',
  /** Error akses ditolak */
  unauthorized: 'Anda tidak memiliki akses ke halaman ini.',
  /** Error timeout */
  timeout: 'Waktu habis. Silakan coba lagi.'
} as const;

// ========================================
// SUCCESS MESSAGES
// ========================================

export const SUCCESS_MESSAGES = {
  /** Pesan sukses kirim form */
  formSubmitted: 'Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.',
  /** Pesan sukses tambah ke cart */
  addedToCart: 'Produk berhasil ditambahkan ke keranjang.',
  /** Pesan sukses update profil */
  profileUpdated: 'Profil berhasil diperbarui.',
  /** Pesan sukses login */
  loginSuccess: 'Login berhasil. Selamat datang kembali!',
  /** Pesan sukses logout */
  logoutSuccess: 'Logout berhasil. Sampai jumpa kembali!'
} as const;