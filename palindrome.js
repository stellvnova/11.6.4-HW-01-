function isPalindrome(str) {
  if (typeof str !== 'string') {
    throw new Error('Argument must be a string');
  }
  const normalized = str.toLowerCase().replace(/[^a-zа-яё0-9]/g, '');
  if (normalized.length === 0) return false;
  const reversed = normalized.split('').reverse().join('');
  return normalized === reversed;
}
module.exports = isPalindrome;