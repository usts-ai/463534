import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Product, products } from '../data/products';

const FeaturedProducts: React.FC = () => {
  const [currentHover, setCurrentHover] = useState<number | null>(null);
  const featuredProducts = products.slice(0, 4);

  // Variants pour les animations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: 'spring',
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <motion.span 
            className="inline-block px-3 py-1 bg-[#003366]/10 text-[#003366] rounded-full text-sm font-medium mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Découvrez notre sélection
          </motion.span>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Produits les plus demandés
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Des équipements de qualité professionnelle sélectionnés pour répondre 
            aux exigences des industries françaises.
          </motion.p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {featuredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              isHovered={currentHover === product.id}
              onHover={() => setCurrentHover(product.id)}
              onLeave={() => setCurrentHover(null)}
              variants={itemVariants}
            />
          ))}
        </motion.div>

        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <motion.button 
            className="px-6 py-3 bg-[#003366] text-white rounded-lg font-medium inline-flex items-center space-x-2 shadow-lg shadow-[#003366]/20"
            whileHover={{ scale: 1.05, backgroundColor: '#004080' }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 500, damping: 15 }}
          >
            <span>Voir tout le catalogue</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

interface ProductCardProps {
  product: Product;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  variants: any;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isHovered, onHover, onLeave, variants }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100 relative flex flex-col h-full"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      variants={variants}
    >
      {product.discountPercentage && (
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-red-500 text-white text-sm font-bold px-2 py-1 rounded-md">
            -{product.discountPercentage}%
          </span>
        </div>
      )}
      
      <div className="relative overflow-hidden h-48">
        <motion.div
          className="w-full h-full"
          animate={isHovered ? { scale: 1.1 } : { scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        {/* Overlay au survol */}
        <motion.div 
          className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0"
          animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <button className="bg-white text-[#003366] px-4 py-2 rounded-full font-medium transform hover:scale-105 transition-transform">
            Voir le produit
          </button>
        </motion.div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-2 flex-grow">
          <span className="text-sm text-gray-500">{product.category} • {product.subCategory}</span>
          <h3 className="text-lg font-semibold text-gray-800 mt-1">{product.name}</h3>
        </div>
        
        <div className="flex items-center mb-4">
          <div className="flex text-yellow-400">
            {Array(5).fill(0).map((_, i) => (
              <svg 
                key={i} 
                className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                fill="currentColor" 
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-sm text-gray-500 ml-2">{product.rating}/5</span>
        </div>
        
        <div className="flex justify-between items-end">
          <div>
            <span className="text-2xl font-bold text-[#003366]">{product.price.toLocaleString('fr-FR')} €</span>
            {product.discountPercentage && (
              <span className="text-sm text-gray-500 line-through ml-2">
                {(product.price / (1 - product.discountPercentage / 100)).toLocaleString('fr-FR')} €
              </span>
            )}
            <p className="text-xs text-gray-500 mt-1">HT • Qté min. : {product.minOrderQuantity}</p>
          </div>
          
          <motion.button 
            className="p-2 rounded-full bg-[#003366]/10 text-[#003366] hover:bg-[#003366] hover:text-white transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default FeaturedProducts;
