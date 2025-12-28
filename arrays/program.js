const fruits = ["Apple", "Banana", "TT", "HH"];

// fruits.forEach((fruit, index, fruits) => {
//   console.log(index, fruit);
//   console.log( fruits);
// });
const newArr = fruits.splice(1, 2, "GG", "oo");
console.log(fruits)


const nested = [1, [2, [3, [4]]]];

const nestedFlat = nested.flat(3)
console.log(nestedFlat);

console.log(Array.from(nestedFlat, x => x * 2)); // [2, 4, 6]
