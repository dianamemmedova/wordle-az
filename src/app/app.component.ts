import { Component, inject, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameHeaderComponent } from './components/game-header/game-header.component';
import { GameBoardComponent } from './components/game-board/game-board.component';
import { GameKeyboardComponent } from './components/game-keyboard/game-keyboard.component';
import { GameResultComponent } from './components/game-result/game-result.component';
import { GameService } from './services/game.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, GameHeaderComponent, GameBoardComponent, GameKeyboardComponent, GameResultComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  game = inject(GameService);

  @HostListener('window:keydown', ['$event'])
  onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Enter') {
      this.game.submitGuess();
    } else if (e.key === 'Backspace') {
      this.game.removeLetter();
    } else if (/^[a-zA-ZğşçöüəıİĞŞÇÖÜƏ]$/i.test(e.key)) {
      this.game.addLetter(e.key.toUpperCase());
    }
  }
}