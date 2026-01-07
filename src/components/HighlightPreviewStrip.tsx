type Props = {
  label?: string;
  kind?: "image" | "video";
  src?: string;
};

export function HighlightPreviewStrip({ label = "Preview", kind, src }: Props) {
  return (
    <div className="mt-4">
      <div className="mx-auto w-full border border-black/40 overflow-hidden">
        <div className="aspect-[8/1] w-full relative">
          {/* Media preview if provided */}
          {src ? (
            kind === "video" ? (
              <video
                src={src}
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <img
                src={src}
                alt={label}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
            )
          ) : (
            // fallback minimal pattern
            <div
              aria-hidden="true"
              className="
                absolute inset-0 opacity-[0.08]
                [background-image:linear-gradient(to_right,black_1px,transparent_1px),linear-gradient(to_bottom,black_1px,transparent_1px)]
                [background-size:18px_18px]
              "
            />
          )}

          {/* label overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
          </div>
        </div>
      </div>
    </div>
  );
}
