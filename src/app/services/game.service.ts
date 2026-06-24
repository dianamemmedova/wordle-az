import { Injectable, signal, computed } from '@angular/core';
import { Cell, LetterState, GameStatus, KEYBOARD_ROWS } from '../type/game.types';
import { getRandomWord, VALID_WORDS } from '../data/words';

const WORD_LENGTH = 5;
const MAX_GUESSES = 6;

@Injectable({ providedIn: 'root' })
export class GameService {
  private targetWord = signal(getRandomWord());
  private guesses = signal<Cell[][]>([]);
  private currentRow = signal(0);
  private currentCol = signal(0);
  private currentInput = signal<string[]>([]);
  gameStatus = signal<GameStatus>('playing');
  shakeRow = signal<number | null>(null);
  message = signal('');

  keyboardRows = KEYBOARD_ROWS;

  board = computed(() => {
    const rows: Cell[][] = [];
    for (let r = 0; r < MAX_GUESSES; r++) {
      if (r < this.guesses().length) {
        rows.push(this.guesses()[r]);
      } else if (r === this.currentRow()) {
        const row: Cell[] = [];
        for (let c = 0; c < WORD_LENGTH; c++) {
          row.push({
            letter: this.currentInput()[c] ?? '',
            state: this.currentInput()[c] ? 'tbd' : 'empty'
          });
        }
        rows.push(row);
      } else {
        rows.push(Array(WORD_LENGTH).fill({ letter: '', state: 'empty' }));
      }
    }
    return rows;
  });

  letterStates = computed(() => {
    const states: Record<string, LetterState> = {};
    this.guesses().forEach(row => {
      row.forEach(cell => {
        const curr = states[cell.letter];
        if (!curr || curr === 'absent' || (curr === 'present' && cell.state === 'correct')) {
          states[cell.letter] = cell.state;
        }
      });
    });
    return states;
  });

  addLetter(letter: string) {
    if (this.gameStatus() !== 'playing') return;
    if (this.currentInput().length >= WORD_LENGTH) return;
    this.currentInput.update(prev => [...prev, letter]);
  }

  removeLetter() {
    if (this.gameStatus() !== 'playing') return;
    this.currentInput.update(prev => prev.slice(0, -1));
  }

  submitGuess() {
    if (this.gameStatus() !== 'playing') return;
    if (this.currentInput().length < WORD_LENGTH) {
      this.showMessage('Söz tam deyil!');
      this.triggerShake();
      return;
    }

    const guess = this.currentInput().join('');
    const target = this.targetWord();
    const result: Cell[] = this.evaluateGuess(guess, target);

    this.guesses.update(prev => [...prev, result]);
    this.currentRow.update(r => r + 1);
    this.currentInput.set([]);

    if (guess === target) {
      this.gameStatus.set('won');
      this.showMessage('Təbriklər! 🎉');
    } else if (this.currentRow() >= MAX_GUESSES) {
      this.gameStatus.set('lost');
      this.showMessage(`Söz: ${target}`);
    }
  }

  private evaluateGuess(guess: string, target: string): Cell[] {
    const result: Cell[] = Array(WORD_LENGTH).fill(null).map((_, i) => ({
      letter: guess[i],
      state: 'absent' as LetterState
    }));

    const targetArr = target.split('');
    const used = Array(WORD_LENGTH).fill(false);

    for (let i = 0; i < WORD_LENGTH; i++) {
      if (guess[i] === target[i]) {
        result[i].state = 'correct';
        used[i] = true;
      }
    }

    for (let i = 0; i < WORD_LENGTH; i++) {
      if (result[i].state === 'correct') continue;
      for (let j = 0; j < WORD_LENGTH; j++) {
        if (!used[j] && guess[i] === targetArr[j]) {
          result[i].state = 'present';
          used[j] = true;
          break;
        }
      }
    }

    return result;
  }

  private showMessage(msg: string) {
    this.message.set(msg);
    setTimeout(() => this.message.set(''), 2500);
  }

  private triggerShake() {
    this.shakeRow.set(this.currentRow());
    setTimeout(() => this.shakeRow.set(null), 500);
  }

  newGame() {
    this.targetWord.set(getRandomWord());
    this.guesses.set([]);
    this.currentRow.set(0);
    this.currentCol.set(0);
    this.currentInput.set([]);
    this.gameStatus.set('playing');
    this.message.set('');
  }
}