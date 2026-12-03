
console.log(5 + "5"); // 55
console.log("5" - 2); // 3
console.log(true + false); // 1
console.log(null + 1); // 1
console.log(undefined + 1); // NaN
console.log(0 == false); // true
console.log(0 === false); // false

const person = {
name: "John",
age: 30
};
person.age = 31;
person.city = "New York";
console.log(person); //  Дані з Об'єкту, а саме верхні від цього повідомлення
person = { name: "Alice", age: 25 }; // Чи спрацює?
