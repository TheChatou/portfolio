import { useState } from "react";

export function TranslateJokeButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-flex">
      {/* Bouton drapeau */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Translate this page"
        title="Translate this page"
        className="text-xl leading-none hover:scale-110 transition-transform"
      >
        🇬🇧
      </button>

      {/* Tooltip / notice */}
      {open && (
        <div className="absolute right-0 top-full m-2 -pt-6 w-60 rounded-full border 
            border-white/15 bg-black/60 p-4 text-base text-white text-center shadow-lg font-body">
          <p className="mt-2 text-white/80 leading-relaxed">
            Use your browser’s translation tool:
            click the address bar translate icon and select
            <p className="inline-block font-semibold">"Translate to English"</p>
          </p>

          <button
            onClick={() => setOpen(false)}
            className="mt-3 text-base text-white/80 underline hover:text-white uppercase font-button"
          >
            Got It
          </button>
        </div>
      )}
    </div>
  );
}
