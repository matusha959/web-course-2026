import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GameService } from './game';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  guessInput = '';

  // Внедрение сервиса через конструктор (Dependency Injection)
  constructor(public gameService: GameService) {}

  onCheckGuess(): void {
    const userGuess = this.guessInput.trim();
    const accepted = this.gameService.checkGuess(userGuess);

    if (accepted && !this.gameService.isGameOver) {
      this.guessInput = '';
    }
  }

  onNewGame(): void {
    this.gameService.resetGame();
    this.guessInput = '';
  }
}