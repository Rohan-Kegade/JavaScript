// const

console.log(num); // hoisted nut in TDZ -> ReferenceError: Cannot access 'num' before initialization

// const marks; // cannot just declare -> SyntaxError: Missing initializer in const declaration
const num = 10;

// const num = 20; // redeclaration not allowed -> SyntaxError: Identifier 'num' has already been declared

// num = 30; // reassignment is not allowed -> TypeError: Assignment to constant variable.

console.log(num);

if (true) {
  const statusCode = 200;
}

// console.log(statusCode); // follows block scope -> ReferenceError: statusCode is not defined

function readData() {
  const firstName = "Rohan";
  console.log(firstName);
}

// console.log(firstName); // follows block scope -> ReferenceError: firstName is not defined
