import { Section } from "../components/Section";
import { SectionTitle } from "../components/SectionTitle";

export function Photography() {
  return (
    <Section id="photo">
      <SectionTitle title="Photography" align="right" />
      <div className="mt-10 flex justify-center">
        <p className="max-w-2xl text-center text-sm md:text-base text-black/75 leading-relaxed">
          Coming soon: curated series + “photo a day” concept. (We’ll decide a clean layout.)
        </p>
      </div>
    </Section>
  );
}
