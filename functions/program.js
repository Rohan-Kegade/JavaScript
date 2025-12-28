function greet(...names) {
  console.log(`Welcome: ${names.join(", ")}`);
}

greet("abc", "xyz");

// Object method
const person = {
  name: "John",
  age: 30,
  // introduce: function(){
  //     console.log("Hi, my name is " + this.name);
  // }
  introduce() {
    console.log("Hi, my name is " + this.name);
  },
};

person.introduce();


// nested scope - lexical scope

function outer() {
  let outerVar = "I am outer";

  function inner() {
    console.log(outerVar); // inner can access outer
    console.log(a); // inner can access outer
  }
  let a = 10;
  inner();
}
outer();