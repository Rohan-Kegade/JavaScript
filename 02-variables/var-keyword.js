// var
console.log(num)  // undefined -> hoisted

var num = 10;

var num = 20; // redeclaration is allowed

num = 30; // reassignment is allowed

console.log(num);

if (true) {
  var statusCode = 200;
}

console.log(statusCode); // 200 -> ignores block scope

function readData() {
  var firstName = "Rohan";
  console.log(firstName);
}

// console.log(firstName); // follows function scope -> ReferenceError: firstName is not defined
