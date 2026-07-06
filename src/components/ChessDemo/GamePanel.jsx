export default function GamePanel({ label, players, movesLeft, isCheckmate, isPaused }) {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 sm:mt-5">
      <div>
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white/50 sm:text-xs">
          {label}
        </p>
        <p className="text-sm font-medium text-white sm:text-base">{players}</p>
      </div>

      <div className="rounded-lg bg-white/5 px-3 py-2 text-center ring-1 ring-white/10">
        <p className="text-lg font-bold leading-none text-brand-300 sm:text-xl">
          {isCheckmate ? '#' : movesLeft}
        </p>
        <p className="text-[0.6rem] font-medium uppercase tracking-wide text-white/50">
          {isCheckmate ? 'checkmate' : 'moves left'}
        </p>
      </div>

      <div className="flex w-full items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/60 sm:w-auto sm:text-sm" aria-live="polite">
        <span
          className={`inline-block h-2 w-2 rounded-full bg-brand-400 ${isPaused ? '' : 'animate-pulse'}`}
          aria-hidden="true"
        />
        {isCheckmate && isPaused ? 'Restarting the game…' : 'Autoplay in progress…'}
      </div>
    </div>
  );
}
