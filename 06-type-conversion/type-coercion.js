// Implicit Conversion

// String + Number → Number is converted to String
let result = "5" + 10; 
console.log(result); // "510"

// Number + Boolean → Boolean is converted to Number
let value = 5 + true; 
console.log(value); // 6  (true → 1)

// Subtraction converts strings to numbers
let diff = "10" - "4"; 
console.log(diff); // 6


console.log(true + true); // 2  → booleans → numbers

console.log(false + 10);  // 10  → false → 0

console.log("5" * "2");   // 10  → both strings → numbers
