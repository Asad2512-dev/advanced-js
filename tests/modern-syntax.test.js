import test from "node:test";
import assert from "node:assert/strict";

import {
  pickUserFields,
  pickHometown,
  pickColors,
  pickStudentDetails,
  combineArrays,
  mergeSettings,
  sumNumbers,
  splitWinner,
  readUsername,
  readTheme,
  callMaybe,
  coalesceVotes,
  formatProductPrice,
  formatGreeting,
} from "../modern-syntax.js";

test("object and array destructuring examples return the expected values", () => {
  assert.deepEqual(pickUserFields({ name: "Ali", age: 22, city: "Multan" }), {
    name: "Ali",
    age: 22,
  });
  assert.equal(pickHometown({ name: "Ali", city: "Multan" }), "Multan");
  assert.deepEqual(pickColors(["red", "green", "blue"]), {
    first: "red",
    second: "green",
    third: "blue",
  });
  assert.deepEqual(
    pickStudentDetails({ info: { name: "Sara", grades: [90, 85, 95] } }),
    { studentName: "Sara", firstGrade: 90 },
  );
});

test("spread syntax and rest parameters behave as expected", () => {
  assert.deepEqual(combineArrays([1, 2, 3], [4, 5, 6]), [1, 2, 3, 4, 5, 6]);
  assert.deepEqual(mergeSettings({ theme: "dark", fontSize: 14 }, { fontSize: 18 }), {
    theme: "dark",
    fontSize: 18,
  });
  assert.equal(sumNumbers(1, 2, 3, 4), 10);
  assert.equal(sumNumbers(), 0);
  assert.deepEqual(splitWinner(["Ali", "Sara", "Zain"]), {
    winner: "Ali",
    others: ["Sara", "Zain"],
  });
  assert.deepEqual(splitWinner([]), { winner: undefined, others: [] });
});

test("optional chaining and nullish coalescing handle edge cases safely", () => {
  assert.equal(readUsername({ profile: { username: "coder123" } }), "coder123");
  assert.equal(readTheme({ profile: { username: "coder123" } }), undefined);
  assert.equal(callMaybe(() => "hi"), "hi");
  assert.equal(callMaybe(undefined), undefined);
  assert.deepEqual(coalesceVotes(0), { orValue: 10, nullishValue: 0 });
  assert.equal(formatProductPrice("Keyboard", 45), "The Keyboard costs $45");
  assert.equal(formatGreeting(), "Welcome, Guest!");
  assert.equal(formatGreeting("Ali"), "Welcome, Ali!");
});