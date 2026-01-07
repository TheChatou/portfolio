import { useEffect, useRef, useState } from "react";
import { Section } from "../components/Section";
import { SectionTitle } from "../components/SectionTitle";
import { TranscendenceDetail } from "../components/TranscendenceDetail";
import { Hero42Detail } from "../components/Hero42Details";
import { Cub3DDetail } from "../components/cub3DDetails";
import { HighlightPreviewStrip } from "../components/HighlightPreviewStrip";


type ProjectId = "transcendence" | "42hero" | "cub3d";

type Project = {
  id: ProjectId;
  title: string;
  subtitle: string;
  align: "left" | "right";

  preview: {
    label: string;
    kind?: "image" | "video";
    src?: string; // put files in /public/media/highlights/...
  };
};

const PROJECTS: Project[] = [
  {
    id: "transcendence",
    title: "ft_transcendence",
    subtitle:
      "Plateforme multijoueur temps réel. Parcours guidé animé : onboarding → profil → tournois → modules de jeu.",
    align: "right",
    preview: {
      label: "UI tour • tournois • modules de jeu",
      kind: "image",
      src: "/transcendence/prevStrip.png",
    },
  },
  {
    id: "42hero",
    title: "42Hero",
    subtitle:
      "Pilotage d’un projet de borne arcade embarquée : Arduino, son polyphonique, fabrication découpe laser et impression 3D.",
    align: "left",
    preview: {
      label: "Arduino • polyphonie • fabrication",
      kind: "image",
      src: "/42Hero/prevStrip.png",
    },
  },
  {
    id: "cub3d",
    title: "Alic3D",
    subtitle:
      "Moteur de raycasting (type Wolfenstein) avec assets originaux et deux niveaux dans un univers inspiré par Lewis Carroll.",
    align: "right",
    preview: {
      label: "Raycasting • assets • 2 niveaux",
      kind: "image",
      src: "/cub3D/prevStrip.png",
    },
  },
];

function getHashProject(): ProjectId | null {
  const raw = window.location.hash.replace("#", "").trim();
  if (raw === "transcendence" || raw === "42hero" || raw === "cub3d") return raw;
  return null;
}

export function Highlights() {
  const [openId, setOpenId] = useState<ProjectId | null>(null);

  const itemRefs = useRef<Record<ProjectId, HTMLDivElement | null>>({
    transcendence: null,
    "42hero": null,
    cub3d: null,
  });

  // Open from URL hash
  useEffect(() => {
    const fromHash = getHashProject();
    if (fromHash) setOpenId(fromHash);

    const onHashChange = () => setOpenId(getHashProject());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Scroll to opened item
  useEffect(() => {
    if (!openId) return;
    const el = itemRefs.current[openId];
    if (!el) return;

    window.setTimeout(() => {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }, [openId]);

  const toggle = (id: ProjectId) => {
    setOpenId((prev) => {
      const next = prev === id ? null : id;

      if (next) window.history.replaceState(null, "", `#${next}`);
      else window.history.replaceState(null, "", window.location.pathname);

      return next;
    });
  };

  return (
    <Section id="highlights">
      <SectionTitle title="Projects recents" align="right" />

      <div className="mt-12 flex flex-col gap-6">
        {PROJECTS.map((p) => {
          const isOpen = openId === p.id;
          const textAlign = p.align === "right" ? "text-right" : "text-left";
          const itemsAlign = p.align === "right" ? "items-end" : "items-start";

          return (
            <div
              key={p.id}
              ref={(node) => {
                itemRefs.current[p.id] = node;
              }}
              className=""
            >
              {/* Header */}
              <button
                type="button"
                onClick={() => toggle(p.id)}
                className="w-full p-5 md:p-6 hover:bg-[linear-gradient(180deg,rgba(0,0,0,0.04)_0%,rgba(0,0,0,0)_100%)] transition"
              >
                <div className={`flex flex-col gap-2 ${itemsAlign}`}>
                  <div className={textAlign + " w-full"}>
                    <h3 className="text-4xl font-bold font-sub2">{p.title}</h3>
                    <p className="mt-2 text-lg text-black/75 font-body">
                      {p.subtitle}
                    </p>

                    <HighlightPreviewStrip
                      label={p.preview.label}
                      kind={p.preview.kind}
                      src={p.preview.src}
                    />
                  </div>

                  <div className="text-xs tracking-[0.3em] uppercase text-black/60 font-caption">
                    {isOpen ? "Close" : "Open"}
                  </div>
                </div>
              </button>

              {/* Content (single-open accordion) */}
              <div
                className={`
                  grid transition-[grid-template-rows] duration-300
                  ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}
                `}
              >
                <div className="overflow-hidden">
                  <div className="p-5 md:p-6 border-t border-black/40">
                    {p.id === "transcendence" && <TranscendenceDetail />}
                    {p.id === "42hero" && <Hero42Detail />}
                    {p.id === "cub3d" && <Cub3DDetail />}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

// function ProjectPlaceholder({ title, hint }: { title: string; hint: string }) {
//   return (
//     <div className="flex flex-col gap-3">
//       <h4 className="text-lg font-bold">{title}</h4>
//       <p className="text-sm text-black/75 max-w-3xl">{hint}</p>
//       <div className="w-full aspect-[8/1] border border-black/40 flex items-center justify-center text-xs tracking-[0.3em] uppercase text-black/50">
//         Coming soon
//       </div>
//     </div>
//   );
// }