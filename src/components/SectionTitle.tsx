type Props = {
  title: string;
  align?: "left" | "right";
};

export function SectionTitle({ title, align = "left" }: Props) {
  const isRight = align === "right";
  return (
    <div className={`flex flex-col gap-3 ${isRight ? "items-end" : "items-start"}`}>
      <h2 className="text-3xl tracking-[0.3em] uppercase">{title}</h2>
      <div className="h-1 w-[100%] bg-black" />
    </div>
  );
}
