import { StepNavigator } from "./StepNavigator";
import { TRANSCENDENCE_TOUR } from "../data/transcendenceTour";

function getInitialStepFromHash(): string | undefined {
  // hash possible: #transcendence:profile
  const raw = window.location.hash.replace("#", "");
  const parts = raw.split(":");
  if (parts.length === 2 && parts[0] === "transcendence") return parts[1];
  return undefined;
}

export function TranscendenceDetail() {
  const initialStepId = getInitialStepFromHash();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h4 className="text-lg font-bold font-sub">Le projet final (école 42)</h4>
        <p className="mt-2 text-base text-black/75 max-w-6xl font-body">
          ft_transcendence est une plateforme web multijoueur temps réel développée à 42, qui
          rassemble profils, matchmaking, tournois et plusieurs modules de jeu dans une expérience
          cohérente. L’objectif n’était pas d’empiler des features, mais de construire des parcours
          clairs, une architecture frontend solide, et des interactions fluides — de l’onboarding
          jusqu’aux matchs en live.
        </p>

        <h4 className="mt-4 text-lg font-bold font-sub">Mon rôle</h4>
        <p className="mt-2 text-base text-black/75 max-w-6xl whitespace-pre-line font-body">
          J’ai pris en charge l’ensemble du frontend, avec un gros focus UX, identité visuelle et design d’interactions, tout en développant des modules de jeu clés.
          {"\n"}• Conception de l’UI globale et de l’identité visuelle
          {"\n"}• Implémentation des parcours principaux : auth, profils, hub de jeux, tournois
          {"\n"}• Développement de Pong en TypeScript (gameplay, rendu, états UI)
          {"\n"}• Conception et réalisation de CrossWord Snake, un second module de jeu original
          {"\n"}• Travail constant sur la cohérence, la clarté et le “polish” (les détails qui font pro)
          {"\n"}
          {"\n"}Ce projet résume bien ma manière de bosser : du frontend orienté design, des systèmes interactifs, et une pensée “jeu” quand ça apporte de la valeur.
        </p>
      </div>

      <StepNavigator steps={TRANSCENDENCE_TOUR} initialStepId={initialStepId} />
    </div>
  );
}