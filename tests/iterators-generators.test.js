import test from "node:test";
import assert from "node:assert/strict";

import { createNumberRange, simpleGenerator, rangeGenerator } from "../iterators-generators.js";

test("custom iterators yield values and complete cleanly", () => {
  const range = createNumberRange(1, 3);
  assert.deepEqual([...range], [1, 2, 3]);

  const iterator = range[Symbol.iterator]();
  assert.deepEqual(iterator.next(), { value: 1, done: false });
  assert.deepEqual(iterator.next(), { value: 2, done: false });
  assert.deepEqual(iterator.next(), { value: 3, done: false });
  assert.deepEqual(iterator.next(), { value: undefined, done: true });
  assert.deepEqual(iterator.next(), { value: undefined, done: true });
});

test("generators yield values and complete cleanly", () => {
  const gen = simpleGenerator();
  assert.deepEqual(gen.next(), { value: 1, done: false });
  assert.deepEqual(gen.next(), { value: 2, done: false });
  assert.deepEqual(gen.next(), { value: 3, done: false });
  assert.deepEqual(gen.next(), { value: undefined, done: true });
  assert.deepEqual(gen.next(), { value: undefined, done: true });
});

test("rangeGenerator is iterable with for...of", () => {
  assert.deepEqual([...rangeGenerator(2, 4)], [2, 3, 4]);
});