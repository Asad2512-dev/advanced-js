import test from "node:test";
import assert from "node:assert/strict";

import { pi, add, subtract, multiply, divide } from "../modules/math.js";

test("math helpers perform the expected arithmetic", () => {
  assert.equal(pi, 3.14159);
  assert.equal(add(5, 3), 8);
  assert.equal(subtract(5, 3), 2);
  assert.equal(multiply(5, 3), 15);
  assert.equal(divide(6, 3), 2);
  assert.equal(divide(-6, 3), -2);
});

test("divide rejects division by zero", () => {
  assert.throws(() => divide(10, 0), /Cannot divide by zero/);
});