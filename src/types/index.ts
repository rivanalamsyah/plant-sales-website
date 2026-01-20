/**
 * Type Definitions untuk Website BibitUnggul
 * File ini berisi semua interface dan type yang digunakan dalam aplikasi
 */

// ========================================
// TIPE DATA PRODUK
// ========================================

/**
 * Interface untuk produk bibit tanaman
 */
export interface Product {
  /** ID unik produk */
  id: number;
  /** Nama produk */
  name: string;
  /** Kategori produk */
  category: string;
  /** Harga produk dalam Rupiah */
  price: number;
  /** Rating produk (1-5) */
  rating: number;
  /** Jumlah review/ulasan */
  reviews: number;
  /** Jumlah stok tersedia */
  stock: number;
  /** Badge/label produk (Best Seller, Organic, dll) */
  badge: string;
  /** URL gambar produk */
  image: string;
  /** Deskripsi lengkap produk */
  description: string;
  /** Fitur-fitur unggulan produk */
  features: string[];
  /** Panduan perawatan */
  care: string;
  /** Estimasi waktu panen */
  harvest: string;
  /** Kebutuhan tanah */
  soil: string;
  /** Kebutuhan cahaya */
  light: string;
}

// ========================================
// TIPE DATA KATEGORI
// ========================================

/**
 * Interface untuk kategori produk
 */
export interface Category {
  /** Nama kategori */
  name: string;
  /** Icon untuk kategori (nama dari Lucide React) */
  icon: any;
  /** Jumlah produk dalam kategori */
  count: number;
  /** Deskripsi singkat kategori */
  description: string;
}

// ========================================
// TIPE DATA TESTIMONI
// ========================================

/**
 * Interface untuk testimoni pelanggan
 */
export interface Testimonial {
  /** Nama pelanggan */
  name: string;
  /** Peran/jabatan pelanggan */
  role: string;
  /** Rating yang diberikan (1-5) */
  rating: number;
  /** Pesan testimoni */
  message: string;
  /** URL foto pelanggan */
  avatar: string;
  /** Hasil/capaian setelah menggunakan produk */
  result: string;
}

// ========================================
// TIPE DATA FAQ
// ========================================

/**
 * Interface untuk pertanyaan yang sering diajukan (FAQ)
 */
export interface FAQ {
  /** Pertanyaan */
  question: string;
  /** Jawaban dari pertanyaan */
  answer: string;
}

// ========================================
// TIPE DATA LAYANAN
// ========================================

/**
 * Interface untuk layanan yang ditawarkan
 */
export interface Service {
  /** Icon untuk layanan (nama dari Lucide React) */
  icon: any;
  /** Nama layanan */
  title: string;
  /** Deskripsi layanan */
  description: string;
  /** Warna tema untuk icon */
  color: string;
}

// ========================================
// TIPE DATA STATISTIK
// ========================================

/**
 * Interface untuk data statistik/performance
 */
export interface Stat {
  /** Angka statistik */
  number: string;
  /** Label statistik */
  label: string;
  /** Icon untuk statistik (nama dari Lucide React) */
  icon: any;
}

// ========================================
// TIPE DATA TIM
// ========================================

/**
 * Interface untuk data tim/anggota
 */
export interface TeamMember {
  /** Nama lengkap */
  name: string;
  /** Posisi/jabatan */
  position: string;
  /** Inisial untuk avatar */
  initials: string;
  /** Pengalaman dalam tahun */
  experience: string;
  /** Spesialisasi */
  specialization: string;
}

// ========================================
// TIPE NAVIGASI
// ========================================

/**
 * Interface untuk item navigasi
 */
export interface NavItem {
  /** Label/nama menu */
  label: string;
  /** Target section atau URL */
  target: string;
  /** Apakah ini link eksternal */
  external?: boolean;
}

// ========================================
// TIPE FORM KONTAK
// ========================================

/**
 * Interface untuk form kontak
 */
export interface ContactForm {
  /** Nama lengkap pengirim */
  name: string;
  /** Email pengirim */
  email: string;
  /** Subjek pesan */
  subject: string;
  /** Isi pesan */
  message: string;
}

// ========================================
// TIPE STATE GLOBAL
// ========================================

/**
 * Interface untuk state aplikasi yang global
 */
export interface AppState {
  /** Produk yang sedang dipilih untuk detail */
  selectedProduct: Product | null;
  /** FAQ yang sedang dibuka */
  expandedFAQ: number | null;
  /** Status menu mobile */
  mobileMenuOpen: boolean;
  /** Status scroll untuk navigation */
  scrolled: boolean;
}

// ========================================
// TIPE UTILITAS
// ========================================

/**
 * Type untuk callback function scroll
 */
export type ScrollCallback = (sectionId: string) => void;

/**
 * Type untuk callback WhatsApp
 */
export type WhatsAppCallback = (productName: string) => void;

/**
 * Type untuk status loading
 */
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

/**
 * Type untuk tema warna
 */
export type ThemeColor = 
  | 'green' 
  | 'blue' 
  | 'orange' 
  | 'purple' 
  | 'red';

// ========================================
// TIPE KOMPONEN
// ========================================

/**
 * Props untuk komponen Button
 */
export interface ButtonProps {
  /** Anak komponen */
  children: React.ReactNode;
  /** Variasi button */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  /** Ukuran button */
  size?: 'sm' | 'md' | 'lg';
  /** Apakah button disabled */
  disabled?: boolean;
  /** Loading state */
  loading?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** CSS class tambahan */
  className?: string;
}

/**
 * Props untuk komponen Card
 */
export interface CardProps {
  /** Anak komponen */
  children: React.ReactNode;
  /** Hover effect */
  hover?: boolean;
  /** CSS class tambahan */
  className?: string;
}

/**
 * Props untuk komponen Modal
 */
export interface ModalProps {
  /** Apakah modal terbuka */
  isOpen: boolean;
  /** Function untuk menutup modal */
  onClose: () => void;
  /** Anak komponen */
  children: React.ReactNode;
  /** Size modal */
  size?: 'sm' | 'md' | 'lg' | 'xl';
}