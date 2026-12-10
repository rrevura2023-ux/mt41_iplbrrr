// Завдання 1: матриця n*n з 1 та 0
function task1() {
  const n = Number(prompt("Завдання 1. Введіть розмір матриці n:"));

  if (!Number.isInteger(n) || n <= 0) {
    alert("n має бути цілим додатним числом");
    return;
  }

  let matrix = "";
  for (let i = 0; i < n; i++) {
    const row = [];
    for (let j = 0; j < n; j++) {
      row.push((i + j) % 2 === 0 ? 1 : 0);
    }
    matrix += row.join(" ") + "\n";
  }

  console.log(matrix);
  alert(matrix);
}

// Завдання 2: ряд a + a*r + a*r^2 + ... + a*r^(n-1)
function task2() {
  const a = parseFloat(prompt("Завдання 2. Введіть перший елемент a:"));
  const r = parseFloat(prompt("Введіть співвідношення r:"));
  const n = Number(prompt("Введіть кількість членів n:"));

  if (Number.isNaN(a) || Number.isNaN(r) || !Number.isInteger(n) || n <= 0) {
    alert("Некоректні дані");
    return;
  }

  const terms = [];
  let term = a;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    terms.push(term);
    sum += term;
    term *= r;
  }

  const result = "Ряд: " + terms.join(", ") + "\nСума: " + sum;
  console.log(result);
  alert(result);
}

// Завдання 3: калькулятор
function task3() {
  while (true) {
    const operation = prompt("Завдання 3. Введіть операцію (+, -, *, /, %) або end для виходу:");

    // null означає, що натиснуто "Скасувати"
    if (operation === null || operation.trim() === "end") {
      break;
    }

    const x = parseFloat(prompt("Введіть перше число:"));
    const y = parseFloat(prompt("Введіть друге число:"));

    if (Number.isNaN(x) || Number.isNaN(y)) {
      alert("Потрібно ввести числа");
      continue;
    }

    let result;
    switch (operation.trim()) {
      case "+":
        result = x + y;
        break;
      case "-":
        result = x - y;
        break;
      case "*":
        result = x * y;
        break;
      case "/":
        result = y !== 0 ? x / y : "ділити на нуль не можна";
        break;
      case "%":
        result = y !== 0 ? x % y : "ділити на нуль не можна";
        break;
      default:
        result = "невідома операція";
    }

    console.log("Результат: " + result);
    alert("Результат: " + result);
  }
}

task1();
task2();
task3();