import { Injectable } from '@angular/core';

export interface HistoryRecord {
  guess: string;
  bulls: number;
  cows: number;
}

@Injectable({
  providedIn: 'root'
})
export class GameService {
  secretNumber = '';
  attempts = 0;
  isGameOver = false;
  history: HistoryRecord[] = [];
  errorMessage = '';

  constructor() {
    this.resetGame();
  }

  generateSecretNumber(): string {
    const digits: number[] = [];
    while (digits.length < 4) {
      const randomDigit = Math.floor(Math.random() * 10);
      if (!digits.includes(randomDigit)) {
        digits.push(randomDigit);
      }
    }
    return digits.join('');
  }

  validateInput(input: string): { isValid: boolean; error: string } {
    if (input.length === 0) return { isValid: false, error: 'Введите число!' };
    if (input.length !== 4) return { isValid: false, error: 'Нужно ввести ровно 4 цифры!' };
    if (!/^\d+$/.test(input)) return { isValid: false, error: 'Можно вводить только цифры (без букв и символов)!' };

    const uniqueDigits = new Set(input);
    if (uniqueDigits.size !== 4) return { isValid: false, error: 'Цифры не должны повторяться!' };

    return { isValid: true, error: '' };
  }

  calculateBullsAndCows(secret: string, guess: string): { bulls: number; cows: number } {
    let bulls = 0;
    let cows = 0;
    for (let i = 0; i < 4; i++) {
      if (guess[i] === secret[i]) {
        bulls++;
      } else if (secret.includes(guess[i])) {
        cows++;
      }
    }
    return { bulls, cows };
  }

  checkGuess(userGuess: string): boolean {
    if (this.isGameOver) return false;

    const validation = this.validateInput(userGuess);
    if (!validation.isValid) {
      this.errorMessage = validation.error;
      return false;
    }

    this.errorMessage = '';
    this.attempts++;

    const result = this.calculateBullsAndCows(this.secretNumber, userGuess);

    this.history = [...this.history, { guess: userGuess, bulls: result.bulls, cows: result.cows }];

    if (result.bulls === 4) {
      this.isGameOver = true;
    }

    return true;
  }

  resetGame(): void {
    this.secretNumber = this.generateSecretNumber();
    this.attempts = 0;
    this.isGameOver = false;
    this.history = [];
    this.errorMessage = '';
  }
}