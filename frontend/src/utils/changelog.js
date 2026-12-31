/**
 * Journal des nouveautés affiché sur l'écran titre (fenêtre « Nouveautés »).
 * Même contenu que les releases GitHub, plus récente en premier : ajouter une entrée en tête
 * à chaque nouvelle version. Les passages entre **doubles astérisques** s'affichent en gras.
 */
export const CHANGELOG = [
  {
    version: 'v2.2.0',
    title: 'Le show continue',
    date: '2026-12-31',
    summary:
      "Une erreur ne met plus forcément fin à la partie : on peut continuer jusqu'à la question 15. Et l'écran titre raconte désormais l'histoire du jeu.",
    sections: [
      {
        emoji: '🔁',
        title: 'Continuer après une erreur',
        items: [
          'Après une mauvaise réponse ou un temps écoulé, un bouton **Continuer** reprend la partie à la question suivante (mode solo).',
          'Votre gain est **figé** à celui de la première erreur : la suite se joue pour l’honneur.',
          'Chaque erreur est comptée, et un **badge** rappelle pendant la partie votre gain retenu et vos erreurs.',
          'À la fin de la série, un **bilan** affiche votre nombre de bonnes réponses sur 15.',
        ],
      },
      {
        emoji: '🛡️',
        title: 'Moins de fausses manœuvres',
        items: [
          'Une **confirmation** est demandée avant de continuer, et avant de rejouer : la partie recommence alors de zéro.',
        ],
      },
      {
        emoji: '📜',
        title: 'Nouveautés',
        items: ['Ce **journal des nouveautés**, accessible depuis l’écran titre.'],
      },
    ],
  },
  {
    version: 'v2.1.0',
    title: 'Un son de qualité télé',
    date: '2026-12-18',
    summary:
      'Les musiques s’enchaînent en fondu, comme à la télé, et le plateau tient sur tous les écrans, du téléphone à la TV.',
    sections: [
      {
        emoji: '🔊',
        title: 'Son',
        items: [
          '**Les musiques s’enchaînent en fondu** : plus aucune coupure sèche entre la question, la réponse finale et le verdict.',
          'Les **jingles de victoire sont plus courts** : la question suivante arrive plus vite.',
          'La musique de l’écran **« Question N pour X € »** démarre pile avec son apparition et continue tant que l’animateur n’a pas lancé la question.',
          'Les sons sont plus légers, et **disponibles même sans connexion**.',
          'Si le navigateur bloque la musique d’intro, **un bouton permet de la lancer**.',
          'Après **« Temps écoulé »**, le son d’au revoir se joue bien après le jingle.',
        ],
      },
      {
        emoji: '📺',
        title: 'Affichage',
        items: [
          '**Le plateau tient sur l’écran sans faire défiler**, du téléphone jusqu’à la télé, avec des textes plus grands sur grand écran.',
          'Le chrono indique **« En pause »** pendant que la réponse est verrouillée.',
          'Les jokers sont **grisés** quand on ne peut pas les utiliser.',
          'Les boutons ne sautent plus d’une étape à l’autre, et sont **plus faciles à toucher** sur téléphone.',
          'L’écran de fin a été repensé, et la liste des 15 questions est entièrement visible pendant la préparation.',
        ],
      },
      {
        emoji: '🔞',
        title: 'Thèmes',
        items: ['Les thèmes pour adultes sont **masqués par défaut** et s’affichent avec un interrupteur.'],
      },
    ],
  },
  {
    version: 'v2.0.0',
    title: 'Comme sur le plateau',
    date: '2026-11-16',
    summary:
      'Une nouvelle façon de jouer, pensée pour une soirée avec un animateur : les réponses apparaissent une à une et le studio vit au rythme de l’enjeu.',
    sections: [
      {
        emoji: '🎤',
        title: 'L’animateur mène le jeu',
        items: [
          '**Les réponses A, B, C et D apparaissent une par une**, au rythme de l’animateur, avant que le joueur puisse choisir.',
          'Le **chrono** ne démarre qu’une fois toutes les réponses affichées.',
          '**Tout se pilote avec la barre Espace**, les flèches ou une télécommande de présentation : afficher une réponse, révéler le verdict, passer à la question suivante.',
        ],
      },
      {
        emoji: '💡',
        title: 'Ambiance',
        items: [
          '**L’éclairage du studio s’assombrit** à mesure que l’enjeu grimpe, et devient plus tendu à partir de la question 6.',
          'Une **pluie de confettis** salue chaque palier et le million.',
          'La pyramide s’anime au moment du verdict.',
          'Une **musique accompagne le joueur qui part avec ses gains**.',
        ],
      },
    ],
  },
  {
    version: 'v1.6.0',
    title: 'Une vraie application',
    date: '2026-05-27',
    summary: 'Le jeu s’installe comme une application et fonctionne même sans connexion internet.',
    sections: [
      {
        emoji: '📲',
        title: 'Installation',
        items: ['**Le jeu s’installe sur l’écran d’accueil** de votre téléphone ou de votre ordinateur, comme une application.'],
      },
      {
        emoji: '✈️',
        title: 'Hors ligne',
        items: ['**Il fonctionne même sans connexion internet**, sons compris.'],
      },
      {
        emoji: '🔄',
        title: 'Mises à jour',
        items: ['Quand une nouvelle version est en ligne, une **bannière propose de mettre le jeu à jour**.'],
      },
      {
        emoji: '⚡',
        title: 'Rapidité',
        items: ['Les sons sont chargés au fil de la partie : **le jeu démarre plus vite** et reste fluide, même sur un vieux téléphone.'],
      },
    ],
  },
  {
    version: 'v1.5.0',
    title: 'Comment jouer',
    date: '2026-05-11',
    summary: 'Une nouvelle page d’accueil et un guide « Comment jouer » pour découvrir les règles.',
    sections: [
      {
        emoji: '🏠',
        title: 'Accueil',
        items: ['**Nouvelle page d’accueil**, plus claire, pour choisir son mode de jeu.'],
      },
      {
        emoji: '📘',
        title: 'Aide',
        items: ['Une fenêtre **« Comment jouer »** explique les règles, les jokers, les paliers et la création de thèmes.'],
      },
      {
        emoji: '✏️',
        title: 'Préparation',
        items: ['La page de préparation des questions a été réorganisée.'],
      },
    ],
  },
  {
    version: 'v1.4.0',
    title: 'Plus lisible, plus accessible',
    date: '2026-05-08',
    summary: 'Des contrastes revus partout et un jeu qui se pilote entièrement au clavier.',
    sections: [
      {
        emoji: '👀',
        title: 'Lisibilité',
        items: [
          '**Meilleurs contrastes** partout, notamment sur les paliers déjà franchis de la pyramide.',
          'Le **palier en cours** et les **paliers garantis** se repèrent au premier coup d’œil.',
          'Les pourcentages du vote du public sont écrits plus gros.',
          'Un **nom s’affiche sous chaque joker**.',
          'L’écran de fin prend la **couleur du résultat** : victoire ou défaite.',
        ],
      },
      {
        emoji: '♿',
        title: 'Accessibilité',
        items: [
          '**Le jeu se pilote entièrement au clavier**, avec un repère visible sur l’élément sélectionné.',
          'Les boutons sont décrits pour les lecteurs d’écran.',
          'Les animations sont réduites si votre appareil le demande.',
          'Les actions irréversibles (supprimer, quitter) ont un **bouton rouge**.',
        ],
      },
      {
        emoji: '❓',
        title: 'Questions',
        items: ['Les questions des thèmes fournis ont été mises à jour.'],
      },
    ],
  },
  {
    version: 'v1.3.1',
    title: 'Correctif de la mauvaise réponse',
    date: '2026-05-03',
    summary: 'La mauvaise réponse retrouve sa couleur et son animation.',
    sections: [
      {
        emoji: '🛠️',
        title: 'Corrections',
        items: ['Une **mauvaise réponse** s’affiche de nouveau avec la bonne couleur et la bonne animation.'],
      },
      {
        emoji: '📖',
        title: 'Présentation',
        items: ['La page de présentation du projet montre des **captures d’écran** du jeu et des règles corrigées.'],
      },
    ],
  },
  {
    version: 'v1.3.0',
    title: 'Réglage du volume',
    date: '2026-04-30',
    summary: 'On peut enfin régler le volume, et les jokers deviennent plus réalistes.',
    sections: [
      {
        emoji: '🔊',
        title: 'Volume',
        items: ['**Un bouton permet de couper le son ou de régler le volume.** Votre réglage est retenu pour les parties suivantes.'],
      },
      {
        emoji: '🃏',
        title: 'Des jokers plus réalistes',
        items: [
          '**L’ami au téléphone** est très fiable sur les premières questions, puis de moins en moins sûr de lui en approchant du million.',
          '**Le public** se laisse moins piéger par les questions tournées à la négative (« Laquelle n’est pas… »).',
        ],
      },
      {
        emoji: '🛠️',
        title: 'Corrections',
        items: ['Correction d’un problème qui empêchait la mise en ligne du site.'],
      },
    ],
  },
  {
    version: 'v1.2.0',
    title: 'Jouable sur téléphone',
    date: '2026-04-25',
    summary: 'Le jeu s’adapte aux petits écrans, et tous les sons passent en meilleure qualité.',
    sections: [
      {
        emoji: '📱',
        title: 'Sur mobile',
        items: [
          '**Le jeu s’adapte aux petits écrans** : la pyramide des gains s’ouvre dans un panneau, et une barre en bas de l’écran regroupe les boutons utiles.',
          'Le bouton **« Partir avec mes gains »** est accessible sur téléphone.',
          'L’image de fond ne bouge plus quand on fait défiler la page.',
        ],
      },
      {
        emoji: '🎮',
        title: 'Partie',
        items: [
          'Une **confirmation** est demandée avant de quitter la partie ou de partir avec ses gains.',
          'Avant la première question, un écran **« Pour 200 € »** lance la partie.',
        ],
      },
      {
        emoji: '🔊',
        title: 'Son',
        items: [
          '**Tous les sons ont été remplacés** par des versions de meilleure qualité.',
          'Les enchaînements entre les sons sont plus naturels, sans blanc ni décalage.',
          'Le son de la réponse finale fonctionne de nouveau sur les paliers.',
        ],
      },
    ],
  },
  {
    version: 'v1.1.0',
    title: 'Des jokers plus vivants',
    date: '2026-04-21',
    summary: 'L’ami au téléphone réfléchit et le public vote en plusieurs étapes, comme à la télé.',
    sections: [
      {
        emoji: '🃏',
        title: 'Jokers',
        items: [
          '**L’ami au téléphone prend le temps de réfléchir** avant de répondre, comme à la télé.',
          '**Le vote du public se déroule en plusieurs étapes**, avec des messages qui vous font patienter jusqu’aux résultats.',
          'Le son des jokers ne se coupe plus au mauvais moment.',
          'Les pourcentages du public ne restent plus affichés à la question suivante.',
        ],
      },
      {
        emoji: '🛠️',
        title: 'Corrections',
        items: ['Le montant gagné affiché en fin de partie est de nouveau juste.', 'Nouvelle image de fond du plateau.'],
      },
    ],
  },
  {
    version: 'v1.0.0',
    title: 'Première mise en ligne',
    date: '2026-04-20',
    summary: 'Le jeu est accessible en ligne pour la première fois, avec vos propres thèmes de questions.',
    sections: [
      {
        emoji: '🎨',
        title: 'Vos propres thèmes',
        items: [
          '**Créez vos thèmes de questions**, puis modifiez-les ou supprimez-les quand vous voulez. Ils restent enregistrés dans votre navigateur.',
          'Une confirmation est demandée avant de supprimer un thème.',
        ],
      },
      {
        emoji: '🗂️',
        title: 'Nouveaux thèmes',
        items: ['De nouvelles catégories de questions, dont des **thèmes pour adultes (18+)**.'],
      },
      {
        emoji: '🎬',
        title: 'Ambiance',
        items: [
          'Une **musique d’intro** accueille les joueurs.',
          'Des sons retravaillés pour coller davantage à l’émission.',
          'À partir de la **question 6**, la bonne réponse n’apparaît que lorsque l’animateur décide de la révéler, pour faire monter le suspense.',
          'Une nouvelle pyramide des gains et de nouvelles phrases pour l’ami au téléphone.',
        ],
      },
      {
        emoji: '🛋️',
        title: 'Confort',
        items: [
          'Vos réglages de partie (mode, chrono, joueurs) sont gardés le temps de la session.',
          'Fonction cachée : un clic sur un palier de la pyramide fait sauter directement à cette question.',
        ],
      },
    ],
  },
  {
    version: 'v0.1.0',
    title: 'Le prototype',
    date: '2026-04-19',
    neverReleased: true,
    summary: 'La toute première version du jeu, avant sa mise en ligne.',
    sections: [
      {
        emoji: '🧪',
        title: 'Au programme',
        items: [
          'Le principe de base est là : **15 questions**, une **pyramide des gains** et **trois jokers** (50:50, appel à un ami, vote du public).',
          'Premiers sons et premières transitions entre les questions.',
        ],
      },
    ],
  },
];

export const CURRENT_VERSION = CHANGELOG[0].version;

const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

/** '2026-12-18' → '18 déc. 2026' (sans passer par Date, pour éviter tout décalage de fuseau). */
export function formatReleaseDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

/** Découpe un texte autour des passages **en gras**. */
export function splitBold(text) {
  return text
    .split(/\*\*(.+?)\*\*/)
    .map((part, index) => ({ text: part, bold: index % 2 === 1 }))
    .filter((part) => part.text !== '');
}
