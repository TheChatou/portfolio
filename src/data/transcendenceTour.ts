import type { TourStep } from "./types";

export const TRANSCENDENCE_TOUR: TourStep[] = [
  {
    id: "home",
    label: "Accueil",
    title: "Entrer dans la plateforme",
    intro:
      "Un aperçu rapide du produit : une plateforme multijoueur temps réel avec une identité éditoriale forte. Objectif : clarté d’abord, style ensuite (et ensuite seulement on fait les malins).",
    focus: ["UI", "DA", "Hiérarchie d’information"],
    myRole: [
      "Architecture frontend et intégration UI",
      "Définition de l’identité visuelle globale et du système de layout",
    ],
    media: [
      {
        kind: "image",
        src: "/transcendence/home.png",
        alt: "Parcours page d’accueil Transcendence",
        caption: "Landing → navigation → points d’entrée vers les jeux.",
      },
    ],
  },
  {
    id: "register",
    label: "Inscription",
    title: "Onboarding & authentification",
    intro:
      "Inscription / connexion pensées pour être rapides et sans friction, avec du feedback clair et des choix sûrs par défaut.",
    focus: ["UX", "Formulaires", "États de feedback"],
    myRole: [
      "Implémentation des parcours UI d’auth et des feedbacks de formulaire",
      "Polish UX (erreurs, empty states, microcopy)",
    ],
    media: [
      {
        kind: "image",
        src: "/transcendence/login.png",
        alt: "Parcours d’inscription",
        caption: "Inscription → validation → confirmation.",
      },
    ],
  },
  {
    id: "profile",
    label: "Profil",
    title: "Identité joueur & statistiques",
    intro:
      "Une page profil qui rend l’identité lisible : avatar, historique, et stats utiles — sans noyer l’utilisateur sous une encyclopédie.",
    focus: ["UX", "UI stats", "Layout"],
    myRole: [
      "Construction de la page profil (layout + composants)",
      "Design de blocs stats lisibles et patterns d’historique",
    ],
    media: [
      {
        kind: "image",
        src: "/transcendence/profile.png",
        alt: "Parcours page profil",
        caption: "Identité → stats → matchs récents.",
      },
    ],
  },
  {
    id: "hub",
    label: "Jeux",
    title: "Game hub : choisir son mode",
    intro:
      "Un point d’entrée clair pour lancer une partie vite ou organiser des sessions compétitives. La navigation vise un objectif simple : moins de clics, plus de jeu.",
    focus: ["UX", "Navigation", "Parcours produit"],
    myRole: [
      "Implémentation des écrans hub et des patterns de navigation",
      "Cohérence UI entre les modules",
    ],
    media: [
      {
        kind: "image",
        src: "/transcendence/hubGames.png",
        alt: "Parcours du hub de jeux",
        caption: "Choisir un jeu → choisir un mode → démarrer.",
      },
    ],
  },
  {
    id: "tournament",
    label: "Tournoi",
    title: "Créer un tournoi",
    intro:
      "La création de tournoi se concentre sur la clarté des décisions : mode, contraintes, et confirmation immédiate de “ce qui va se passer ensuite”.",
    focus: ["UX", "Formulaires", "Logique produit"],
    myRole: [
      "Design + intégration de l’UI de création de tournoi",
      "Gestion des cas limites et feedback utilisateur clair",
    ],
    media: [
      {
        kind: "image",
        src: "/transcendence/Tournament.png",
        alt: "Parcours création de tournoi",
        caption: "Mode → réglages → confirmation → lobby.",
      },
    ],
  },
  {
    id: "match",
    label: "Match",
    title: "Expérience en match (Pong)",
    intro:
      "Une UI de match pensée pour être lisible instantanément : score, états, contrôles. Le module est codé en TypeScript et intégré comme un composant autonome.",
    focus: ["Module de jeu", "Canvas", "UI d’états"],
    myRole: [
      "Développement du module Pong en TypeScript (frontend)",
      "Design des overlays de match et affichage des états de jeu",
    ],
    media: [
      {
        kind: "video",
        src: "/transcendence/tGame.mp4",
        alt: "Gameplay match Pong",
        caption: "Séquence de match en tournoi.",
      },
    ],
  },
  {
    id: "snake",
    label: "Snake",
    title: "Second module : CrossWord Snake",
    intro:
      "Un module complémentaire pour varier la plateforme : réflexes arcade + jeu de lettres. Conçu rapidement, puis itéré jusqu’à ce que ce soit clair et fun (dans cet ordre).",
    focus: ["Game design", "TypeScript", "Systèmes"],
    myRole: [
      "Conception du concept Snake × mots croisés et des règles",
      "Premier prototype jouable + intégration UI",
    ],
    media: [
      {
        kind: "video",
        src: "/transcendence/snake.mp4",
        alt: "Démo CrossWord Snake",
        caption: "Lettres, zones, et progression du mot croisé.",
      },
    ],
  },
  {
    id: "credits",
    label: "Crédits",
    title: "Finitions & crédits",
    intro:
      "Une fin propre, ça compte : crédits, cohérence, et polish. J’ai surtout veillé à ce que le projet se “tienne” comme un produit complet.",
    focus: ["Polish", "Cohérence", "Présentation"],
    myRole: [
      "Pass de polish UI sur l’ensemble des pages",
      "Mise en page et finalisation de la page crédits",
    ],
    media: [
      {
        kind: "video",
        src: "/transcendence/credits.mp4",
        alt: "Parcours page crédits",
        caption: "Boucler la boucle avec une finition cohérente.",
      },
    ],
  },
];
