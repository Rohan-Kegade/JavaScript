'use strict'    // for activating strict mode

num = 10   // in strict mode -> ReferenceError: num is not defined

console.log(num);       // normal mode: 10

// console.log(window.num);    // run in browser


function greet(){
    message = "Hello";
}

console.log(message);        // In both modes: ReferenceError: message is not defined

{
    isUndeclared = true
}

console.log(isUndeclared);      // normal mode: true