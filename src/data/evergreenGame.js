// The Evergreen Game — Adolf Anderssen vs. Jean Dufresne, Berlin, 1852.
// One of the most celebrated games in chess history, famous for White's
// 19.Rad1 and the queen sacrifice on move 21 that forces mate in four.
// Source moves cross-checked against Deutsche Schachzeitung (1852) records.

export const GAME_META = {
  label: 'The Evergreen Game',
  players: 'Anderssen vs Dufresne, 1852',
};

// SAN (Standard Algebraic Notation) move list, in order.
export const EVERGREEN_MOVES = [
  'e4', 'e5',
  'Nf3', 'Nc6',
  'Bc4', 'Bc5',
  'b4', 'Bxb4',
  'c3', 'Ba5',
  'd4', 'exd4',
  'O-O', 'd3',
  'Qb3', 'Qf6',
  'e5', 'Qg6',
  'Re1', 'Nge7',
  'Ba3', 'b5',
  'Qxb5', 'Rb8',
  'Qa4', 'Bb6',
  'Nbd2', 'Bb7',
  'Ne4', 'Qf5',
  'Bxd3', 'Qh5',
  'Nf6+', 'gxf6',
  'exf6', 'Rg8',
  'Rad1', 'Qxf3',
  'Rxe7+', 'Nxe7',
  'Qxd7+', 'Kxd7',
  'Bf5+', 'Ke8',
  'Bd7+', 'Kf8',
  'Bxe7#',
];
