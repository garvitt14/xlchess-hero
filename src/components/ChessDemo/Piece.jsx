const GLYPHS = {
  w: { p: '♙', n: '♘', b: '♗', r: '♖', q: '♕', k: '♔' },
  b: { p: '♟', n: '♞', b: '♝', r: '♜', q: '♛', k: '♚' },
};

const PIECE_NAMES = {
  p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king',
};

export default function Piece({ type, color }) {
  const colorName = color === 'w' ? 'White' : 'Black';
  return (
    <span
      className="select-none leading-none drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]"
      style={{ color: color === 'w' ? '#f8f8f4' : '#12141f' }}
      role="img"
      aria-label={`${colorName} ${PIECE_NAMES[type]}`}
    >
      {GLYPHS[color][type]}
    </span>
  );
}
