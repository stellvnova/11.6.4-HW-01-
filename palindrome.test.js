const isPalindrome = require('./palindrome');

describe('Функция проверки палиндрома', () => {
  test('классический палиндром с пробелами и разным регистром', () => {
    expect(isPalindrome('А роза упала на лапу Азора')).toBe(true);
  });

  test('слово Madam (игнор регистра)', () => {
    expect(isPalindrome('Madam')).toBe(true);
  });

  test('числовой палиндром', () => {
    expect(isPalindrome('12321')).toBe(true);
  });

  test('обычное слово не палиндром', () => {
    expect(isPalindrome('Hello')).toBe(false);
  });

  test('фраза, не являющаяся палиндромом', () => {
    expect(isPalindrome('not a palindrome')).toBe(false);
  });

  test('пустая строка', () => {
    expect(isPalindrome('')).toBe(false);
  });

  test('один символ', () => {
    expect(isPalindrome('a')).toBe(true);
  });

  test('строка только из спецсимволов', () => {
    expect(isPalindrome('!@#$%^&*')).toBe(false);
  });

  test('некорректный тип аргумента (число)', () => {
    expect(() => isPalindrome(12345)).toThrow('Argument must be a string');
  });
});