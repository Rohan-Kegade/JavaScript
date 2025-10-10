// let
console.log(num);   // hoisted but in TDZ -> ReferenceError: Cannot access 'num' before initialization

let num = 10;

// let num = 20; // redeclaration not allowed -> SyntaxError: Identifier 'num' has already been declared

num = 30; // reassignment is allowed

console.log(num);

if (true) {
  let statusCode = 200;
}

// console.log(statusCode); // follows block scope -> ReferenceError: statusCode is not defined

function readData() {
  let firstName = "Rohan";
  console.log(firstName);
}

// console.log(firstName); // follows block scope -> ReferenceError: firstName is not defined
