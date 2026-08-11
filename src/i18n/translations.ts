export type Language = 'fr' | 'en' | 'ar';

export interface Translations {
  nav: {
    spaces: string;
    whyUs: string;
    pricing: string;
    howItWorks: string;
    contact: string;
    whatsapp: string;
    quoteBtn: string;
    compactQuoteBtn: string;
    groupSubtitle: string;
  };
  hero: {
    badgeTrust: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustBullet1: string;
    trustBullet2: string;
    capacityLabel: string;
    capacityValue: string;
    palletsTotal: string;
    palletsFreeBadge: string;
    freePallets: string;
    accessHours: string;
    tempRangeLabel: string;
    tempRangeValue: string;
    minCommitmentLabel: string;
    minCommitmentValue: string;
    scrollCue: string;
  };
  spaces: {
    title: string;
    subtitle: string;
    tabAll: string;
    tabPositive: string;
    tabNegative: string;
    tabSec: string;
    startingFrom: string;
    perPalletMonth: string;
    degressif: string;
    recommendedFor: string;
    availableCapacityLabel: string;
    pallets: string;
    standardsSanitary: string;
    minDuration: string;
    minMonthValue: string;
    techSheetBtn: string;
    reserveBtn: string;
    modalTitle: string;
    modalSpecs: string;
    modalTemp: string;
    modalAvailable: string;
    modalMin: string;
    modalBasePrice: string;
    modalClose: string;
    modalReserve: string;
    modalAcceptedGoods: string;
  };
  whyUs: {
    title: string;
    subtitle: string;
    reason1Title: string;
    reason1Desc: string;
    reason1Badge: string;
    reason2Title: string;
    reason2Desc: string;
    reason2Badge: string;
    reason3Title: string;
    reason3Desc: string;
    reason3Badge1: string;
    reason3Badge2: string;
    groupCredibility: string;
    restaurantLocationsLabel: string;
    addressesList: string[];
    upcomingAddress: string;
  };
  pricing: {
    title: string;
    subtitle: string;
    positiveTitle: string;
    positiveDesc: string;
    positivePrice: string;
    negativeTitle: string;
    negativeDesc: string;
    negativePrice: string;
    recommendedTag: string;
    secTitle: string;
    secDesc: string;
    secPrice: string;
    selectBtn: string;
    priceNote: string;
  };
  howItWorks: {
    title: string;
    subtitle: string;
    stepLabel: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
  };
  location: {
    badge: string;
    title: string;
    desc: string;
    hayRiad: string;
    agdal: string;
    hassan: string;
    heavyTruckAccess: string;
    visitByAppointment: string;
    addressCardHeader: string;
    addressZone: string;
    addressStreet: string;
    addressCity: string;
    receivingHoursLabel: string;
    receivingHoursValue: string;
    clientAccessLabel: string;
    clientAccessValue: string;
    visitRdvLabel: string;
    visitRdvValue: string;
    openMaps: string;
  };
  contact: {
    title: string;
    subtitle: string;
    whatsappTitle: string;
    phoneTitle: string;
    emailTitle: string;
    addressTitle: string;
    formTitle: string;
    formSub: string;
    restaurantNameLabel: string;
    restaurantNamePlaceholder: string;
    contactNameLabel: string;
    contactNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    spaceTypeLabel: string;
    palletCountLabel: string;
    durationLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendBtn: string;
    sendWhatsappBtn: string;
    submittedTitle: string;
    submittedDesc: string;
    submittedModify: string;
    addressHeader: string;
    addressText: string;
    driveTimesHeader: string;
    driveHayRiad: string;
    driveAgdal: string;
    driveHassan: string;
    driveSale: string;
    orSeparator: string;
    summaryTitle: string;
    readyToSend: string;
    incompleteNotice: string;
    openMapsBtn: string;
    waGreeting: string;
    waEstablishment: string;
    waContact: string;
    waType: string;
    waPallets: string;
    waDuration: string;
    waPhone: string;
    waNotSpecified: string;
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    q1: string;
    a1: string;
    q2: string;
    a2: string;
    q3: string;
    a3: string;
    q4: string;
    a4: string;
    q5: string;
    a5: string;
    q6: string;
    a6: string;
  };
  footer: {
    desc: string;
    groupOfficial: string;
    groupAddressesHeader: string;
    contactHeader: string;
    copyright: string;
    rights: string;
    privacyNotice: string;
  };
}

export const translations: Record<Language, Translations> = {
  fr: {
    nav: {
      spaces: "Nos espaces",
      whyUs: "Pourquoi nous",
      pricing: "Tarifs & Devis",
      howItWorks: "Comment ça marche",
      contact: "Contact",
      whatsapp: "WhatsApp Direct",
      quoteBtn: "Demander un devis",
      compactQuoteBtn: "Devis",
      groupSubtitle: "Groupe Coq Magic (4 restos Rabat & Salé)",
    },
    hero: {
      badgeTrust: "Pôle Logistique Groupe Coq Magic Rabat • Normes HACCP & Surveillance 24/7",
      titleLine1: "Stockez au froid.",
      titleLine2: "Vendez au chaud.",
      subtitle: "La solution de stockage frigorifique et sec B2B sur-mesure pour restaurateurs, traiteurs et professionnels de l'alimentation à Rabat, adossée au groupe Coq Magic.",
      ctaPrimary: "Demander un devis",
      ctaSecondary: "Voir les espaces disponibles",
      trustBullet1: "Exploité par l'équipe aux commandes de 4 restaurants à Rabat & Salé (5ème bientôt)",
      trustBullet2: "Groupe électrogène 100 kVA secouru & 300 palettes de capacité",
      capacityLabel: "CAPACITÉ TOTALE DU SITE",
      capacityValue: "300 PALETTES",
      palletsTotal: "300 Palettes",
      palletsFreeBadge: "115 libres",
      freePallets: "115 Palettes libres immédiatement",
      accessHours: "Accès 6j/7 + 24/7 sur rdv",
      tempRangeLabel: "Plage Thermique",
      tempRangeValue: "-18°C à +22°C",
      minCommitmentLabel: "Engagement Flexible",
      minCommitmentValue: "Dès 1 mois de location",
      scrollCue: "Défiler",
    },
    spaces: {
      title: "Nos Espaces de Stockage",
      subtitle: "Trois typologies d'emplacements adaptées à chaque catégorie de produits alimentaires ou consommables.",
      tabAll: "Tous les espaces",
      tabPositive: "Froid positif (0°C/+4°C)",
      tabNegative: "Froid négatif (-18°C)",
      tabSec: "Stockage sec",
      startingFrom: "À partir de",
      perPalletMonth: "MAD / palette / mois",
      degressif: "Dégressif dès 10p.",
      recommendedFor: "Utilisation recommandée :",
      availableCapacityLabel: "Capacité disponible :",
      pallets: "palettes",
      standardsSanitary: "Normes & Sanitaire :",
      minDuration: "Durée minimale :",
      minMonthValue: "Dès 1 mois",
      techSheetBtn: "Fiche technique",
      reserveBtn: "Réserver cet espace",
      modalTitle: "Fiche Technique Équipement",
      modalSpecs: "Spécifications Équipements & Sécurité",
      modalTemp: "Température",
      modalAvailable: "Capacité Libre",
      modalMin: "Engagement Min",
      modalBasePrice: "Tarif de base",
      modalClose: "Fermer la fiche",
      modalReserve: "Réserver cet espace maintenant",
      modalAcceptedGoods: "Catégories de marchandises acceptées",
    },
    whyUs: {
      title: "Pourquoi Choisir Coq Magic Storage ?",
      subtitle: "Conçu par des restaurateurs pour des professionnels de la restauration. Libérez l'espace utile de votre cuisine et réduisez vos coûts d'infrastructure.",
      reason1Title: "Aucun investissement lourd (Zéro CapEx)",
      reason1Desc: "Conservez votre trésorerie. Pas de frais de construction ni de facture d'électricité explosive. Louez au volume exact de palettes.",
      reason1Badge: "0 MAD CAPEX",
      reason2Title: "Flexibilité maximale B2B",
      reason2Desc: "Ajustez vos volumes selon les pics de saisonnalité. Augmentez ou réduisez votre nombre de palettes sans engagement ni pénalité.",
      reason2Badge: "RAMADAN / ÉTÉ / FÊTES",
      reason3Title: "Rigueur & expertise restauration",
      reason3Desc: "Infrastructures certifiées surveillées 24h/24, alimentées par secours électrique et auditées aux normes sanitaires strictes.",
      reason3Badge1: "HACCP AUDITÉ",
      reason3Badge2: "GROUPE 100 kVA",
      groupCredibility: "Coq Magic Storage s'appuie sur la rigueur opérationnelle du groupe Coq Magic, exploitant 4 établissements réputés à Rabat et Salé, et un 5ème en préparation :",
      restaurantLocationsLabel: "Les adresses du groupe :",
      addressesList: ["Agdal", "Hassan", "Hay Riad", "Salé"],
      upcomingAddress: "5ème adresse — bientôt",
    },
    pricing: {
      title: "Tarifs Transparents B2B",
      subtitle: "Pas de frais cachés. Tarification claire selon le volume de palettes et la température consigne.",
      positiveTitle: "Chambre Froide Positive",
      positiveDesc: "Idéal pour viandes sous vide, légumes frais, produits laitiers & boissons.",
      positivePrice: "250",
      negativeTitle: "Chambre Froide Négative",
      negativeDesc: "Surgelés, poissons, glaces et stocks de sécurité stratégiques.",
      negativePrice: "300",
      recommendedTag: "Recommandé Grand Froid",
      secTitle: "Stockage Sec & Ambiant",
      secDesc: "Épicerie sèche, emballages, conserves, huiles et matériel.",
      secPrice: "150",
      selectBtn: "Sélectionner & Demander un Devis",
      priceNote: "* Les tarifs affichés sont hors taxes. Remises dégressives appliquées pour les engagements longs et volumes supérieurs à 10 palettes.",
    },
    howItWorks: {
      title: "Comment Ça Marche ?",
      subtitle: "En 4 étapes simples, sécurisez vos stocks alimentaires et optimisez la logistique de votre cuisine.",
      stepLabel: "Étape",
      step1Title: "Définition de votre besoin",
      step1Desc: "Choisissez la température (positive, négative ou sec), le nombre de palettes et la durée d'entreposage.",
      step2Title: "Devis clair sous 24h",
      step2Desc: "Notre responsable logistique vous transmet une offre personnalisée transparente.",
      step3Title: "Visite & conformité sanitaire",
      step3Desc: "Visitez nos installations dans la Zone Industrielle de Rabat et contrôlez le sas de quai et les rapports HACCP.",
      step4Title: "Réception & stockage",
      step4Desc: "Vos palettes sont réceptionnées, étiquetées, scannées et stockées en toute sécurité.",
    },
    location: {
      badge: "Emplacement Stratégique à Rabat",
      title: "Au Cœur de la Logistique Alimentaire de la Capitale",
      desc: "Implanté dans la Zone Industrielle de Rabat, notre pôle de stockage bénéficie d'une jonction directe avec la Rocade Urbaine et l'Autoroute A1, permettant des temps de trajet optimisés vers l'ensemble des quartiers commerçants et zones de restauration.",
      hayRiad: "Vers Hay Riad : ~ 8 min",
      agdal: "Vers Agdal : ~ 12 min",
      hassan: "Vers Hassan / Centre : ~ 14 min",
      heavyTruckAccess: "Accès Poids Lourds & Semi-remorques",
      visitByAppointment: "Visite sur Rendez-vous 6j/7",
      addressCardHeader: "Adresse Pôle Stockage Coq Magic",
      addressZone: "Zone Industrielle de Rabat",
      addressStreet: "Avenue Al Majd, Lot n° 42",
      addressCity: "Rabat 10000, Maroc",
      receivingHoursLabel: "Horaires Réception :",
      receivingHoursValue: "06h00 - 22h00",
      clientAccessLabel: "Accès Réserve Client :",
      clientAccessValue: "Badge & Badgeur 24/7",
      visitRdvLabel: "Prise de RDV Visite :",
      visitRdvValue: "WhatsApp / Tél",
      openMaps: "Ouvrir dans Google Maps",
    },
    contact: {
      title: "Demander un Devis de Stockage",
      subtitle: "Notre équipe logistique vous répond en moins de 24h. Visites de nos locaux sur rendez-vous.",
      whatsappTitle: "Contact WhatsApp Direct",
      phoneTitle: "Téléphone Dépôt",
      emailTitle: "Adresse Email Devis",
      addressTitle: "Adresse & Visites",
      formTitle: "Formulaire de Devis Express",
      formSub: "Complétez vos coordonnées pour recevoir notre meilleure offre tarifaire.",
      restaurantNameLabel: "Nom de votre Établissement / Restaurant *",
      restaurantNamePlaceholder: "Ex: Le Jardin Gourmand Rabat",
      contactNameLabel: "Nom & Prénom du Responsable *",
      contactNamePlaceholder: "Ex: M. Karim Benjelloun",
      phoneLabel: "Téléphone / WhatsApp *",
      phonePlaceholder: "Ex: 06 61 XX XX XX",
      emailLabel: "Adresse Email",
      emailPlaceholder: "Ex: contact@restaurant.ma",
      spaceTypeLabel: "Type d'Espace *",
      palletCountLabel: "Volume Estimé (Palettes)",
      durationLabel: "Durée (Mois)",
      messageLabel: "Précisions ou type de denrées",
      messagePlaceholder: "Précisez vos besoins (type de denrées, date souhaitée, manutention...)",
      sendBtn: "Envoyer la demande",
      sendWhatsappBtn: "Envoyer via WhatsApp",
      submittedTitle: "Demande de Devis Transmise !",
      submittedDesc: "Merci ! Notre équipe étudie votre demande et vous répondra sous 24h.",
      submittedModify: "Modifier la demande",
      addressHeader: "Accès & Emplacement Stratégique Rabat",
      addressText: "Zone Industrielle de Rabat, Lot n° 42, Avenue Al Majd, Rabat 10000",
      driveTimesHeader: "Temps d'accès depuis les quartiers principaux :",
      driveHayRiad: "Hay Riad : ~ 8 min",
      driveAgdal: "Agdal : ~ 12 min",
      driveHassan: "Hassan / Centre : ~ 14 min",
      driveSale: "Salé / Technopolis : ~ 15 min",
      orSeparator: "ou",
      summaryTitle: "Récapitulatif de la configuration",
      readyToSend: "Prêt à envoyer",
      incompleteNotice: "Complétez les champs obligatoires (*)",
      openMapsBtn: "Ouvrir dans Google Maps",
      waGreeting: "Bonjour Coq Magic Storage,",
      waEstablishment: "Établissement",
      waContact: "Contact",
      waType: "Type",
      waPallets: "Palettes",
      waDuration: "Durée",
      waPhone: "Téléphone",
      waNotSpecified: "Non précisé",
    },
    faq: {
      badge: "Questions Fréquentes",
      title: "Foire Aux Questions B2B",
      subtitle: "Retrouvez l'essentiel sur nos tarifs, normes sanitaires et formules de location.",
      q1: "Combien coûte la location d'un emplacement de palette par mois ?",
      a1: "Les tarifs démarrent à 150 MAD/mois pour le stockage sec, 250 MAD/mois pour la chambre froide positive (0°C à +4°C) et 300 MAD/mois pour la chambre froide négative (-18°C). Des remises dégressives s'appliquent dès 10 palettes et pour les engagements supérieurs à 6 mois.",
      q2: "Les locaux sont-ils conformes aux normes sanitaires ONSSA / HACCP ?",
      a2: "Absolument. En tant que groupe de restauration exploitant 4 établissements réputés à Rabat et Salé (5ème bientôt), nos installations disposent de sols époxy lavables, de sas isothermes, de relevés de températures numériques automatisés et d'un plan de dératisation/désinsectisation certifié.",
      q3: "Puis-je louer pour une courte durée (quelques semaines ou événements) ?",
      a3: "Oui ! Nous proposons des formules événementielles et courtes durées sur mesure pour les traiteurs, festivals et opérations ponctuelles (ex: Ramadan) à Rabat.",
      q4: "Que se passe-t-il en cas de coupure d'électricité à Rabat ?",
      a4: "Nos installations sont protégées par un groupe électrogène industriel de 100 kVA à déclenchement automatique en moins de 15 secondes avec une autonomie carburant de 72 heures en continu.",
      q5: "Quels sont les horaires d'accès pour déposer ou récupérer mes marchandises ?",
      a5: "L'accès standard pour vos véhicules et chauffeurs est ouvert de 6h00 à 22h00 6j/7. Pour les besoins urgents de réapprovisionnement nocturne, un accès sur rendez-vous 24/7 est disponible.",
      q6: "Où se situe exactement le dépôt Coq Magic Storage ?",
      a6: "Notre pôle logistique est situé dans la Zone Industrielle de Rabat, à seulement 10 minutes d'Agdal et Hay Riad, offrant un accès direct aux grands axes.",
    },
    footer: {
      desc: "Location de stockage frigorifique (positif/négatif) et sec réservé aux professionnels de la restauration et de l'alimentaire à Rabat.",
      groupOfficial: "Une activité du Groupe Coq Magic",
      groupAddressesHeader: "Cuisines du Groupe (Rabat & Salé)",
      contactHeader: "Contact Pôle Logistique",
      copyright: "Coq Magic Storage. Tous droits réservés.",
      rights: "Pôle Logistique Groupe Coq Magic Rabat.",
      privacyNotice: "Confidentialité B2B garantie.",
    },
  },
  en: {
    nav: {
      spaces: "Storage Spaces",
      whyUs: "Why Us",
      pricing: "Pricing & Quote",
      howItWorks: "How It Works",
      contact: "Contact",
      whatsapp: "WhatsApp Direct",
      quoteBtn: "Request a Quote",
      compactQuoteBtn: "Quote",
      groupSubtitle: "Coq Magic Group (4 restaurants Rabat & Salé)",
    },
    hero: {
      badgeTrust: "Coq Magic Group Logistics Hub Rabat • HACCP Certified & 24/7 Security",
      titleLine1: "Cold storage.",
      titleLine2: "Hot business.",
      subtitle: "Tailored B2B cold and dry storage solution for restaurant owners, caterers, and food professionals in Rabat, backed by the Coq Magic group.",
      ctaPrimary: "Request a quote",
      ctaSecondary: "View available spaces",
      trustBullet1: "Operated by the team managing 4 active restaurants in Rabat & Salé (5th soon)",
      trustBullet2: "100 kVA backup generator & 300 pallet total site capacity",
      capacityLabel: "TOTAL SITE CAPACITY",
      capacityValue: "300 PALLETS",
      palletsTotal: "300 Pallets",
      palletsFreeBadge: "115 free",
      freePallets: "115 Pallets available immediately",
      accessHours: "6 days/week access + 24/7 on appointment",
      tempRangeLabel: "Temperature Range",
      tempRangeValue: "-18°C to +22°C",
      minCommitmentLabel: "Flexible Commitment",
      minCommitmentValue: "From 1 month rental",
      scrollCue: "Scroll",
    },
    spaces: {
      title: "Our Storage Spaces",
      subtitle: "Three dedicated storage categories adapted to every type of food product and supply inventory.",
      tabAll: "All spaces",
      tabPositive: "Chilled storage (0°C/+4°C)",
      tabNegative: "Frozen storage (-18°C)",
      tabSec: "Dry storage",
      startingFrom: "Starting from",
      perPalletMonth: "MAD / pallet / month",
      degressif: "Volume discounts for 10+ p.",
      recommendedFor: "Recommended usage:",
      availableCapacityLabel: "Available capacity:",
      pallets: "pallets",
      standardsSanitary: "Standards & Hygiene:",
      minDuration: "Minimum duration:",
      minMonthValue: "From 1 month",
      techSheetBtn: "Technical sheet",
      reserveBtn: "Reserve space",
      modalTitle: "Equipment Technical Sheet",
      modalSpecs: "Equipment & Security Specifications",
      modalTemp: "Temperature",
      modalAvailable: "Available Capacity",
      modalMin: "Min Commitment",
      modalBasePrice: "Base Price",
      modalClose: "Close sheet",
      modalReserve: "Reserve this space now",
      modalAcceptedGoods: "Accepted product categories",
    },
    whyUs: {
      title: "Why Choose Coq Magic Storage?",
      subtitle: "Built by restaurateurs for restaurateurs. Free up valuable kitchen space and reduce infrastructure expenses.",
      reason1Title: "No heavy investment (Zero CapEx)",
      reason1Desc: "Preserve your cash flow. No cold room construction costs or soaring power bills. Rent the exact pallet volume you need.",
      reason1Badge: "0 MAD CAPEX",
      reason2Title: "Maximum B2B flexibility",
      reason2Desc: "Adjust your volume according to seasonality. Scale up pallet counts for peak months and downsize without penalty.",
      reason2Badge: "RAMADAN / SUMMER / EVENTS",
      reason3Title: "Hospitality standards & rigor",
      reason3Desc: "24/7 monitored facility equipped with 100 kVA backup power generators and HACCP compliant operations managed by Coq Magic.",
      reason3Badge1: "HACCP AUDITED",
      reason3Badge2: "100 kVA GENERATOR",
      groupCredibility: "Coq Magic Storage builds on the operational excellence of Coq Magic Group, operating 4 renowned restaurants in Rabat and Salé, with a 5th coming soon:",
      restaurantLocationsLabel: "Group restaurant locations:",
      addressesList: ["Agdal", "Hassan", "Hay Riad", "Salé"],
      upcomingAddress: "5th location — coming soon",
    },
    pricing: {
      title: "Transparent B2B Pricing",
      subtitle: "No hidden fees. Straightforward pricing based on pallet volume and temperature requirements.",
      positiveTitle: "Chilled Cold Room",
      positiveDesc: "Ideal for vacuum-packed meats, fresh produce, dairy products & beverages.",
      positivePrice: "250",
      negativeTitle: "Frozen Cold Room",
      negativeDesc: "Frozen meats, seafood, ice cream, and strategic reserve stock.",
      negativePrice: "300",
      recommendedTag: "Recommended Deep Freeze",
      secTitle: "Dry & Ambient Storage",
      secDesc: "Dry groceries, packaging boxes, canned goods, oils, and equipment.",
      secPrice: "150",
      selectBtn: "Select & Request Quote",
      priceNote: "* Displayed prices exclude tax. Volume discounts apply for long-term commitments and orders over 10 pallets.",
    },
    howItWorks: {
      title: "How It Works",
      subtitle: "In 4 easy steps, secure your food stock and streamline your restaurant supply logistics.",
      stepLabel: "Step",
      step1Title: "Define your requirements",
      step1Desc: "Specify temperature range (chilled, frozen, or dry), pallet count, and rental duration.",
      step2Title: "Clear quote within 24h",
      step2Desc: "Our logistics manager provides a clear, tailored proposal.",
      step3Title: "Facility visit & compliance check",
      step3Desc: "Tour our facility in Rabat Industrial Zone and review our loading dock and HACCP reports.",
      step4Title: "Receiving & storage",
      step4Desc: "Your pallets are received, labeled, scanned, and stored in your dedicated space.",
    },
    location: {
      badge: "Strategic Location in Rabat",
      title: "At the Heart of Capital's Food Logistics",
      desc: "Located in Rabat Industrial Zone, our logistics hub connects directly with the Urban Bypass and A1 Highway, optimizing drive times to all dining and commercial districts.",
      hayRiad: "To Hay Riad: ~ 8 min",
      agdal: "To Agdal: ~ 12 min",
      hassan: "To Hassan / City Center: ~ 14 min",
      heavyTruckAccess: "Heavy Truck & Semi-trailer Access",
      visitByAppointment: "Visits by Appointment 6 days/week",
      addressCardHeader: "Coq Magic Storage Facility Address",
      addressZone: "Rabat Industrial Zone",
      addressStreet: "Avenue Al Majd, Lot 42",
      addressCity: "Rabat 10000, Morocco",
      receivingHoursLabel: "Receiving Hours:",
      receivingHoursValue: "6:00 AM - 10:00 PM",
      clientAccessLabel: "Client Access:",
      clientAccessValue: "24/7 Keycard Access",
      visitRdvLabel: "Visit Appointment:",
      visitRdvValue: "WhatsApp / Phone",
      openMaps: "Open in Google Maps",
    },
    contact: {
      title: "Request a Storage Quote",
      subtitle: "Our logistics team responds within 24 hours. Facility visits available by appointment.",
      whatsappTitle: "Direct WhatsApp Contact",
      phoneTitle: "Depot Phone",
      emailTitle: "Quote Email Address",
      addressTitle: "Address & Facility Visits",
      formTitle: "Express Quote Form",
      formSub: "Fill in your details to receive our best pricing proposal.",
      restaurantNameLabel: "Business / Restaurant Name *",
      restaurantNamePlaceholder: "Ex: Le Jardin Gourmand Rabat",
      contactNameLabel: "Manager Full Name *",
      contactNamePlaceholder: "Ex: Mr. Karim Benjelloun",
      phoneLabel: "Phone / WhatsApp *",
      phonePlaceholder: "Ex: 06 61 XX XX XX",
      emailLabel: "Email Address",
      emailPlaceholder: "Ex: contact@restaurant.ma",
      spaceTypeLabel: "Storage Type *",
      palletCountLabel: "Estimated Volume (Pallets)",
      durationLabel: "Duration (Months)",
      messageLabel: "Details or cargo type",
      messagePlaceholder: "Specify your requirements (product type, start date, handling needs...)",
      sendBtn: "Send request",
      sendWhatsappBtn: "Send via WhatsApp",
      submittedTitle: "Quote Request Sent!",
      submittedDesc: "Thank you! Our logistics team will review your request and reply within 24 hours.",
      submittedModify: "Modify request",
      addressHeader: "Strategic Rabat Location & Access",
      addressText: "Rabat Industrial Zone, Lot 42, Avenue Al Majd, Rabat 10000",
      driveTimesHeader: "Drive times from key districts:",
      driveHayRiad: "Hay Riad: ~ 8 min",
      driveAgdal: "Agdal: ~ 12 min",
      driveHassan: "Hassan / City Center: ~ 14 min",
      driveSale: "Salé / Technopolis: ~ 15 min",
      orSeparator: "or",
      summaryTitle: "Configuration Summary",
      readyToSend: "Ready to send",
      incompleteNotice: "Complete required fields (*)",
      openMapsBtn: "Open in Google Maps",
      waGreeting: "Hello Coq Magic Storage,",
      waEstablishment: "Business",
      waContact: "Contact",
      waType: "Type",
      waPallets: "Pallets",
      waDuration: "Duration",
      waPhone: "Phone",
      waNotSpecified: "Not specified",
    },
    faq: {
      badge: "Frequently Asked Questions",
      title: "B2B Frequently Asked Questions",
      subtitle: "Everything you need to know about pricing, hygiene standards, and rental terms.",
      q1: "How much does pallet storage cost per month?",
      a1: "Prices start at 150 MAD/month for dry storage, 250 MAD/month for chilled storage (0°C to +4°C), and 300 MAD/month for frozen storage (-18°C). Volume discounts apply for 10+ pallets and commitments over 6 months.",
      q2: "Are the facilities compliant with ONSSA / HACCP food safety standards?",
      a2: "Absolutely. As a hospitality group running 4 active restaurants in Rabat and Salé (with a 5th coming soon), our facilities feature washable epoxy floors, thermal airlocks, automated digital temperature logging, and certified pest control.",
      q3: "Can I rent for short periods or special events?",
      a3: "Yes! We offer tailored short-term and event packages for caterers, festivals, and seasonal peak periods (e.g. Ramadan) in Rabat.",
      q4: "What happens during power outages in Rabat?",
      a4: "Our facility is fully backed up by a 100 kVA automatic industrial generator that kicks in under 15 seconds with 72-hour fuel autonomy.",
      q5: "What are the receiving and access hours?",
      a5: "Standard receiving for vehicles and drivers is open 6:00 AM to 10:00 PM, 6 days a week. Emergency 24/7 keycard access is available for contract clients.",
      q6: "Where is Coq Magic Storage located?",
      a6: "Our logistics hub is located in the Rabat Industrial Zone, just 10 minutes from Agdal and Hay Riad, providing fast access to major routes.",
    },
    footer: {
      desc: "Refrigerated (chilled/frozen) and dry storage rental service for restaurant and food service professionals in Rabat.",
      groupOfficial: "A Coq Magic Group business",
      groupAddressesHeader: "Group Restaurants (Rabat & Salé)",
      contactHeader: "Logistics Hub Contact",
      copyright: "Coq Magic Storage. All rights reserved.",
      rights: "Coq Magic Group Logistics Division Rabat.",
      privacyNotice: "B2B Confidentiality Guaranteed.",
    },
  },
  ar: {
    nav: {
      spaces: "مساحات التخزين",
      whyUs: "لماذا نحن",
      pricing: "الأسعار والتخفيضات",
      howItWorks: "كيف يعمل",
      contact: "تواصل معنا",
      whatsapp: "واتساب مباشر",
      quoteBtn: "طلب عرض سعر",
      compactQuoteBtn: "عرض سعر",
      groupSubtitle: "مجموعة كوك ماجيك (4 مطاعم بالرباط وسلا)",
    },
    hero: {
      badgeTrust: "المركز اللوجستي لمجموعة كوك ماجيك بالرباط • معايير HACCP وحراسة 24/7",
      titleLine1: "تخزين بارد.",
      titleLine2: "أعمال مزدهرة.",
      subtitle: "حل التخزين التبريدي والجاف المخصص للشركات والمطاعم والممونيين بالرباط، مدعوم من مجموعة كوك ماجيك.",
      ctaPrimary: "طلب عرض سعر",
      ctaSecondary: "عرض المساحات المتاحة",
      trustBullet1: "يُدار من طرف الفريق المسؤول عن 4 مطاعم نشطة بالرباط وسلا (الخامس قريباً)",
      trustBullet2: "مولد كهربائي احتياطي 100 kVA وسعة إجمالية 300 منصة (Palettes)",
      capacityLabel: "السعة الإجمالية للموقع",
      capacityValue: "300 منصة (Palettes)",
      palletsTotal: "300 منصة",
      palletsFreeBadge: "115 شاغرة",
      freePallets: "115 منصة متاحة فوراً",
      accessHours: "دخول 6 أيام/أسبوع + 24/7 بموعد",
      tempRangeLabel: "نطاق الحرارة",
      tempRangeValue: "-18°C إلى +22°C",
      minCommitmentLabel: "التزام مرن",
      minCommitmentValue: "ابتداءً من شهر واحد",
      scrollCue: "التمرير",
    },
    spaces: {
      title: "مساحات التخزين لدينا",
      subtitle: "ثلاث فئات تخزين متخصصة ومناسبة لكل أنواع المواد الغذائية والمخزون.",
      tabAll: "جميع المساحات",
      tabPositive: "تبريد إيجابي (0°C/+4°C)",
      tabNegative: "تجميد سلبي (-18°C)",
      tabSec: "تخزين جاف",
      startingFrom: "ابتداءً من",
      perPalletMonth: "درهم / منصة / شهر",
      degressif: "تخفيض بدءاً من 10 منصات",
      recommendedFor: "الاستخدام الموصى به:",
      availableCapacityLabel: "السعة المتاحة:",
      pallets: "منصات",
      standardsSanitary: "المعايير والتطهير:",
      minDuration: "المدة الأدنى:",
      minMonthValue: "ابتداءً من شهر",
      techSheetBtn: "البطاقة التقنية",
      reserveBtn: "حجز المساحة",
      modalTitle: "البطاقة التقنية للتجهيزات",
      modalSpecs: "مواصفات التجهيزات والأمان",
      modalTemp: "درجة الحرارة",
      modalAvailable: "السعة المتاحة",
      modalMin: "أدنى فترة التزام",
      modalBasePrice: "السعر الأساسي",
      modalClose: "إغلاق البطاقة",
      modalReserve: "احجز هذه المساحة الآن",
      modalAcceptedGoods: "فئات البضائع المقبولة",
    },
    whyUs: {
      title: "لماذا تختار كوك ماجيك ستوراج؟",
      subtitle: "صُمم من طرف أصحاب مطاعم لخدمة المهنيين. حرر المساحة لمطبخك وخفض تكاليف الاستثمار.",
      reason1Title: "بدون استثمار ضخم (Zero CapEx)",
      reason1Desc: "حافظ على سيولتك المالية. لا مصاريف لبناء غرف تبريد ولا فواتير كهرباء مرتفعة. اكتفِ باستئجار العدد المحدد من المنصات.",
      reason1Badge: "0 درهم استثمار",
      reason2Title: "مرونة كاملة للشركات",
      reason2Desc: "عدّل حجم تخزينك حسب ذروة المواسم. زد عدد المنصات خلال أشهر الذروة وخفضها بعد ذلك دون أي غرامة.",
      reason2Badge: "رمضان / الصيف / الأعياد",
      reason3Title: "دقة وخبرة مجال المطاعم",
      reason3Desc: "بنية تحتية مراقبة على مدار 24 ساعة، مجهزة بمولدات كهرباء بقدرة 100 kVA ومطابقة لمعايير السلامة الصحية.",
      reason3Badge1: "معتمد HACCP",
      reason3Badge2: "مولد 100 kVA",
      groupCredibility: "يعتمد كوك ماجيك ستوراج على الخبرة التشغيلية لمجموعة كوك ماجيك التي تسير 4 مطاعم معروفة بالرباط وسلا، وخامس قيد التحضير:",
      restaurantLocationsLabel: "عناوين مطاعم المجموعة:",
      addressesList: ["أقدال", "حسان", "حي الرياض", "سلا"],
      upcomingAddress: "الموقع 5 — قريباً",
    },
    pricing: {
      title: "أسعار واضحة ومباشرة",
      subtitle: "بدون مصاريف خفية. تسعير شفاف حسب عدد المنصات ودرجة الحرارة المطلوبة.",
      positiveTitle: "غرفة تبريد إيجابية",
      positiveDesc: "مثالية للحوم المفرغة من الهواء، الخضروات الطازجة، مشتقات الحليب والمشروبات.",
      positivePrice: "250",
      negativeTitle: "غرفة تبريد سلبية (تجميد)",
      negativeDesc: "اللحوم والأسماك المجمدة، المثلجات ومخزون الأمان الاستراتيجي.",
      negativePrice: "300",
      recommendedTag: "موصى به للتجميد الشديد",
      secTitle: "تخزين جاف وعادي",
      secDesc: "المواد الغذائية الجافة، التغليف، المعلبات، الزيوت والمعدات.",
      secPrice: "150",
      selectBtn: "اختيار وطلب عرض سعر",
      priceNote: "* الأسعار الموضحة دون احتساب الرسوم. تطبق تخفيضات تنازلية للالتزامات طويلة الأمد والأحجام التي تتجاوز 10 منصات.",
    },
    howItWorks: {
      title: "كيف يعمل؟",
      subtitle: "في 4 خطوات بسيطة، أمن مخزونك الغذائي وسهل لوجستيات مطبخك.",
      stepLabel: "الخطوة",
      step1Title: "تحديد احتياجاتك",
      step1Desc: "حدد درجة الحرارة (إيجابي، سلبي أو جاف)، عدد المنصات ومدة التخزين.",
      step2Title: "عرض سعر خلال 24 ساعة",
      step2Desc: "يقدم لك المسؤول اللوجستي عرضاً مخصصاً وشفافاً.",
      step3Title: "زيارة الموقع والتحقق الصحي",
      step3Desc: "قم بزيارة منشأتنا بالحي الصناعي بالرباط وتفقد رصيف الشحن وتقارير HACCP.",
      step4Title: "الاستلام والتخزين",
      step4Desc: "يتم استلام منصاتك، ترميزها، مسحها وتخزينها في أمان تام.",
    },
    location: {
      badge: "موقع استراتيجي بالرباط",
      title: "في قلب اللوجستيات الغذائية بالعاصمة",
      desc: "يقع مركز التخزين بالحي الصناعي بالرباط، ويتصل مباشرة بالطريق السريع والعاطف A1، مما يوفر أوقات تنقل ممتازة لكل المناطق والوجهات التجارية.",
      hayRiad: "إلى حي الرياض: ~ 8 دقائق",
      agdal: "إلى أقدال: ~ 12 دقيقة",
      hassan: "إلى حسان / وسط المدينة: ~ 14 دقيقة",
      heavyTruckAccess: "وصول الشاحنات الثقيلة والمقطورات",
      visitByAppointment: "الزيارة بموعد 6 أيام/أسبوع",
      addressCardHeader: "عنوان مستودع كوك ماجيك",
      addressZone: "الحي الصناعي بالرباط",
      addressStreet: "شارع المجد، القطعة رقم 42",
      addressCity: "الرباط 10000، المغرب",
      receivingHoursLabel: "أوقات الاستلام:",
      receivingHoursValue: "06:00 - 22:00",
      clientAccessLabel: "دخول العملاء:",
      clientAccessValue: "بطاقة دخول 24/7",
      visitRdvLabel: "حجز موعد زيارة:",
      visitRdvValue: "واتساب / هاتف",
      openMaps: "الفتح في خرائط جوجل",
    },
    contact: {
      title: "طلب عرض سعر للتخزين",
      subtitle: "يجيبك فريقنا اللوجستي في أقل من 24 ساعة. إمكانية زيارة المرفق بموعد مسبق.",
      whatsappTitle: "تواصل مباشر عبر واتساب",
      phoneTitle: "هاتف المستودع",
      emailTitle: "البريد الإلكتروني للطلبات",
      addressTitle: "العنوان والزيارات",
      formTitle: "استمارة طلب عرض السعر",
      formSub: "أدخل معلوماتك للحصول على أفضل عرض سعر.",
      restaurantNameLabel: "اسم مؤسستك / المطعم *",
      restaurantNamePlaceholder: "مثال: مطعم الحدائق الرباط",
      contactNameLabel: "الاسم الكامل للمسؤول *",
      contactNamePlaceholder: "مثال: السيد كريم بنجلون",
      phoneLabel: "الهاتف / واتساب *",
      phonePlaceholder: "مثال: 06 61 XX XX XX",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "مثال: contact@restaurant.ma",
      spaceTypeLabel: "نوع المساحة *",
      palletCountLabel: "الحجم التقديري (منصات)",
      durationLabel: "المدة (أشهر)",
      messageLabel: "تفاصيل أو نوع البضائع",
      messagePlaceholder: "حدد متطلباتك (نوع البضائع، التاريخ المرغوب، الشحن والتفريغ...)",
      sendBtn: "إرسال الطلب",
      sendWhatsappBtn: "إرسال عبر واتساب",
      submittedTitle: "تم إرسال طلب عرض السعر!",
      submittedDesc: "شكراً لك! يقوم فريقنا بدراسة طلبك وسيجيبك خلال 24 ساعة.",
      submittedModify: "تعديل الطلب",
      addressHeader: "الموقع الاستراتيجي والوصول بالرباط",
      addressText: "الحي الصناعي بالرباط، القطعة رقم 42، شارع المجد، الرباط 10000",
      driveTimesHeader: "أوقات الوصول من الأحياء الرئيسية:",
      driveHayRiad: "حي الرياض: ~ 8 دقائق",
      driveAgdal: "أقدال: ~ 12 دقيقة",
      driveHassan: "حسان / وسط المدينة: ~ 14 دقيقة",
      driveSale: "سلا / تكبوليس: ~ 15 دقيقة",
      orSeparator: "أو",
      summaryTitle: "ملخص التهيئة",
      readyToSend: "جاهز للإرسال",
      incompleteNotice: "استكمل الحقول الإلزامية (*)",
      openMapsBtn: "الفتح في خرائط جوجل",
      waGreeting: "مرحبا كوك ماجيك ستوراج،",
      waEstablishment: "المؤسسة",
      waContact: "المسؤول",
      waType: "النوع",
      waPallets: "المنصات",
      waDuration: "المدة",
      waPhone: "الهاتف",
      waNotSpecified: "غير محدد",
    },
    faq: {
      badge: "الأسئلة الشائعة",
      title: "الأسئلة الشائعة للشركات B2B",
      subtitle: "كل ما تحتاج معرفته عن الأسعار، المعايير الصحية وشروط الاستئجار.",
      q1: "كم تكلفة استئجار مكان منصة (Palette) شهرياً؟",
      a1: "تبدأ الأسعار من 150 درهم/شهر للتخزين الجاف، 250 درهم/شهر للتبريد الإيجابي (0°C إلى +4°C)، و300 درهم/شهر للتجميد السلبي (-18°C). تطبق تخفيضات تنازلية بدءاً من 10 منصات ولعقود تتجاوز 6 أشهر.",
      q2: "هل المرافق مطابقة للمعايير الصحية ONSSA / HACCP؟",
      a2: "بالتأكيد. بصفتنا مجموعة مطاعم تسير 4 مؤسسات بالرباط وسلا (وخامسة قيد التحضير)، تتميز مرافقنا بأرضيات إيبوكسي قابلة للغسل، أروقة عازلة للحرارة، تسجيل رقمي لدرجات الحرارة ونظام معتمد لمكافحة الحشرات.",
      q3: "هل يمكنني الاستئجار لمدة قصيرة (بضعة أسابيع أو للمناسبات)؟",
      a3: "نعم! نقدم صيغاً خاصة بالمناسبات والمدد القصيرة لمموني الحفلات والمهرجانات والمواسم (مثل شهر رمضان) بالرباط.",
      q4: "ماذا يحدث في حالة انقطاع الكهرباء في الرباط؟",
      a4: "مرافقنا محمية بمولد كهربائي صناعي بقدرة 100 kVA يعمل أوتوماتيكياً في أقل من 15 ثانية واستقلالية وقود تصل إلى 72 ساعة.",
      q5: "ما هي أوقات الاستلام والدخول لشحن البضائع؟",
      a5: "الدخول العادي للمركبات والسائقين مفتوح من 06:00 إلى 22:00 طيلة 6 أيام/أسبوع. كما يتوفر دخول طوارئ 24/7 ببطاقة الدخول للعملاء.",
      q6: "أين يقع مستودع كوك ماجيك ستوراج تحديداً؟",
      a6: "يقع مركزنا بالحي الصناعي بالرباط، على بعد 10 دقائق فقط من أقدال وحي الرياض، مما يوفر وصولاً سريعاً للمحاور الرئيسية.",
    },
    footer: {
      desc: "خدمة تأجير مساحات التخزين التبريدي والجاف المخصصة لمهنيي المطاعم والتغذية بالرباط.",
      groupOfficial: "نشاط تابع لمجموعة كوك ماجيك",
      groupAddressesHeader: "مطاعم المجموعة (الرباط وسلا)",
      contactHeader: "الاتصال بالقطب اللوجستي",
      copyright: "كوك ماجيك ستوراج. جميع الحقوق محفوظة.",
      rights: "القطب اللوجستي لمجموعة كوك ماجيك بالرباط.",
      privacyNotice: "سرية المعاملات تجارياً مضمونة.",
    },
  },
};
