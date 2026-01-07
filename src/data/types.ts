export type MediaKind = "video" | "image";

export type TourMedia = {
  kind: MediaKind;
  src: string;           // importé depuis assets ou URL publique
  alt: string;
  caption?: string;      // petit texte sous média
  aspect?: "16/9" | "21/9" | "4/3" | "1/1" | "free" | "9/16";
};

export type TourStep = {
  id: string;            // stable pour URL + state
  label: string;         // court (timeline)
  title: string;         // titre étape
  intro: string;         // 2-3 lignes max
  focus: string[];       // tags
  myRole: string[];      // bullets "ce que j'ai géré"
  media: TourMedia[];    // photos/vidéos
};
