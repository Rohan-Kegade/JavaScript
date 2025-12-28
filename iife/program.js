// (function() {
//   var counter = 0;
//   console.log("Counter:", counter);
// })();

// console.log(typeof counter); 

(function() {
  let counter = 0;
  console.log("Counter:", counter);
})();

(function counter() {
  let counter = 0;
  console.log("Counter:", counter);
})();

counter();    // ReferenceError: counter is not defined