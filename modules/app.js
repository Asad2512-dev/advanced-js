// modules/app.js
// Run this file with: node modules/app.js

import { add, subtract, multiply, divide, pi } from "./math.js";

console.log("add(5, 3) =", add(5, 3)); // 8
console.log("subtract(5, 3) =", subtract(5, 3)); // 2
console.log("multiply(5, 3) =", multiply(5, 3)); // 15
console.log("divide(6, 3) =", divide(6, 3)); // 2
console.log("pi =", pi); // 3.14159

// Small example using pi in a calculation.
function circleArea(radius) {
  return pi * radius * radius;
}

console.log("area of circle with radius 4 =", circleArea(4));

// Show the divide-by-zero error handling.
try {
  divide(10, 0);
} catch (err) {
  console.log("Caught error:", err.message); // Cannot divide by zero
}
