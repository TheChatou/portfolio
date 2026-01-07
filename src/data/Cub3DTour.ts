import type { TourStep } from "./types";

// cub3DTour.ts
// Same data-shape as transcendenceTour.ts & Hero42Tour.ts — ready to plug into StepNavigator.

export const CUB3D_TOUR: TourStep[] = [
  {
    id: "mandatory",
    label: "Mandatory",
    title: "Fondations mandatory (projet 42)",
    intro:
      "cub3D est un projet d’entraînement de l’école 42 : créer un raycaster façon Wolfenstein 3D en C avec miniLibX, du parsing au rendu temps réel. La partie mandatory met l’accent sur la justesse, la robustesse, et des inputs propres avant toute feature “bonus”.",
    focus: ["École 42", "C", "miniLibX", "Parsing", "Bases raycasting", "Robustesse"],
    myRole: [
      "Implémentation complète du mandatory : parsing .cub, validation, boucle de rendu et inputs",
      "Raycasting core + texturing des murs par orientation (N/S/E/W) + couleurs sol/plafond",
      "Stabilité “évaluation-ready” : sorties propres, erreurs propres, zéro surprise le jour J",
    ],
    media: [
      {
        kind: "video",
        src: "/cub3D/mandatory.mp4",
        alt: "Vidéo démo mandatory",
        caption:
          "Démo mandatory : parsing + déplacements + stabilité du rendu (la base qui rend les bonus possibles).",
        aspect: "1/1",
      },
    ],
  },

  {
    id: "level1-a",
    label: "Niveau 1 — A",
    title: "Niveau 1 : le labyrinthe du jardin (vibe Wolf3D classique)",
    intro:
      "Le Niveau 1 est pensé comme un labyrinthe lisible : navigation claire, silhouettes nettes, et un rythme FPS volontairement classique. L’idée : montrer un raycaster solide avec une DA au service de la compréhension.",
    focus: ["Level design", "DA", "Textures", "Lisibilité", "Navigation"],
    myRole: [
      "Définition de l’identité visuelle : Wolf3D réinterprété à travers Alice au Pays des Merveilles",
      "Création du layout et des assets pour guider le joueur dans le labyrinthe",
      "Polish du feeling caméra/mouvement pour une expérience stable et prévisible",
    ],
    media: [
      {
        kind: "video",
        src: "/cub3D/level1_1_noWM.mp4",
        alt: "Niveau 1 vidéo (partie 1)",
        caption: "Niveau 1 — partie 1 : entrée dans le labyrinthe et installation de l’ambiance.",
        aspect: "1/1",
      },
    ],
  },

  {
    id: "level1-b",
    label: "Niveau 1 — B",
    title: "Niveau 1 : repérer le Lapin Blanc",
    intro:
      "Le petit crochet narratif : Alice aperçoit le Lapin Blanc et commence la poursuite. Toujours un labyrinthe, mais avec une intention plus claire : indices visuels, rythme, et direction mieux suggérée.",
    focus: ["Narration", "DA", "Pacing", "Guidage"],
    myRole: [
      "Traduction du thème d’Alice en narration in-game, sans casser les contraintes “FPS rétro”",
      "Composition et assets pensés pour “tirer” doucement le joueur vers le beat suivant",
      "Base technique inchangée : pas de gadget, juste des fondamentaux qui servent l’histoire",
    ],
    media: [
      {
        kind: "video",
        src: "/cub3D/level1_2_noWM.mp4",
        alt: "Niveau 1 vidéo (partie 2)",
        caption: "Niveau 1 — partie 2 : la poursuite commence.",
        aspect: "1/1",
      },
    ],
  },

  {
    id: "level1-c",
    label: "Niveau 1 — C",
    title: "Niveau 1 : au fond du terrier",
    intro:
      "Le moment de bascule : du labyrinthe du jardin au terrier du lapin. C’est là que le projet arrête d’être “une map de démo” et commence à ressembler à une petite expérience scénarisée.",
    focus: ["Set-piece", "Transition", "Atmosphère", "Composition"],
    myRole: [
      "Conception de la transition comme un set-piece simple, efficace et lisible en contraintes raycast",
      "Ajustement des textures, repères d’échelle et impression de lumière pour rendre le passage intentionnel",
      "Maintien des perfs et de la stabilité tout en poussant la mise en scène",
    ],
    media: [
      {
        kind: "video",
        src: "/cub3D/level1_3_noWM.mp4",
        alt: "Niveau 1 vidéo (partie 3)",
        caption: "Niveau 1 — partie 3 : entrée dans le terrier.",
        aspect: "1/1",
      },
    ],
  },

  {
    id: "level2",
    label: "Niveau 2",
    title: "Niveau 2 : pièce “trippy” & séquence “DRINK ME” (shrink)",
    intro:
      "Le Niveau 2 bascule dans le surréel : Alice trouve la bouteille “DRINK ME”, rapetisse, et doit atteindre la petite porte. Ici, le raycasting ne se contente plus d’être “standard” : la caméra / projection demande des choix non triviaux.",
    focus: ["Niveau 2", "Twist gameplay", "Projection", "Maths", "Au-delà du bonus"],
    myRole: [
      "DA complète du Niveau 2 + création des assets (ambiance surréelle / trippy)",
      "Implémentation et réglage de la perspective “shrink” pour que ce soit cohérent et jouable",
      "Débordement volontaire du sujet “bonus” pour servir une mécanique narrative cohérente",
    ],
    media: [
      {
        kind: "video",
        src: "/cub3D/level2_noWM.mp4",
        alt: "Niveau 2 vidéo",
        caption: "Niveau 2 : DRINK ME → shrink → la petite porte.",
        aspect: "1/1",
      },
    ],
  },

  {
    id: "fullscreen-run",
    label: "Run complet",
    title: "Run complet : défaite → retour ASCII → victoire (mindset évaluation)",
    intro:
      "Capture plein écran en conditions réelles : une défaite, le retour propre en ASCII dans le terminal, puis une victoire avec la même sortie clean. Objectif : montrer contrôle, robustesse, et un comportement “évaluation-ready”, pas juste une jolie vidéo.",
    focus: ["Robustesse", "Évaluation", "Gestion d’erreurs", "Terminal/ASCII", "Polish"],
    myRole: [
      "États d’échec propres et compréhensibles (pas de crash, pas de chaos undefined)",
      "Alignement avec l’exigence 42 : mandatory stable d’abord, extras ensuite",
      "Présentation cohérente : moteur, narration, et discipline technique",
    ],
    media: [
      {
        kind: "video",
        src: "/cub3D/full_lose_win_noWM.mp4",
        alt: "Run complet avec défaite puis victoire, retour ASCII terminal",
        caption: "Run réel : défaite → terminal ASCII → victoire → terminal ASCII.",
        aspect: "16/9",
      },
    ],
  },
];
