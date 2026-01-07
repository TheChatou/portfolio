import { Section } from "../components/Section";
import { SectionTitle } from "../components/SectionTitle";

export function About() {
  return (
    <Section id="about">
      <SectionTitle title="Presentation" align="left" />

<div className="mt-12 flex justify-center">
  <div className="w-full max-w-6xl text-center flex flex-col gap-4 font-body">
    <p className="text-lg md:text-xl font-medium text-black">
      Je me définis comme{" "}
      <span className="font-bold">développeur créatif</span>.  
      Pas par posture, mais parce que c’est la définition la plus honnête de mon parcours :
      un chemin construit entre design, production concrète et développement.
    </p>

    <p className="text-lg md:text-xl text-black">
      J’ai commencé par le visuel. Photographie, design graphique, identité visuelle,
      premières expériences web. J’y ai appris à structurer une idée, raconter une histoire, vendre un produit,
      faire des choix esthétiques cohérents, et surtout à comprendre que la forme n’a de
      valeur que si elle sert le fond.
    </p>

    <p className="text-lg md:text-xl text-black">
      Pendant plus de dix ans ensuite, j’ai évolué dans la restauration et l’événementiel,
      en France et à l’international. Des environnements exigeants, sous pression,
      profondément humains.  
      J’y ai occupé des postes à responsabilité : gestion et coordination d’équipes
      (jusqu’à près de 200 barmans sur des événements de grande ampleur), organisation de
      plannings, recrutement, logistique et direction d’établissements.
    </p>

    <p className="text-lg md:text-xl text-black">
      La création y était déjà très présente : concevoir des cocktails et des cartes,
      adapter une offre à un lieu, une clientèle et des produits, structurer une gamme,
      une identité, une logique de prix. Toujours la même question en filigrane :{" "}
      <span className="italic">
        comment transformer une contrainte en expérience cohérente
      </span>.
    </p>

    <p className="text-lg md:text-xl text-black leading-relaxed">
      Une décennie plus tard, je raccroche les wagons avec mon appétence pour l’informatique
      et la création, en entamant une reconversion à{" "}
      <span className="font-bold">42 Paris</span> via le peer learning.  
      J’y ai notamment réalisé un projet de raycasting (
      <a href="#cub3d" className="font-bold underline underline-offset-4 hover:italic">
        cub3D
      </a>
      ), développé sur mon temps hors cursus un projet embarqué (
      <a href="#42hero" className="font-bold underline underline-offset-4 hover:italic">
        42Hero
      </a>
      ), et validé le tronc commun avec une application web multijoueur temps réel (
      <a href="#transcendence" className="font-bold underline underline-offset-4 hover:italic">
        ft_transcendence
      </a>
      ). Sur ce projet final, j’ai pris en charge le frontend, l’identité visuelle et plusieurs
      modules de jeu interactifs, avec une priorité constante : clarté, cohérence et plaisir
      d’utilisation.
    </p>

    <p className="text-lg md:text-xl text-black">
      Aujourd’hui, mon bagage combine des bases techniques solides <i>(C, C++98, HTML/CSS,
      TypeScript, Docker, Git, embarqué, modélisation 3D sur Fusion 360)</i> et une culture
      créative ancrée <i>(design graphique, narration, systèmes interactifs)</i>, et une forte
      expérience humaine issue du terrain <i>(management, transmission, recrutement et organisation)</i>.
    </p>

    <p className="text-lg md:text-xl text-black">
      Je débute encore officiellement ma carrière de développeur, mais j’aborde chaque
      projet avec une approche{" "}
      <span className="font-bold">design-first</span>, une curiosité très assumée et
      l’envie de comprendre les systèmes en profondeur.  
      Je m’oriente naturellement vers des rôles à la croisée du frontend, de l’UX, des
      expériences interactives et du jeu — tout en restant ouvert aux terrains hybrides
      où le code, la technique et la conception se nourrissent mutuellement.
    </p>
  </div>
</div>
    </Section>
  );
}
