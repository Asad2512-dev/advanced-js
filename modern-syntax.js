// modern-syntax.js
// Run this file with: node modern-syntax.js

import { pathToFileURL } from "node:url";

function isDirectExecution() {
  return process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
}

// ---------------------------------------------------------
// 1. Object destructuring
// ---------------------------------------------------------
// Pull values out of an object into local variables.
export function pickUserFields(user) {
  const { name, age } = user;
  return { name, age };
}

export function pickHometown(user) {
  const { city: hometown } = user;
  return hometown;
}

// ---------------------------------------------------------
// 2. Array destructuring
// ---------------------------------------------------------
export function pickColors(colors) {
  const [first, second] = colors;
  const [, , third] = colors;
  return { first, second, third };
}

// ---------------------------------------------------------
// 3. Nested destructuring
// ---------------------------------------------------------
export function pickStudentDetails(student) {
  const {
    info: {
      name: studentName,
      grades: [firstGrade],
    },
  } = student;

  return { studentName, firstGrade };
}

// ---------------------------------------------------------
// 4. Spread operator
// ---------------------------------------------------------
// Spread copies values into a new array.
export function combineArrays(nums1, nums2) {
  return [...nums1, ...nums2];
}

// It also works for objects.
export function mergeSettings(baseSettings, customSettings) {
  return { ...baseSettings, ...customSettings };
}

// ---------------------------------------------------------
// 5. Rest parameters
// ---------------------------------------------------------
// Rest collects extra arguments into an array.
export function sumNumbers(...allNumbers) {
  return allNumbers.reduce((total, n) => total + n, 0);
}

// Rest can also collect the remaining array items.
export function splitWinner(names) {
  const [winner, ...others] = names;
  return { winner, others };
}

// ---------------------------------------------------------
// 6. Optional chaining (?.)
// ---------------------------------------------------------
// Optional chaining returns undefined instead of throwing.
export function readUsername(account) {
  return account.profile?.username;
}

export function readTheme(account) {
  return account.settings?.theme;
}

// It also works for optional function calls.
export function callMaybe(fn) {
  return fn?.();
}

// ---------------------------------------------------------
// 7. Nullish coalescing (??)
// ---------------------------------------------------------
// Nullish coalescing only falls back for null or undefined.
export function coalesceVotes(votes) {
  return {
    orValue: votes || 10,
    nullishValue: votes ?? 10,
  };
}

// ---------------------------------------------------------
// 8. Template literals
// ---------------------------------------------------------
// Template literals let you put values directly in a string.
export function formatProductPrice(productName, price) {
  return `The ${productName} costs $${price}`;
}

export function formatGreeting(username = "Guest") {
  return `Welcome, ${username}!`;
}

export function runModernSyntaxDemo() {
  const user = { name: "Ali", age: 22, city: "Multan" };
  const colors = ["red", "green", "blue"];
  const student = {
    id: 1,
    info: {
      name: "Sara",
      grades: [90, 85, 95],
    },
  };

  console.log(pickUserFields(user).name, pickUserFields(user).age);
  console.log(pickHometown(user));
  console.log(pickColors(colors).first, pickColors(colors).second);
  console.log(pickColors(colors).third);
  console.log(pickStudentDetails(student).studentName, pickStudentDetails(student).firstGrade);

  console.log(combineArrays([1, 2, 3], [4, 5, 6]));
  console.log(mergeSettings({ theme: "dark", fontSize: 14 }, { fontSize: 18 }));
  console.log(sumNumbers(1, 2, 3, 4));
  console.log(splitWinner(["Ali", "Sara", "Zain"]).winner, splitWinner(["Ali", "Sara", "Zain"]).others);

  const account = { profile: { username: "coder123" } };
  const obj = {
    greet() {
      return "hi";
    },
  };

  console.log(readUsername(account));
  console.log(readTheme(account));
  console.log(callMaybe(obj.greet));
  console.log(callMaybe(obj.sayBye));

  const votes = 0;
  console.log(coalesceVotes(votes).orValue);
  console.log(coalesceVotes(votes).nullishValue);

  console.log(formatProductPrice("Keyboard", 45));

  const message = `Hello,
This is a multi-line message.
Bye!`;
  console.log(message);

  // 9. Arrow functions
  // Shorter syntax for small functions.
  const square = (x) => x * x;
  const add = (a, b) => a + b;

  console.log(square(5));
  console.log(add(2, 3));

  // 10. Default parameters
  // Use the default when no value is passed.
  console.log(formatGreeting());
  console.log(formatGreeting("Ali"));
}

if (isDirectExecution()) {
  runModernSyntaxDemo();
}
