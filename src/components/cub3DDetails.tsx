// Cub3DDetail.tsx
import { StepNavigator } from "./StepNavigator";
import { CUB3D_TOUR } from "../data/Cub3DTour";

function getInitialStepFromHash(): string | undefined {
  // hash possible: #cub3d:level2
  const raw = window.location.hash.replace("#", "");
  const parts = raw.split(":");
  if (parts.length === 2 && parts[0] === "cub3d") return parts[1];
  return undefined;
}

export function Cub3DDetail() {
  const initialStepId = getInitialStepFromHash();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-lg font-bold font-sub">My first RayCaster (42 School project)</h2>
        <p className="mt-2 text-base text-black/75 max-w-6xl font-body">
          cub3D is a training project from 42 School: build a Wolfenstein-3D-like raycaster in C with miniLibX, from parsing a <span className="font-semibold">.cub</span> scene file to rendering a smooth real-time first-person view.
          I pushed the assignment beyond a technical demo by turning it into a small authored experience:
          a classic FPS engine reimagined through an <span className="font-semibold">Alice in Wonderland</span> theme — garden maze, White Rabbit chase, and a “DRINK ME” shrink sequence leading to the tiny door.
        </p>

        <h2 className="mt-4 text-lg font-bold font-sub">My Role</h2>
        <p className="mt-2 text-base text-black/75 max-w-6xl whitespace-pre-line font-body">
          I led the technical implementation and the art direction, while keeping the mindset of a 42 evaluation: mandatory first, then bonuses, then only what truly serves the experience.
          Built the full raycasting engine (math, projection, wall hits, textured rendering)
          Implemented parsing + validation of the .cub format and stable runtime behavior
          Created the complete DA and all assets (textures, ambiance, narrative beats)
          Designed Level 1 (garden maze) and Level 2 (trippy room + “DRINK ME” shrink)
          Solved the tricky “small Alice” perspective: shifting the vanishing point away from screen center without breaking the render
          Focused on robustness and clarity: clean fail states, clean exits, and presentation under real conditions
        </p>
      </div>

      <StepNavigator steps={CUB3D_TOUR} initialStepId={initialStepId} />
    </div>
  );
}
