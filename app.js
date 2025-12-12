/**
 * Simple JavaScript application
 */

function greet(name = 'World') {
    return `Hello, ${name}!`;
}

function calculateSum(a, b) {
    return a + b;
}

// Example usage
console.log(greet());
console.log(greet('JavaScript'));
console.log('Sum of 5 + 3 =', calculateSum(5, 3));

module.exports = { greet, calculateSum };
