'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiMenu, FiX, FiPhone, FiMail } from 'react-icons/fi';
import { FaPlane, FaHotel, FaCar, FaTaxi, FaUmbrellaBeach, FaMapMarkedAlt, FaShoppingBag, FaNewspaper, FaTag } from 'react-icons/fa';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Flights', href: '/flights', icon: FaPlane },
    { name: 'Deals', href: '/deals', icon: FaTag },
    { name: 'Hotels', href: '/hotels', icon: FaHotel },
    { name: 'Cars', href: '/cars', icon: FaCar },
    { name: 'Transfers', href: '/transfers', icon: FaTaxi },
    { name: 'Tours', href: '/tours', icon: FaUmbrellaBeach },
    { name: 'Store', href: '/store', icon: FaShoppingBag },
    { name: 'Destinations', href: '/destinations', icon: FaMapMarkedAlt },
    { name: 'Blog', href: '/blog', icon: FaNewspaper },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-ink text-white/80 py-2">
        <div className="container-custom">
          <div className="flex justify-between items-center text-xs tracking-wide">
            <div className="flex items-center space-x-6">
              <a href="tel:+18449667866" className="flex items-center space-x-2 hover:text-white transition-colors">
                <FiPhone className="text-sm" />
                <span className="hidden md:inline">24/7 Support</span>
              </a>
              <a href="mailto:support@gotraveled.com" className="flex items-center space-x-2 hover:text-white transition-colors">
                <FiMail className="text-sm" />
                <span className="hidden md:inline">support@gotraveled.com</span>
              </a>
            </div>
            <div className="flex items-center">
              <span className="text-white/60">Best Price Guaranteed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-ink/5">
        <nav className="container-custom">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center group">
              <Image 
                src="/logo.png" 
                alt="GoTraveled - Your Travel Companion" 
                width={150} 
                height={45}
                className="h-9 w-auto object-contain transition-transform group-hover:scale-105"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center space-x-1.5 px-2 xl:px-3 py-2 text-sm xl:text-[15px] text-ink/70 hover:text-ink hover:bg-ink/5 rounded-full font-medium transition-all duration-200 group"
                  >
                    <Icon className="hidden xl:inline-block text-lg group-hover:scale-110 transition-transform" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>

            {/* Right Side - Contact */}
            <div className="hidden lg:flex items-center space-x-3">
              <Link href="/contact" className="px-5 py-2.5 bg-ink text-white text-sm font-semibold rounded-full hover:bg-primary hover:shadow-lg transition-all duration-300 whitespace-nowrap">
                Contact Us
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <FiX className="text-2xl text-gray-700" />
              ) : (
                <FiMenu className="text-2xl text-gray-700" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden py-4 border-t">
              <div className="flex flex-col space-y-2">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-ink/5 hover:text-primary rounded-lg font-medium transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Icon className="text-lg" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
                <div className="pt-4 px-4">
                  <Link href="/contact" className="block w-full py-2.5 px-4 text-center bg-ink text-white font-semibold rounded-full hover:bg-primary transition-all">
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          )}
        </nav>
      </header>
    </>
  );
};

export default Header;
