// Завдання 1: оголошення функції
function findMax(a, b) {
  return a > b ? a : b;
}

// Завдання 2: функціональний вираз
const subtract = function (a, b) {
  return a - b;
};

// Завдання 3: стрілкова функція
const sqrt = (n) => Math.sqrt(n);

// Завдання 4: рекурсивна сума n членів геометричної прогресії
function geometricProgression(n, a, r) {
  if (n <= 0) return 0; // базовий випадок
  return a + r * geometricProgression(n - 1, a, r);
}

// Завдання 5: замикання
function createDivider(divisor) {
  return function (number) {
    return number / divisor;
  };
}

// Завдання 6*: застосування колбека до всіх елементів Set
function processSet(set, callback) {
  const result = new Set();
  for (const item of set) {
    result.add(callback(item));
  }
  return result;
}

console.log(findMax(5, 9));                  // 9
console.log(subtract(10, 4));                // 6
console.log(sqrt(25));                       // 5
console.log(geometricProgression(4, 2, 3));  // 80
const divideBy2 = createDivider(2);
console.log(divideBy2(10));                  // 5
console.log(processSet(new Set([1, 2, 3]), (x) => x * 10)); // Set(3) { 10, 20, 30 }