const map = new Map([
  ["name", "Bob"],
  ["age", 30],
]);
console.log([...map.keys()]);

map.forEach((ele, index, arr) => {
  console.log(`${index} : ${ele}`);
});
