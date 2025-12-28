// defining a Symbol
const id = Symbol("id");

// using symbol as a object property key
const user = {
  name: "John",
  age: 20,
  [id]: 123,
};

console.log(user); // { name: 'John', age: 20, [Symbol(id)]: 123 }

// Symbols Are Unique
const sym1 = Symbol("a");
const sym2 = Symbol("a");

console.log(sym1 == sym2); // false

// immutable
const sym = Symbol("id"); // cannot modify or update

sym.description = "id2"; // cannot change description

console.log(sym.description);

// reassigning reference variable is possible
let sym3 = Symbol("id3");
sym3 = Symbol("id4");

console.log(sym3);

// Symbol properties are not visible while Iterating - [id] is hidden
console.log(Object.keys(user)); // [ 'name', 'age' ]

for (let key in user) console.log(key); // name \n age

// accessing symbol properties
// 1. Direct Access
const id4 = Symbol("id");
const user1 = { name: "max", [id4]: 123 };
console.log(user1[id4]);

// 2. Using Built-in Methods
console.log(Object.getOwnPropertySymbols(user1));

console.log(Reflect.ownKeys(user1));

// Global Symbol
const s1 = Symbol.for("shared");
const s2 = Symbol.for("shared");

console.log(s1 == s2);

console.log(Symbol.keyFor(s1));

// using Symbol for private-like properties
const _balance = Symbol("balance");

class BankAccount {
    constructor(amount){
        this[_balance] = amount;
    }

    deposit(amount) {
        this[_balance] += amount;
    }

    getBalance(){
        return this[_balance];
    }
}

const account = new BankAccount(100);
account.deposit(50);
console.log(account._balance);  // undefined
console.log(account.getBalance());  //150