/**
 * Data Kategori untuk Website BibitUnggul
 * File ini berisi semua data kategori yang digunakan dalam aplikasi
 */

import { Category } from '@/types';

// ========================================
// DATA KATEGORI PRODUK
// ========================================

/**
 * Array kategori produk yang tersedia
 * Setiap kategori memiliki icon, jumlah produk, dan deskripsi
 */
export const categories: Category[] = [
  {
    name: "Bibit Buah",
    icon: "TreePine",
    count: 2,
    description: "Buah-buahan unggul"
  },
  {
    name: "Bibit Sayur",
    icon: "Sprout",
    count: 2,
    description: "Sayuran organik segar"
  },
  {
    name: "Tanaman Hias",
    icon: "Flower2",
    count: 2,
    description: "Dekorasi rumah & kantor"
  },
  {
    name: "Tanaman Premium",
    icon: "Crown",
    count: 2,
    description: "Koleksi premium eksklusif"
  }
];

// ========================================
// FUNGSI UTILITAS KATEGORI
// ========================================

/**
 * Mendapatkan kategori berdasarkan nama
 * @param name - Nama kategori yang dicari
 * @returns Kategori atau null jika tidak ditemukan
 */
export const getCategoryByName = (name: string): Category | null => {
  return categories.find(category => category.name === name) || null;
};

/**
 * Mendapatkan total semua produk
 * @returns Total jumlah produk dari semua kategori
 */
export const getTotalProducts = (): number => {
  return categories.reduce((total, category) => total + category.count, 0);
};

/**
 * Mendapatkan kategori dengan produk terbanyak
 * @returns Kategori dengan count tertinggi
 */
export const getCategoryWithMostProducts = (): Category => {
  return categories.reduce((max, category) => 
    category.count > max.count ? category : max
  );
};

/**
 * Mendapatkan kategori dengan produk paling sedikit
 * @returns Kategori dengan count terendah
 */
export const getCategoryWithLeastProducts = (): Category => {
  return categories.reduce((min, category) => 
    category.count < min.count ? category : min
  );
};

/**
 * Mengurutkan kategori berdasarkan jumlah produk
 * @param order - 'asc' untuk naik, 'desc' untuk turun
 * @returns Array kategori yang sudah diurutkan
 */
export const sortCategoriesByCount = (order: 'asc' | 'desc' = 'desc'): Category[] => {
  return [...categories].sort((a, b) => 
    order === 'asc' ? a.count - b.count : b.count - a.count
  );
};

/**
 * Mendapatkan kategori berdasarkan index
 * @param index - Index kategori
 * @returns Kategori atau null jika index tidak valid
 */
export const getCategoryByIndex = (index: number): Category | null => {
  return index >= 0 && index < categories.length ? categories[index] : null;
};