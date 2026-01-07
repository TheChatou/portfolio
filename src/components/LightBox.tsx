import { useEffect } from "react";

type Props = {
  open: boolean;
  kind: "image" | "video";
  src: string;
  alt?: string;
  onClose: () => void;
};

export function Lightbox({ open, kind, src, alt, onClose }: Props) {
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  // Hauteur dispo pour le média = 85vh - header
  // (header ~ 56-64px selon padding/font; on laisse une marge)
  const mediaClass =
    "block object-contain w-auto h-auto max-w-full max-h-[calc(85vh-72px)]";

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/70"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div className="absolute inset-0 p-4 md:p-8 flex items-center justify-center">
        {/* Modal box: NE DOIT PAS être w-full, sinon ça force le full width */}
        <div
          className="
            w-auto max-w-[90vw] max-h-[85vh]
            border border-white/20 bg-black
            flex flex-col overflow-hidden
          "
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-4 py-3 bg-black/90 border-b border-white/15">
            <div className="text-white/80 text-xs tracking-[0.3em] uppercase truncate">
              Preview
            </div>

            <button
              type="button"
              onClick={onClose}
              className="
                text-white text-xs tracking-[0.3em] uppercase
                border border-white/30 px-3 py-2
                hover:bg-white/10 transition
              "
            >
              Close ✕
            </button>
          </div>

          {/* Plus de scroll: on centre et on "fit" le média */}
          <div className="flex-1 flex items-center justify-center p-2 md:p-3">
            {kind === "video" ? (
              <video src={src} controls autoPlay className={mediaClass} />
            ) : (
              <img src={src} alt={alt ?? "Preview"} className={mediaClass} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
