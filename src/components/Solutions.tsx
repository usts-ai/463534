import React from 'react';
import { motion } from 'framer-motion';

const Solutions: React.FC = () => {
  const solutions = [
    {
      id: 1,
      title: "Solutions hydrauliques",
      description: "Des composants hydrauliques de haute qualité pour les environnements industriels les plus exigeants.",
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      color: "#003366",
      items: ["Pompes et moteurs", "Vérins", "Distributeurs", "Accumulateurs", "Centrales hydrauliques"],
      image: "https://images.unsplash.com/photo-1581092160607-cce5afd7bf9a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "Équipement pneumatique",
      description: "Une gamme complète de composants pneumatiques pour l'automatisation industrielle.",
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
      color: "#00AEEF",
      items: ["Compresseurs", "Vérins", "Valves", "FRL", "Raccords"],
      image: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Instrumentation et contrôle",
      description: "Des instruments de mesure et de contrôle précis pour optimiser vos processus industriels.",
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      ),
      color: "#4CAF50",
      items: ["Capteurs", "Transmetteurs", "Régulateurs", "Enregistreurs", "Systèmes SCADA"],
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <section id="solutions" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.span 
            className="inline-block px-3 py-1 bg-[#003366]/10 text-[#003366] rounded-full text-sm font-medium mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Nos expertises
          </motion.span>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Solutions industrielles complètes
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Nous proposons une gamme complète d'équipements et de services adaptés 
            aux besoins spécifiques de votre secteur industriel.
          </motion.p>
        </div>

        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {solutions.map((solution) => (
            <motion.div 
              key={solution.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 h-full"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03,
                boxShadow: '0 20px 30px -10px rgba(0, 0, 0, 0.1)' 
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              <div 
                className="h-48 bg-cover bg-center relative"
                style={{ backgroundImage: `url(${solution.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                  <div className="p-6">
                    <div 
                      className="p-3 rounded-full inline-flex items-center justify-center" 
                      style={{ backgroundColor: `${solution.color}20` }}
                    >
                      <div className="text-[#003366]">{solution.icon}</div>
                    </div>
                    <h3 className="text-xl font-bold text-white mt-2">
                      {solution.title}
                    </h3>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 mb-4">
                  {solution.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {solution.items.map((item, index) => (
                    <li key={index} className="flex items-center">
                      <svg className="w-5 h-5 mr-2 text-[#003366]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                
                <motion.button 
                  className="w-full px-4 py-2 bg-[#003366] text-white rounded-lg font-medium inline-flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02, backgroundColor: '#004080' }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Découvrir la gamme</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="mt-16 bg-[#003366]/5 rounded-2xl p-6 md:p-10 relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {/* Élément de design */}
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-[#003366]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-60 h-60 bg-[#00AEEF]/10 rounded-full blur-3xl"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10">
            <div>
              <span className="inline-block px-3 py-1 bg-[#003366]/10 text-[#003366] rounded-full text-sm font-medium mb-3">
                Services sur mesure
              </span>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Accompagnement personnalisé pour vos projets industriels
              </h3>
              <p className="text-gray-600 mb-6">
                En plus de notre catalogue de produits, nous proposons des services d'expertise 
                technique pour vous accompagner dans vos projets d'équipement industriel.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <div className="bg-[#003366]/10 p-2 rounded-full mr-4">
                    <svg className="w-6 h-6 text-[#003366]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Support technique expert</h4>
                    <p className="text-sm text-gray-600">Assistance à la sélection et à la mise en service de vos équipements industriels.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-[#003366]/10 p-2 rounded-full mr-4">
                    <svg className="w-6 h-6 text-[#003366]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Livraison programmée</h4>
                    <p className="text-sm text-gray-600">Planifiez vos livraisons selon votre calendrier de production.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-[#003366]/10 p-2 rounded-full mr-4">
                    <svg className="w-6 h-6 text-[#003366]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Conditions de paiement B2B</h4>
                    <p className="text-sm text-gray-600">Solutions de paiement adaptées aux entreprises avec délais négociables.</p>
                  </div>
                </div>
              </div>
              
              <motion.button 
                className="px-6 py-3 bg-[#003366] text-white rounded-lg font-medium inline-flex items-center space-x-2"
                whileHover={{ scale: 1.05, backgroundColor: '#004080' }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 500, damping: 15 }}
              >
                <span>Contactez nos experts</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </motion.button>
            </div>
            
            <div className="relative">
              <motion.div 
                className="rounded-xl overflow-hidden shadow-xl"
                whileHover={{ scale: 1.02 }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1581091014534-898013186af6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                  alt="Accompagnement technique" 
                  className="w-full h-auto object-cover"
                />
              </motion.div>
              
              {/* Badge flottant */}
              <motion.div 
                className="absolute -bottom-5 -left-5 bg-white rounded-lg shadow-lg p-4 flex items-center space-x-3"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: 0.8,
                  type: 'spring',
                  stiffness: 500,
                  damping: 25
                }}
                whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 51, 102, 0.3)' }}
              >
                <div className="bg-[#FF6600] rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Intervention</p>
                  <p className="text-lg font-bold text-[#003366]">Sous 24h</p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Solutions;
