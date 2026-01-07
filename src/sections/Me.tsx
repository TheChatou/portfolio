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
              text-[clamp(2.2rem,6.5vw,4.1rem)]
              tracking-[clamp(0.02em,0.25vw,0.18em)]
              text-center font-bold font-hero leading-none uppercase
              whitespace-normal sm:whitespace-nowrap
            "
          >
            Développeur créatif
          </h1>

          <p className="mt-3 text-center text-base md:text-lg tracking-wide font-sub">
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
        <div className="flex flex-col gap-4 md:pt-27 w-50">
            <div className="leading-none font-sub2 uppercase">
              <div className="flex text-6xl md:text-7xl font-bold tracking-[0.24em] text-center">
                FÉLIX
              </div>
              <div className="flex text-5xl md:text-6xl font-medium mb-1 tracking-[0.05em]">[Chatou]</div>
              <div className="text-5xl md:text-6xl font-bold mb-1">Coulloud</div>
            </div>

            <p className="max-w-md text-xl md:text-2xl text-black/75 font-body">
              Conception et développement d’expériences interactives, du design jusqu’au code.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
