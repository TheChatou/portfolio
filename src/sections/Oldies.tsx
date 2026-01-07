import { Section } from "../components/Section";
import { SectionTitle } from "../components/SectionTitle";

const items = [
  { title: "Cube3D — Alice in Wonderland", detail: "Raycasting engine + custom assets, 2 levels." },
  { title: "Older graphic design work", detail: "Selection of early identity / poster work." },
  { title: "Photography — Photos du jour", detail: "Daily self-portrait project since 2009." },
  { title: "Other 42 projects", detail: "Systems, C projects, networking, etc." },
];

export function Oldies() {
  return (
    <Section id="oldies">
      <SectionTitle title="Oldies & Others" align="left" />

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((it) => (
          <div
            key={it.title}
            className="group border border-black/40 p-4 hover:bg-black/5 transition"
          >
            <div className="font-bold">{it.title}</div>
            <div className="mt-2 text-sm text-black/70 opacity-0 group-hover:opacity-100 transition">
              {it.detail}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
