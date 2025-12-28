// const counter = {
//   count: 0,
//   start() {
//     setTimeout(() => console.log(this.count), 1000);
//   }
// };

// const startCounter = counter.bind(counter);
// console.log(counter.startCounter());

for (var i = 1; i <= 3; i++) {
    console.log(i)
  setTimeout(() => console.log(i), 1000);
}
