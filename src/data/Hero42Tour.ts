import type { TourStep } from "./types";

// 42Hero tour — same shape as TRANSCENDENCE_TOUR (no new types needed)
// Rename: Hero42 in names/variables, ready to plug into the same UI.

export const Hero42_TOUR: TourStep[] = [
  {
    id: "overview",
    label: "Aperçu",
    title: "Une vraie borne embarquée, construite vite… et faite pour jouer",
    intro:
      "42Hero est une borne d’arcade rythmique deux joueurs, construite par une équipe de trois pour l’inauguration de 42Up (nouveau bâtiment du campus 42 Paris). Boutons, LEDs, son, fabrication : tout devait s’aligner, et surtout offrir une expérience fun et immédiate (pas un prototype fragile).",
    focus: ["Embarqué", "Temps réel", "Arcade", "Projet d’équipe"],
    myRole: [
      "Pilotage : direction de conception de la borne + logique gameplay centrale",
      "Système musical (adaptation/compilation + intégration côté code)",
    ],
    media: [
      {
        kind: "image",
        src: "/42Hero/FullBorne.JPG",
        alt: "42Hero build final — vue de face",
        caption: "Build final : compact, lisible, et prêt à encaisser des vrais joueurs.",
      },
      {
        kind: "image",
        src: "/42Hero/Playing.JPG",
        alt: "Gros plan boutons et feedback LED",
        caption: "Contrôles physiques + feedback LED : zéro blabla, réponse immédiate.",
      },
    ],
  },
  {
    id: "gameplay",
    label: "Gameplay",
    title: "Du rythme lisible, avec un feedback physique instantané",
    intro:
      "L’objectif : une boucle arcade simple et claire — appuyer au bon moment, voir/réentendre tout de suite ce qu’on a fait, et rester lisible pour les spectateurs. En embarqué, chaque milliseconde compte (et parfois, elle manque).",
    focus: ["Game design", "Inputs", "Feedback", "Timing"],
    myRole: [
      "Définition de la boucle rythmique et de la logique d’états du jeu",
      "Simplification et lisibilité, malgré les contraintes matérielles",
    ],
    media: [
      {
        kind: "image",
        src: "/42Hero/circuitsCloseUp.JPG",
        alt: "Gros plan boutons et feedback LED",
        caption: "Contrôles + LEDs : l’UX version matériel, sans écran pour tricher.",
      },
      {
        kind: "image",
        src: "/42Hero/circuitsCloseUp2.JPG",
        alt: "Câblage interne de la borne",
        caption: "Intégration : tout doit rentrer… et rester maintenable (idéalement).",
      },
    ],
  },
  {
    id: "music",
    label: "Musique",
    title: "Musique 8-bit polyphonique sur microcontrôleur",
    intro:
      "La musique n’était pas un décor : c’était l’ossature du jeu. Des morceaux “jeu vidéo” ont été réécrits en partitions jouables et exécutés en polyphonie via plusieurs timers, synchronisés au gameplay au poil près.",
    focus: ["Audio", "Timers", "Polyphonie", "Embarqué"],
    myRole: [
      "Réécriture de morceaux en partitions compatibles microcontrôleur",
      "Lecture polyphonique via plusieurs timers hardware",
      "Synchronisation du son avec les événements de jeu (timing + feedback)",
    ],
    media: [
      {
        kind: "image",
        src: "/42Hero/Leds.JPG",
        alt: "Notes / partitions utilisées pour 42Hero",
        caption: "Adapter des morceaux : la musique doit “rentrer” dans le MCU, pas l’inverse.",
      },
      {
        kind: "image",
        src: "/42Hero/MusicParts.png",
        alt: "Démo polyphonique sur la carte",
        caption: "Polyphonie sur MCU : les timers font le sale boulot (et ils le font bien).",
      },
    ],
  },
  {
    id: "design3d",
    label: "3D",
    title: "Modélisation 3D technique (Fusion 360) pour fabriquer pour de vrai",
    intro:
      "Pour une borne propre et assemblable, j’ai modélisé le cabinet et ses pièces dans Fusion 360. Objectif : préparer la découpe laser, l’impression 3D, et apprendre les contraintes mécaniques… à coups de tolérances.",
    focus: ["Fusion 360", "Découpe laser", "Impression 3D", "Contraintes mécaniques"],
    myRole: [
      "Modélisation 3D technique sur Fusion 360",
      "Préparation des pièces pour découpe laser + impression 3D",
      "Itérations sur l’assemblage, l’ajustement et l’intégration des composants",
    ],
    media: [
      {
        kind: "image",
        src: "/42Hero/fusion360.png",
        alt: "Aperçu du modèle Fusion 360 de la borne",
        caption: "Fusion 360 : du design qui colle aux vraies pièces et aux vraies contraintes.",
      },
      {
        kind: "image",
        src: "/42Hero/LaserCut.jpg",
        alt: "Pièces découpées laser prêtes pour l’assemblage",
        caption: "Du CAD au réel : c’est là que les tolérances commencent à discuter.",
      },
    ],
  },
  {
    id: "embedded_build",
    label: "Build",
    title: "Embarqué + fabrication : câbler, souder, débugger, recommencer",
    intro:
      "Une bonne partie du projet était très “hands-on” : câblage, soudure, contraintes de routage, et debug de bugs du monde réel. Bref : un vrai cycle embarqué, pas une démo sur breadboard.",
    focus: ["Électronique", "Soudure", "Intégration", "Tests"],
    myRole: [
      "Partage du câblage/soudure et de l’intégration avec l’équipe",
      "Debug de problèmes de timing et de fiabilité pendant les tests réels",
    ],
    media: [
      {
        kind: "video",
        src: "/42Hero/FirstTests.mp4",
        alt: "42Hero en test complet",
        caption: "La veille : premiers tests “système complet” (le moment où tu découvres la vérité).",
        aspect: "9/16",
      },
      {
        kind: "image",
        src: "/42Hero/circuits.JPG",
        alt: "Soudure et câblage pendant la fabrication",
        caption: "Beaucoup de progrès se sont faits ici : étain, chaleur, et patience.",
      },
    ],
  },
  {
    id: "deadline_pivot",
    label: "Deadline",
    title: "Livrer sous pression : simplifier, stabiliser, livrer",
    intro:
      "Deadline d’inauguration = décisions pragmatiques. L’affichage 7 segments prévu a été abandonné tardivement, remplacé par un feedback de score plus simple et plus fiable — pour livrer une borne stable et jouable.",
    focus: ["Livraison", "Arbitrages", "Fiabilité", "Itérations"],
    myRole: [
      "Arbitrages pour protéger stabilité et jouabilité",
      "Maintien d’un projet “shippable” avec une vraie deadline",
    ],
    media: [
      {
        kind: "video",
        src: "/42Hero/Inauguration42Up.mov",
        alt: "42Hero en live à l’inauguration",
        caption: "Le payoff : du gameplay stable devant des gens (ça change tout).",
        aspect: "9/16",
      },
    ],
  },
];
