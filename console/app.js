let n = 10;

function add(n1, n2) {
  let r = n1 + n2;
  console.count("add");
}

add(n, n);
add(n, n);


const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 }
];
console.table(users);

console.time("loop");
for (let i = 0; i < 1000000; i++) {}
console.timeEnd("loop");
