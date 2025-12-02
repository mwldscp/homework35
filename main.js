// Задание 1

let a = 15;
let b = 4;
let c = 2;

let sum = a + b;
let difference = a - b;
let product = a * b;
let quotient = a / b;
let remainder = a % b;
let power = a ** c;

console.log(sum, difference, product, quotient, remainder, power);


// Задание 2
let x = 10;
let y = 5;

let preIncrement = ++x; //префиксный - сразу присваевается новое значение +1
console.log(preIncrement);

y++; //постфиксный - нужно сначала изменить значение +1
let postIncrement = y; //затем присвоить новое значение, иначе переменной postIncrement присвоится старое значение y
console.log(postIncrement);

console.log(++x + --y - --x + ++y); //12 + 5 - 11 + 6 = 12



