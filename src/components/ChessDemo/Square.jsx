import Piece from './Piece';

export default function Square({ square, piece, isLight, isHighlighted, showRank, showFile }) {
  const rank = square[1];
  const file = square[0];

  return (
    <div
      className="relative flex aspect-square items-center justify-center text-[clamp(1.1rem,4.2vw,1.9rem)] transition-colors duration-300 sm:text-[clamp(1.4rem,2.6vw,2rem)]"
      style={{
        backgroundColor: isHighlighted
          ? 'var(--color-board-highlight)'
          : isLight
            ? 'var(--color-board-light)'
            : 'var(--color-board-dark)',
      }}
      data-square={square}
    >
      {showRank && (
        <span className="pointer-events-none absolute left-0.5 top-0.5 text-[0.55rem] font-semibold opacity-60 sm:text-[0.65rem]"
          style={{ color: isLight ? 'var(--color-board-dark)' : 'var(--color-board-light)' }}>
          {rank}
        </span>
      )}
      {showFile && (
        <span className="pointer-events-none absolute bottom-0.5 right-1 text-[0.55rem] font-semibold opacity-60 sm:text-[0.65rem]"
          style={{ color: isLight ? 'var(--color-board-dark)' : 'var(--color-board-light)' }}>
          {file}
        </span>
      )}
      {piece && (
        <span className="transition-transform duration-300 ease-out">
          <Piece type={piece.type} color={piece.color} />
        </span>
      )}
    </div>
  );
}
