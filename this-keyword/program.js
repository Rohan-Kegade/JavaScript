// 'use strict'

function showThis() {
  //   console.log(this);    // undefined in strict mode
  //   console.log(this);    // global object in non-strict mode
}

showThis();

// detached method
const user = {
  name: "Bob",
  sayHi() {
    console.log(this.name);
  },
};

user.sayHi(); // "Bob"

const greet = user.sayHi;
greet(); // undefined

// explicitely setting this when calling a function
function greet2(greeting) {
  console.log(`${greeting}, I'm ${this.name}`);
}

const person = { name: "Mia" };

// call method
// greet2.call(person, "Hello");

// apply method
// greet2.apply(person, ["hiiiiiii"])

// bind method
const greet2Mia = greet2.bind(person);
greet2Mia("Hey");

// lexical this
// function Timer() {
//   this.seconds = 0;
//   setInterval(() => {
//     this.seconds++;
//     console.log(this.seconds);
//   }, 1000);
// }

// const timer = new Timer();

const obj = {
  name: "Mia",
  greet: (this) => console.log(this.name)
};
obj.greet(); 