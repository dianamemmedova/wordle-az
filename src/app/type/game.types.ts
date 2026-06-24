export type LetterState = 'correct' | 'present' | 'absent' | 'empty' | 'tbd';

export interface Cell {
  letter: string;
  state: LetterState;
}

export type GameStatus = 'playing' | 'won' | 'lost';

export const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'İ', 'O', 'P', 'Ö', 'Ü'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ə', 'İ'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'Ğ', 'Ş', 'Ç', '⌫'],
];