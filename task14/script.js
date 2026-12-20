(function() {
    function generateSecretNumber() {
        const digits = [];
        while (digits.length < 4) {
            const randomDigit = Math.floor(Math.random() * 10);
            if (!digits.includes(randomDigit)) {
                digits.push(randomDigit);
            }
        }
        return digits.join('');
    }

    function validateInput(input) {
        if (input.length === 0) return { isValid: false, error: 'Введите число!' };
        if (input.length !== 4) return { isValid: false, error: 'Нужно ввести ровно 4 цифры!' };
        if (!/^\d+$/.test(input)) return { isValid: false, error: 'Можно вводить только цифры (без букв и символов)!' };
        
        const uniqueDigits = new Set(input);
        if (uniqueDigits.size !== 4) return { isValid: false, error: 'Цифры не должны повторяться!' };

        return { isValid: true, error: '' };
    }

    function calculateBullsAndCows(secret, guess) {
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

    // Экспорт для тестов Jest (Node.js)
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = {
            generateSecretNumber,
            validateInput,
            calculateBullsAndCows
        };
    }

    // Работа с DOM только в браузере
    if (typeof document !== 'undefined') {
        let secretNumber = ''; 
        let attempts = 0;      
        let isGameOver = false; 
        let history = []; 

        const inputField = document.getElementById('guess-input');
        const checkBtn = document.getElementById('check-btn');
        const newGameBtn = document.getElementById('new-game-btn');
        const errorMessage = document.getElementById('error-message');
        const attemptsCount = document.getElementById('attempts-count');
        const historyList = document.getElementById('history-list');
        const gameStatus = document.getElementById('game-status');

        function renderHistory() {
            historyList.innerHTML = '';
            for (let i = history.length - 1; i >= 0; i--) {
                const record = history[i];
                const recordDiv = document.createElement('div');
                recordDiv.className = 'history-item';
                recordDiv.innerHTML = `
                    <span class="guess">${record.guess}</span>
                    <span class="result">${record.bulls} бык(ов), ${record.cows} коров(ы)</span>
                `;
                historyList.appendChild(recordDiv);
            }
        }

        function handleCheckGuess() {
            if (isGameOver) return;

            const userGuess = inputField.value.trim();
            const validation = validateInput(userGuess);

            if (!validation.isValid) {
                errorMessage.textContent = validation.error;
                return; 
            }

            errorMessage.textContent = '';
            attempts++;
            attemptsCount.textContent = attempts;

            const result = calculateBullsAndCows(secretNumber, userGuess);

            history.push({ guess: userGuess, bulls: result.bulls, cows: result.cows });
            renderHistory();

            if (result.bulls === 4) {
                gameStatus.textContent = `🎉 Победа! Угадано за ${attempts} попыток! Загаданное число ${secretNumber}`;
                isGameOver = true;
                checkBtn.disabled = true;
                inputField.disabled = true;
            } else {
                inputField.value = '';
                inputField.focus();
            }
        }

        function resetGame() {
            secretNumber = generateSecretNumber();
            attempts = 0;
            isGameOver = false;
            history = [];

            attemptsCount.textContent = '0';
            errorMessage.textContent = '';
            gameStatus.textContent = '';
            
            renderHistory();
            
            inputField.value = '';
            checkBtn.disabled = false;
            inputField.disabled = false;
            inputField.focus();
        }

        checkBtn.addEventListener('click', handleCheckGuess);
        newGameBtn.addEventListener('click', resetGame);
        
        inputField.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') handleCheckGuess();
        });

        window.addEventListener('DOMContentLoaded', resetGame);
    }
})();