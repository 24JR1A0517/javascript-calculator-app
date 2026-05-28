// Import functions
const calculator = require('./calculator');

// Testing operations
console.log("Addition:", calculator.add(10, 20));

console.log("Subtraction:", calculator.subtract(20, 5));

console.log("Multiplication:", calculator.multiply(5, 4));

console.log("Division:", calculator.divide(20, 2));

console.log("Modulus:", calculator.modulus(10, 3));

// Spread Operator Example
console.log("Add Many:", calculator.addMany(10, 20, 30, 40));