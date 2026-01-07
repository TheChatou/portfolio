import { Section } from "../components/Section";
import { SectionTitle } from "../components/SectionTitle";

export function About() {
  return (
    <Section id="about">
      <SectionTitle title="About Me" align="left" />

      <div className="mt-12 flex justify-center">
        <div className="w-full max-w-6xl text-center flex flex-col gap-4 font-body">
          {/* Accroche */}
          <p className="text-lg md:text-xl font-medium text-black">
            I am a <span className="font-semibold">Digital Creative — Designer & Developer</span>,
            shaped by a diversified background that bridges{" "}
            <span className="font-semibold">
              visual design, problem-solving, interactive systems, and software development
            </span>.
          </p>

          {/* Corps */}
          <p className="text-base md:text-lg text-black/75">
            Originally trained as a graphic designer and photographer, I started my career in visual
            creation, working with image, layout, and storytelling as primary tools. Alongside this,
            I developed a strong interest in interactive projects, combining aesthetics with
            structure and intent.
          </p>

          <p className="text-base md:text-lg text-black/75">
            I then spent over ten years working in bars, restaurants, and festivals, in France and
            internationally. This experience shaped my ability to work under pressure, collaborate
            in teams, manage responsibilities, and deliver polished experiences in demanding
            environments. After deepening my expertise in cocktail craft and team leadership, I
            chose to pivot toward a more technical and creative path.
          </p>

          <p className="text-base md:text-lg text-black/75 leading-relaxed">
            I recently completed the core curriculum at <span className="font-medium">42 Paris</span>,
            culminating in a real-time multiplayer web application
            (<span className="italic">ft_transcendence</span>). On this project, I led the frontend
            development, designed the platform’s visual identity, and built interactive game modules,
            focusing on clarity, usability, and real-time user experience.
          </p>

          <p className="text-base md:text-lg text-black/75">
            My skill set combines technical foundations (C, C++98, HTML/CSS, Docker, Git, embedded
            programming, 3D modeling with Fusion 360) with creative tools and practices (Adobe
            Creative Suite, Ableton Live, photography, motion and interactive design).
          </p>

          <p className="text-base md:text-lg text-black/75">
            Although I am still early in my developer career, I approach projects with a
            design-driven mindset, strong curiosity, and a constant desire to learn. I am
            particularly interested in roles at the intersection of frontend development, UX,
            interactive systems, and game-oriented experiences.
          </p>
        </div>
      </div>
    </Section>
  );
}
