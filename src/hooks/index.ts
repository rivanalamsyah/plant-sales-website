/**
 * Custom Hooks untuk Website BibitUnggul
 * File ini berisi semua custom hooks yang reusable
 */

import { useState, useEffect } from 'react';
import { Product, ContactForm, LoadingState } from '@/types';

// ========================================
// HOOK UNTUK LOCAL STORAGE
// ========================================

/**
 * Hook untuk mengelola localStorage dengan TypeScript safety
 * @param key - Key untuk localStorage
 * @param initialValue - Nilai awal jika tidak ada di storage
 * @returns Array dengan [value, setValue, removeValue]
 */
export const useLocalStorage = <T>(
  key: string, 
  initialValue: T
): [T, (value: T) => void, () => void] => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = (value: T) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  const removeValue = () => {
    try {
      setStoredValue(initialValue);
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue, removeValue];
};

// ========================================
// HOOK UNTUK MANAJEMEN STATE
// ========================================

/**
 * Hook untuk mengelola state scroll pada navigation
 * @returns Object dengan state scroll dan fungsi untuk mengatur
 */
export const useScrollState = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { scrolled };
};

/**
 * Hook untuk mengelola state mobile menu
 * @returns Object dengan state mobile menu dan fungsi toggle
 */
export const useMobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen(!isOpen);
  const close = () => setIsOpen(false);
  const open = () => setIsOpen(true);

  return { isOpen, toggle, close, open };
};

/**
 * Hook untuk mengelola state modal produk
 * @returns Object dengan state produk yang dipilih dan fungsi untuk mengatur
 */
export const useProductModal = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const openModal = (product: Product) => setSelectedProduct(product);
  const closeModal = () => setSelectedProduct(null);

  return { selectedProduct, openModal, closeModal, isOpen: !!selectedProduct };
};

/**
 * Hook untuk mengelola state FAQ accordion
 * @returns Object dengan state FAQ yang dibuka dan fungsi untuk mengatur
 */
export const useFAQAccordion = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const close = () => setExpandedIndex(null);

  return { expandedIndex, toggle, close };
};

// ========================================
// HOOK UNTUK FORM
// ========================================

/**
 * Hook untuk mengelola form kontak
 * @returns Object dengan state form dan fungsi untuk mengatur
 */
export const useContactForm = () => {
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [loadingState, setLoadingState] = useState<LoadingState>('idle');

  const updateField = (field: keyof ContactForm, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    setLoadingState('idle');
  };

  const validateForm = (): boolean => {
    const { name, email, subject, message } = formData;
    
    if (!name.trim() || name.length < 3) return false;
    if (!email.trim() || !email.includes('@')) return false;
    if (!subject.trim() || subject.length < 3) return false;
    if (!message.trim() || message.length < 10) return false;
    
    return true;
  };

  const submitForm = async () => {
    if (!validateForm()) {
      setLoadingState('error');
      return;
    }

    setLoadingState('loading');
    
    try {
      // Simulasi API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Di production, kirim ke API
      console.log('Form submitted:', formData);
      
      setLoadingState('success');
      setTimeout(() => {
        resetForm();
      }, 3000);
    } catch (error) {
      console.error('Submit error:', error);
      setLoadingState('error');
    }
  };

  return {
    formData,
    updateField,
    resetForm,
    validateForm,
    submitForm,
    loadingState,
    isLoading: loadingState === 'loading',
    isSuccess: loadingState === 'success',
    isError: loadingState === 'error'
  };
};

// ========================================
// HOOK UNTUK DEBOUNCE
// ========================================

/**
 * Hook untuk debounce function
 * @param value - Nilai yang akan di-debounce
 * @param delay - Delay dalam milidetik
 * @returns Nilai yang sudah di-debounce
 */
export const useDebounce = <T>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

// ========================================
// HOOK UNTUK WINDOW SIZE
// ========================================

/**
 * Hook untuk mendapatkan ukuran window
 * @returns Object dengan width dan height window
 */
export const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowSize;
};

// ========================================
// HOOK UNTUK ONLINE/OFFLINE STATUS
// ========================================

/**
 * Hook untuk mendeteksi status online/offline
 * @returns Boolean status online
 */
export const useOnlineStatus = () => {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
};

// ========================================
// HOOK UNTUK SCROLL TO SECTION
// ========================================

/**
 * Hook untuk smooth scroll ke section
 * @returns Function untuk scroll ke section
 */
export const useSmoothScroll = () => {
  const scrollToSection = (sectionId: string) => {
    if (sectionId.startsWith('/')) {
      window.location.href = sectionId;
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return { scrollToSection, scrollToTop };
};

// ========================================
// HOOK UNTUK WHATSAPP INTEGRATION
// ========================================

/**
 * Hook untuk integrasi WhatsApp
 * @returns Object dengan fungsi WhatsApp
 */
export const useWhatsApp = () => {
  const openWhatsApp = (message: string) => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/628123456789?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const orderProduct = (productName: string) => {
    const message = `Halo, saya ingin pesan bibit ${productName}. Mohon informasikan stock dan cara pemesanannya.`;
    openWhatsApp(message);
  };

  const consultation = () => {
    const message = 'Halo, saya ingin konsultasi tentang bibit tanaman';
    openWhatsApp(message);
  };

  return { openWhatsApp, orderProduct, consultation };
};

// ========================================
// HOOK UNTUK THEME
// ========================================

type Theme = 'light' | 'dark';

/**
 * Hook untuk mengelola theme (light/dark mode)
 * @returns Object dengan theme dan fungsi toggle
 */
export const useTheme = () => {
  const [theme, setTheme] = useLocalStorage<Theme>('bibitunggul-theme', 'light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    
    // Update class pada body
    if (typeof document !== 'undefined') {
      document.body.className = newTheme;
    }
  };

  useEffect(() => {
    // Set initial theme
    if (typeof document !== 'undefined') {
      document.body.className = theme;
    }
  }, [theme]);

  return { theme, toggleTheme, isDark: theme === 'dark' };
};

// ========================================
// HOOK UNTUK CART/KERANJANG
// ========================================

/**
 * Hook untuk mengelola cart/keranjang belanja
 * @returns Object dengan cart dan fungsi CRUD
 */
export const useCart = () => {
  const [cart, setCart] = useLocalStorage<Product[]>('bibitunggul-cart', []);

  const addToCart = (product: Product) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      // Update quantity jika sudah ada
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      ));
    } else {
      // Tambah item baru
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId: number) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCart(cart.map(item => 
      item.id === productId 
        ? { ...item, quantity }
        : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + (item.quantity || 1), 0);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0);
  };

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalItems,
    getTotalPrice,
    isEmpty: cart.length === 0
  };
};