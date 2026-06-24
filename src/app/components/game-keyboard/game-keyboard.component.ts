import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-game-keyboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game-keyboard.component.html',
  styleUrl: './game-keyboard.component.scss'
})
export class GameKeyboardComponent {
  game = inject(GameService);

  onKey(key: string) {
    if (key === 'ENTER') {
      this.game.submitGuess();
    } else if (key === '⌫') {
      this.game.removeLetter();
    } else {
      this.game.addLetter(key);
    }
  }

  getKeyState(key: string): string {
    if (key === 'ENTER' || key === '⌫') return '';
    return this.game.letterStates()[key] ?? '';
  }
}