/**
 * Utility Functions untuk Website BibitUnggul
 * File ini berisi semua fungsi utilitas yang reusable
 */

import { Product, ContactForm } from '@/types';
import { VALIDATION, SUCCESS_MESSAGES, ERROR_MESSAGES } from '@/constants';

// ========================================
// UTILITAS FORMAT
// ========================================

/**
 * Format angka ke format mata uang Rupiah
 * @param amount - Jumlah angka yang akan diformat
 * @returns String format Rupiah
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

/**
 * Format angka ke format yang mudah dibaca
 * @param num - Angka yang akan diformat
 * @returns String format angka
 */
export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('id-ID').format(num);
};

/**
 * Format tanggal ke format Indonesia
 * @param date - Objek Date yang akan diformat
 * @returns String format tanggal Indonesia
 */
export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);
};

/**
 * Format waktu relatif (misal: "2 jam yang lalu")
 * @param date - Objek Date yang akan diformat
 * @returns String waktu relatif
 */
export const formatRelativeTime = (date: Date): string => {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return 'Baru saja';
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} menit yang lalu`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} jam yang lalu`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 30) {
    return `${diffInDays} hari yang lalu`;
  }

  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    return `${diffInMonths} bulan yang lalu`;
  }

  const diffInYears = Math.floor(diffInMonths / 12);
  return `${diffInYears} tahun yang lalu`;
};

// ========================================
// UTILITAS VALIDASI
// ========================================

/**
 * Validasi email
 * @param email - Email yang akan divalidasi
 * @returns Boolean apakah email valid
 */
export const isValidEmail = (email: string): boolean => {
  return VALIDATION.emailRegex.test(email);
};

/**
 * Validasi nomor telepon Indonesia
 * @param phone - Nomor telepon yang akan divalidasi
 * @returns Boolean apakah nomor telepon valid
 */
export const isValidPhone = (phone: string): boolean => {
  return VALIDATION.phoneRegex.test(phone);
};

/**
 * Validasi form kontak
 * @param formData - Data form kontak
 * @returns Object dengan hasil validasi
 */
export const validateContactForm = (formData: ContactForm) => {
  const errors: Record<string, string> = {};

  // Validasi nama
  if (!formData.name.trim()) {
    errors.name = 'Nama harus diisi';
  } else if (formData.name.length < VALIDATION.nameMinLength) {
    errors.name = 'Nama minimal 3 karakter';
  } else if (formData.name.length > VALIDATION.nameMaxLength) {
    errors.name = 'Nama maksimal 50 karakter';
  }

  // Validasi email
  if (!formData.email.trim()) {
    errors.email = 'Email harus diisi';
  } else if (!isValidEmail(formData.email)) {
    errors.email = 'Format email tidak valid';
  }

  // Validasi subjek
  if (!formData.subject.trim()) {
    errors.subject = 'Subjek harus diisi';
  } else if (formData.subject.length < VALIDATION.nameMinLength) {
    errors.subject = 'Subjek minimal 3 karakter';
  }

  // Validasi pesan
  if (!formData.message.trim()) {
    errors.message = 'Pesan harus diisi';
  } else if (formData.message.length < VALIDATION.messageMinLength) {
    errors.message = 'Pesan minimal 10 karakter';
  } else if (formData.message.length > VALIDATION.messageMaxLength) {
    errors.message = 'Pesan maksimal 500 karakter';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validasi panjang string
 * @param str - String yang akan dicek
 * @param minLength - Panjang minimum
 * @param maxLength - Panjang maksimum
 * @returns Boolean apakah panjang valid
 */
export const isValidLength = (
  str: string, 
  minLength: number, 
  maxLength: number
): boolean => {
  return str.length >= minLength && str.length <= maxLength;
};

// ========================================
// UTILITAS STRING
// ========================================

/**
 * Mengubah string ke slug format
 * @param text - Text yang akan diubah
 * @returns String dalam format slug
 */
export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

/**
 * Memotong string dan menambahkan ellipsis
 * @param text - Text yang akan dipotong
 * @param maxLength - Panjang maksimal
 * @returns String yang sudah dipotong
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Mengubah huruf pertama menjadi kapital
 * @param text - Text yang akan diubah
 * @returns String dengan huruf pertama kapital
 */
export const capitalize = (text: string): string => {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

/**
 * Menghapus semua HTML tags dari string
 * @param html - String HTML yang akan dibersihkan
 * @returns String tanpa HTML tags
 */
export const stripHtml = (html: string): string => {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
};

// ========================================
// UTILITAS ARRAY
// ========================================

/**
 * Mengacak array
 * @param array - Array yang akan diacak
 * @returns Array yang sudah diacak
 */
export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Menghapus duplikat dari array
 * @param array - Array yang akan dibersihkan
 * @returns Array tanpa duplikat
 */
export const removeDuplicates = <T>(array: T[]): T[] => {
  return array.filter((value, index, self) => 
    self.indexOf(value) === index
  );
};

/**
 * Mengelompokkan array berdasarkan key
 * @param array - Array yang akan dikelompokkan
 * @param key - Key untuk pengelompokkan
 * @returns Object yang sudah dikelompokkan
 */
export const groupBy = <T, K extends keyof T>(
  array: T[], 
  key: K
): Record<string, T[]> => {
  return array.reduce((groups, item) => {
    const group = String(item[key]);
    if (!groups[group]) {
      groups[group] = [];
    }
    groups[group].push(item);
    return groups;
  }, {} as Record<string, T[]>);
};

// ========================================
// UTILITAS STORAGE
// ========================================

/**
 * Menyimpan data ke localStorage dengan error handling
 * @param key - Key untuk storage
 * @param value - Nilai yang akan disimpan
 */
export const setLocalStorage = (key: string, value: any): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error setting localStorage key "${key}":`, error);
  }
};

/**
 * Mengambil data dari localStorage dengan error handling
 * @param key - Key untuk storage
 * @param defaultValue - Nilai default jika tidak ada
 * @returns Data dari localStorage atau default value
 */
export const getLocalStorage = <T>(key: string, defaultValue?: T): T | null => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue || null;
  } catch (error) {
    console.error(`Error getting localStorage key "${key}":`, error);
    return defaultValue || null;
  }
};

/**
 * Menghapus data dari localStorage
 * @param key - Key untuk storage
 */
export const removeLocalStorage = (key: string): void => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing localStorage key "${key}":`, error);
  }
};

// ========================================
// UTILITAS URL
// ========================================

/**
 * Mendapatkan query parameter dari URL
 * @param name - Nama parameter
 * @returns Nilai parameter atau null
 */
export const getUrlParameter = (name: string): string | null => {
  if (typeof window === 'undefined') return null;
  
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
};

/**
 * Membuat query string dari object
 * @param params - Object parameter
 * @returns String query string
 */
export const createQueryString = (params: Record<string, any>): string => {
  const query = Object.entries(params)
    .filter(([_, value]) => value !== undefined && value !== null)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join('&');
  
  return query ? `?${query}` : '';
};

// ========================================
// UTILITAS PERFORMANCE
// ========================================

/**
 * Throttle function untuk membatasi eksekusi
 * @param func - Function yang akan di-throttle
 * @param delay - Delay dalam milidetik
 * @returns Function yang sudah di-throttle
 */
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout | null = null;
  
  return (...args: Parameters<T>) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    
    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
};

/**
 * Debounce function untuk menunda eksekusi
 * @param func - Function yang akan di-debounce
 * @param delay - Delay dalam milidetik
 * @returns Function yang sudah di-debounce
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout | null = null;
  
  return (...args: Parameters<T>) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    
    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
};

// ========================================
// UTILITAS NOTIFIKASI
// ========================================

/**
 * Menampilkan notifikasi sukses
 * @param message - Pesan yang akan ditampilkan
 */
export const showSuccessNotification = (message: string): void => {
  // Implementasi notifikasi sukses
  console.log('✅ Success:', message);
  // Di production, bisa menggunakan toast library
};

/**
 * Menampilkan notifikasi error
 * @param message - Pesan error yang akan ditampilkan
 */
export const showErrorNotification = (message: string): void => {
  // Implementasi notifikasi error
  console.error('❌ Error:', message);
  // Di production, bisa menggunakan toast library
};

/**
 * Menampilkan notifikasi info
 * @param message - Pesan info yang akan ditampilkan
 */
export const showInfoNotification = (message: string): void => {
  // Implementasi notifikasi info
  console.info('ℹ️ Info:', message);
  // Di production, bisa menggunakan toast library
};

// ========================================
// UTILITAS GAMBAR
// ========================================

/**
 * Membuat placeholder gambar dengan ukuran tertentu
 * @param width - Lebar gambar
 * @param height - Tinggi gambar
 * @returns URL placeholder gambar
 */
export const createImagePlaceholder = (width: number, height: number): string => {
  return `https://picsum.photos/${width}/${height}?random=${Math.random()}`;
};

/**
 * Preload gambar untuk performance
 * @param src - URL gambar yang akan di-preload
 * @returns Promise yang resolve saat gambar selesai di-load
 */
export const preloadImage = (src: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
};

// ========================================
// UTILITAS KALKULASI
// ========================================

/**
 * Menghitung diskon
 * @param originalPrice - Harga asli
 * @param discountPercentage - Persentase diskon
 * @returns Harga setelah diskon
 */
export const calculateDiscount = (
  originalPrice: number, 
  discountPercentage: number
): number => {
  return originalPrice * (1 - discountPercentage / 100);
};

/**
 * Menghitung persentase diskon
 * @param originalPrice - Harga asli
 * @param discountedPrice - Harga setelah diskon
 * @returns Persentase diskon
 */
export const calculateDiscountPercentage = (
  originalPrice: number, 
  discountedPrice: number
): number => {
  return Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);
};

/**
 * Menghitung rating rata-rata
 * @param ratings - Array rating
 * @returns Rating rata-rata
 */
export const calculateAverageRating = (ratings: number[]): number => {
  if (ratings.length === 0) return 0;
  const sum = ratings.reduce((total, rating) => total + rating, 0);
  return Math.round((sum / ratings.length) * 10) / 10;
};