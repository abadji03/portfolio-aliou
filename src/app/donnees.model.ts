/* ============================================================
   DONNÉES DU PORTFOLIO – Aliou BADJI
   Source : CV V4-5
   ============================================================ */

export const formations = [
  {
    diplome: 'Formation Ingénieur FullStack',
    etablissement: 'EDACY',
    periode: '2025',
    details: 'Formation certifiante en développement fullstack'
  },
  {
    diplome: 'Certification en Développement Frontend',
    etablissement: 'FORCE-N, Université Numérique Cheikh Hamidou Kane (UNCHK)',
    periode: 'Sept. 2023 – Janv. 2024',
    details: 'Technologies modernes du web : Angular, Bootstrap, HTML/CSS/JS'
  },
  {
    diplome: 'Doctorat en Informatique – Modélisation et simulation de systèmes complexes',
    etablissement: 'Université Assane SECK de Ziguinchor (UASZ)',
    periode: 'Mars 2019 – déc. 2022',
    details: 'Suivi des PVVIH en zones transfrontalières (Gambie, Guinée-Bissau, Sénégal). Publication de 3 articles scientifiques.',
    mention: 'Interrompu depuis 2023'
  },
  {
    diplome: 'Master en Informatique, mention Génie Logiciel',
    etablissement: 'Université Assane SECK de Ziguinchor (UASZ)',
    periode: '2016 – 2018',
    mention: 'Bien'
  },
  {
    diplome: 'Licence en MPCI – Spécialisation Informatique',
    etablissement: 'Université Assane SECK de Ziguinchor (UASZ)',
    periode: '2013 – 2015',
    details: 'Mathématiques – Physique – Chimie – Informatique',
    mention: 'Assez Bien'
  },
];

export const experiences = [
  {
    poste: 'Développeur Web',
    entreprise: 'IZICASA Sénégal',
    periode: 'Avr. 2026 – Auj.',
    description: 'Développement d\'applications web et mobile pour l\'agence digitale IZICASA.',
    technologies: ['Next.js', 'Nest.js', 'React.js', 'Strapi', 'Git'],
    highlights: [
      'Création et maintenance du site vitrine de l\'entreprise (Next.js / Strapi)',
      'Site de réservation pour le Complexe Zig Soccer 7 (Next.js / Nest.js)',
      'App de gestion de dettes pour les boutiquiers (React.js / Nest.js)'
    ]
  },
  {
    poste: 'Tuteur Synchrone/Asynchrone',
    entreprise: 'Université Numérique Cheikh Hamidou Kane (UNCHK)',
    periode: 'Juin 2024 – Auj.',
    description: 'Accompagnement des étudiants dans leur apprentissage en ligne (cours, TD, TP).',
    technologies: ['XML', 'JavaScript', 'Base de données', 'Pédagogie numérique']
  },
  {
    poste: 'Ingénieur Full-Stack',
    entreprise: 'EDACY & Yello',
    periode: '2025 (3 mois)',
    description: 'Développement d\'une plateforme de génération de cours interactifs et de quiz, pour réduire la charge de travail des enseignants.',
    technologies: ['Angular', 'API REST', 'UI/UX', 'Git']
  },
  {
    poste: 'Développeur Web / Webmaster',
    entreprise: 'Agrosotech Sénégal',
    periode: 'Sept. 2024 – Juin 2025',
    description: 'Création de sites e-commerce et vitrine avec WordPress, et développement d\'une application de gestion de caisse.',
    technologies: ['Angular', 'Node.js', 'MySQL', 'WordPress', 'Git']
  },
  {
    poste: 'Assistant en Informatique',
    entreprise: 'Mairie de Ziguinchor',
    periode: 'Août – Sept. 2024',
    description: 'Finalisation du cahier de charges d\'une application mobile et écriture de scripts Python pour récupérer et traiter les données de l\'ancienne base de données.',
    technologies: ['MySQL', 'Python', 'Rédaction technique']
  },
  {
    poste: 'Développeur Android',
    entreprise: 'Startup JCaisse (Ziguinchor)',
    periode: 'Juin – Sept. 2022',
    description: 'Extension d\'une application Android de gestion de caisse : ajout de la vente par image, par auto-complétion, par code-barres et gestion des utilisateurs.',
    technologies: ['Android (Java)', 'MySQL', 'Node.js', 'Retrofit', 'UI/UX']
  },
  {
    poste: 'Stagiaire Recherche et Développement',
    entreprise: 'GAINDE 2000 (Dakar)',
    periode: 'Juin – Déc. 2018',
    description: 'Participation au projet de mise en place d\'un outil de signature vocale. Responsable de la recherche et du développement du module vocal d\'authentification sur Android.',
    technologies: ['Java', 'Reconnaissance vocale', 'Android SDK', 'API TTS Android']
  }
];

export const projets = [
  {
    titre: 'IziCasa Agency',
    type: 'web',
    description: 'Site web professionnel de présentation de l\'agence IziCasa — ses services, réalisations et activités dans le domaine du numérique et des solutions digitales.',
    technologies: ['Next.js', 'Strapi', 'TailwindCSS'],
    date: '2026',
    lien: 'https://izicasa.sn',
    github: 'https://github.com/Izicasa-sn/izicasa-agency',
    status: 'deployed',
    statut_label: 'En ligne'
  },
  {
    titre: 'Zig Soccer 7',
    type: 'web',
    description: 'Site de réservation en ligne pour le Complexe Zig Soccer 7 — gestion des créneaux, des terrains et des réservations.',
    technologies: ['Next.js', 'Nest.js', 'PostgreSQL'],
    date: '2026',
    lien: 'https://zigsoccer7.com',
    github: null,
    status: 'deployed',
    statut_label: 'En ligne'
  },
  {
    titre: 'ARD Ziguinchor',
    type: 'web',
    description: 'Plateforme web institutionnelle de l\'Agence Régionale de Développement de Ziguinchor — missions, activités, projets et initiatives de développement territorial.',
    technologies: ['Angular', 'Node.js', 'Bootstrap'],
    date: '2024',
    lien: 'https://ard-ziguinchor.vercel.app',
    github: 'https://github.com/abadji03/ard-ziguinchor',
    status: 'demo',
    statut_label: 'Démo'
  },
  {
    titre: 'SamaBor',
    type: 'web',
    description: 'Application de gestion des crédits et des dettes destinée aux commerçants et aux ménages — suivi des achats à crédit, remboursements et opérations financières.',
    technologies: ['Angular', 'Node.js', 'MySQL'],
    date: '2024',
    lien: 'https://sama-bor.vercel.app',
    github: 'https://github.com/abadji03/samaBor',
    status: 'demo',
    statut_label: 'Démo'
  },
  {
    titre: 'SamaCantine',
    type: 'web',
    description: 'Application personnelle de gestion de cantine — produits, ventes, stocks et activités commerciales quotidiennes avec synchronisation cloud.',
    technologies: ['Angular', 'Firebase', 'Bootstrap'],
    date: '2024',
    lien: 'https://sama-cantine.vercel.app',
    github: 'https://github.com/abadji03/SamaCantine',
    status: 'demo',
    statut_label: 'Démo'
  },
  {
    titre: 'Caisse BI',
    type: 'web',
    description: 'Application complète de gestion commerciale — produits, stocks, fournisseurs, clients, ventes, achats, dépenses, recettes et rapports pour boutiques et commerces.',
    technologies: ['Angular', 'Node.js', 'MySQL', 'Bootstrap'],
    date: '2024',
    lien: 'https://caisse-bi.vercel.app',
    github: 'https://github.com/abadji03/caisseBi',
    status: 'in-dev',
    statut_label: 'En développement'
  },
  {
    titre: 'App Gestion Caisse JCaisse',
    type: 'mobile',
    description: 'Extension d\'une application Android de gestion de caisse : vente par image, auto-complétion, code-barres et gestion des utilisateurs.',
    technologies: ['Android (Java)', 'MySQL', 'Node.js', 'Retrofit'],
    date: 'Sept. 2022',
    lien: 'https://drive.google.com/file/d/1NRJue_iY1rZbrKl6Y0Vqtmve3OstIpKo/view?usp=sharing',
    github: null,
    status: 'demo',
    statut_label: 'Démo'
  },
  {
    titre: 'Plateforme PVVIH COVID-19',
    type: 'research',
    description: 'Plateforme mobile d\'information et discussion dans le cadre du suivi des PVVIH en zones frontalières pendant la COVID-19.',
    technologies: ['Android (Java)', 'Firebase', 'API REST'],
    date: 'Mars 2022',
    lien: 'https://doi.org/10.1007/978-3-030-96293-7_11',
    github: null,
    status: 'published',
    statut_label: 'Publié'
  },
  {
    titre: 'Module d\'authentification vocale',
    type: 'research',
    description: 'Prototype d\'authentification vocale sur Android développé chez GAINDE 2000 dans le cadre d\'un projet de signature vocale.',
    technologies: ['Java', 'Reconnaissance vocale', 'Android SDK', 'API TTS'],
    date: '2018',
    lien: null,
    github: null,
    status: 'completed',
    statut_label: 'Terminé'
  },
];

export const skills = [
  {
    title: 'Langages de programmation',
    items: ['JavaScript / TypeScript', 'Java', 'Python', 'PHP', 'SQL']
  },
  {
    title: 'Technologies Web & Mobile',
    items: ['HTML5', 'CSS3 / SCSS', 'Angular', 'Next.js', 'React.js', 'Node.js', 'Nest.js', 'Bootstrap', 'TailwindCSS', 'Android (Java)', 'Firebase']
  },
  {
    title: 'Base de données',
    items: ['MySQL', 'PostgreSQL', 'SQLite', 'Firebase (Firestore)']
  },
  {
    title: 'Outils & autres',
    items: ['Git / GitHub', 'VS Code', 'Figma', 'Postman', 'WordPress', 'Strapi']
  },
  {
    title: 'Méthodes et modélisation',
    items: ['UML', 'Merise', 'API REST']
  },
  {
    title: 'Autres compétences',
    items: ['Machine Learning (basique)', 'Documentation technique', 'Recherche académique', 'Rédaction scientifique']
  }
];
