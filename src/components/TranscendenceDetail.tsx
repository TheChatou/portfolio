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
        <h4 className="text-lg font-bold font-sub">The Final School Project</h4>
        <p className="mt-2 text-base text-black/75 max-w-6xl font-body">
          ft_transcendence is a real-time multiplayer web platform built at 42, combining user profiles, matchmaking, tournaments, and multiple game modules into a single, cohesive experience.
          Rather than a collection of features, the project focuses on clear user flows, frontend architecture, and interactive systems, from onboarding to live matches.
        </p>
        <h4 className="mt-4 text-lg font-bold font-sub">My Role</h4>
        <p className="mt-2 text-base text-black/75 max-w-6xl whitespace-pre-line font-body">
          I owned the entire frontend, with a strong focus on UX, visual identity, and interaction design, while also developing key game modules.
          Designed the global UI and visual identity
          Built all main frontend flows: auth, profiles, game hub, tournaments
          Implemented Pong in TypeScript (gameplay, rendering, UI states)
          Designed and built CrossWord Snake, a second original game module
          Focused on clarity, consistency, and polished user experience
          This project reflects my approach to development: design-driven frontend, interactive systems, and game-oriented thinking.
        </p>
      </div>

      <StepNavigator steps={TRANSCENDENCE_TOUR} initialStepId={initialStepId} />
    </div>
  );
}
