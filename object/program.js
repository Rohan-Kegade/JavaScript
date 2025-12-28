const person = {
  "frist-name": "Alice",
  age: 25,
  isStudent: true,
};

console.log(person["frist-name"]);

delete person["frist-name"];

console.log(person);

const user = {
  name: "Eve",
  greet: () => {
    console.log(`Hello, my name is ${this.name}`);
  },
};

user.greet(); // "Hello, my name is Eve"


for (let key in person) {
  console.log(key, person[key]);
}

console.log(Object.keys(person))

const newUser={}
Object.assign(newUser, user)

console.log(newUser)

// Object.freeze(newUser)

newUser.name = "John"
console.log(newUser)

Object.seal(newUser)
newUser.Age = 20
console.log(newUser)

console.log(Object.hasOwn(newUser, 'name'))