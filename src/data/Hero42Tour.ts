import type { TourStep } from "./types";

// 42Hero tour — same shape as TRANSCENDENCE_TOUR (no new types needed)
// Rename: Hero42 in names/variables, ready to plug into the same UI.

export const Hero42_TOUR: TourStep[] = [
  {
    id: "overview",
    label: "Overview",
    title: "A real embedded arcade, built fast and built to play",
    intro:
      "42Hero is a two-player rhythm arcade machine built by a team of three, for the inauguration of 42Up, the new building of 42 Paris campus. Buttons, LEDs, sound, fabrication: everything had to work together, and had to be an Awesome experience and project.",
    focus: ["Embedded", "Real-time", "Arcade", "Team project"],
    myRole: [
      "Project lead: cabinet design direction + core gameplay logic",
      "Owned the music system (composition adaptation + coding)",
    ],
    media: [
      {
        kind: "image",
        src: "/42Hero/FullBorne.JPG",
        alt: "42Hero final build — front view",
        caption: "Final build: compact, readable, made to be played.",
      },
      {
        kind: "image",
        src: "/42Hero/Playing.JPG",
        alt: "Buttons and LED feedback close-up",
        caption: "Physical controls + LED feedback — no UI fluff, just instant response.",
      },
    ],
  },
  {
    id: "gameplay",
    label: "Gameplay",
    title: "Rhythm gameplay with instant physical feedback",
    intro:
      "The goal was a simple, arcade-clear rhythm loop: press in time, get immediate feedback, keep it readable for spectators. Real-time constraints made every millisecond count.",
    focus: ["Game design", "Inputs", "Feedback", "Timing"],
    myRole: [
      "Defined the rhythm loop and game-state logic",
      "Kept the experience simple and readable under hardware constraints",
    ],
    media: [
      {
        kind: "image",
        src: "/42Hero/circuitsCloseUp.JPG",
        alt: "Buttons and LED feedback close-up",
        caption: "Physical controls + LED feedback — no UI fluff, just instant response.",
      },
      {
        kind: "image",
        src: "/42Hero/circuitsCloseUp2.JPG",
        alt: "Internal wiring inside the cabinet",
        caption: "Integration: when everything has to fit and still be maintainable.",
      },
    ],
  },
  {
    id: "music",
    label: "Music",
    title: "Polyphonic 8-bit music on a microcontroller",
    intro:
      "Music wasn’t a background garnish — it was the backbone. Classic video game tracks were rewritten into playable partitions and run in polyphony using multiple timers, tightly synced with the game.",
    focus: ["Audio", "Timers", "Polyphony", "Embedded"],
    myRole: [
      "Rewrote game soundtrack pieces into microcontroller-friendly partitions",
      "Implemented polyphonic playback using multiple hardware timers",
      "Synced sound with gameplay events (timing + feedback)",
    ],
    media: [
      {
        kind: "image",
        src: "/42Hero/Leds.JPG",
        alt: "Music transcription notes / partitions used for 42Hero",
        caption: "Rewriting + adapting tracks so the MCU could actually play them.",
      },
      {
        kind: "image",
        src: "/42Hero/MusicParts.png",
        alt: "Polyphonic music demo on the board",
        caption: "Polyphony running on the MCU (timers doing the heavy lifting).",
      },
    ],
  },
  {
    id: "design3d",
    label: "3D",
    title: "Technical 3D modeling (Fusion 360) for real fabrication",
    intro:
      "To make the build clean and assembleable, I modeled the cabinet and parts in Fusion 360. It was used to prep files for laser cutting and 3D printing, and to learn practical mechanical constraints the hard way.",
    focus: ["Fusion 360", "Laser cut", "3D print", "Mechanical constraints"],
    myRole: [
      "Handled the technical 3D modeling in Fusion 360",
      "Prepared parts for laser cutting + 3D printing",
      "Iterated on fit, assembly constraints, and component integration",
    ],
    media: [
      {
        kind: "image",
        src: "/42Hero/fusion360.png",
        alt: "Fusion 360 model overview of the cabinet",
        caption: "Fusion 360: design that matches real parts and real constraints.",
      },
      {
        kind: "image",
        src: "/42Hero/LaserCut.jpg",
        alt: "Laser-cut parts ready for assembly",
        caption: "From CAD to cut parts: the fun begins when tolerances fight back.",
      },
    ],
  },
  {
    id: "embedded_build",
    label: "Build",
    title: "Embedded + making: wiring, soldering, debugging, repeat",
    intro:
      "A big chunk of the project was hands-on: wiring, soldering, routing constraints, and debugging weird real-world issues. It was a full embedded build cycle — not a breadboard demo.",
    focus: ["Electronics", "Soldering", "Integration", "Testing"],
    myRole: [
      "Shared wiring/soldering + integration work with the team",
      "Debugged timing and reliability issues during real tests",
    ],
    media: [
      {
        kind: "video",
        src: "/42Hero/FirstTests.MOV",
        alt: "42Hero running live at inauguration",
        caption: "The day before inauguration: first full system tests.",
        aspect: "9/16",
      },
      {
        kind: "image",
        src: "/42Hero/circuits.JPG",
        alt: "Soldering and wiring during the build",
        caption: "A lot of the progress happened here: solder, heat, and patience.",
      },
    ],
  },
  {
    id: "deadline_pivot",
    label: "Deadline",
    title: "Shipping under pressure: simplify, stabilize, deliver",
    intro:
      "With a hard deadline for the inauguration, the team made pragmatic calls. The planned 7-seg display was dropped late, replaced with a simpler, more reliable scoring feedback — so the machine could ship stable and playable.",
    focus: ["Delivery", "Trade-offs", "Reliability", "Iteration"],
    myRole: [
      "Helped steer trade-offs to protect stability and playability",
      "Kept the project shippable under a real-world deadline",
    ],
    media: [
      {
        kind: "video",
        src: "/42Hero/Inauguration42Up.mov",
        alt: "42Hero running live at inauguration",
        caption: "The payoff: stable gameplay in front of people.",
        aspect: "9/16",
      },
    ],
  },
];
