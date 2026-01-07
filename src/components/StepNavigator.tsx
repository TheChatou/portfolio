import { useEffect, useMemo, useState } from "react";
import type { TourStep } from "../data/types";
import { Lightbox } from "../components/LightBox";

type Props = {
  steps: TourStep[];
  initialStepId?: string;
  onStepChange?: (step: TourStep) => void;
};

function clampIndex(i: number, max: number) {
  if (i < 0) return 0;
  if (i > max) return max;
  return i;
}

export function StepNavigator({ steps, initialStepId, onStepChange }: Props) {
  const initialIndex = useMemo(() => {
    if (!initialStepId) return 0;
    const idx = steps.findIndex((s) => s.id === initialStepId);
    return idx >= 0 ? idx : 0;
  }, [initialStepId, steps]);

  const [index, setIndex] = useState<number>(initialIndex);

  const [lb, setLb] = useState<{
    open: boolean;
    kind: "image" | "video";
    src: string;
    alt?: string;
  }>({
    open: false,
    kind: "image",
    src: "",
  });

  const step = steps[index];
  const last = steps.length - 1;

  useEffect(() => {
    onStepChange?.(step);
    window.history.replaceState(null, "", `#transcendence:${step.id}`);
  }, [step, onStepChange]);

  const go = (nextIndex: number) => setIndex(clampIndex(nextIndex, last));
  const next = () => go(index + 1);
  const prev = () => go(index - 1);

  return (
    <div className="flex flex-col gap-6">
      {/* Timeline */}
      <div className="flex flex-wrap gap-2">
        {steps.map((s, i) => {
          const active = i === index;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => go(i)}
              className={`
                px-3 py-2 border text-sm tracking-[0.2em] uppercase transition font-button
                ${active ? "bg-black text-white border-black" : "bg-white border-black/40 hover:bg-black/5"}
              `}
              aria-current={active ? "step" : undefined}
            >
              {s.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
        {/* Media */}
        <div className="flex flex-col gap-4">
          {step.media.map((m, idx) => {
            const aspect =
              m.aspect === "21/9"
                ? "aspect-[21/9]"
                : m.aspect === "16/9"
                ? "aspect-[16/9]"
                : m.aspect === "4/3"
                ? "aspect-[4/3]"
                : m.aspect === "1/1"
                ? "aspect-square"
                : "";

            return (
              <figure key={`${step.id}-${idx}`} className="flex flex-col gap-2">
                <div className={`border border-black/40 overflow-hidden ${aspect} relative`}>
                  <button
                    type="button"
                    onClick={() => setLb({ open: true, kind: m.kind, src: m.src, alt: m.alt })}
                    className="
                      absolute top-2 right-2 z-10
                      px-2 py-1 text-[12px] tracking-[0.3em] uppercase
                      border border-black/40 bg-white/80
                      hover:bg-black hover:text-white transition font-button
                    "
                  >
                    Expand
                  </button>

                  {m.kind === "video" ? (
                    <video
                      src={m.src}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <img
                      src={m.src}
                      alt={m.alt}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  )}
                </div>

                {m.caption ? (
                  <figcaption className="text-xs tracking-[0.15em] uppercase text-black/60 font-caption">
                    {m.caption}
                  </figcaption>
                ) : null}
              </figure>
            );
          })}
        </div>

        {/* Text */}
        <div className="flex flex-col gap-5">
          <div>
            <div className="text-base tracking-[0.3em] uppercase text-black/60 font-button">
              Step {index + 1} / {steps.length}
            </div>
            <h3 className="mt-2 text-xl font-bold font-sub">{step.title}</h3>
            <p className="mt-3 text-base text-black/75 leading-relaxed font-body">{step.intro}</p>
          </div>

          {/* <div className="flex flex-col gap-2">
            <div className="text-xs tracking-[0.3em] uppercase text-black/60 font-caption">Focus</div>
            <div className="flex flex-wrap gap-2">
              {step.focus.map((t) => (
                <span key={t} className="px-2 py-1 text-xs bg-white">
                  {t}
                </span>
              ))}
            </div>
          </div> */}

          <div className="flex flex-col gap-2">
            <div className="text-base tracking-[0.3em] uppercase text-black/60 font-button">My contribution</div>
            <ul className="list-disc list-inside text-xl text-black/75 font-list">
              {step.myRole.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>

          {/* Controls */}
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={prev}
              disabled={index === 0}
              className="
                px-3 py-1 rounded-full text-base transition
                disabled:opacity-40 disabled:cursor-not-allowed
                hover:bg-black/5 font-button
              "
            >
              ←
            </button>

            <button
              type="button"
              onClick={next}
              disabled={index === last}
              className="
                px-3 py-1 rounded-full text-base transition ml-auto
                disabled:opacity-40 disabled:cursor-not-allowed
                hover:bg-black/5 font-button
              "
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={lb.open}
        kind={lb.kind}
        src={lb.src}
        alt={lb.alt}
        onClose={() => setLb((x) => ({ ...x, open: false }))}
      />
    </div>
  );
}
