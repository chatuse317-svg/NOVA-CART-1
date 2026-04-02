import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      const existingEmails = JSON.parse(localStorage.getItem('newsletter_emails') || '[]');
      if (!existingEmails.includes(email)) {
        existingEmails.push(email);
        localStorage.setItem('newsletter_emails', JSON.stringify(existingEmails));
      }
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#262626] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Newsletter Section */}
        <div className="border-b border-[#262626] pb-12 mb-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-md text-center md:text-left">
            <h3 className="text-2xl font-serif text-white mb-2">Join Our Newsletter</h3>
            <p className="text-gray-400 text-sm">Subscribe to receive updates, access to exclusive deals, and more.</p>
          </div>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row w-full md:w-auto gap-3">
            <div className="relative">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address" 
                required
                className="bg-[#141414] border border-[#333] text-white px-4 py-3 w-full sm:w-72 focus:outline-none focus:border-gold transition-colors placeholder-gray-600"
              />
            </div>
            <button 
              type="submit"
              disabled={isSubscribed}
              className="bg-gold text-black px-8 py-3 uppercase tracking-widest text-sm font-semibold hover:bg-yellow-500 transition-colors whitespace-nowrap flex items-center justify-center gap-2 disabled:opacity-80 disabled:cursor-not-allowed"
            >
              {isSubscribed ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Subscribed
                </>
              ) : (
                'Subscribe'
              )}
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-gold flex items-center justify-center rounded-sm">
                <span className="text-[#0A0A0A] font-serif font-bold text-xl">N</span>
              </div>
              <span className="font-serif text-2xl font-bold tracking-widest text-white">NOVACART</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Elevating your lifestyle with premium, brand new products. Uncompromising quality, undeniable luxury.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/shop" className="text-gray-400 hover:text-gold text-sm transition-colors">Shop All</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-gold text-sm transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-gold text-sm transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6">Categories</h4>
            <ul className="space-y-4">
              <li><Link to="/shop?category=Headphones" className="text-gray-400 hover:text-gold text-sm transition-colors">Headphones</Link></li>
              <li><Link to="/shop?category=Watches" className="text-gray-400 hover:text-gold text-sm transition-colors">Watches</Link></li>
              <li><Link to="/shop?category=Perfumes" className="text-gray-400 hover:text-gold text-sm transition-colors">Perfumes</Link></li>
              <li><Link to="/shop?category=T-Shirts" className="text-gray-400 hover:text-gold text-sm transition-colors">T-Shirts</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>Email: support@novacart.com</li>
              <li>Phone: 03182406003</li>
              <li className="flex gap-4 pt-4">
                <a href="#" className="text-gray-400 hover:text-gold transition-colors"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="text-gray-400 hover:text-gold transition-colors"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="text-gray-400 hover:text-gold transition-colors"><Facebook className="w-5 h-5" /></a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#262626] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} NovaCart. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-gray-500">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
