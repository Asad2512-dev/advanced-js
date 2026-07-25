// iterators-generators.js
// Run this file with: node iterators-generators.js

import { pathToFileURL } from "node:url";

function isDirectExecution() {
  return process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
}

// ---------------------------------------------------------
// 1. Custom iterator using Symbol.iterator
// ---------------------------------------------------------
// An iterable has a [Symbol.iterator] method that returns an iterator.
// An iterator has a .next() method that returns { value, done }.
export function createNumberRange(from, to) {
  return {
    from,
    to,

    [Symbol.iterator]() {
      let current = this.from;
      const last = this.to;

      return {
        next() {
          if (current <= last) {
            return { value: current++, done: false };
          }
          return { value: undefined, done: true };
        },
      };
    },
  };
}

// ---------------------------------------------------------
// 2. Generator function
// ---------------------------------------------------------
// A generator is a shorter way to write an iterator.
export function* simpleGenerator() {
  yield 1;
  yield 2;
  yield 3;
}

// ---------------------------------------------------------
// 3. Multiple yield statements + generator in a for...of loop
// ---------------------------------------------------------
// Generators are iterable, so they work directly in for...of loops.
export function* rangeGenerator(start, end) {
  for (let i = start; i <= end; i++) {
    yield i;
  }
}

export function runIteratorsAndGeneratorsDemo() {
  const numberRange = createNumberRange(1, 5);
  console.log("Custom iterator output:");
  for (const num of numberRange) {
    console.log(num); // 1 2 3 4 5
  }

  // The iterator can also be stepped through manually.
  const it = numberRange[Symbol.iterator]();
  console.log(it.next()); // { value: 1, done: false }
  console.log(it.next()); // { value: 2, done: false }

  console.log("\nGenerator step-by-step:");
  const gen = simpleGenerator();
  console.log(gen.next());
  console.log(gen.next());
  console.log(gen.next()); // { value: 3, done: false }
  console.log(gen.next()); // { value: undefined, done: true }

  console.log("\nGenerator used in for...of:");
  for (const value of rangeGenerator(1, 5)) {
    console.log(value); // 1 2 3 4 5
  }

  return { numberRange, it, gen };
}

// ---------------------------------------------------------
// 4. Comparison: iterator vs generator
// ---------------------------------------------------------
// Iterator version: you build the next() object and manage the state yourself.
// Generator version: JavaScript manages the iterator state for you.

if (isDirectExecution()) {
  runIteratorsAndGeneratorsDemo();
}
