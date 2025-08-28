import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { popularSearches } from '../data/products';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchFocus = () => {
    setIsSearchFocused(true);
  };

  const handleSearchBlur = () => {
    // Petit délai pour permettre de cliquer sur les suggestions
    setTimeout(() => {
      setIsSearchFocused(false);
    }, 200);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const navItems = [
    { name: 'Catalogue', href: '#catalogue' },
    { name: 'Catégories', href: '#categories' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'À propos', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 15 }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <motion.div 
            className="flex-shrink-0"
            whileHover={{ scale: 1.05 }}
          >
            <a href="#" className="flex items-center space-x-2">
              <motion.div
                className="w-10 h-10 bg-[#003366] rounded-md flex items-center justify-center"
                whileHover={{ rotate: 10 }}
              >
                <span className="text-white font-bold text-xl">IB</span>
              </motion.div>
              <span className={`font-bold text-xl ${isScrolled ? 'text-[#003366]' : 'text-white'}`}>
                IndustrieB2B
              </span>
            </a>
          </motion.div>

          {/* Barre de recherche */}
          <div className="hidden md:block relative max-w-md w-full mx-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Rechercher un produit, une référence, une catégorie..."
                className="w-full py-2 pl-10 pr-4 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#003366] transition-all"
                onFocus={handleSearchFocus}
                onBlur={handleSearchBlur}
                value={searchQuery}
                onChange={handleSearchChange}
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            <AnimatePresence>
              {isSearchFocused && (
                <motion.div
                  className="absolute mt-1 w-full bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-10"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="p-3">
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Recherches populaires</h3>
                    <div className="flex flex-wrap gap-2">
                      {popularSearches.map((term, index) => (
                        <motion.span
                          key={index}
                          className="px-3 py-1 bg-gray-100 rounded-full text-sm cursor-pointer hover:bg-[#003366] hover:text-white transition-colors"
                          whileHover={{ scale: 1.05 }}
                          onClick={() => setSearchQuery(term)}
                        >
                          {term}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Navigation desktop */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                className={`px-4 py-2 rounded-md font-medium ${
                  isScrolled ? 'text-gray-700 hover:text-[#003366]' : 'text-white hover:text-gray-200'
                } transition-colors`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.name}
              </motion.a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-2">
            <motion.button
              className={`p-2 rounded-full ${isScrolled ? 'text-gray-600 hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </motion.button>

            <motion.button
              className={`p-2 rounded-full ${isScrolled ? 'text-gray-600 hover:bg-gray-100' : 'text-white hover:bg-white/10'} relative`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="absolute -top-1 -right-1 bg-red-500 text-white w-5 h-5 rounded-full text-xs flex items-center justify-center">3</span>
            </motion.button>

            <motion.button
              className="ml-4 px-4 py-2 bg-[#003366] text-white rounded-md font-medium hidden lg:block"
              whileHover={{ scale: 1.05, backgroundColor: '#004080' }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 500, damping: 15 }}
            >
              Demande de devis
            </motion.button>
          </div>

          {/* Menu mobile */}
          <div className="flex items-center lg:hidden">
            <motion.button
              className={`p-2 rounded-md ${isScrolled ? 'text-gray-600' : 'text-white'}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileTap={{ scale: 0.9 }}
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Menu mobile panel */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="lg:hidden bg-white shadow-lg"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container mx-auto px-4 py-4">
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Rechercher..."
                  className="w-full py-2 pl-10 pr-4 border border-gray-300 rounded-lg focus:outline-none focus:border-[#003366]"
                />
                <div className="absolute inset-y-0 left-0 pl-7 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>

              <nav className="space-y-1">
                {navItems.map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.href}
                    className="block px-3 py-2 rounded-md font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                    whileHover={{ x: 5 }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </motion.a>
                ))}
              </nav>

              <div className="mt-4 flex items-center space-x-3">
                <motion.button
                  className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-md font-medium text-center"
                  whileTap={{ scale: 0.95 }}
                >
                  Se connecter
                </motion.button>
                <motion.button
                  className="flex-1 px-4 py-2 bg-[#003366] text-white rounded-md font-medium text-center"
                  whileTap={{ scale: 0.95 }}
                >
                  Demande de devis
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
