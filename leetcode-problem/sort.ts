const numbers = [5,2,8,1, 3]

numbers.sort((a,b) =>a-b);
console.log(numbers); // Output: [1, 2, 3, 5, 8]

const numbers1 = [5,2,8,1, 3]

numbers1.sort((a,b) => b-a );
console.log(numbers1); // Output: [8, 5, 3, 2, 1]