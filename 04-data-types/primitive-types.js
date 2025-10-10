const firstName = "max"; // string

const isAlien = false; // boolean

const address = null; // null
console.log(typeof address); //object - bug in javascript

let marks; // undefined

const age = 28; // number
const bmi = 10.5; // number

// range of number
// (-(2^53 - 1)) to (2^53 - 1)
console.log(9007199254740991 + 1);
console.log(9007199254740991 + 2); // 9007199254740992 as precision is lost beyond limit

const contact = 787997299484826484821n; // bigint - suffix n - added in ES6

// bigint must be an integer
// const contact = 78799729948482648482.1n     // SyntaxError: Invalid or unexpected token

// console.log(typeof contact)
// console.log(contact);

const sym1 = Symbol("id"); // Symbol - added in ES6
const sym2 = Symbol("id");

console.log(sym1 === sym2); // false
