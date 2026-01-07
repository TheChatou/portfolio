import type { TourStep } from "./types";

export const TRANSCENDENCE_TOUR: TourStep[] = [
  {
    id: "home",
    label: "Home",
    title: "Entering the platform",
    intro:
      "A quick overview of the product: a real-time multiplayer platform with a strong editorial identity. The goal was clarity first, style second.",
    focus: ["UI", "DA", "Information hierarchy"],
    myRole: [
      "Owned the frontend architecture and UI implementation",
      "Defined the global visual identity and layout system",
    ],
    media: [
      {
        kind: "image",
        src: "/transcendence/home.png",
        alt: "Transcendence home page walkthrough",
        caption: "Landing → navigation → game entry points.",
      },
    ],
  },
  {
    id: "register",
    label: "Register",
    title: "Onboarding & authentication",
    intro:
      "Registration and login flows designed to be fast and frictionless, with clear feedback and safe defaults.",
    focus: ["UX", "Forms", "Feedback states"],
    myRole: [
      "Implemented auth UI flows and form feedback states",
      "Polished UX details (errors, empty states, microcopy)",
    ],
    media: [
      {
        kind: "image",
        src: "/transcendence/login.png",
        alt: "Register flow",
        caption: "Register → validation → success feedback.",
      },
    ],
  },
  {
    id: "profile",
    label: "Profile",
    title: "Player identity & stats",
    intro:
      "A profile page that makes player identity readable: avatar, history, and meaningful stats without drowning the user.",
    focus: ["UX", "Stats UI", "Layout"],
    myRole: [
      "Built the profile page layout and components",
      "Designed readable stats blocks and history patterns",
    ],
    media: [
      {
        kind: "image",
        src: "/transcendence/profile.png",
        alt: "Profile page walkthrough",
        caption: "Identity → stats → recent matches.",
      },
    ],
  },
  {
    id: "hub",
    label: "Games",
    title: "Game hub: choose your mode",
    intro:
      "A clear entry point to play quickly or organize competitive sessions. Navigation is designed to minimize clicks.",
    focus: ["UX", "Navigation", "Product flow"],
    myRole: [
      "Implemented hub screens and navigation patterns",
      "Ensured consistent UI between modules",
    ],
    media: [
      {
        kind: "image",
        src: "/transcendence/hubGames.png",
        alt: "Games hub walkthrough",
        caption: "Select a game → choose mode → start.",
      },
    ],
  },
  {
    id: "tournament",
    label: "Tournament",
    title: "Creating a tournament",
    intro:
      "Tournament creation focuses on decision clarity: mode selection, constraints, and immediate confirmation of what will happen next.",
    focus: ["UX", "Forms", "Product logic"],
    myRole: [
      "Designed and implemented tournament creation UI",
      "Handled edge cases and clear user feedback",
    ],
    media: [
      {
        kind: "image",
        src: "/transcendence/Tournament.png",
        alt: "Tournament creation flow",
        caption: "Mode → settings → confirmation → lobby.",
      },
    ],
  },
  {
    id: "match",
    label: "Match",
    title: "In-match experience (Pong)",
    intro:
      "The match UI aims for instant readability: score, states, and controls. Built in TypeScript and integrated as a module.",
    focus: ["Game module", "Canvas", "State UI"],
    myRole: [
      "Coded the Pong module in TypeScript (frontend)",
      "Designed match overlays and game states display",
    ],
    media: [
      {
        kind: "video",
        src: "/transcendence/tGame.mp4",
        alt: "Pong match gameplay",
        caption: "Tournament match sequence.",
      },
    ],
  },
  {
    id: "snake",
    label: "Snake",
    title: "Second game module: CrossWord Snake",
    intro:
      "A complementary module to diversify the platform: arcade reflexes mixed with wordplay. Designed fast, then iterated for clarity.",
    focus: ["Game design", "TypeScript", "Systems"],
    myRole: [
      "Designed the Snake × Crossword concept and rules",
      "Built the first playable demo and UI integration",
    ],
    media: [
      {
        kind: "video",
        src: "/transcendence/snake.mp4",
        alt: "CrossWord Snake demo",
        caption: "Letters, zones, and crossword progression.",
      },
    ],
  },
  {
    id: "credits",
    label: "Credits",
    title: "Finishing touches & credits",
    intro:
      "A clean ending matters: credits, polish, and consistency. I focused on coherence and making the project feel complete.",
    focus: ["Polish", "Consistency", "Presentation"],
    myRole: [
      "Final UI polish across pages",
      "Credits page layout and presentation pass",
    ],
    media: [
      {
        kind: "video",
        src: "/transcendence/credits.mp4",
        alt: "Credits page walkthrough",
        caption: "Closing the loop with a consistent finish.",
      },
    ],
  },
];
