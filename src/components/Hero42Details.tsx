import { StepNavigator } from "./StepNavigator";
import { Hero42_TOUR } from "../data/Hero42Tour";

function getInitialStepFromHash(): string | undefined {
  // hash possible: #Hero42:profile
  const raw = window.location.hash.replace("#", "");
  const parts = raw.split(":");
  if (parts.length === 2 && parts[0] === "Hero42") return parts[1];
  return undefined;
}

export function Hero42Detail() {
  const initialStepId = getInitialStepFromHash();

return (
    <div className="flex flex-col gap-8">
      <div>
        <h4 className="text-lg font-bold font-sub">Le projet embarqué (école 42)</h4>
        <p className="mt-2 text-base text-black/75 max-w-6xl font-body">
          42Hero est une mini-borne d’arcade rythmique deux joueurs, construite en équipe de trois
          pour l’inauguration de 42Up (nouveau bâtiment du campus 42 Paris). Boutons, LEDs, son,
          fabrication : tout devait fonctionner ensemble, et surtout être jouable tout de suite —
          pas un “prototype qui marche chez moi”.
        </p>

        <h4 className="mt-4 text-lg font-bold font-sub">Mon rôle</h4>
        <p className="mt-2 text-base text-black/75 max-w-6xl whitespace-pre-line font-body">
          J’ai porté une grosse partie de la direction technique et de l’expérience, avec un focus sur la lisibilité et le feedback temps réel.
          {"\n"}• Direction du design de la borne + logique de gameplay (states, scoring, timing)
          {"\n"}• Système musical : adaptation/composition et intégration sur microcontrôleur
          {"\n"}• UX “physique” : entrées, feedback LEDs, rythme de jeu, clarté pour les spectateurs
          {"\n"}• Fabrication / intégration : itérations, contraintes réelles, tests (et re-tests)
          {"\n"}
          {"\n"}En bref : du frontend… mais avec des fils, de la soudure, et une deadline très réelle.
        </p>
      </div>

      <StepNavigator steps={Hero42_TOUR} initialStepId={initialStepId} />
    </div>
  );
}
