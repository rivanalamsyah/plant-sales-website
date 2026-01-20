/**
 * Komponen Footer untuk Website BibitUnggul
 * Komponen ini menampilkan footer dengan navigasi dan informasi perusahaan
 */

'use client';

import { useState } from 'react';
import { 
  Leaf, 
  Facebook, 
  Instagram, 
  Twitter, 
  ArrowRight 
} from 'lucide-react';
import { footerNavigation, SITE_CONFIG } from '@/constants';
import { useLocalStorage } from '@/hooks';

/**
 * Komponen Footer
 * Menampilkan footer lengkap dengan navigasi, sosial media, dan newsletter
 */
export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (email && email.includes('@')) {
      // Simpan email ke localStorage (di production, kirim ke API)
      const subscribers = JSON.parse(localStorage.getItem('newsletter-subscribers') || '[]');
      if (!subscribers.includes(email)) {
        subscribers.push(email);
        localStorage.setItem('newsletter-subscribers', JSON.stringify(subscribers));
      }
      
      setSubscribed(true);
      setEmail('');
      
      // Reset status setelah 3 detik
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-16 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-8 h-8 text-green-400" />
              <span className="text-xl font-bold">{SITE_CONFIG.name}</span>
            </div>
            <p className="text-gray-400 mb-4">
              {SITE_CONFIG.description}
            </p>
            <div className="flex gap-4">
              <a 
                href={footerNavigation.social.facebook}
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href={footerNavigation.social.instagram}
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href={footerNavigation.social.twitter}
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4">Kategori</h4>
            <ul className="space-y-2 text-gray-400">
              {footerNavigation.categories.map((item, index) => (
                <li key={index}>
                  <a 
                    href={item.target}
                    className="hover:text-white transition"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Layanan</h4>
            <ul className="space-y-2 text-gray-400">
              {footerNavigation.services.map((item, index) => (
                <li key={index}>
                  <a 
                    href={item.target}
                    className="hover:text-white transition"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-gray-400 mb-4">
              Dapatkan tips berkebun dan penawaran spesial dari kami
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Anda"
                className="flex-1 px-4 py-2 bg-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-white placeholder-gray-500"
                required
              />
              <button
                type="submit"
                className="bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700 transition disabled:bg-gray-600 disabled:cursor-not-allowed"
                disabled={subscribed}
              >
                {subscribed ? '✓' : <ArrowRight className="w-5 h-5" />}
              </button>
            </form>
            {subscribed && (
              <p className="text-green-400 text-sm mt-2">
                ✓ Berhasil berlangganan!
              </p>
            )}
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-500 text-sm">
              © 2026 | Rivan Alamsyah {SITE_CONFIG.name}. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm">
              {footerNavigation.legal.map((item, index) => (
                <a
                  key={index}
                  href={item.target}
                  className="text-gray-500 hover:text-white transition"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}