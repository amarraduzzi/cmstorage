import { StorageSpace } from '../types';

import heroImg from '../assets/images/hero_cold_storage_1786370840735.jpg';
import positiveImg from '../assets/images/chambre_froide_positive_1786370852590.jpg';
import negativeImg from '../assets/images/chambre_froide_negative_1786370863309.jpg';
import secImg from '../assets/images/stockage_sec_1786370876423.jpg';
import logoImg from '../assets/images/coq_magic_logo_1786371975396.jpg';

export const HERO_IMAGE = heroImg;
export const DRY_IMAGE = secImg;
export const COQ_MAGIC_LOGO = logoImg;
export const LOGO_IMG = 'https://i.ibb.co/pBGsFQV3/coqmagicstorage.webp';

export const STORAGE_SPACES: StorageSpace[] = [
  {
    id: 'positive',
    title: 'Chambre Froide Positive',
    subtitle: 'Conservation sous froid contrôlé pour denrées fraîches et préparation culinaire',
    temperature: '0°C à +4°C',
    tempCategory: 'Froid Positif',
    totalCapacity: 90,
    availableCapacity: 32,
    minCommitment: '1 mois',
    pricePerPalletMonth: 250,
    shortTermAvailable: true,
    idealUseCases: [
      'Produits frais (fruits, légumes, aromates)',
      'Viandes sous vide & volailles fraîches',
      'Produits laitiers, crèmes & fromages',
      'Boissons, jus frais & bières artisanales',
      'Préparations traiteur & demi-produits'
    ],
    specs: {
      temperaturePrecision: 'Régulation au dixième de degré (sonde PT100)',
      haccpCertified: true,
      backupGenerator: 'Groupe électrogène 100 kVA à démarrage automatique (<15s)',
      loadingDock: 'Quai nivelable avec sas d\'étanchéité thermique',
      security: 'Télésurveillance HD 24/7 + contrôle d\'accès par badge nominatif',
      accessHours: 'Accès libre 6j/7 (6h00 - 22h00) ou sur rdv 24/7',
      floorLoadCapacity: 'Dalle industrielle lissée résine époxy 3 t/m²'
    },
    description: 'Espace frigorifique haut de gamme conçu pour préserver la chaîne du froid des denrées hautement périssables. Régulation d\'hygrométrie et renouvellement d\'air optimisés pour éviter tout dessèchement des produits frais.',
    image: positiveImg
  },
  {
    id: 'negative',
    title: 'Chambre Froide Négative',
    subtitle: 'Surgélation et stockage grand froid pour réserves stratégiques et stocks de sécurité',
    temperature: '-18°C à -22°C',
    tempCategory: 'Froid Négatif',
    totalCapacity: 60,
    availableCapacity: 18,
    minCommitment: '1 mois',
    pricePerPalletMonth: 300,
    shortTermAvailable: true,
    idealUseCases: [
      'Viandes, volailles & poissons surgelés',
      'Pâtisseries, viennoiseries & pâtes crues',
      'Crèmes glacées, sorbets & desserts glacés',
      'Stocks de réserve pour haute saison & Ramadan',
      'Matières premières importées sous chaîne du froid'
    ],
    specs: {
      temperaturePrecision: 'Maintenance stricte sous -18°C avec dégivrage intelligent',
      haccpCertified: true,
      backupGenerator: 'Groupe électrogène de secours 100 kVA avec réserve carburant 72h',
      loadingDock: 'Sas thermique frigorifique isotherme à température négative',
      security: 'Alarme sonore et SMS en cas de déviation thermique (>1,5°C)',
      accessHours: 'Accès sécurisé de 6h00 à 21h00 (astrate d\'urgence disponible)',
      floorLoadCapacity: 'Sol isolé anti-gel avec résistances de sol intégrées'
    },
    description: 'Infrastructure grand froid conçue pour le stockage longue durée et la sécurisation de vos achats en gros. Permet d\'absorber les fluctuations de cours sur les viandes et poissons en achetant par gros volumes.',
    image: negativeImg
  },
  {
    id: 'sec',
    title: 'Stockage Sec & Ambiant',
    subtitle: 'Entreposage sécurisé et ventilation contrôlée pour produits secs et consommables',
    temperature: '+18°C à +22°C',
    tempCategory: 'Sec / Ambiant',
    totalCapacity: 150,
    availableCapacity: 65,
    minCommitment: '1 mois',
    pricePerPalletMonth: 150,
    shortTermAvailable: true,
    idealUseCases: [
      'Épicerie sèche, huiles, riz, semoules & farines',
      'Emballages, cartons, packaging à emporter & vaisselle',
      'Conserves, condiments, épices & sauces longue conservation',
      'Boissons tempérées, eaux, sodas & boissons gazeuses',
      'Matériel événementiel & mobilier de restauration'
    ],
    specs: {
      temperaturePrecision: 'Traitement d\'air anti-humidité avec filtration de poussière',
      haccpCertified: true,
      backupGenerator: 'Alimentation secourue pour éclairage et sécurité',
      loadingDock: 'Zone de déchargement plain-pied pour utilitaires et camions',
      security: 'Détection incendie, traitement anti-nuisibles trimestriel (PCO)',
      accessHours: 'Accès 6j/7 de 7h00 à 20h00',
      floorLoadCapacity: 'Rack à palettes lourd jusqu\'à 1 000 kg par emplacement'
    },
    description: 'Entrepôt sec sain, ventilé et hors d\'eau, répondant à toutes les exigences sanitaires pour les ingrédients secs et le matériel de restauration. Élimine l\'encombrement dans vos cuisines et réserves de restaurant.',
    image: secImg
  }
];

export const COQ_MAGIC_LOCATIONS = [
  'Coq Magic Agdal (Rabat)',
  'Coq Magic Hassan (Rabat)',
  'Coq Magic Hay Riad (Rabat)',
  'Coq Magic Salé',
  '5ème adresse — Prochainement'
];

export const VALUE_PROPOSITIONS = [
  {
    step: '01',
    title: 'Aucun investissement lourd (Zéro CapEx)',
    short: 'Conservez votre trésorerie',
    desc: 'Pas de frais de construction de chambre froide, pas de contrat de maintenance d\'urgence ni de facture d\'électricité explosive. Vous louez au mois, au volume exact de palettes dont vous avez besoin.'
  },
  {
    step: '02',
    title: 'Flexibilité maximale B2B',
    short: 'Ajustez votre volume à la hausse ou à la baisse',
    desc: 'Un pic d\'activité pendant le Ramadan, une saison estivale intense ou un grand banquet à assurer ? Augmentez votre nombre de palettes pendant un mois et réduisez ensuite sans pénalité.'
  },
  {
    step: '03',
    title: 'Rigueur & expertise restauration',
    short: 'Opéré par les équipes Coq Magic (4 restaurants à Rabat & Salé, 5ème bientôt)',
    desc: 'Nous connaissons vos contraintes professionnelles car nous les vivons chaque jour. Nos infrastructures sont surveillées 24h/24, équipées de groupes électrogènes de secours et auditées selon les exigences HACCP.'
  }
];

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Définition de votre besoin',
    desc: 'Indiquez la température souhaitée (positive, négative ou sec), le nombre de palettes (Europe 80x120 ou Iso 100x120) et la durée d\'entreposage envisagée.'
  },
  {
    step: 2,
    title: 'Devis clair sous 24h',
    desc: 'Notre responsable logistique vous transmet une offre personnalisée incluant la manutention, l\'assurance et l\'accès aux relevés de température.'
  },
  {
    step: 3,
    title: 'Visite & conformité sanitaire',
    desc: 'Venez visiter nos installations dans la Zone Industrielle de Rabat et vérifiez les rapports HACCP, le sas de quai et les protocoles de sécurité.'
  },
  {
    step: 4,
    title: 'Réception & stockage',
    desc: 'Livrez vos marchandises ou confiez-nous la réception. Vos palettes sont étiquetées, scannées et placées dans votre espace réservé.'
  }
];

export const FAQS = [
  {
    question: 'Combien coûte la location d\'un emplacement de palette par mois ?',
    answer: 'Les tarifs démarrent à 150 MAD/mois pour le stockage sec, 250 MAD/mois pour la chambre froide positive (0°C à +4°C) et 300 MAD/mois pour la chambre froide négative (-18°C). Des remises dégressives s\'appliquent dès 10 palettes et pour les engagements supérieurs à 6 mois.'
  },
  {
    question: 'Puis-je louer pour une courte durée (quelques semaines pour un événement) ?',
    answer: 'Oui ! Nous proposons des formules événementielles et courtes durées sur mesure pour les traiteurs, festivals et opérations ponctuelles à Rabat. Contactez-nous pour une cotation rapide.'
  },
  {
    question: 'Que se passe-t-il en cas de coupure d\'électricité à Rabat ?',
    answer: 'Nos installations sont protégées par un groupe électrogène industriel de 100 kVA à déclenchement automatique en moins de 15 secondes avec une autonomie carburant de 72 heures en continu. Vos denrées périssables sont en sécurité absolue.'
  },
  {
    question: 'Les locaux sont-ils conformes aux normes sanitaires ONSSA / HACCP ?',
    answer: 'Absolument. En tant que groupe de restauration exploitant 4 établissements réputés à Rabat et Salé (5ème bientôt), la sécurité sanitaire est notre priorité absolue. Nos chambres froides disposent de sols époxy lavables, de sas isothermes, de relevés de températures numériques automatisés et d\'un plan de dératisation/désinsectisation certifié.'
  },
  {
    question: 'Quels sont les horaires d\'accès pour déposer ou récupérer mes marchandises ?',
    answer: 'L\'accès standard pour vos véhicules et chauffeurs est ouvert de 6h00 à 22h00 6j/7. Pour les besoins urgents de réapprovisionnement nocturne, un accès sur rendez-vous 24/7 est disponible pour les clients sous contrat.'
  },
  {
    question: 'Où se situe exactement le dépôt Coq Magic Storage ?',
    answer: 'Notre pôle logistique est idéalement situé dans la Zone Industrielle de Rabat, à seulement 10 minutes des quartiers d\'Agdal, Hay Riad, Hassan et de l\'autoroute de contournement de Rabat. Cette localisation centrale garantit des livraisons rapides vers vos cuisines.'
  }
];
