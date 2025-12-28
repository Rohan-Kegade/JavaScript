// Explicit Conversion

// To Number
console.log(Number("123"));      // 123
console.log(Number("123abc"));   // NaN
console.log(Number(true));       // 1
console.log(Number(false));      // 0

console.log(Number("25"));         // 25
console.log(Number("25.5"));       // 25.5
console.log(Number(" 100 "));      // 100 (whitespace is ignored)
console.log(Number("            "));           // only whitespace -> 0
console.log(Number("abc"));        // NaN (Not a Number)
console.log(Number("10px"));       // NaN

console.log(Number(null));         // 0
console.log(Number(undefined));    // NaN


// To String
console.log(String(123));        // "123"
console.log(String(true));       // "true"
console.log(String(null));       // "null"
console.log(String(undefined));  // "undefined"

console.log(String(3.14));         // "3.14"
console.log((123).toString());     // "123"


// To Boolean
console.log(Boolean(1));         // true
console.log(Boolean(0));         // false
console.log(Boolean("Hello"));   // true
console.log(Boolean(""));        // false
console.log(Boolean(null));      // false

// Other Methods
// parseInt → converts to integer.
console.log(parseInt("123")); //  123
console.log(parseInt("123xx")); // 123
console.log(parseInt("xx123")); // NaN
console.log(parseInt("")); // NaN

console.log(parseFloat("3.14")); //→ converts to floating-point number.