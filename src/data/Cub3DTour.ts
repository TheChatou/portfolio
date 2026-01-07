import type { TourStep } from "./types";

// cub3DTour.ts
// Same data-shape as transcendenceTour.ts & Hero42Tour.ts — ready to plug into StepNavigator.


export const CUB3D_TOUR: TourStep[] = [
  {
    id: "mandatory",
    label: "Mandatory",
    title: "Mandatory foundations (42 school project)",
    intro:
      "cub3D is a training project from 42 School: build a Wolfenstein-3D-like raycaster in C with miniLibX, from parsing to real-time rendering. The mandatory part focuses on correctness, robustness, and smooth input handling before any extra features.",
    focus: ["42 School", "C", "miniLibX", "Parsing", "Raycasting basics", "Robustness"],
    myRole: [
      "Implemented the full mandatory pipeline: .cub parsing, validation, rendering loop, and inputs",
      "Built the raycasting core + wall texturing by orientation (N/S/E/W) and floor/ceiling colors",
      "Ensured stable behavior (clean exit, error handling, no surprises during evaluation)",
    ],
    media: [
      {
        kind: "video",
        src: "/cub3D/mandatory.mp4",
        alt: "Mandatory demo video",
        caption:
          "Mandatory demo: parsing + movement + rendering stability (the base that makes bonuses even possible).",
        aspect: "1/1",
      },
    ],
  },

  {
    id: "level1-a",
    label: "Level 1 — A",
    title: "Level 1: the garden maze (classic Wolf3D vibe)",
    intro:
      "Level 1 is designed as a clean, readable maze: straightforward navigation, sharp silhouettes, and an intentionally classic FPS rhythm. The goal is to showcase a solid raycaster with an art direction that supports clarity.",
    focus: ["Level design", "DA", "Textures", "Readability", "Navigation"],
    myRole: [
      "Defined the visual identity: a classic Wolf3D-inspired look reinterpreted through Alice in Wonderland",
      "Created the level layout and crafted assets to guide the player through the maze",
      "Polished camera feel and movement to keep the experience smooth and predictable",
    ],
    media: [
      {
        kind: "video",
        src: "/cub3D/level1_1_noWM.mp4",
        alt: "Level 1 video (part 1)",
        caption: "Level 1 — part 1: entering the maze and establishing the mood.",
        aspect: "1/1",
      },
    ],
  },

  {
    id: "level1-b",
    label: "Level 1 — B",
    title: "Level 1: spotting the White Rabbit",
    intro:
      "The narrative hook: Alice catches a glimpse of the White Rabbit and starts chasing it. It’s still a maze, but with intention—visual cues, pacing, and a clearer sense of direction.",
    focus: ["Narration", "DA", "Pacing", "Guiding cues"],
    myRole: [
      "Translated the Alice theme into in-game storytelling without breaking the retro FPS constraints",
      "Designed assets and composition to gently “pull” the player toward the next beat",
      "Kept the technical base unchanged: no gimmicks, just strong fundamentals supporting the story",
    ],
    media: [
      {
        kind: "video",
        src: "/cub3D/level1_2_noWM.mp4",
        alt: "Level 1 video (part 2)",
        caption: "Level 1 — part 2: the chase begins.",
        aspect: "1/1",
      },
    ],
  },

  {
    id: "level1-c",
    label: "Level 1 — C",
    title: "Level 1: down the rabbit hole",
    intro:
      "The transition moment: from garden labyrinth to the rabbit hole. This is where the project starts to move beyond “a demo map” and becomes a small authored experience.",
    focus: ["Set-piece", "Transition", "Atmosphere", "Composition"],
    myRole: [
      "Designed the transition as a set-piece: simple, effective, and readable in raycast constraints",
      "Adjusted textures, scale cues, and lighting impression to make the shift feel intentional",
      "Maintained performance and stability while pushing the presentation a step further",
    ],
    media: [
      {
        kind: "video",
        src: "/cub3D/level1_3_noWM.mp4",
        alt: "Level 1 video (part 3)",
        caption: "Level 1 — part 3: entering the rabbit hole.",
        aspect: "1/1",
      },
    ],
  },

  {
    id: "level2",
    label: "Level 2",
    title: "Level 2: trippy room & “DRINK ME” shrink mechanic",
    intro:
      "Level 2 shifts into a more surreal room: Alice finds the “DRINK ME” bottle, shrinks, and must reach the tiny door. This is where raycasting stops being “standard” and starts demanding non-trivial camera/projection handling.",
    focus: ["Level 2", "Gameplay twist", "Projection", "Math", "Beyond bonus"],
    myRole: [
      "Created the full Level 2 art direction and assets (surreal/trippy atmosphere)",
      "Implemented and tuned the shrink perspective to feel consistent and playable",
      "Went beyond the subject’s bonus list to support a coherent narrative mechanic",
    ],
    media: [
      {
        kind: "video",
        src: "/cub3D/level2_noWM.mp4",
        alt: "Level 2 video",
        caption: "Level 2: DRINK ME → shrink → the tiny door.",
        aspect: "1/1",
      },
    ],
  },

  {
    id: "fullscreen-run",
    label: "Full run",
    title: "Full run: fail → ASCII recovery → win (evaluation mindset)",
    intro:
      "A full-screen capture showing real conditions: a loss, the clean fallback and ASCII return in the terminal, then a victory and the same clean ending. The idea is to demonstrate control, robustness, and evaluation-ready behavior—not just pretty footage.",
    focus: ["Robustness", "Evaluation-ready", "Error handling", "Terminal/ASCII", "Polish"],
    myRole: [
      "Ensured failure states remain clean and understandable (no crashes, no undefined chaos)",
      "Kept the project aligned with 42 evaluation expectations: stable mandatory first, extras only after",
      "Delivered a cohesive presentation: the engine, the story, and the technical discipline",
    ],
    media: [
      {
        kind: "video",
        src: "/cub3D/full_lose_win_noWM.mp4",
        alt: "Full screen run showing a loss then a win, with ASCII terminal return",
        caption: "Real run: fail → ASCII terminal → win → ASCII terminal.",
        aspect: "16/9",
      },
    ],
  },
];
