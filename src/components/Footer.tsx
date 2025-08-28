import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = [
    {
      title: "Produits",
      links: [
        { name: "Équipement hydraulique", href: "#" },
        { name: "Systèmes pneumatiques", href: "#" },
        { name: "Automatisation", href: "#" },
        { name: "Instrumentation", href: "#" },
        { name: "Filtration", href: "#" },
        { name: "Connectique", href: "#" },
      ]
    },
    {
      title: "Services",
      links: [
        { name: "Support technique", href: "#" },
        { name: "Maintenance", href: "#" },
        { name: "Formation", href: "#" },
        { name: "Projets sur mesure", href: "#" },
        { name: "Service après-vente", href: "#" },
      ]
    },
    {
      title: "Entreprise",
      links: [
        { name: "À propos de nous", href: "#" },
        { name: "Notre équipe", href: "#" },
        { name: "Nos partenaires", href: "#" },
        { name: "Carrières", href: "#" },
        { name: "Actualités", href: "#" },
      ]
    },
    {
      title: "Ressources",
      links: [
        { name: "Centre d'aide", href: "#" },
        { name: "Documentation", href: "#" },
        { name: "Téléchargements", href: "#" },
        { name: "Blog technique", href: "#" },
        { name: "FAQ", href: "#" },
      ]
    }
  ];

  return (
    <footer className="bg-[#001830] text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-gray-700">
          {/* Logo et coordonnées */}
          <div className="lg:col-span-2">
            <motion.div 
              className="flex items-center mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-10 h-10 bg-white rounded-md flex items-center justify-center mr-3">
                <span className="text-[#003366] font-bold text-xl">IB</span>
              </div>
              <span className="font-bold text-xl text-white">IndustrieB2B</span>
            </motion.div>
            
            <motion.p 
              className="text-gray-300 mb-6 max-w-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Votre partenaire en équipement industriel B2B. Solutions complètes et service expert pour optimiser votre production.
            </motion.p>
            
            <motion.div 
              className="space-y-3 mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="flex items-start">
                <svg className="w-5 h-5 text-[#00AEEF] mt-1 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <address className="text-gray-300 not-italic">
                  123 Avenue de l'Industrie<br />
                  75001 Paris, France
                </address>
              </div>
              
              <div className="flex items-center">
                <svg className="w-5 h-5 text-[#00AEEF] mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-gray-300">01 23 45 67 89</span>
              </div>
              
              <div className="flex items-center">
                <svg className="w-5 h-5 text-[#00AEEF] mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:contact@industrieb2b.fr" className="text-gray-300 hover:text-white transition-colors">contact@industrieb2b.fr</a>
              </div>
            </motion.div>
            
            <motion.div 
              className="flex items-center space-x-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <a href="#" className="p-2 bg-[#003366] rounded-full hover:bg-[#00AEEF] transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.162 5.656a8.384 8.384 0 01-2.402.658A4.196 4.196 0 0021.6 4c-.82.488-1.719.83-2.656 1.015a4.182 4.182 0 00-7.126 3.814 11.874 11.874 0 01-8.62-4.37 4.168 4.168 0 00-.566 2.103c0 1.45.738 2.731 1.86 3.481a4.168 4.168 0 01-1.894-.523v.052a4.185 4.185 0 003.355 4.101 4.211 4.211 0 01-1.89.072A4.185 4.185 0 007.97 16.65a8.394 8.394 0 01-6.191 1.732 11.83 11.83 0 006.41 1.88c7.693 0 11.9-6.373 11.9-11.9 0-.18-.005-.362-.013-.54a8.496 8.496 0 002.087-2.165z" />
                </svg>
              </a>
              <a href="#" className="p-2 bg-[#003366] rounded-full hover:bg-[#00AEEF] transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 8.245V6.5h-2a4 4 0 00-4 4v2h-2v2h2v6h2v-6h2v-2h-2v-2a2 2 0 012-2h2z" />
                </svg>
              </a>
              <a href="#" className="p-2 bg-[#003366] rounded-full hover:bg-[#00AEEF] transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19.989 11.572a7.96 7.96 0 00-1.573-4.351 9.749 9.749 0 00-.92.87 16.42 16.42 0 012.198 3.32 6.729 6.729 0 00-3.935-1.324 6.567 6.567 0 00-4.47 1.732 6.4 6.4 0 00-2.092 4.6 6.436 6.436 0 003.044 5.494 9.74 9.74 0 002.706-3.24 7.9 7.9 0 00.707-2.934c0-.82-.097-1.64-.492-2.286.84-.261 1.671-.38 2.567-.296a11.57 11.57 0 00-.69 1.932c-.049.2-.065.39-.114.591a6.5 6.5 0 005.02 4.797 6.55 6.55 0 003.325-6.566 6.603 6.603 0 00-3.281-5.35z" />
                  <path d="M3 13.5a2 2 0 102 2 2 2 0 00-2-2zm1.5 6a1.5 1.5 0 101.5-1.5 1.5 1.5 0 00-1.5 1.5zm7-15a1.5 1.5 0 101.5 1.5 1.5 1.5 0 00-1.5-1.5zm-2 3a1.5 1.5 0 101.5 1.5A1.5 1.5 0 009.5 7.5zm-7 5.5a1.5 1.5 0 10-1.5 1.5 1.5 1.5 0 001.5-1.5z" />
                </svg>
              </a>
              <a href="#" className="p-2 bg-[#003366] rounded-full hover:bg-[#00AEEF] transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="p-2 bg-[#003366] rounded-full hover:bg-[#00AEEF] transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19.989 11.572a7.96 7.96 0 00-1.573-4.351 9.749 9.749 0 00-.92.87 16.42 16.42 0 012.198 3.32 6.729 6.729 0 00-3.935-1.324 6.567 6.567 0 00-4.47 1.732 6.4 6.4 0 00-2.092 4.6 6.436 6.436 0 003.044 5.494 9.74 9.74 0 002.706-3.24 7.9 7.9 0 00.707-2.934c0-.82-.097-1.64-.492-2.286.84-.261 1.671-.38 2.567-.296a11.57 11.57 0 00-.69 1.932c-.049.2-.065.39-.114.591a6.5 6.5 0 005.02 4.797 6.55 6.55 0 003.325-6.566 6.603 6.603 0 00-3.281-5.35z" />
                </svg>
              </a>
            </motion.div>
          </div>

          {/* Liens de navigation */}
          {footerLinks.map((column, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * (index + 2) }}
            >
              <h4 className="text-white font-semibold text-lg mb-4">{column.title}</h4>
              <ul className="space-y-3">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href={link.href} 
                      className="text-gray-300 hover:text-white hover:translate-x-1 transition-all flex items-center"
                    >
                      <svg className="w-3 h-3 mr-2 text-[#00AEEF] opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center">
          <motion.p 
            className="text-gray-400 text-sm mb-4 md:mb-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            &copy; {currentYear} IndustrieB2B. Tous droits réservés.
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap gap-4 text-sm text-gray-400"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
            <span className="hidden md:block">|</span>
            <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
            <span className="hidden md:block">|</span>
            <a href="#" className="hover:text-white transition-colors">CGV</a>
            <span className="hidden md:block">|</span>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
