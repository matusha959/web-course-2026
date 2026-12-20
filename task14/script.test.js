const {
    generateSecretNumber,
    validateInput,
    calculateBullsAndCows
} = require('./script.js');

describe('Логика игры «Быки и коровы» (ЛР №14)', () => {

    // 1. Обычный случай
    test('обычный случай: частичное совпадение (2 быка, 2 коровы)', () => {
        const result = calculateBullsAndCows('1234', '1324');
        expect(result).toEqual({ bulls: 2, cows: 2 });
    });

    // 2. Краевой случай: полное совпадение
    test('краевой случай: полное совпадение — 4 быка, 0 коров', () => {
        const result = calculateBullsAndCows('1234', '1234');
        expect(result).toEqual({ bulls: 4, cows: 0 });
    });

    // 3. Отсутствие совпадений
    test('случай с отсутствием совпадений — 0 быков, 0 коров', () => {
        const result = calculateBullsAndCows('1234', '5678');
        expect(result).toEqual({ bulls: 0, cows: 0 });
    });

    // 4. Дополнительно: все цифры угаданы, но не на своих местах
    test('все цифры угаданы, но не на своих местах — 0 быков, 4 коровы', () => {
        const result = calculateBullsAndCows('1234', '2143');
        expect(result).toEqual({ bulls: 0, cows: 4 });
    });

    // 5. Валидация: корректный ввод
    test('валидация: корректная строка из 4 уникальных цифр', () => {
        const result = validateInput('1234');
        expect(result).toEqual({ isValid: true, error: '' });
    });

    // 6. Валидация: пустая строка
    test('валидация: пустая строка возвращает ошибку', () => {
        const result = validateInput('');
        expect(result.isValid).toBe(false);
        expect(result.error).toBe('Введите число!');
    });

    // 7. Валидация: неверная длина
    test('валидация: ввод из 3 цифр возвращает ошибку длины', () => {
        const result = validateInput('123');
        expect(result.isValid).toBe(false);
        expect(result.error).toBe('Нужно ввести ровно 4 цифры!');
    });

    // 8. Валидация: буквы и символы
    test('валидация: ввод с буквами отклоняется', () => {
        const result = validateInput('12ab');
        expect(result.isValid).toBe(false);
        expect(result.error).toBe('Можно вводить только цифры (без букв и символов)!');
    });

    // 9. Валидация: повторяющиеся цифры
    test('валидация: повторяющиеся цифры отклоняются', () => {
        const result = validateInput('1123');
        expect(result.isValid).toBe(false);
        expect(result.error).toBe('Цифры не должны повторяться!');
    });

    // 10. Генерация секретного числа
    test('генерация секретного числа: всегда 4 уникальные цифры', () => {
        for (let i = 0; i < 20; i++) {
            const secret = generateSecretNumber();
            expect(secret).toMatch(/^\d{4}$/);
            expect(new Set(secret).size).toBe(4);
        }
    });
});