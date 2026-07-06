export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <span
        className="text-4xl leading-none text-brand-400 sm:text-5xl"
        role="img"
        aria-label="XLChess knight icon"
      >
        ♞
      </span>
      <div className="leading-tight">
        <p className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
          XLCHESS
        </p>
        <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-white/50 sm:text-xs">
          Excel at Chess
        </p>
      </div>
    </div>
  );
}
