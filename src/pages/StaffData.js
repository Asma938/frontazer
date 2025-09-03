
const staff = [
  {
    name: 'Cédric Eluecque',
    alias: 'AKIRA',
    role: 'Chief Executive Officer (CEO)',
    image: 'akira.webp',
    desc: `Fondateur et visionnaire en chef, Cédric est le moteur de l'entreprise. Il aime rester occupé en participant au développement des stratégies esportives, marketing et d'expérience joueur.`
  },
  {
    name: 'Oussama Bahar',
    alias: 'ELCOLPO',
    role: 'Chief Operating Officer (COO)',
    image: 'elcolpo.webp',
    desc: `Oussama est mon adjoint. Avec une expertise pointue et un sens aigu du leadership, il gère l'équipe avec rigueur et passion. Son engagement et ses compétences stratégiques font de lui un pilier essentiel de notre succès dans le jeu.`
  },
  {
    name: 'ÉRIC FARRO',
    alias: '',
    role: 'EXPERT ESPORT auprès du CEO',
    image: 'éric.webp',
    desc: `Professionnel expérimenté dans les technologies et de l'innovation, notamment sur les projets Smart Stadiums et Esport Ready.`
  },
  {
    name: 'Johan Boyer',
    alias: 'PIRATE',
    role: 'Responsable Évents',
    image: 'pirate.webp',
    desc: `Responsable événementiel, passionné et expert dans son domaine. Il orchestre des expériences mémorables.`
  },
  {
    name: 'Malick CAMBRE',
    alias: 'TIWEIK',
    role: 'Responsable Valorant',
    image: 'tiweik.webp',
    desc: `Responsable Valorant, expert en stratégie et coaching.`
  },
  {
    name: 'Fred Buttez',
    alias: 'PEGAZUS',
    role: 'Responsable Casteurs RLCS SSA',
    image: 'pegazus.webp',
    desc: `Caster Rocket League passionné avec expérience sur RLCS SSA.`
  },
  {
    name: 'Louna Gadioux',
    alias: 'LOUP_NA',
    role: 'Responsable Bien-Être, Infirmière Sportive, DRH',
    image: 'loup_na.webp',
    desc: `Gère la santé, le bien-être et les RH de l’équipe.`
  },
  {
    name: 'Léo Dassonville',
    alias: 'SKYTIIKZ',
    role: 'Responsable joueurs PRO, Orga Évents',
    image: 'skytiikz.webp',
    desc: `Planifie les événements et gère les joueurs pros.`
  },
  {
    name: 'Augustin Devanne',
    alias: 'GUZZ',
    role: 'Responsable Rocket League',
    image: 'guzz.webp',
    desc: `Leader naturel, guide l’équipe RL vers le succès.`
  },
  {
    name: 'Romain Panhaleux',
    alias: 'AZEKA',
    role: 'Responsable Coach',
    image: 'azeka.webp',
    desc: `Coach principal pour accompagner les joueurs vers l'excellence.`
  },
  {
    name: 'Valentin Saury',
    alias: 'VEAGLE',
    role: 'Responsable Graphiste',
    image: 'veagle.webp',
    desc: `Spécialiste en design visuel et identité de la structure.`
  },
  {
    name: 'Axel Marchais',
    alias: 'HELLDARN',
    role: 'Community Manager',
    image: 'helldarn.webp',
    desc: `Anime et fédère la communauté en ligne.`
  },
  {
    name: 'Nicolas Sulic',
    alias: 'SAKO',
    role: 'Responsable Adjoint Events, Orga Évents',
    image: 'sako.webp',
    desc: `Organisateur passionné d'événements communautaires.`
  },
  {
    name: 'Léa Da Lage',
    alias: 'Tunixx',
    role: 'Orga Évents',
    image: 'tunixx.webp',
    desc: `Organisatrice d'événements avec rigueur et créativité.`
  },
  {
    name: 'Danaëlle Roger',
    alias: 'ELLIE',
    role: 'Orga Évents',
    image: 'ellie.webp',
    desc: `Organisatrice d’événements alliant compétition et bonne humeur.`
  },
  {
    name: 'Catalina Schanz',
    alias: 'cat',
    role: 'Secrétaire',
    image: 'cat.webp',
    desc: `Gère la structure administrative avec efficacité.`
  },
  {
    name: 'Charline Rataux',
    alias: 'cha',
    role: 'Responsable Adjoint Rocket League, Manager',
    image: 'cha.webp',
    desc: `Stratège qui maximise les performances des joueurs RL.`
  },
  {
    name: 'Palfray Mathis',
    alias: 'DETCHAN',
    role: 'Manager Rocket League',
    image: 'detchan.webp',
    desc: `Aide les joueurs à faire briller leurs carrières.`
  },
  {
    name: 'Clément Gourdeau',
    alias: 'CLEARZ',
    role: 'Manager Rocket League',
    image: 'clearz.webp',
    desc: `Manager de l’équipe féminine RL.`
  },
  {
    name: 'Paolo Martins',
    alias: 'VEYRON',
    role: 'Responsable Adjoint Coachs, Coach RL',
    image: 'veyron.webp',
    desc: `Monteur vidéo talentueux au service de l'équipe.`
  },
  {
    name: 'Yassine Heddab',
    alias: '',
    role: 'Hôte d\'accueil',
    image: 'yassine.webp',
    desc: `Premier visage des visiteurs, accueil fluide et convivial.`
  },
  {
    name: 'Audrey Eluecque',
    alias: '',
    role: 'Hôtesse d\'accueil',
    image: 'audrey.webp',
    desc: `Veille à offrir une expérience chaleureuse et fluide.`
  },
  {
    name: 'Romain Refojos',
    alias: 'JENOV',
    role: 'Monteur Vidéo',
    image: 'jenov.webp',
    desc: `Transforme les séquences en histoires captivantes.`
  },
  {
    name: 'Sensie-Milia Mande',
    alias: 'MIMI',
    role: 'Graphiste',
    image: 'mimi.webp',
    desc: `Graphiste créative avec une approche artistique et stratégique.`
  },
  {
    name: 'David Rochetti',
    alias: '',
    role: 'Sophrologie - Naturopathie',
    image: 'david.webp',
    desc: `Accompagne les équipes sur la gestion du stress et concentration.`
  },
  {
    name: 'Renato de Oliveira',
    alias: '',
    role: 'Masseur-Kinésithérapeute sportif',
    image: 'renato.webp',
    desc: `Spécialiste de la récupération et de la prévention.`
  },
  {
    name: 'Léa Liebault',
    alias: '',
    role: 'Nutritionniste',
    image: 'lea.webp',
    desc: `Aide à adopter une alimentation équilibrée et performante.`
  },
  {
    name: 'Antoine Maubant',
    alias: 'toinou',
    role: 'Infirmier',
    image: 'toinou.webp',
    desc: `Suivi médical optimal, prise en charge efficace.`
  },
  {
    name: 'Valentin Saury',
    alias: 'VEAGLE',
    role: 'Coach Rocket League',
    image: 'veagle_coach.webp',
    desc: `Expert du jeu, accompagne chaque joueur vers le haut niveau.`
  },
  {
    name: 'Soren Moulin',
    alias: 'KIROXX',
    role: 'Coach Rocket League',
    image: 'kiroxx.webp',
    desc: `Guide stratégique des joueurs RL.`
  },
  {
    name: 'Killian Dahdouh',
    alias: 'KSL',
    role: 'Responsable Adjoint Valorant, Manager',
    image: 'ksl.webp',
    desc: `Accompagne les joueurs dans leur carrière Valorant.`
  },
  {
    name: 'no name',
    alias: '',
    role: 'Manager Valorant',
    image: 'valorant.webp',
    desc: `Accompagne les joueuses dans leur progression.`
  },
  {
    name: 'Maxime Debeauquenne',
    alias: 'DQEMAX',
    role: 'Coach Valorant',
    image: 'dqemax.webp',
    desc: `Coach stratégique et motivant.`
  },
  {
    name: 'Zoé Feron',
    alias: 'HIRAKAO',
    role: 'Modératrice',
    image: 'hirakao.webp',
    desc: `Veille à l’environnement sain et respectueux.`
  },
  {
    name: 'Jocelyn Bort',
    alias: 'JOSS',
    role: 'Casteur Rocket League',
    image: 'joss.webp',
    desc: `Casteur passionné qui anime chaque match.`
  },
  {
    name: 'Damien Steels',
    alias: 'DAMS',
    role: 'Casteur FPS',
    image: 'dams.webp',
    desc: `Casteur FPS, apporte énergie et narration.`
  },
  {
    name: 'Thomas Excoffon',
    alias: 'THOMZ_OFF',
    role: 'Casteur Rocket League',
    image: 'thomz_off.webp',
    desc: `Fait vivre chaque action Rocket League avec intensité.`
  }
];
export default staff;