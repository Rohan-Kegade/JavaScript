// console.log(new Date(1).getFullYear())

// console.log(new Date())


// const date = new Date().toLocaleString('en-US', {
//   weekday: 'long',
//   year: 'numeric',
//   month: 'long',
//   day: 'numeric'
// });

// console.log(date)


const date = new Date();
console.log(date.toString());      // Local timezone
console.log(date.toISOString());   // UTC (always ends with "Z")

console.log(date)