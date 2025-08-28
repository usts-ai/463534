import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { salesData } from '../data/products';

const SalesAnalytics: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Configuration du canvas pour une résolution nette
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    
    // Dimensions de travail
    const width = rect.width;
    const height = rect.height;
    const padding = 40;
    const graphWidth = width - 2 * padding;
    const graphHeight = height - 2 * padding;
    
    // Valeurs maximales
    const maxSales = Math.max(...salesData.map(item => item.ventes));
    
    // Fonction de dessin
    const drawChart = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Grille
      ctx.beginPath();
      ctx.strokeStyle = '#e5e7eb';
      for (let i = 0; i <= 4; i++) {
        const y = padding + (graphHeight / 4) * i;
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
      }
      
      for (let i = 0; i <= salesData.length; i++) {
        const x = padding + (graphWidth / salesData.length) * i;
        ctx.moveTo(x, padding);
        ctx.lineTo(x, height - padding);
      }
      ctx.stroke();
      
      // Axe Y - Valeurs
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#6b7280';
      ctx.font = '12px sans-serif';
      for (let i = 0; i <= 4; i++) {
        const y = height - padding - (graphHeight / 4) * i;
        const value = Math.round((maxSales / 4) * i / 1000);
        ctx.fillText(`${value} k€`, padding - 10, y);
      }
      
      // Axe X - Mois
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      salesData.forEach((data, index) => {
        const x = padding + (graphWidth / (salesData.length - 1)) * index;
        ctx.fillText(data.mois, x, height - padding + 10);
      });
      
      // Ligne principale
      ctx.beginPath();
      ctx.moveTo(
        padding,
        height - padding - (salesData[0].ventes / maxSales) * graphHeight
      );
      
      salesData.forEach((data, index) => {
        const x = padding + (graphWidth / (salesData.length - 1)) * index;
        const y = height - padding - (data.ventes / maxSales) * graphHeight;
        ctx.lineTo(x, y);
      });
      
      // Dégradé pour la ligne
      const gradient = ctx.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, '#003366');
      gradient.addColorStop(1, '#00AEEF');
      
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 3;
      ctx.stroke();
      
      // Dégradé pour l'aire sous la courbe
      const fillGradient = ctx.createLinearGradient(0, 0, 0, height);
      fillGradient.addColorStop(0, 'rgba(0, 51, 102, 0.6)');
      fillGradient.addColorStop(1, 'rgba(0, 51, 102, 0)');
      
      // Remplissage sous la ligne
      ctx.lineTo(padding + graphWidth, height - padding);
      ctx.lineTo(padding, height - padding);
      ctx.closePath();
      ctx.fillStyle = fillGradient;
      ctx.fill();
      
      // Points sur la courbe
      salesData.forEach((data, index) => {
        const x = padding + (graphWidth / (salesData.length - 1)) * index;
        const y = height - padding - (data.ventes / maxSales) * graphHeight;
        
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.strokeStyle = '#003366';
        ctx.lineWidth = 2;
        ctx.stroke();
      });
    };
    
    // Animation
    let animationProgress = 0;
    let lastTimestamp = 0;
    const duration = 1000; // ms
    
    const animate = (timestamp: number) => {
      if (!lastTimestamp) lastTimestamp = timestamp;
      const elapsed = timestamp - lastTimestamp;
      
      animationProgress += elapsed / duration;
      animationProgress = Math.min(animationProgress, 1);
      
      drawChart();
      
      if (animationProgress < 1) {
        requestAnimationFrame(animate);
      }
      
      lastTimestamp = timestamp;
    };
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          requestAnimationFrame(animate);
          observer.unobserve(canvas);
        }
      },
      { threshold: 0.5 }
    );
    
    observer.observe(canvas);
    
    // Cleanup
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-3 py-1 bg-[#003366]/10 text-[#003366] rounded-full text-sm font-medium mb-3">
              Évolution du marché
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Croissance constante des équipements industriels
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              La demande en équipements industriels B2B ne cesse d'augmenter, portée par la modernisation des usines 
              françaises et l'adoption des nouvelles technologies.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-[#003366]/10 flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-[#003366]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-800">Croissance annuelle de 15%</h3>
                  <p className="text-gray-600">Notre gamme s'enrichit constamment pour répondre aux besoins du marché.</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-[#003366]/10 flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-[#003366]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-800">Optimisation des coûts</h3>
                  <p className="text-gray-600">Des solutions compétitives pour maximiser votre retour sur investissement.</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-[#003366]/10 flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-[#003366]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-800">Qualité certifiée</h3>
                  <p className="text-gray-600">Tous nos produits respectent les normes industrielles les plus exigeantes.</p>
                </div>
              </div>
            </div>
            
            <motion.button 
              className="px-6 py-3 bg-[#003366] text-white rounded-lg font-medium inline-flex items-center space-x-2"
              whileHover={{ scale: 1.05, backgroundColor: '#004080' }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 500, damping: 15 }}
            >
              <span>Télécharger notre catalogue</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </motion.button>
          </motion.div>
          
          <motion.div 
            className="bg-white rounded-xl shadow-lg p-6 relative"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ 
              boxShadow: '0 20px 30px -10px rgba(0, 0, 0, 0.1)'
            }}
          >
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="font-bold text-xl text-gray-800">Ventes mensuelles</h3>
                <p className="text-gray-500">Evolution sur 12 mois</p>
              </div>
              <div className="bg-[#003366]/10 p-2 rounded-lg">
                <select className="bg-transparent text-[#003366] font-medium focus:outline-none">
                  <option>2024</option>
                  <option>2023</option>
                  <option>2022</option>
                </select>
              </div>
            </div>
            
            <div className="relative h-64 md:h-80">
              <canvas 
                ref={canvasRef} 
                className="w-full h-full absolute top-0 left-0"
              ></canvas>
            </div>
            
            <div className="mt-6 flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Ventes totales</p>
                <p className="text-xl font-bold text-gray-800">1,896,000 €</p>
              </div>
              <div className="flex items-center text-green-500 font-medium">
                <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                </svg>
                <span>+12,5% vs année précédente</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SalesAnalytics;
