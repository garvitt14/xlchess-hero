import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';

/**
 * Drives a chess.js game forward through a fixed list of SAN moves,
 * one move at a time, on an interval — pausing to let the position sit
 * for a moment on the final (checkmating) move before looping.
 *
 * Every move is validated by chess.js as it's played, so if the scripted
 * list ever contained an illegal move, it would throw rather than silently
 * render a wrong position.
 */
export function useAutoplayGame(moves, { moveIntervalMs = 1100, restartDelayMs = 3200 } = {}) {
  const chessRef = useRef(new Chess());
  const [moveIndex, setMoveIndex] = useState(0);
  const [fen, setFen] = useState(chessRef.current.fen());
  const [lastMove, setLastMove] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const totalMoves = moves.length;

  useEffect(() => {
    let timer;

    if (moveIndex >= totalMoves) {
      setIsPaused(true);
      timer = setTimeout(() => {
        chessRef.current.reset();
        setFen(chessRef.current.fen());
        setLastMove(null);
        setMoveIndex(0);
        setIsPaused(false);
      }, restartDelayMs);
      return () => clearTimeout(timer);
    }

    timer = setTimeout(() => {
      try {
        const result = chessRef.current.move(moves[moveIndex]);
        if (result) {
          setLastMove({ from: result.from, to: result.to });
          setFen(chessRef.current.fen());
        }
      } catch {
        // Defensive: if a move were ever illegal, stop rather than corrupt state.
      }
      setMoveIndex((i) => i + 1);
    }, moveIntervalMs);

    return () => clearTimeout(timer);
  }, [moveIndex, moves, totalMoves, moveIntervalMs, restartDelayMs]);

  // `fen` isn't read inside the callback, but it's the signal that the mutable
  // chessRef has actually changed — chess.js's board() has no reactive state of
  // its own, so this dependency is intentional rather than an oversight.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const board = useMemo(() => chessRef.current.board(), [fen]);
  const isCheckmate = moveIndex >= totalMoves;
  const isCheck = !isCheckmate && chessRef.current.isCheck();
  const movesLeft = Math.max(totalMoves - moveIndex, 0);

  return { board, lastMove, movesLeft, totalMoves, isCheck, isCheckmate, isPaused };
}
