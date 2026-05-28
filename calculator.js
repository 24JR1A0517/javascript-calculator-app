// Addition
const add = (a, b) => a + b;

// Subtraction
const subtract = (a, b) => a - b;

// Multiplication
const multiply = (a, b) => a * b;

// Division
const divide = (a, b) => a / b;

// Modulus
const modulus = (a, b) => a % b;

// Spread Operator Example
const addMany = (...numbers) => {
    return numbers.reduce((total, num) => total + num, 0);
};

// Export functions
module.exports = {
    add,
    subtract,
    multiply,
    divide,
    modulus,
    addMany
};