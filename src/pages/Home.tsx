import React, { useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import FeaturedProducts from '../components/FeaturedProducts';
import Categories from '../components/Categories';
import Testimonials from '../components/Testimonials';
import Solutions from '../components/Solutions';
import SalesAnalytics from '../components/SalesAnalytics';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  // Effet pour lisser le défilement lors de la navigation par ancre
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const href = target.getAttribute('href');
      
      if (href && href.startsWith('#') && href.length > 1) {
        e.preventDefault();
        const targetId = href.substring(1);
        const element = document.getElementById(targetId);
        
        if (element) {
          window.scrollTo({
            top: element.offsetTop - 80, // Offset pour le header fixe
            behavior: 'smooth'
          });
          
          // Mettre à jour l'URL sans recharger la page
          window.history.pushState(null, '', href);
        }
      }
    };

    // Ajouter des écouteurs d'événements pour les liens d'ancrage
    document.addEventListener('click', handleAnchorClick);

    // Nettoyage à la suppression du composant
    return () => {
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section id="accueil">
          <Hero />
        </section>
        
        <section id="produits">
          <FeaturedProducts />
        </section>
        
        <section id="categories">
          <Categories />
        </section>
        
        <section id="temoignages">
          <Testimonials />
        </section>
        
        <section id="solutions">
          <Solutions />
        </section>
        
        <section id="analyses">
          <SalesAnalytics />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
