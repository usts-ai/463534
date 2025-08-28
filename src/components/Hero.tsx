import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const calculateParallax = (offset: number) => ({
    x: mousePosition.x / (100 / offset),
    y: mousePosition.y / (100 / offset),
  });

  return (
    <section className="relative h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#001830] via-[#003366] to-[#004080]">
      {/* Éléments décoratifs en arrière-plan avec effet parallaxe */}
      <motion.div 
        className="absolute left-[10%] top-[20%] w-60 h-60 rounded-full bg-[#00AEEF]/10 blur-3xl"
        animate={calculateParallax(-5)}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      />
      <motion.div 
        className="absolute right-[15%] bottom-[10%] w-80 h-80 rounded-full bg-[#FF6600]/10 blur-3xl"
        animate={calculateParallax(-8)}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      />
      
      {/* Grille décorative */}
      <div className="absolute inset-0 z-0">
        <div className="grid-background w-full h-full opacity-5"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 z-10 relative">
        <div className="flex flex-col lg:flex-row items-center">
          <motion.div 
            className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.span
              className="inline-block px-4 py-1 bg-white/10 backdrop-blur-sm text-white rounded-full text-sm font-medium mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              Plateforme B2B française - Fournitures industrielles
            </motion.span>
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              Votre partenaire pour <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#4CAF50]">
                l'équipement industriel
              </span>
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-200 mb-8 max-w-lg mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              Simplifiez vos approvisionnements industriels avec notre catalogue de plus de 1 500 références. Livraison rapide et support technique expert.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
            >
              <motion.button 
                className="px-8 py-3 bg-[#FF6600] text-white rounded-lg font-medium text-lg shadow-lg shadow-[#FF6600]/25"
                whileHover={{ scale: 1.05, backgroundColor: '#FF8533' }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 500, damping: 15 }}
              >
                Découvrir le catalogue
              </motion.button>
              <motion.button 
                className="px-8 py-3 bg-white/10 text-white border border-white/20 backdrop-blur-sm rounded-lg font-medium text-lg"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.2)' }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 500, damping: 15 }}
              >
                Demander un devis
              </motion.button>
            </motion.div>
            
            <motion.div 
              className="mt-12 flex items-center justify-center lg:justify-start space-x-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-3xl font-bold text-white">1500+</span>
                <span className="text-sm text-gray-300">Produits</span>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-3xl font-bold text-white">850+</span>
                <span className="text-sm text-gray-300">Clients B2B</span>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-3xl font-bold text-white">98%</span>
                <span className="text-sm text-gray-300">Satisfaction</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="lg:w-1/2 relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="relative">
              {/* Image principale */}
              <motion.div
                className="rounded-xl overflow-hidden shadow-2xl shadow-[#00AEEF]/20"
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1581092160607-cce5afd7bf9a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" 
                  alt="Équipement industriel" 
                  className="w-full h-auto object-cover rounded-xl"
                />
              </motion.div>
              
              {/* Badge flottant */}
              <motion.div 
                className="absolute -bottom-6 -left-6 bg-white rounded-lg shadow-lg p-4 flex items-center space-x-3"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ 
                  delay: 1.2,
                  type: 'spring',
                  stiffness: 500,
                  damping: 25
                }}
                whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 174, 239, 0.3)' }}
              >
                <div className="bg-[#003366] rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Livraison rapide</p>
                  <p className="text-lg font-bold text-[#003366]">48-72h</p>
                </div>
              </motion.div>
              
              {/* Badge flottant 2 */}
              <motion.div 
                className="absolute -top-6 -right-6 bg-white rounded-lg shadow-lg p-4"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ 
                  delay: 1.4,
                  type: 'spring',
                  stiffness: 500,
                  damping: 25
                }}
                whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(255, 102, 0, 0.3)' }}
              >
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-600">Support expert</p>
                  <p className="text-lg font-bold text-[#003366]">5j/7</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        <span className="text-white/60 text-sm mb-2">Découvrir</span>
        <motion.div
          className="w-6 h-10 border-2 border-white/50 rounded-full flex items-center justify-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <motion.div
            className="w-1.5 h-3 bg-white rounded-full"
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>

      <style jsx>{`
        .grid-background {
          background-size: 50px 50px;
          background-image:
            linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
        }
      `}</style>
    </section>
  );
};

export default Hero;
