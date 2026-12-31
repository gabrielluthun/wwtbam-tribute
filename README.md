<div align="center">

# Qui veut gagner des millions ?

**Le jeu télévisé, chez vous** : 15 questions, 3 jokers, un animateur et un million d'euros (fictif) au sommet de la pyramide.

[![Version](https://img.shields.io/badge/version-v2.2.0-FFD700?style=for-the-badge)](https://github.com/gabrielluthun/wwtbam-tribute/releases/latest)
[![Jouer en ligne](https://img.shields.io/badge/jouer-en%20ligne-00E5FF?style=for-the-badge&logo=vercel&logoColor=black)](https://wwtbam-tribute.vercel.app)
[![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8?style=for-the-badge)](#-une-vraie-application)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)

### [▶ Jouer maintenant](https://wwtbam-tribute.vercel.app)

![Une question à 12 000 €, la réponse B sélectionnée, et la pyramide des gains](./docs/screenshots/partie-question.jpg)

</div>

Préparez **15 questions** (ou choisissez un thème tout prêt), puis montez les **15 paliers** jusqu'au million, en solo ou à deux. Pensé pour les **soirées entre amis**, en famille ou en classe, avec un **animateur** qui mène le show depuis son clavier ou une télécommande.

> Projet **ludique et non officiel**, hommage au format télévisé.

---

## Sommaire

- [Nouveautés de la v2.2.0](#-nouveautés-de-la-v220)
- [Aperçu en images](#-aperçu-en-images)
- [Fonctionnalités](#-fonctionnalités)
- [Mener le jeu au clavier](#-mener-le-jeu-au-clavier)
- [Règles et paliers](#-règles-et-paliers)
- [Déroulé d'une partie](#-déroulé-dune-partie)
- [Historique des versions](#-historique-des-versions)
- [Lancer le projet en local](#-lancer-le-projet-en-local)
- [Une vraie application](#-une-vraie-application)
- [Technologies](#-technologies)
- [Structure du dépôt](#-structure-du-dépôt)

---

## ✨ Nouveautés de la v2.2.0

**Le show continue** : une erreur ne met plus forcément fin à la partie.

- 🔁 **Continuer après une erreur** : après une mauvaise réponse ou un temps écoulé, le bouton **Continuer** reprend la partie à la question suivante (mode solo).
- 🔒 **Gain figé** : vous repartez avec le gain de votre première erreur, la suite se joue pour l'honneur. Un **badge** rappelle votre gain retenu et vos erreurs.
- 🏁 **Bilan de fin de série** : votre nombre de bonnes réponses sur 15.
- 🛡️ **Moins de fausses manœuvres** : une confirmation est demandée avant de continuer et avant de rejouer.
- 📜 **Journal des nouveautés** : le lien **« v2.2.0 · Nouveautés »** de l'écran titre retrace chaque version du jeu.

<table>
  <tr>
    <td width="50%"><img src="./docs/screenshots/erreur-continuer.jpg" alt="Écran « Mauvaise réponse ! » avec les boutons Rejouer, Continuer et Accueil"></td>
    <td width="50%"><img src="./docs/screenshots/mode-continuer.jpg" alt="Question 9 en mode continuer, avec le badge « Gain retenu 1 500 € · 1 erreur »"></td>
  </tr>
  <tr>
    <td align="center"><sub>Après une erreur : <b>Rejouer</b>, <b>Continuer</b> ou revenir à l'accueil</sub></td>
    <td align="center"><sub>En mode continuer, le badge remplace « Partir avec… »</sub></td>
  </tr>
</table>

---

## 📸 Aperçu en images

<table>
  <tr>
    <td width="50%"><img src="./docs/screenshots/accueil.jpg" alt="Écran titre avec les modes Solo et Multijoueur"></td>
    <td width="50%"><img src="./docs/screenshots/themes.jpg" alt="Choix d'un thème parmi les thèmes fournis"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Écran titre</b> : solo, multijoueur, guide et nouveautés</sub></td>
    <td align="center"><sub><b>Thèmes prêts à jouer</b>, modifiables à volonté</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="./docs/screenshots/partie-verdict.jpg" alt="Verdict : la réponse B en rouge, la bonne réponse C en vert"></td>
    <td width="50%"><img src="./docs/screenshots/nouveautes.jpg" alt="Fenêtre des nouveautés avec la frise des versions"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Le verdict</b> : la pyramide retombe sur le dernier palier garanti</sub></td>
    <td align="center"><sub><b>Les nouveautés</b>, version par version</sub></td>
  </tr>
</table>

<p align="center">
  <img src="./docs/screenshots/mobile.jpg" alt="Le jeu sur téléphone, avec le badge du mode continuer en bas de l'écran" width="280">
  <br>
  <sub><b>Sur téléphone</b> : le plateau tient sur l'écran, les actions sont regroupées en bas</sub>
</p>

---

## 🎯 Fonctionnalités

| | Domaine | Ce que vous obtenez |
|---|---|---|
| 🎮 | **Modes** | Solo, ou **multijoueur local** à 2 avec tours alternés et scores |
| 🎤 | **Animateur** | Réponses A → D révélées **une par une** ; à partir de la question 6, la bonne réponse n'apparaît que lorsque l'animateur la **révèle** |
| 🔁 | **Continuer** | Après une erreur (solo) : reprise à la question suivante, gain figé, erreurs comptées, bilan final |
| 🗂️ | **Thèmes** | 7 thèmes fournis de 15 questions (culture générale, sport, cinéma, musique, sciences, jeux vidéo, animés & manga), 2 thèmes pour adultes **masqués par défaut**, et **vos propres thèmes** enregistrés dans le navigateur |
| 🔀 | **Ordre** | Option pour **mélanger** les questions ; les montants suivent toujours la progression 1 → 15 |
| 🃏 | **Jokers** | **50:50**, **appel à un ami** (fiable au début, hésitant vers le million) et **vote du public** (qui se méfie des questions à la négative), une fois chacun |
| ⏱️ | **Chrono** | Optionnel, de **10 à 120 s** ; il attend que toutes les réponses soient affichées et se met en pause pendant les jokers et le verdict |
| 💡 | **Ambiance** | Éclairage de studio qui s'assombrit avec l'enjeu, confettis aux paliers et au million, musiques qui s'enchaînent en fondu |
| 🔊 | **Son** | Volume réglable et mémorisé ; musique d'intro relançable si le navigateur la bloque |
| 📦 | **Partage** | **Import et export** des quiz en **JSON** |
| 📲 | **Application** | Installable, jouable **hors ligne**, mise à jour en un clic |
| ♿ | **Accessibilité** | Jeu entièrement jouable au clavier, contrastes soignés, lecteurs d'écran, animations réduites sur demande |

---

## 🎤 Mener le jeu au clavier

La **barre Espace**, la **flèche droite** et **Page suivante** font avancer le show. Une télécommande de présentation, qui envoie ces touches, fait donc l'affaire.

| Moment | Effet de la touche |
|---|---|
| Écran d'intro « Pour 200 € » | Lance l'intro, puis débute la partie |
| Question en cours | Affiche la réponse suivante (A, puis B, C, D) |
| « C'est mon dernier mot ! » validé (question 6 et plus) | Révèle le verdict |
| Écran « Question N pour X € » | Passe à la question suivante |

---

## 📏 Règles et paliers

- Une **mauvaise réponse** termine la manche : vous repartez avec le **dernier palier garanti** déjà franchi, sinon **0 €**.
- Vous pouvez **partir avec vos gains** à tout moment, avec le montant de la dernière question réussie.
- Avec le **chrono**, un temps écoulé compte comme une mauvaise réponse.
- En **solo**, **Continuer** permet de jouer les questions restantes : le gain reste celui de la première erreur, et chaque erreur est comptée jusqu'au bilan.

| # | Montant | Palier garanti |
|---:|---:|:---:|
| 15 | **1 000 000 €** | 🏆 |
| 14 | 300 000 € | |
| 13 | 150 000 € | |
| 12 | 100 000 € | |
| 11 | 72 000 € | |
| 10 | **48 000 €** | ✅ |
| 9 | 24 000 € | |
| 8 | 12 000 € | |
| 7 | 6 000 € | |
| 6 | 3 000 € | |
| 5 | **1 500 €** | ✅ |
| 4 | 800 € | |
| 3 | 500 € | |
| 2 | 300 € | |
| 1 | 200 € | |

---

## 🎬 Déroulé d'une partie

1. **Écran titre** : choisissez **Jouer seul** ou **Multijoueur**.
2. **Préparation** : écrivez vos 15 questions, **ou** chargez un thème, **ou** importez un fichier JSON. Réglez le chrono et le mélange dans **Options supplémentaires**.
3. **Partie** : l'animateur révèle les réponses, le joueur choisit et valide avec **« C'est mon dernier mot ! »**, les jokers aident en cas de doute.
4. **Fin de partie** : rejouez, continuez après une erreur, ou exportez votre quiz pour la prochaine soirée.

---

## 📅 Historique des versions

Le détail de chaque version est dans les [releases GitHub](https://github.com/gabrielluthun/wwtbam-tribute/releases) et dans la fenêtre **Nouveautés** du jeu.

| Version | Date | En bref |
|---|---|---|
| [**v2.2.0**](https://github.com/gabrielluthun/wwtbam-tribute/releases/tag/v2.2.0) | 31 déc. 2026 | **Le show continue** : continuer après une erreur, journal des nouveautés |
| [v2.1.0](https://github.com/gabrielluthun/wwtbam-tribute/releases/tag/v2.1.0) | 18 déc. 2026 | **Un son de qualité télé** : fondus, jingles raccourcis, plateau adapté à tous les écrans |
| [v2.0.0](https://github.com/gabrielluthun/wwtbam-tribute/releases/tag/v2.0.0) | 16 nov. 2026 | **Comme sur le plateau** : l'animateur mène le jeu, éclairage et confettis |
| [v1.6.0](https://github.com/gabrielluthun/wwtbam-tribute/releases/tag/v1.6.0) | 27 mai 2026 | **Une vraie application** : installable et jouable hors ligne |
| [v1.5.0](https://github.com/gabrielluthun/wwtbam-tribute/releases/tag/v1.5.0) | 11 mai 2026 | **Comment jouer** : nouvel accueil et guide des règles |
| [v1.4.0](https://github.com/gabrielluthun/wwtbam-tribute/releases/tag/v1.4.0) | 8 mai 2026 | **Plus lisible, plus accessible** |
| [v1.3.1](https://github.com/gabrielluthun/wwtbam-tribute/releases/tag/v1.3.1) | 3 mai 2026 | Correctif de la mauvaise réponse |
| [v1.3.0](https://github.com/gabrielluthun/wwtbam-tribute/releases/tag/v1.3.0) | 30 avr. 2026 | **Réglage du volume** et jokers plus réalistes |
| [v1.2.0](https://github.com/gabrielluthun/wwtbam-tribute/releases/tag/v1.2.0) | 25 avr. 2026 | **Jouable sur téléphone**, sons de meilleure qualité |
| [v1.1.0](https://github.com/gabrielluthun/wwtbam-tribute/releases/tag/v1.1.0) | 21 avr. 2026 | **Des jokers plus vivants** |
| [v1.0.0](https://github.com/gabrielluthun/wwtbam-tribute/releases/tag/v1.0.0) | 20 avr. 2026 | **Première mise en ligne**, avec vos propres thèmes |
| [v0.1.0](https://github.com/gabrielluthun/wwtbam-tribute/releases/tag/v0.1.0) | 19 avr. 2026 | Le prototype, jamais mis en ligne |

---

## 💻 Lancer le projet en local

Le jeu tourne **entièrement dans le navigateur** : aucun serveur n'est nécessaire pour jouer.

**Prérequis** : Node.js en version LTS récente (20 ou plus) et un navigateur à jour.

```bash
cd frontend
npm install
npm start
```

Le jeu s'ouvre sur **http://localhost:3000**. Le projet déclare aussi **Yarn 1** (`yarn install` puis `yarn start`).

| Commande | Rôle |
|---|---|
| `npm start` | Serveur de développement |
| `npm run build` | Version de production dans `frontend/build` |
| `npm test` | Tests automatisés (Jest) |

---

## 📲 Une vraie application

En production, le jeu est une **application web progressive (PWA)** :

- **Installable** sur l'écran d'accueil d'un téléphone ou d'un ordinateur, en plein écran.
- **Hors ligne** : l'interface est mise en cache dès la première visite, et les sons et images au fil de la partie.
- **Mises à jour** : quand une nouvelle version est en ligne, une bannière propose **Mettre à jour**.

Le service worker n'est pas actif avec `npm start`. Pour tester l'application installable en local :

```bash
cd frontend
npm run build
npx serve -s build
```

Vos thèmes personnalisés restent dans le **stockage local** du navigateur.

---

## 🧰 Technologies

| | |
|---|---|
| **Interface** | React 19, React Router 7, Tailwind CSS 3, Framer Motion, Lucide (icônes), Radix UI |
| **Outillage** | Create React App via Craco, Jest |
| **Application** | Workbox (service worker, cache hors ligne) |
| **Hébergement** | Vercel, déployé à chaque mise à jour de `main` |
| **Données** | Tout reste côté navigateur : `localStorage` pour les thèmes et le volume, `sessionStorage` pour la partie en cours |

---

## 📁 Structure du dépôt

```
wwtbam-tribute/
├── frontend/                 # Le jeu (React + PWA)
│   ├── public/               # index.html, manifeste, icônes, fond du plateau
│   └── src/
│       ├── asset/sounds/     # Musiques et jingles
│       ├── components/       # Réponses, jokers, pyramide, fenêtres, badge…
│       ├── game/             # Règles : états, durées, jokers, continuer après erreur
│       ├── hooks/            # Logique de partie (useGame), chrono, préparation
│       ├── pages/            # Accueil, préparation, partie
│       ├── setup/            # Validation, import / export JSON
│       └── utils/            # Paliers, thèmes, sons, journal des nouveautés
├── backend/                  # API FastAPI héritée du prototype, non utilisée par le jeu
└── docs/screenshots/         # Captures de ce README
```

---

<div align="center">

Créé par **gabri_ailes** et **Shivii**, juste pour le plaisir 🎉

<sub>Ce dépôt est un hommage au format télévisé ; il n'est pas affilié aux ayants droit de l'émission originale.</sub>

</div>
