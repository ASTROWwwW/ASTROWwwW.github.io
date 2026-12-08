/* Contenu du portfolio. Modifier ce fichier puis relancer `node build.js`. */

const site = {
  name: 'Astrow',
  role: 'Développeur FiveM',
  discipline: 'Bases de serveur, interfaces en jeu et outils',
  domain: 'https://astrowwww.github.io',
  discord: 'https://discord.gg/mBvJFutVhs',
  github: 'https://github.com/ASTROWwwW',
  store: 'https://agent-base.shop',
  email: 'contact@agent-base.shop',
  available: true,
};

const facts = [
  { value: '18', label: 'modules d\'interface en production' },
  { value: '~50', label: 'domaines de jeu traduits' },
  { value: 'ESX', label: 'contributeur du framework' },
  { value: '24 h', label: 'délai de réponse habituel' },
];

const skills = [
  {
    title: 'Développement',
    items: ['Lua', 'JavaScript', 'TypeScript', 'SQL', 'HTML / CSS'],
  },
  {
    title: 'FiveM',
    items: ['Framework ESX', 'Ressources ox', 'Interfaces NUI', 'Sécurité serveur', 'Optimisation'],
  },
  {
    title: 'Autour du code',
    items: ['Node.js', 'Docker', 'Hébergement Linux', 'Git', 'Bots Discord', 'Blender'],
  },
];

const values = [
  {
    title: 'Fini veut dire fini',
    body: 'Un produit sort quand quelqu\'un qui ne code pas peut l\'installer et s\'en servir seul.',
  },
  {
    title: 'La sécurité avant la sortie',
    body: 'Un serveur qui tombe à cause d\'un exploit perd sa communauté en une soirée. Je préfère prévenir.',
  },
  {
    title: 'Clair du premier coup',
    body: 'Si une interface a besoin d\'un mode d\'emploi, c\'est l\'interface qu\'il faut refaire.',
  },
];

const projects = [
  {
    slug: 'agentui',
    name: 'AgentUI',
    kind: 'Système d\'interfaces',
    tag: 'Produit',
    status: 'En production',
    role: 'Conception, développement, design',
    stack: ['JavaScript', 'CSS', 'Lua', 'NUI'],
    featured: true,
    cover: 'public/work/agentui-banking.jpg',
    coverAlt: 'Interface bancaire Fleeca : comptes, graphique hebdomadaire, virement par IBAN',
    summary:
      'Une seule couche d\'interface pour tout un serveur : un noyau qui charge les modules à la demande, et dix-huit écrans qui parlent le même langage.',
    lead:
      'AgentUI est la partie visible du serveur. Banque, garage, boutique, magasin de vêtements, HUD, chat, création de personnage, minijeux : tout passe par le même noyau, le même thème et le même vocabulaire d\'interaction.',
    sections: [
      {
        title: 'Le problème',
        body: [
          'Sur un serveur FiveM, chaque script arrive avec son interface. Une banque en bleu, un garage en rouge, un menu qui s\'ouvre avec Échap et un autre qui refuse de se fermer. Le joueur ne sait jamais à quoi s\'attendre, et le développeur réécrit dix fois la même modale.',
          'Le vrai coût n\'est pas visuel. Dix interfaces indépendantes, ce sont dix façons de gérer le focus, dix chargements de police, dix sources de fuite mémoire et autant de surfaces à sécuriser.',
        ],
      },
      {
        title: 'Ce que j\'ai construit',
        body: [
          'Un noyau unique qui charge chaque module à la demande, avec un ordre de priorité : le loadscreen et le HUD d\'abord, les gros panneaux ensuite.',
          'Autour de ce noyau, des canaux internes que le jeu utilise pour piloter l\'interface : thème (accent et couleur secondaire), langue, visibilité, audio. Un serveur change son accent sans toucher une ligne de CSS.',
        ],
        list: [
          'Banque Fleeca, ATM, boutique premium, superette LTD',
          'Garage, magasin de vêtements et son panneau staff',
          'HUD, chat, notifications, dialogues de saisie',
          'Création de personnage, écran d\'inconscience, minijeux de piratage',
          'Panneau de configuration en jeu, barre staff, écran de chargement',
        ],
      },
      {
        title: 'Décisions techniques',
        list: [
          'Un module = un dossier autonome (manifeste, HTML, CSS, JS, client Lua). On l\'ajoute ou on le retire sans toucher au reste.',
          'Les messages du jeu vers l\'interface passent par des canaux réservés dont les actions sont sur liste blanche : un message forgé ne peut pas piloter l\'UI.',
          'Les callbacks NUI sont typés par module, ce qui rend chaque écran testable isolément.',
          'Un harnais de développement rejoue les appels du jeu dans un navigateur : je conçois les écrans sans lancer FiveM. Ces fichiers ne sont référencés nulle part dans le manifeste, donc ils n\'existent pas côté serveur.',
        ],
      },
      {
        title: 'Résultat',
        body: [
          'Dix-huit écrans qui se ressemblent, se chargent quand il faut et se configurent depuis le jeu. Pour le joueur, un serveur qui a l\'air d\'avoir été pensé d\'un seul tenant. Pour l\'admin, un accent à changer et rien d\'autre.',
        ],
      },
    ],
    galleryNote:
      'Captures réalisées depuis le harnais de preview navigateur, avec des données de démonstration.',
    gallery: [
      { src: 'public/work/agentui-banking.jpg', caption: 'Banque Fleeca — comptes personnel et entreprise, suivi hebdomadaire, virement par IBAN' },
      { src: 'public/work/agentui-garage.jpg', caption: 'Garage — état du véhicule, moteur, carrosserie, carburant, sortie et transfert' },
      { src: 'public/work/agentui-shop.jpg', caption: 'Boutique premium — catégories, offres limitées, panier en jetons' },
      { src: 'public/work/agentui-clotshop.jpg', caption: 'Magasin de vêtements — essayage par pièce, variantes, panier' },
      { src: 'public/work/agentui-death.jpg', caption: 'Écran d\'inconscience — compte à rebours, état vital, appel de détresse' },
      { src: 'public/work/agentui-hack.jpg', caption: 'Minijeu de piratage — variante tuyaux, sous contrainte de temps' },
      { src: 'public/work/agentui-atm.jpg', caption: 'Distributeur Fleeca — retrait et dépôt en trois gestes' },
      { src: 'public/work/agentui-notification.jpg', caption: 'Notifications — quatre niveaux et un format avancé pour les avis' },
      { src: 'public/work/agentui-clotshopstaff.jpg', caption: 'Panneau staff du magasin — visibilité des pièces' },
      { src: 'public/work/agentui-input.jpg', caption: 'Dialogue de saisie — formulaire générique réutilisé par tous les modules' },
      { src: 'public/work/agentui-chat.jpg', caption: 'Chat — commandes, canal staff, annonces serveur' },
    ],
  },

  {
    slug: 'agentcore',
    name: 'AgentCore',
    kind: 'Base de serveur',
    tag: 'Produit',
    status: 'En production',
    role: 'Architecture, développement, support',
    stack: ['Lua', 'SQL', 'ESX', 'ox'],
    featured: true,
    cover: 'public/work/agentcore-sommaire.jpg',
    coverAlt: 'Sommaire de la visite guidée AgentCore : les neuf domaines de la base',
    summary:
      'La base qui fait gagner des mois : une cinquantaine de domaines de jeu déjà écrits, configurés et traduits, à ton logo et à tes couleurs.',
    lead:
      'AgentCore est le socle sur lequel un serveur ouvre. Administration, police, secours, garages, banque, immobilier, métiers, braquages, gangs, territoires : les systèmes sont déjà là, cohérents entre eux, et se règlent depuis une configuration unique.',
    sections: [
      {
        title: 'Le problème',
        body: [
          'Ouvrir un serveur, c\'est assembler cinquante scripts trouvés à cinquante endroits. Ils ne partagent ni base de données, ni conventions, ni niveau de sécurité. Le premier soir, ce n\'est pas le serveur qui tombe : c\'est l\'assemblage.',
          'Ceux qui partent de zéro y passent une année. Ceux qui achètent un pack héritent d\'une dette qu\'ils ne comprennent pas.',
        ],
      },
      {
        title: 'Ce que j\'ai construit',
        body: [
          'Une base modulaire où chaque système est activable, configurable et traduit. Les modules déclarent ce dont ils ont besoin, le noyau les charge dans l\'ordre, et la configuration reste au même endroit.',
          'Tout ce qui est visible par le joueur passe par AgentUI, ce qui évite l\'effet patchwork des bases assemblées.',
        ],
        list: [
          'Identité et apparence : création de personnage, garde-robe, papiers',
          'Économie : banque, factures, sociétés, tracées de bout en bout',
          'Véhicules : concession, garages, mécanique',
          'Métiers et activités légales, pour occuper un joueur sans lui donner une arme',
          'Services : police, secours, gouvernement, radio',
          'Criminalité : braquages, stupéfiants, organisations, territoires',
          'Logements et stockage',
          'Administration et sécurité : ce que voit le staff, et ce qui protège le serveur',
        ],
      },
      {
        title: 'Décisions techniques',
        list: [
          'Une cinquantaine de domaines traduits séparément : ajouter une langue ne demande pas de toucher au code.',
          'Configuration séparée du code, avec un panneau de réglages en jeu pour ce qui doit changer sans redémarrage.',
          'Webhooks Discord câblés dès la base : ce qui compte laisse une trace.',
          'Compatibilité ESX et ressources ox, pour rester dans l\'écosystème que les serveurs connaissent déjà.',
        ],
      },
    ],
    galleryNote:
      'Visite guidée intégrée à la base, capturée hors du jeu : en partie, le monde reste visible derrière la fenêtre.',
    gallery: [
      { src: 'public/work/agentcore-sommaire.jpg', caption: 'Sommaire de la visite — les neuf domaines couverts par la base' },
      { src: 'public/work/agentcore-showcase.jpg', caption: 'Visite guidée en jeu — le nouveau joueur est accompagné section par section' },
    ],
  },

  {
    slug: 'agent-gate',
    name: 'Agent Gate',
    kind: 'Licences et protection de scripts',
    tag: 'Produit',
    status: 'En production',
    role: 'Conception, développement, exploitation',
    stack: ['TypeScript', 'Node.js', 'SQLite', 'Docker', 'Lua'],
    summary:
      'Des semaines de travail ne devraient pas finir gratuitement sur un forum. Gate rend la copie inutilisable ailleurs.',
    lead:
      'Agent Gate est le service qui délivre, vérifie et révoque les licences des ressources. Un panneau web pour gérer les clients, un bot Discord pour la vie quotidienne, et un verrou côté ressource qui refuse de tourner ailleurs que là où il a été autorisé.',
    sections: [
      {
        title: 'Le problème',
        body: [
          'Une ressource FiveM part chez le client en clair. Elle est copiée le jour même, revendue la semaine suivante, et le développeur découvre son propre travail sur un forum.',
          'Les protections classiques cherchent à rendre le vol difficile. C\'est une course perdue : il suffit d\'une personne motivée.',
        ],
      },
      {
        title: 'Ce que j\'ai construit',
        body: [
          'Un service de licences signées cryptographiquement. La ressource ne contient pas le secret : elle contient de quoi vérifier une signature. Sans licence valide pour ce serveur, elle ne démarre pas.',
          'Autour du service, ce qu\'il faut pour l\'exploiter vraiment : un panneau web pour les clients et les licences, un bot Discord pour livrer et révoquer sans ouvrir un terminal, et des migrations pour faire évoluer la base sans casser l\'existant.',
        ],
      },
      {
        title: 'Décisions techniques',
        list: [
          'Licences signées en Ed25519 : la clé privée ne quitte jamais le serveur, la ressource ne fait que vérifier.',
          'Panneau web avec authentification Discord, pour que le client gère ses propres serveurs.',
          'Déploiement conteneurisé, migrations versionnées, tests côté Lua pour la partie embarquée.',
          'L\'objectif n\'est pas de rendre le vol difficile, mais de le rendre inutile : ce qui fuite ne fonctionne pas ailleurs.',
        ],
      },
    ],
  },

  {
    slug: 'agent-admin',
    name: 'Agent Admin',
    kind: 'Menu d\'administration',
    tag: 'Produit',
    status: 'En production',
    role: 'Conception, développement',
    stack: ['Lua', 'JavaScript', 'SQL'],
    summary:
      'Joueurs, véhicules, sanctions et historique dans un seul menu, sans jamais quitter la partie.',
    lead:
      'La modération casse l\'immersion de celui qui modère. Agent Admin réunit tout ce qu\'un staff fait vraiment dans un menu unique, pensé pour être utilisé à la manette d\'un serveur en pleine soirée.',
    sections: [
      {
        title: 'Ce que couvre le menu',
        list: [
          'Prise de service, préférences staff, ped de service imposé par grade',
          'Reports joueurs : file d\'attente, prise en charge, historique',
          'Liste des joueurs en ligne avec filtrage par statut',
          'Options véhicule et gestion personnelle',
          'Outils builder et options réservées aux hauts grades',
        ],
      },
      {
        title: 'Le principe',
        body: [
          'Un staff qui doit apprendre trois menus n\'en utilise aucun correctement. Tout est rangé par intention — ce que je veux faire — et pas par sous-système technique.',
          'Chaque action sensible laisse une trace : qui, quoi, quand. Un serveur se protège autant de ses joueurs que de ses propres droits mal distribués.',
        ],
      },
    ],
  },

  {
    slug: 'prop-forge',
    name: 'Prop Forge',
    kind: 'Outil de création d\'objets',
    tag: 'Outil',
    status: 'Outil interne',
    role: 'Conception, développement',
    stack: ['Python', 'Blender', 'Lua'],
    summary:
      'Un modèle 3D entre, un objet prêt pour FiveM sort.',
    lead:
      'Prop Forge est né d\'une frustration simple : passer plus de temps sur l\'outillage que sur la création. Le mapping FiveM demande une chaîne de conversion pénible, mal documentée, et hostile à ceux qui débutent.',
    sections: [
      {
        title: 'Ce que fait l\'outil',
        body: [
          'Il prend un modèle 3D et produit l\'objet prêt à être streamé : conversion, nommage, fichiers annexes et arborescence attendue par le jeu.',
          'Ce qui prenait une soirée et trois tutoriels contradictoires devient une étape unique, reproductible.',
        ],
      },
    ],
  },

  {
    slug: 'wasteland',
    name: 'Wasteland',
    kind: 'Framework post-apocalyptique',
    tag: 'Projet perso',
    status: 'Terrain d\'essai',
    role: 'Conception, développement',
    stack: ['Lua', 'SQL'],
    summary:
      'Survie, mort permanente, infection. Un monde où chaque décision coûte quelque chose.',
    lead:
      'Wasteland est mon terrain d\'essai. Les frameworks classiques supposent une ville, une économie, des métiers. Ici rien de tout ça : il fallait reprendre depuis la boucle de jeu elle-même.',
    sections: [
      {
        title: 'Pourquoi ce projet',
        body: [
          'C\'est là que j\'essaie les mécaniques qu\'aucun framework existant ne permet : mort permanente, contamination, ressources rares, conséquences durables.',
          'Ce qui tient la charge et le test finit régulièrement par nourrir mes produits. Ce qui ne tient pas reste ici.',
        ],
      },
    ],
  },

  {
    slug: 'ado',
    name: 'ADO',
    kind: 'Framework PvP',
    tag: 'Projet perso',
    status: 'Terrain d\'essai',
    role: 'Conception, développement',
    stack: ['Lua', 'SQL'],
    summary:
      'Une base pour les serveurs qui préfèrent l\'adrénaline au roleplay lent.',
    lead:
      'Tous les serveurs ne veulent pas d\'une ville. ADO est une base tournée combat, survie et rythme, où le joueur est dans l\'action dès la première minute.',
    sections: [
      {
        title: 'Le parti pris',
        body: [
          'Pas de métier, pas de banque, pas de vingt minutes avant de jouer. Le temps entre la connexion et la première décision intéressante est la seule métrique qui compte.',
        ],
      },
    ],
  },
];

const openSource = {
  title: 'ESX',
  body:
    'ESX fait tourner une grande partie des serveurs FiveM. J\'y contribue comme membre de l\'organisation officielle, parce qu\'un socle solide profite à tout le monde — y compris à ce que je construis dessus.',
  links: [
    { name: 'esx-framework / esx_core', meta: 'Le cœur du framework', href: 'https://github.com/esx-framework/esx_core' },
    { name: 'esx-framework', meta: 'L\'organisation et ses add-ons officiels', href: 'https://github.com/esx-framework' },
    { name: 'ASTROWwwW', meta: 'Mon profil GitHub', href: 'https://github.com/ASTROWwwW' },
  ],
};

const about = {
  lead: 'J\'ai commencé pour mes propres serveurs, je continue aujourd\'hui pour ceux des autres.',
  paragraphs: [
    'Tout est parti d\'un agacement. Des bases lourdes, des scripts qui cassent à la première mise à jour, des interfaces qui ne se ressemblent pas d\'un menu à l\'autre. Plutôt que de m\'en accommoder, j\'ai refait les choses à ma façon. C\'est devenu Agent Store.',
    'Aujourd\'hui je conçois des bases complètes, des interfaces et des systèmes de protection pour des serveurs francophones et anglophones. En parallèle, je contribue au framework ESX, le socle sur lequel tourne une grande partie de FiveM.',
    'Ce que je préfère, c\'est le soir de l\'ouverture. Des joueurs qui se connectent tous en même temps et rien qui bouge. Pas de crash, pas d\'exploit, pas de menu qui déborde. Juste des gens qui jouent.',
  ],
};

const contact = {
  lead:
    'Un script à créer, une base à installer, une question sur un produit. Prends le canal qui t\'arrange, je réponds généralement dans la journée.',
  channels: [
    { name: 'Discord', meta: 'Le plus rapide — sorties, entraide, réponse directe', href: site.discord, primary: true, external: true },
    { name: 'Agent Store', meta: 'Les produits et leur support', href: site.store, external: true },
    { name: 'Email', meta: site.email, href: 'mailto:' + site.email },
    { name: 'GitHub', meta: 'ASTROWwwW', href: site.github, external: true },
  ],
  brief: [
    { title: 'Ton serveur', body: 'Le framework que tu utilises, la taille de ta communauté, et si tu es déjà en ligne.' },
    { title: 'Ton besoin', body: 'Ce que tu veux obtenir, en quelques phrases. Pas besoin de cahier des charges.' },
    { title: 'Ton délai', body: 'Une date d\'ouverture, un événement, ou simplement quand ce sera prêt.' },
  ],
};

module.exports = { site, facts, skills, values, projects, openSource, about, contact };
