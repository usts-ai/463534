export interface Product {
  id: number;
  name: string;
  category: string;
  subCategory?: string;
  price: number;
  image: string;
  rating: number;
  stock: number;
  description: string;
  technicalDetails?: {
    [key: string]: string | number;
  };
  minOrderQuantity: number;
  deliveryTime: string;
  discountPercentage?: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Pompe hydraulique industrielle HP-5000",
    category: "Hydraulique",
    subCategory: "Pompes",
    price: 4599.99,
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    stock: 45,
    description: "Pompe hydraulique haute pression pour applications industrielles lourdes. Conception robuste pour une utilisation continue dans des environnements exigeants.",
    technicalDetails: {
      puissance: "75 kW",
      pression: "450 bar",
      débit: "120 L/min",
      poids: "85 kg",
      dimensions: "650 x 480 x 520 mm",
    },
    minOrderQuantity: 1,
    deliveryTime: "2-3 semaines",
    discountPercentage: 5,
  },
  {
    id: 2,
    name: "Vanne de régulation pneumatique VRP-2000",
    category: "Pneumatique",
    subCategory: "Vannes",
    price: 1899.50,
    image: "https://images.unsplash.com/photo-1581093196277-9f1dc0b10d85?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    stock: 68,
    description: "Vanne de régulation pneumatique haute précision pour le contrôle de flux dans les systèmes industriels complexes.",
    technicalDetails: {
      diamètre: "DN50",
      pression: "16 bar",
      température: "-20°C à +150°C",
      matériau: "Acier inoxydable 316L",
      raccordement: "Brides PN16",
    },
    minOrderQuantity: 2,
    deliveryTime: "1-2 semaines",
  },
  {
    id: 3,
    name: "Capteur de pression numérique CPD-800",
    category: "Instrumentation",
    subCategory: "Capteurs",
    price: 789.75,
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    stock: 124,
    description: "Capteur de pression numérique haute précision avec affichage LCD et sortie 4-20mA pour une intégration facile dans vos systèmes de contrôle.",
    technicalDetails: {
      plage: "0-100 bar",
      précision: "±0.1%",
      alimentation: "24VDC",
      protection: "IP67",
      connexion: "G1/2\"",
    },
    minOrderQuantity: 5,
    deliveryTime: "3-5 jours ouvrés",
    discountPercentage: 10,
  },
  {
    id: 4,
    name: "Moteur électrique triphasé MET-750",
    category: "Électrique",
    subCategory: "Moteurs",
    price: 3250.00,
    image: "https://images.unsplash.com/photo-1559132837-9b67c1d3aa40?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    stock: 32,
    description: "Moteur électrique triphasé haute performance pour applications industrielles continues. Rendement énergétique premium IE3.",
    technicalDetails: {
      puissance: "75 kW",
      vitesse: "1500 tr/min",
      tension: "400V/690V",
      courant: "135A/78A",
      protection: "IP55",
      poids: "320 kg",
    },
    minOrderQuantity: 1,
    deliveryTime: "2-3 semaines",
  },
  {
    id: 5,
    name: "Compresseur à vis industriel CSV-3000",
    category: "Pneumatique",
    subCategory: "Compresseurs",
    price: 8950.00,
    image: "https://images.unsplash.com/photo-1581092871408-58065cb2dbc8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    stock: 15,
    description: "Compresseur à vis industriel haute efficacité pour alimentation continue en air comprimé. Idéal pour les environnements de production exigeants.",
    technicalDetails: {
      débit: "350 m³/h",
      pression: "10 bar",
      puissance: "55 kW",
      niveau_sonore: "72 dB(A)",
      poids: "550 kg",
      dimensions: "1850 x 950 x 1500 mm",
    },
    minOrderQuantity: 1,
    deliveryTime: "3-4 semaines",
    discountPercentage: 7,
  },
  {
    id: 6,
    name: "Variateur de fréquence VDF-9000",
    category: "Électrique",
    subCategory: "Variateurs",
    price: 2199.99,
    image: "https://images.unsplash.com/photo-1581092160607-cce5afd7bf9a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    stock: 47,
    description: "Variateur de fréquence industriel avec interface tactile avancée pour contrôle précis des moteurs électriques dans des applications complexes.",
    technicalDetails: {
      puissance: "22 kW",
      tension: "400V",
      courant: "45A",
      protection: "IP21",
      communication: "Modbus RTU/TCP, Profinet",
      dimensions: "450 x 280 x 250 mm",
    },
    minOrderQuantity: 1,
    deliveryTime: "1 semaine",
  }
];

export const categories = [
  { id: 1, name: "Hydraulique", count: 12 },
  { id: 2, name: "Pneumatique", count: 18 },
  { id: 3, name: "Électrique", count: 24 },
  { id: 4, name: "Instrumentation", count: 15 },
  { id: 5, name: "Automatisation", count: 9 },
  { id: 6, name: "Connectique", count: 21 },
  { id: 7, name: "Filtration", count: 8 },
  { id: 8, name: "Mesure", count: 14 },
];

export const popularSearches = [
  "Pompe hydraulique", 
  "Capteur de pression", 
  "Moteur triphasé", 
  "Vanne pneumatique",
  "Compresseur industriel", 
  "Variateur de fréquence",
  "Filtration huile hydraulique",
  "Automate programmable"
];

export const testimonials = [
  {
    id: 1,
    name: "Jean Dupont",
    company: "Industries Mécaniques du Nord",
    role: "Responsable Maintenance",
    comment: "Nous utilisons cette plateforme depuis plus d'un an pour nos commandes de pièces hydrauliques. Le processus est simple et les livraisons toujours dans les délais.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80",
  },
  {
    id: 2,
    name: "Marie Leroy",
    company: "Techni-Fluides",
    role: "Directrice Achats",
    comment: "La qualité des produits et le support technique sont exceptionnels. Avoir accès aux fiches techniques détaillées nous aide énormément dans nos décisions d'achat.",
    rating: 4.5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80",
  },
  {
    id: 3,
    name: "Philippe Martin",
    company: "Automatismes de l'Est",
    role: "Ingénieur Systèmes",
    comment: "L'interface est intuitive et nous permet de retrouver rapidement les composants spécifiques dont nous avons besoin. La livraison express a sauvé plusieurs de nos projets urgents.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80",
  }
];

export const statsData = [
  { name: "Produits disponibles", value: "1,500+" },
  { name: "Clients professionnels", value: "850+" },
  { name: "Taux de satisfaction", value: "98%" },
  { name: "Délai de livraison moyen", value: "4 jours" },
];

export const salesData = [
  { mois: "Jan", ventes: 120000 },
  { mois: "Fév", ventes: 135000 },
  { mois: "Mar", ventes: 142000 },
  { mois: "Avr", ventes: 158000 },
  { mois: "Mai", ventes: 175000 },
  { mois: "Juin", ventes: 192000 },
  { mois: "Juil", ventes: 188000 },
  { mois: "Août", ventes: 165000 },
  { mois: "Sept", ventes: 178000 },
  { mois: "Oct", ventes: 185000 },
  { mois: "Nov", ventes: 198000 },
  { mois: "Déc", ventes: 210000 },
];
