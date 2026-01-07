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
        <h2 className="text-lg font-bold font-sub">Mon premier RayCaster (projet 42)</h2>
        <p className="mt-2 text-base text-black/75 max-w-6xl font-body">
          cub3D est un projet d’entraînement de l’école 42 : créer un raycaster façon Wolfenstein 3D
          en C avec miniLibX, de la lecture d’une scène <span className="font-semibold">.cub</span>{" "}
          jusqu’au rendu temps réel fluide. J’ai voulu dépasser le “simple moteur” en en faisant une
          petite expérience scénarisée : un FPS rétro revisité à la sauce{" "}
          <span className="font-semibold">Alice au Pays des Merveilles</span> — labyrinthe de jardin,
          poursuite du Lapin Blanc, et séquence “DRINK ME” qui te fait rapetisser pour atteindre la
          petite porte.
        </p>

        <h2 className="mt-4 text-lg font-bold font-sub">Mon rôle</h2>
        <p className="mt-2 text-base text-black/75 max-w-6xl whitespace-pre-line font-body">
          J’ai piloté l’implémentation technique et la direction artistique, en gardant l’état d’esprit 42 : mandatory d’abord, bonus ensuite, et seulement ce qui sert vraiment l’expérience.
          {"\n"}• Moteur raycasting complet (maths, projection, collisions, textures)
          {"\n"}• Parsing + validation du format .cub et comportement stable en runtime
          {"\n"}• DA + création de tous les assets (textures, ambiance, narration)
          {"\n"}• Conception du Level 1 (labyrinthe du jardin) et Level 2 (pièce “trippy” + DRINK ME)
          {"\n"}• “Petite Alice” : décaler le point de fuite sans casser le rendu (le genre de détail qui fait transpirer)
          {"\n"}• Robustesse et clarté : erreurs propres, sorties propres, et démo en conditions réelles
        </p>
      </div>

      <StepNavigator steps={CUB3D_TOUR} initialStepId={initialStepId} />
    </div>
  );
}