/**
 * Export semua data dari folder data
 * File ini berfungsi sebagai central export untuk semua data
 */

// Export products
export { 
  products, 
  getProductById, 
  getProductsByCategory, 
  getBestSellerProducts, 
  getOrganicProducts, 
  searchProducts, 
  getLowStockProducts, 
  sortProductsByPrice, 
  sortProductsByRating, 
  getMinPrice, 
  getMaxPrice, 
  getAverageRating 
} from './products';

// Export categories
export { 
  categories, 
  getCategoryByName, 
  getTotalProducts, 
  getCategoryWithMostProducts, 
  getCategoryWithLeastProducts, 
  sortCategoriesByCount, 
  getCategoryByIndex 
} from './categories';

// Export testimonials
export { 
  testimonials, 
  getTestimonialsByRating, 
  getFiveStarTestimonials, 
  getTestimonialsByRole, 
  getAverageRating as getTestimonialAverageRating, 
  getFiveStarPercentage, 
  getRandomTestimonials, 
  getTestimonialByName 
} from './testimonials';

// Export FAQs
export { 
  faqs, 
  searchFAQs, 
  getFAQByIndex, 
  getRandomFAQs, 
  getFAQsByCategory, 
  getAverageAnswerLength, 
  getLongestFAQ, 
  getShortestFAQ 
} from './faqs';

// Export services
export { 
  services, 
  stats, 
  teamMembers, 
  promotions, 
  getServiceByTitle, 
  getStatByLabel, 
  getTeamMemberByPosition, 
  getBiggestDiscount, 
  getTotalSavings 
} from './services';