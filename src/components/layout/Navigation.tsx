/**
 * Komponen Navigation untuk Website BibitUnggul
 * Komponen ini menampilkan navigation bar yang responsif
 */

'use client';

import { useState } from 'react';
import { 
  Menu, 
  X, 
  Leaf, 
  MessageCircle 
} from 'lucide-react';
import { useScrollState, useMobileMenu, useSmoothScroll, useWhatsApp } from '@/hooks';
import { navigationItems, SITE_CONFIG } from '@/constants';

/**
 * Komponen Navigation Bar
 * Menampilkan menu navigasi utama dengan mobile responsiveness
 */
export default function Navigation() {
  const { scrolled } = useScrollState();
  const { isOpen: mobileMenuOpen, toggle: toggleMobileMenu, close: closeMobileMenu } = useMobileMenu();
  const { scrollToSection } = useSmoothScroll();
  const { consultation } = useWhatsApp();

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-green-700" />
            <span className="text-xl font-bold text-gray-800">{SITE_CONFIG.name}</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navigationItems.map((item) => (
              <button
                key={item.target}
                onClick={() => scrollToSection(item.target)}
                className="text-gray-700 hover:text-green-700 transition font-medium"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* WhatsApp Button (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={consultation}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition flex items-center gap-2 font-medium"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden"
            onClick={toggleMobileMenu}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t">
            <div className="flex flex-col gap-4">
              {navigationItems.map((item) => (
                <button
                  key={item.target}
                  onClick={() => {
                    scrollToSection(item.target);
                    closeMobileMenu();
                  }}
                  className="text-gray-700 hover:text-green-700 transition text-left"
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={consultation}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition flex items-center gap-2 justify-center"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}