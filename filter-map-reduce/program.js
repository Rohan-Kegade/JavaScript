const arr = [1, 2, 3, 4, 5, 6];

const newArr = arr.filter((ele, index, arr) => {
  return ele > 2;
});

console.log(newArr);


console.log(arr.concat(newArr));

const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

const count = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});

console.log(count);
