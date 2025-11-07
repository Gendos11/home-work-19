console.log('JS #2. Домашнє завдання: BigInt і випадкові числа');

/*
 * #1
 * Створіть функцію sumBigIntegers, яка приймає два рядки (numStr1 та numStr2), що представляють великі числа.
 * Функція повинна перетворити ці рядки на BigInt і повернути їх суму.
 */

function sumBigIntegers(numStr1, numStr2) {
  // Перетворюємо рядки в BigInt і додаємо
  return BigInt(numStr1) + BigInt(numStr2);
}

// Перевірка
console.log(sumBigIntegers('9007199254740991', '9007199254740991')); // 18014398509481982n


/*
 * #2
 * (Те саме завдання повторно — функція залишається така сама)
 */

function sumBigIntegers(numStr1, numStr2) {
  return BigInt(numStr1) + BigInt(numStr2);
}

console.log(sumBigIntegers('12345678901234567890', '10')); // 12345678901234567900n


/*
 * #3
 * Створіть функцію getRandomInt(min, max),
 * яка повертає випадкове ціле число в діапазоні від min до max (включно)
 */

function getRandomInt(min, max) {
  // Math.random() -> [0, 1)
  // Масштабуємо і зсуваємо до потрібного діапазону
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Приклади використання:
console.log(getRandomInt(1, 10));   // випадкове число від 1 до 10
console.log(getRandomInt(40, 50));  // випадкове число від 40 до 50
console.log(getRandomInt(1, 100));  // випадкове число від 1 до 100
