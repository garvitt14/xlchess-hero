import Logo from './Logo';
import ChessDemo from '../ChessDemo/ChessDemo';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-950 px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-28">
      {/* Ambient background glow + faint watermark, purely decorative */}
      <div
        className="pointer-events-none absolute -left-32 top-1/3 h-[28rem] w-[28rem] rounded-full bg-brand-600/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-0 select-none text-[22rem] leading-none text-white/[0.02]"
        aria-hidden="true"
      >
        ♟
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2 lg:gap-10">
        {/* Left column: brand + message */}
        <div className="flex flex-col gap-7">
          <Logo />

          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Build the Future of{' '}
            <span className="text-brand-400">Online Chess</span>
          </h1>

          <p className="text-lg font-medium text-white/80 sm:text-xl">
            Making the Best Move on the Way to the Top
          </p>

          <p className="max-w-lg text-balance text-white/55">
            A complete chess platform to play, learn, compete, and grow — built
            to become the world&rsquo;s #1 destination for chess.
          </p>

          <div>
            <a
              href="#play"
              className="group inline-flex items-center gap-2 rounded-xl bg-brand-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-600/30 transition-all duration-200 hover:bg-brand-400 hover:shadow-brand-500/40 focus-visible:bg-brand-400 active:scale-[0.97]"
            >
              <span aria-hidden="true">♟</span>
              Play
            </a>
          </div>
        </div>

        {/* Right column: live chess demo */}
        <div className="flex justify-center lg:justify-end">
          <ChessDemo />
        </div>
      </div>
    </section>
  );
}
