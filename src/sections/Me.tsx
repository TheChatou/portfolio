import { Section } from "../components/Section";
import portraitHalf from "/half_drawn2.png";

export function Me() {
  return (
    <Section id="top" className="pt-10 md:pt-14">
      <div className="flex flex-col gap-10">
        <header className="w-full">
          <h1
            className="
              mx-auto w-[80vw] max-w-5xl
              text-[clamp(2.2rem,8.5vw,5.2rem)]
              tracking-[clamp(0.02em,0.25vw,0.18em)]
              text-center font-bold font-hero leading-none uppercase
              whitespace-normal sm:whitespace-nowrap
            "
          >
            DIGITAL CREATIVE
          </h1>

          <p className="mt-3 text-center text-base md:text-lg tracking-wide font-sub">
            Designer &amp; Developer.
          </p>
        </header>

        {/* Mobile = 1 colonne, dès md = 2 colonnes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Left side: Portrait */}
          <div className="relative w-full overflow-hidden">
            <div className="aspect-[4/5] w-full">
              <img
                src={portraitHalf}
                alt="Portrait"
                className="
                  h-full w-full object-cover
                  object-center
                  scale-[1.02]
                "
              />
            </div>

          </div>

          {/* Right side: Name + description */}
        <div className="flex flex-col gap-4 md:pt-30">
            <div className="leading-none font-sub2 uppercase tracking-widest">
              <div className="text-5xl md:text-6xl font-bold mb-1">Félix</div>
              <div className="text-5xl md:text-6xl font-bold mb-1">[Chatou]</div>
              <div className="text-5xl md:text-6xl font-bold mb-1">Coulloud</div>
            </div>

            <p className="max-w-md text-base md:text-xl text-black/75 font-body">
              Creative developer from 42. I design and build interactive experiences —
              web, games, and playful systems.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
