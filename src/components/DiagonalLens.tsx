export function DiagonalLens() {
  // V1: bande diagonale décorative fixe.
  // V2: on ajoutera l'effet "loupe" (backdrop-filter + mask) ensuite.
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50">
      <div
        className="
          absolute left-1/2 top-1/2
          h-[220vh]
          w-[24vw] min-w-[180px] max-w-[420px]
          -translate-x-1/2 -translate-y-1/2
          rotate-[65deg]
          border border-black/40
          bg-black/0
        "
      />
    </div>
  );
}
