/*// Variables (let, const, and differences with var) 
const accountId = 1; 
let accountEmail = "zaid@gmail.com";
var accountPassword = "12345";

console.table([accountId, accountEmail, accountPassword]);
*/

/*//Data Types strings, numbers, booleans
let s = "Zaid"
let n = 99
let b = false

console.log(s)
console.log(typeof s)
console.log(n)
console.log(typeof n)
console.log(b)
console.log(typeof b)

// If any thing is written under single quotes or double quotes would be consider as string datatype and it could
// be number or boolean datatype also.
let d = "55"
let g = "true"

console.log(d)
console.log(typeof d)
console.log(g)
console.log(typeof g)
*/

/*//Operators
//Arithmetic Operators
let a = 10;
let b = 3;
console.log(a + b);
console.log(a % b);

//Assignment Oprators
let x = 10;
x += 5;
console.log(x);

//Comparison Operators
console.log(5 === "5");

//Logical Operators
let age = 20;
console.log(age >= 18 && age <= 60);

//Increament & Decreament Operators
let n = 5;
n++;
console.log(n); 
*/

/*//Control Flow
//Conditional Statements
//if Statement
let age = 18;

if (age >= 18) {
  console.log("Eligible to vote");
}

//if-else Statement
let age1 = 15;

if (age1 >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}

//else-if Statement
let marks = 80;

if (marks >= 90) {
  console.log("A");
}
else if (marks >= 70) {
  console.log("B");
}
else {
  console.log("C");
}

//switch Statement
let day = 3;

switch(day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  default:
    console.log("Invalid day");
}

//Loops
//Loops
//for Loop
for(let i = 1; i <= 5; i++) {
  console.log(i);
}

//while Loop
let j = 1;
while(j <= 5) {
  console.log(j);
  j++;
}

//do-while Loop
let k = 1;
do {
  console.log(k);
  k++;
} while(k <= 5);

//for...in Loop
let student = {name: "Ali", age: 20};

for(let key in student) {
  console.log(key, student[key]);
}

//for...of Loop
let arr = [10, 20, 30];

for(let value of arr) {
  console.log(value);
}

//Jump Statements
//break
for(let i = 1; i <= 5; i++) {
  if(i == 3) break;
  console.log(i);
}

//continue
for(let j = 1; j <= 5; j++) {
  if(j == 3) continue;
  console.log(j);
}

//return
function add(a, b) {
  return a + b;
}
console.log(add(2, 3));
*/

/*//Functions (normal and arrow functions)
//Normal Function
function add(a, b) {
  return a + b;
}
console.log(add(2, 3));

//Arrow Function
const sum = (a, b) => a + b;
console.log(sum(5, 2));
*/

/*//Template Literals
let name = "Zaid";
let age = 20;

console.log(`My name is ${name} and my age is ${age}`);
*/

/*//Array Methods .map(), .filter(), .reduce()
//map()
let numbers1 = [1, 2, 3];

let square = numbers1.map(num => num * num);

console.log(square);

//filter()
let numbers2 = [1, 2, 3, 4, 5];

let evenNumbers = numbers2.filter(num => num % 2 === 0);

console.log(evenNumbers);

//reduce()
let numbers3 = [1, 2, 3, 4];

let sum = numbers3.reduce((total, num) => total + num, 0);

console.log(sum);
*/