import { useAutoplayGame } from '../../hooks/useAutoplayGame';
import { EVERGREEN_MOVES, GAME_META } from '../../data/evergreenGame';
import ChessBoard from './ChessBoard';
import GamePanel from './GamePanel';

export default function ChessDemo() {
  const { board, lastMove, movesLeft, isCheck, isCheckmate, isPaused } =
    useAutoplayGame(EVERGREEN_MOVES);

  return (
    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-ink-900/60 p-4 shadow-[0_20px_60px_-20px_rgba(124,107,240,0.35)] backdrop-blur-sm sm:p-5">
      <ChessBoard board={board} lastMove={lastMove} isCheck={isCheck} />
      <GamePanel
        label={GAME_META.label}
        players={GAME_META.players}
        movesLeft={movesLeft}
        isCheckmate={isCheckmate}
        isPaused={isPaused}
      />
    </div>
  );
}
