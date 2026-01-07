import { Section } from "../components/Section";
import { SectionTitle } from "../components/SectionTitle";

export function Photography() {
  return (
    <Section id="photo">
      <SectionTitle title="Photographie" align="right" />
      <div className="mt-10 flex justify-center">
        <p className="max-w-2xl text-center text-sm md:text-base text-black/75 leading-relaxed font-body">
          ! En construction !
        </p>
      </div>
    </Section>
  );
}
