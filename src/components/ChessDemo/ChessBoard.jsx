import Square from './Square';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

export default function ChessBoard({ board, lastMove, isCheck }) {
  return (
    <div
      className="grid aspect-square w-full grid-cols-8 grid-rows-8 overflow-hidden rounded-md ring-1 ring-white/10"
      role="img"
      aria-label="Live animated replay of the Evergreen Game between Anderssen and Dufresne"
    >
      {board.map((row, rankIdx) =>
        row.map((cell, fileIdx) => {
          const rank = 8 - rankIdx;
          const file = FILES[fileIdx];
          const square = `${file}${rank}`;
          const isLight = (rankIdx + fileIdx) % 2 === 0;
          const isHighlighted = lastMove && (square === lastMove.from || square === lastMove.to);
          const isKingInCheck = isCheck && cell?.type === 'k';

          return (
            <Square
              key={square}
              square={square}
              piece={cell}
              isLight={isLight}
              isHighlighted={isHighlighted || isKingInCheck}
              showRank={fileIdx === 0}
              showFile={rankIdx === 7}
            />
          );
        })
      )}
    </div>
  );
}
