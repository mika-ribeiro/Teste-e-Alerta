function soma(a, b) {
  return a + b;
}
function subtrai(a, b) {
  return a - b;
}
module.exports = { soma, subtrai };
const { soma, subtrai } = require('./math');

test('soma 2 + 3 = 5', () => {
  expect(soma(2, 3)).toBe(5);
});

test('subtrai 5 - 2 = 3', () => {
  expect(subtrai(5, 2)).toBe(3);
});
{
  "name": "meu-projeto",
  "version": "1.0.0",
  "scripts": {
    "test": "jest"
  },
  "devDependencies": {
    "jest": "^29.0.0"
  }
}
