import type {
  CvEntry,
  DevToolItem,
  ProjectItem,
  ServicePackage,
  SiteContent,
  SkillItem,
  TestimonialItem,
} from '../types/portfolio';

export const ADMIN_EMAIL = 'maxencecabellan@gmail.com';

export const PROFILE_INFO = {
  fullName: 'Maxence Cabellan',
  role: 'Consultant & Développeur Automatisation IA — Spécialisé Agences Immobilières',
  pitch:
    'J’aide les agences immobilières à automatiser la qualification des prospects, la gestion des dossiers locataires/acquéreurs et la synchronisation CRM grâce à n8n, Python et l’IA.',
  location: 'France · Interventions à distance',
  email: 'maxencecabellan@gmail.com',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://www.linkedin.com',
  maltUrl: 'https://www.malt.fr',
  discordHandle: '@maxencecabellan',
  discordUrl: 'https://discord.com',
  portraitImage: '/src/assets/images/portrait_maxence_dev_1795980163702.jpg',
  availability: 'Disponible pour agences et réseaux immobiliers',
};

export const HERO_PROOF_STATS = [
  {
    value: '48h à 7j',
    label: 'Installation rapide de vos premiers workflows et assistants IA d’agence',
  },
  {
    value: '24/7',
    label: 'Réponse et qualification instantanées des leads vendeurs, acquéreurs et locataires',
  },
  {
    value: 'Dès 149 €',
    label: 'Prix de départ clairs à l’installation ou sur devis personnalisé',
  },
  {
    value: '100 % connecté',
    label: 'Compatible avec votre CRM immobilier, vos portails, e-mails et Google Sheets',
  },
];

export const ABOUT_VALUES = [
  {
    title: 'Audit des flux d’agence',
    description:
      'Identification des tâches chronophages : relances portails, ressaisie CRM, vérification de dossiers et réponses répétitives.',
  },
  {
    title: 'Déploiement clé en main',
    description:
      'Connexion fiable entre vos portails d’annonces, votre messagerie, vos documents et vos assistants IA internes ou clients.',
  },
  {
    title: 'Facturation transparente',
    description:
      'Les coûts d’API, d’hébergement et éventuelles licences tierces sont facturés séparément ou inclus dans un forfait plafonné.',
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'offer-leadflow',
    name: 'LeadFlow',
    price: 'Dès 199 €',
    tagline: 'Installation · Qualification de leads',
    content:
      'Capture, qualification automatique par IA et suivi immédiat des demandes vendeurs, acquéreurs et locataires.',
    deliverables: [
      'Collecte instantanée depuis portails immobiliers et formulaires web',
      'Qualification automatique du projet, budget et secteur du prospect',
      'Réponse personnalisée envoyée en moins de 2 minutes 24/7',
      'Alerte immédiate du négociateur ou mandataire concerné',
    ],
    highlighted: false,
    ctaLabel: 'Installer LeadFlow',
  },
  {
    id: 'offer-flowsync',
    name: 'FlowSync',
    price: 'Dès 149 €',
    tagline: 'Installation · Synchronisation CRM & outils',
    content:
      'Connexion fluide entre votre CRM immobilier, vos e-mails, votre agenda et Google Sheets sans aucune ressaisie.',
    deliverables: [
      'Synchronisation fiable entre messagerie, CRM et tableaux de suivi',
      'Création automatique des fiches contacts et rappels de relance',
      'Suppression des copier-coller manuels entre vos logiciels d’agence',
      'Coûts d’API / licences tierces facturés séparément ou plafonnés',
    ],
    highlighted: false,
    ctaLabel: 'Installer FlowSync',
  },
  {
    id: 'offer-docuflow',
    name: 'DocuFlow',
    price: 'Dès 249 €',
    tagline: 'Installation · Tri & vérification dossiers',
    content:
      'Classement, renommage et contrôle automatique des dossiers locataires, acquéreurs et vendeurs reçus par e-mail.',
    deliverables: [
      'Tri automatique des justificatifs (CNI, avis d’imposition, bulletins)',
      'Détection des pièces manquantes et relance automatique du candidat',
      'Extraction des données clés vers votre fiche ou dossier partagé',
      'Archivage structuré prêt pour la visite, le mandat ou le bail',
    ],
    highlighted: false,
    ctaLabel: 'Installer DocuFlow',
  },
  {
    id: 'offer-knowledge-ai',
    name: 'Knowledge AI',
    price: 'Dès 399 €',
    tagline: 'Installation · Base de connaissances interne',
    content:
      'Assistant IA interne permettant à votre équipe de retrouver instantanément mandats, diagnostics DPE et procédures.',
    deliverables: [
      'Indexation sécurisée de vos fiches biens, diagnostics et documents internes',
      'Réponses sourcées en langage naturel pour tous vos négociateurs',
      'Gain de temps immédiat en rendez-vous client ou en visite',
      'Coûts d’API et d’hébergement facturés séparément ou plafonnés',
    ],
    highlighted: false,
    ctaLabel: 'Déployer Knowledge AI',
  },
  {
    id: 'offer-support-ai',
    name: 'Support AI',
    price: 'Dès 349 €',
    tagline: 'Installation · Assistant client 24/7',
    content:
      'Agent conversationnel entraîné sur vos biens et critères d’agence pour renseigner vos clients à toute heure.',
    deliverables: [
      'Réponses automatiques sur vos annonces, honoraires et disponibilités',
      'Pré-qualification des demandes avant prise de rendez-vous',
      'Intégration sur site web d’agence, messagerie ou Telegram',
      'Transfert fluide vers un conseiller immobilier dès que nécessaire',
    ],
    highlighted: false,
    ctaLabel: 'Déployer Support AI',
  },
  {
    id: 'offer-custom-agent',
    name: 'Custom Agent',
    price: 'Dès 699 €',
    tagline: 'Installation · Sur mesure & Projets complexes',
    content:
      'Conception d’un agent IA multi-étapes adapté aux processus spécifiques de votre agence ou réseau immobilier.',
    deliverables: [
      'Architecture sur mesure connectée à votre CRM et vos bases internes',
      'Cadrage et chiffrage sur devis personnalisé pour projets complexes',
      'Garde-fous métier, tests approfondis et documentation complète',
      'Coûts d’API, hébergement et licences tierces séparés ou plafonnés',
    ],
    highlighted: true,
    ctaLabel: 'Demander un devis',
  },
  {
    id: 'offer-community-bot',
    name: 'Community Bot',
    price: 'Dès 149 €',
    tagline: 'Installation · Bot Discord & Telegram',
    content:
      'Bot dédié pour structurer vos canaux d’équipe d’agence, réseaux de mandataires ou clubs d’investisseurs.',
    deliverables: [
      'Diffusion automatique des nouveaux mandats et baisses de prix',
      'Accueil des nouveaux membres, FAQ intégrée et rappels d’équipe',
      'Commandes slash pour partager fiches biens et indicateurs clés',
      'Déploiement rapide sur Discord ou Telegram',
    ],
    highlighted: false,
    ctaLabel: 'Installer Community Bot',
  },
  {
    id: 'offer-optimisity-care',
    name: 'Optimisity Care',
    price: '79 €/mois',
    tagline: 'Abonnement · Maintenance & Évolution',
    content:
      'Suivi continu, surveillance de vos workflows et ajustements mensuels pour garantir une fiabilité totale.',
    deliverables: [
      'Monitoring proactif de vos automatisations et correctifs rapides',
      'Mises à jour suite aux évolutions d’APIs et de vos logiciels',
      'Ajustements mensuels inclus sur vos scénarios installés',
      'Hors coûts d’API, hébergement et licences tierces (ou forfait plafonné)',
    ],
    highlighted: false,
    ctaLabel: 'Choisir Optimisity Care',
  },
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'pipeline-ia-n8n',
    title: 'LeadFlow & DocuFlow — Qualification de leads & dossiers locataires',
    category: 'Python & Automatisation',
    year: '2026',
    summary:
      'Traitement automatique des demandes portails et classement intelligent des pièces justificatives locataires/acquéreurs.',
    framingLine:
      'Problème : leads portails traités tardivement et dossiers locataires reçus en vrac → Solution : LeadFlow + DocuFlow (n8n, Python, OpenAI) → Résultat : prospect qualifié en 2 min et dossier vérifié automatiquement.',
    description:
      'Automatisation complète pour agence immobilière : chaque lead entrant est qualifié et synchronisé via FlowSync dans votre CRM, tandis que les pièces jointes (CNI, fiches de paie, avis d’imposition) sont renommées, classées et contrôlées sans saisie manuelle.',
    stack: ['n8n', 'Python', 'OpenAI API', 'CRM / Sheets'],
    coverImage: '/src/assets/images/project_python_autosort_1796155439512.jpg',
    featured: true,
    demos: [
      {
        id: 'demo-autosort-live',
        kind: 'interactive',
        sandboxId: 'autosort',
        title: 'Simulateur — Tri DocuFlow & Qualification LeadFlow',
        caption:
          'Testez en direct le classement automatique de dossiers locataires, mandats et leads vendeurs.',
        createdAt: '2026-12-01',
      },
      {
        id: 'demo-autosort-img',
        kind: 'image',
        url: '/src/assets/images/project_python_autosort_1796155439512.jpg',
        title: 'Architecture LeadFlow + DocuFlow',
        caption:
          'Workflow n8n et scripts Python reliés à votre boîte e-mail d’agence et votre suivi CRM.',
        createdAt: '2026-12-01',
      },
    ],
  },
  {
    id: 'bot-ia-discord',
    title: 'Support AI & Community Bot — Assistant biens & réseau d’agence',
    category: 'Bots & Gaming',
    year: '2026',
    summary:
      'Assistant client 24/7 sur vos biens et bot interne Discord/Telegram pour diffuser les mandats et renseigner vos équipes.',
    framingLine:
      'Problème : appels et messages répétitifs sur les biens et manque de réactivité entre négociateurs → Solution : Support AI + Community Bot → Résultat : clients renseignés 24/7 et équipe informée en temps réel.',
    description:
      'Déploiement d’un assistant conversationnel formé sur votre portefeuille de biens (Support AI) couplé à un bot Discord/Telegram (Community Bot) pour diffuser automatiquement les nouveaux mandats et répondre aux questions internes.',
    stack: ['Python', 'Discord / Telegram API', 'n8n', 'OpenAI'],
    coverImage: '/src/assets/images/project_discord_chess_bot_1796155440081.jpg',
    featured: true,
    demos: [
      {
        id: 'demo-discord-live',
        kind: 'interactive',
        sandboxId: 'discord-bot',
        title: 'Simulateur — Console Support AI & Community Bot',
        caption:
          'Essayez les commandes d’alerte mandat et de réponse instantanée sur les critères d’un bien.',
        createdAt: '2026-12-01',
      },
      {
        id: 'demo-discord-img',
        kind: 'image',
        url: '/src/assets/images/project_discord_chess_bot_1796155440081.jpg',
        title: 'Interface Support AI & Community Bot',
        caption:
          'Diffusion des biens, pré-qualification des visites et réponses instantanées sur Telegram ou Discord.',
        createdAt: '2026-12-01',
      },
    ],
  },
  {
    id: 'vitrine-web-roi',
    title: 'FlowSync & Knowledge AI — Synchronisation CRM & Base Mandats',
    category: 'Web & Vitrine',
    year: '2026',
    summary:
      'Centralisation des données d’agence, base documentaire IA pour négociateurs et simulateur de gain de temps.',
    framingLine:
      'Problème : informations éparpillées entre mandats PDF, CRM et e-mails → Solution : FlowSync + Knowledge AI → Résultat : zéro ressaisie et accès immédiat aux informations de chaque bien.',
    description:
      'Interconnexion de vos outils d’agence avec FlowSync et mise en place d’une base de connaissances Knowledge AI interrogeable en langage naturel pour retrouver instantanément diagnostics, surfaces, charges et historiques.',
    stack: ['Knowledge AI', 'FlowSync', 'HTML / CSS pur', 'n8n'],
    coverImage: '/src/assets/images/project_nsi_collab_web_1795980164871.jpg',
    featured: true,
    demos: [
      {
        id: 'demo-vitrine-live',
        kind: 'interactive',
        sandboxId: 'vitrine-calc',
        title: 'Simulateur — Temps économisé pour votre agence',
        caption:
          'Estimez le nombre d’heures gagnées par mois sur la saisie CRM, les relances et le tri de dossiers.',
        createdAt: '2026-12-01',
      },
      {
        id: 'demo-vitrine-img',
        kind: 'image',
        url: '/src/assets/images/project_nsi_collab_web_1795980164871.jpg',
        title: 'Synchronisation & Base de connaissances',
        caption:
          'Accès direct aux fiches biens, DPE et historiques clients sans perte de temps administratif.',
        createdAt: '2026-12-01',
      },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'tem-1',
    author: 'Agence immobilière indépendante',
    role: 'Transaction & Estimation',
    context: 'LeadFlow + FlowSync',
    before:
      'Avant : Demandes issues des portails traitées avec plusieurs heures de retard et ressaisies à la main dans le CRM.',
    after:
      'Après : Prospect qualifié en moins de 2 minutes avec LeadFlow et fiche contact créée automatiquement via FlowSync.',
    timeSaved: 'Réactivité < 2 min',
  },
  {
    id: 'tem-2',
    author: 'Cabinet de gestion locative',
    role: 'Dossiers locataires',
    context: 'DocuFlow',
    before:
      'Avant : Pièces justificatives reçues en pièces jointes dispersées, dossiers incomplets et relances manuelles interminables.',
    after:
      'Après : Dossiers triés, renommés et vérifiés automatiquement dès réception avec relance immédiate des pièces manquantes.',
    timeSaved: '~20h gagnées / mois',
  },
  {
    id: 'tem-3',
    author: 'Réseau de mandataires & équipe',
    role: 'Support interne & clients',
    context: 'Knowledge AI + Support AI',
    before:
      'Avant : Négociateurs freinés par la recherche de diagnostics DPE et clients en attente de réponses le soir ou le week-end.',
    after:
      'Après : Knowledge AI répond en interne sur chaque mandat et Support AI pré-qualifie les visiteurs 24/7.',
    timeSaved: 'Support actif 24/7',
  },
];

export const SKILLS_LIST: SkillItem[] = [
  {
    id: 'auto-ia-n8n',
    name: 'LeadFlow & FlowSync (n8n)',
    domain: 'Acquisition & CRM',
    context:
      'Qualification automatique des leads vendeurs/acquéreurs et synchronisation fluide entre portails, messagerie et CRM immobilier.',
    highlights: ['n8n', 'OpenAI API', 'CRM & Sheets'],
  },
  {
    id: 'python-bots',
    name: 'DocuFlow & Support AI (Python)',
    domain: 'Dossiers & Relation Client',
    context:
      'Tri automatisé de pièces justificatives, contrôle de complétude des dossiers et assistants conversationnels 24/7.',
    highlights: ['Python 3', 'Support AI', 'Community Bot'],
  },
  {
    id: 'game-dev',
    name: 'Knowledge AI & Custom Agent',
    domain: 'Agents Sur Mesure',
    context:
      'Bases de connaissances internes sur vos mandats et architectures multi-agents adaptées aux workflows complexes d’agence.',
    highlights: ['Knowledge AI', 'Custom Agent', 'RAG & APIs'],
  },
  {
    id: 'web-academique',
    name: 'Optimisity Care & Web rapide',
    domain: 'Fiabilité & Suivi',
    context:
      'Maintenance mensuelle proactive, pages vitrines rapides HTML/CSS et facturation claire des coûts d’API et d’hébergement.',
    highlights: ['Optimisity Care', 'HTML5 / CSS3', 'FR natif · EN B2'],
  },
];

export const DEV_TOOLS: DevToolItem[] = [
  {
    id: 'n8n-openai',
    name: 'n8n & OpenAI API',
    role: 'Orchestration IA',
    reason:
      'Motorisation de LeadFlow, FlowSync et DocuFlow pour automatiser la prospection et le suivi client en agence.',
  },
  {
    id: 'python-gamedev',
    name: 'Python & Bases Documentaires',
    role: 'Traitement & Agents',
    reason:
      'Extraction de dossiers, Knowledge AI, Support AI et bots Discord/Telegram fiables et rapides.',
  },
  {
    id: 'html-ghpages',
    name: 'HTML/CSS, React & APIs CRM',
    role: 'Intégration & Web',
    reason:
      'Connexion propre à vos outils existants et interfaces légères pensées pour la conversion immobilière.',
  },
  {
    id: 'methode-qualite',
    name: 'Optimisity Care & Devis clair',
    role: 'Transparence & Suivi',
    reason:
      'Projets complexes sur devis personnalisé ; coûts d’API, hébergement et licences tierces facturés séparément ou plafonnés.',
  },
];

export const CV_EDUCATION: CvEntry[] = [
  {
    id: 'edu-1ere-nsi',
    period: '2026 — En cours',
    title: 'Première Générale · Spécialité NSI & Double Diplôme US',
    organization: 'Lycée Général — France',
    details: [
      'Spécialités suivies : Numérique et Sciences Informatiques (NSI), Mathématiques, Physique-Chimie (Top 3 de la classe).',
      'Cursus double diplôme franco-américain (High School Diploma en parallèle).',
      'Projet d’orientation scientifique : classe préparatoire MPSI et écoles d’ingénieurs.',
    ],
  },
  {
    id: 'edu-seconde-snt',
    period: '2025 — 2026',
    title: 'Seconde Générale · Option SNT',
    organization: 'Lycée Général — France',
    details: [
      'Fondamentaux des protocoles Web, du traitement de données structurées et de la programmation Python.',
      'Création de premiers sites web statiques responsives en HTML/CSS.',
    ],
  },
];

export const CV_EXPERIENCES: CvEntry[] = [
  {
    id: 'exp-automatisation-ia',
    period: '2026 — En cours',
    title: 'Consultant & Développeur Automatisation IA — Agences Immobilières',
    organization: 'Offres LeadFlow, FlowSync, DocuFlow, Knowledge & Support AI',
    details: [
      'Déploiement de solutions d’automatisation dédiées aux agences immobilières : qualification de leads, tri de dossiers et assistants IA.',
      'Cadrage sur mesure pour projets complexes et suivi continu via l’abonnement Optimisity Care.',
    ],
  },
  {
    id: 'exp-gamedev',
    period: '2025 — 2026',
    title: 'Développement Python & Projets Interactifs',
    organization: 'Projets techniques (Pygame, Love2D, pytmx)',
    details: [
      'Conception d’applications et de moteurs 2D : logique applicative, architecture de scènes et gestion de cartes.',
      'Résolution de défis algorithmiques (graphes, optimisation et recherche de chemin).',
    ],
  },
  {
    id: 'exp-web-nsi',
    period: '2025 — 2026',
    title: 'Développement Web HTML/CSS & Algorithmique',
    organization: 'Projets Web & Concours informatiques',
    details: [
      'Réalisation de sites vitrines responsives et légers optimisés pour le chargement rapide.',
      'Travaux d’algorithmique avancée : graphes, chiffrement et optimisation.',
    ],
  },
];

export const DEFAULT_SITE_CONTENT: SiteContent = {
  site: {
    brandName: 'Maxence Cabellan',
    navLabels: {
      apropos: 'À propos & CV',
      services: 'Offres Immo',
      projets: 'Réalisations',
      temoignages: 'Cas agences',
      contact: 'Contact',
      contactCta: 'Me contacter',
    },
    marqueeItems: [
      'Automatisation Agences Immobilières',
      'LeadFlow · Qualification 24/7',
      'FlowSync · Synchro CRM',
      'DocuFlow · Tri de dossiers',
      'Knowledge AI · Base Mandats',
      'Support AI · Assistant client',
      'Custom Agent · Sur mesure',
      'Optimisity Care · 79 €/mois',
    ],
    footerBio:
      'Consultant et Développeur Automatisation IA pour agences immobilières — LeadFlow, FlowSync, DocuFlow, Knowledge AI, Support AI & Optimisity Care.',
    footerLinks: {
      aproposLabel: 'À propos & CV',
      servicesLabel: 'Offres Immo',
      projetsLabel: 'Réalisations',
      topLabel: 'Haut de page',
    },
  },
  hero: {
    roleBadge: 'Automatisation IA pour Agences Immobilières',
    eyebrow: 'LeadFlow · FlowSync · DocuFlow · Knowledge AI · Support AI · Optimisity Care',
    headline: 'Automatisez votre agence immobilière et signez plus de mandats.',
    subtitle: PROFILE_INFO.role,
    pitch: PROFILE_INFO.pitch,
    primaryCtaLabel: 'Discuter de votre agence',
    secondaryCtaLabel: 'Découvrir les 8 offres',
    canvasLabel: 'Système interactif · Automatisation Immobilière',
    canvasHint: 'Glisser avec la souris ou le doigt',
    proofStats: HERO_PROOF_STATS,
  },
  about: {
    eyebrow: '01. À propos & Approche Agences',
    title: 'Des automatisations pensées pour les négociateurs, gérants et directeurs d’agence.',
    description:
      'Consultant et développeur spécialisé en automatisation IA pour l’immobilier, j’aide les agences à éliminer les tâches répétitives : qualification des demandes portails, vérification de dossiers locataires/acquéreurs, recherche dans les mandats et synchronisation CRM. Chaque solution s’installe rapidement avec une facturation transparente.',
    values: ABOUT_VALUES,
    profile: {
      fullName: PROFILE_INFO.fullName,
      portraitImage: PROFILE_INFO.portraitImage,
      cardSubtitle: 'Automatisation IA · Agences Immobilières',
      cardTagline: 'LeadFlow · DocuFlow · Knowledge & Support AI',
      formationLabel: 'Formation :',
      formationValue:
        'Première NSI (Math & Physique) · Double diplôme franco-américain',
      approachLabel: 'Atouts clés :',
      approachValue:
        'Français natif, Anglais B2 · Intégration CRM, code documenté & suivi réactif',
      printCvLabel: 'Imprimer le CV',
      downloadCvLabel: 'Télécharger CV (.txt)',
    },
    skills: SKILLS_LIST,
    devTools: DEV_TOOLS,
  },
  services: {
    eyebrow: '02. Offres & Tarifs — Agences Immobilières',
    title: 'Huit solutions modulables pour automatiser votre agence.',
    subtitle:
      'Tarifs de départ à l’installation ou en abonnement. Les projets complexes nécessitent un devis personnalisé. Les coûts d’API, d’hébergement et éventuelles licences tierces sont facturés séparément ou clairement inclus dans un forfait plafonné.',
    packages: SERVICE_PACKAGES,
  },
  projectsSection: {
    eyebrow: '03. Réalisations & Démonstrations Immo',
    title: 'Des systèmes concrets déjà prêts pour votre agence immobilière.',
    subtitle:
      'Testez directement les simulateurs interactifs pour visualiser le tri de dossiers DocuFlow, la qualification LeadFlow, le Support AI et le gain de temps pour votre équipe.',
  },
  projects: INITIAL_PROJECTS,
  testimonialsSection: {
    eyebrow: '04. Cas d’usage Agences (Avant → Après)',
    title: 'Passez de la gestion manuelle aux workflows immobiliers autonomes.',
    subtitle:
      'Exemples concrets de transformation pour agences indépendantes, cabinets de gestion locative et réseaux de mandataires.',
    transitionLabel: 'Automatisation déployée',
  },
  testimonials: TESTIMONIALS,
  contactSection: {
    eyebrow: '05. Contact & Devis personnalisé',
    title: 'Automatisons les flux de votre agence immobilière.',
    subtitle:
      'Sélectionnez une offre (LeadFlow, FlowSync, DocuFlow, Knowledge AI, Support AI, Custom Agent, Community Bot ou Optimisity Care) ou décrivez un projet complexe pour recevoir un devis personnalisé.',
    nameLabel: 'Votre nom ou agence immobilière',
    namePlaceholder: 'Ex. Agence Horizon, Cabinet Martin...',
    emailInputLabel: 'Adresse e-mail professionnelle',
    emailPlaceholder: 'contact@agence-immo.fr',
    subjectLabel: 'Offre ou projet souhaité',
    subjectPlaceholder: 'Ex. LeadFlow, DocuFlow, Custom Agent ou devis complexe',
    messageLabel: 'Décrivez vos outils et votre besoin',
    messagePlaceholder:
      'Ex. CRM utilisé, volume de leads ou dossiers locataires, besoin d’assistant IA interne/client et préférence de facturation API...',
    submitLabel: 'Demander un devis / installation',
    directMailLabel: 'Écrire directement par e-mail',
  },
  contactInfo: {
    email: PROFILE_INFO.email,
    emailLabel: 'E-mail professionnel',
    discordHandle: PROFILE_INFO.discordHandle,
    discordUrl: PROFILE_INFO.discordUrl,
    discordLabel: 'Discord (Échanges rapides)',
    locationText: PROFILE_INFO.location,
    locationLabel: 'Zone d’intervention',
    platformsLabel: 'Profils professionnels',
    githubUrl: PROFILE_INFO.githubUrl,
    githubLabel: 'GitHub',
    linkedinUrl: PROFILE_INFO.linkedinUrl,
    linkedinLabel: 'LinkedIn',
    maltUrl: PROFILE_INFO.maltUrl,
    maltLabel: 'Malt',
  },
  cvEducation: CV_EDUCATION,
  cvExperiences: CV_EXPERIENCES,
};
