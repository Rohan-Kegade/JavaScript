function outer() {
//   const outerVar = "I'm from outer";
  let counter = 0;

  function inner() {
      counter++;
      console.log(counter); 
  }

  return inner;
}

const counter = outer();

counter();
counter();
counter();

const counter2 = outer();

counter2()
counter2()
counter2()
