const numbers = [1, 2, 3, 4, 5];

const result = numbers.map(num => num * 2);

console.log(result); // Output: [2, 4, 6, 8, 10]

// The map() method is a built-in JavaScript array method that creates a new array by performing an operation on each element of the original array.

const users = [
  { name: "Fahmida", age: 21 },
  { name: "Rahim", age: 25 },
  { name: "Karim", age: 23 }
];

const names = users.map(user => user.name);

console.log(names);

// ["Fahmida", "Rahim", "Karim"]