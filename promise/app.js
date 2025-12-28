const myPromise = new Promise(function (resolve, reject) {
  let success = false;

  if (success) {
    resolve("Promise is resolved!");
  } else {
    reject("Promise is rejected!");
  }
});

myPromise
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  });

Promise.all([
  fetch("https://jsonplaceholder.typicode.com/users/1"),
  fetch("https://jsonplaceholder.typicode.com/users/2"),
])
  .then((responses) => Promise.all(responses.map((r) => r.json())))
  .then((data) => console.log(data));
