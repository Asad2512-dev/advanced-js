// iterators-generators.js
// Trying to wrap my head around iterators vs generators.
// Run this file with: node iterators-generators.js

import { pathToFileURL } from "node:url";

function isDirectExecution() {
  return process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
}

// ---------------------------------------------------------
// 1. Custom iterator using Symbol.iterator
// ---------------------------------------------------------
// An "iterable" is any object that has a [Symbol.iterator] method which
// returns an iterator. An "iterator" is an object with a .next() method
// that returns { value, done }.
// This is literally what makes for...of work on arrays, strings, maps, etc.
export function createNumberRange(from, to) {
  return {
    from,
    to,

    // This is the method that for...of looks for
    [Symbol.iterator]() {
      let current = this.from;
      const last = this.to;

      // Return the iterator object itself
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
// A generator is basically a shortcut for writing iterators. Instead of
// manually tracking state with variables like `current` above, you just
// use `function*` and `yield`, and JS handles the pausing/resuming for you.
export function* simpleGenerator() {
  yield 1;
  yield 2;
  yield 3;
}

// ---------------------------------------------------------
// 3. Multiple yield statements + generator in a for...of loop
// ---------------------------------------------------------
// Generators are automatically iterable, so you can loop over them
// directly with for...of - way less boilerplate than the manual
// Symbol.iterator example above.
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

  // You can also call the iterator manually without for...of
  const it = numberRange[Symbol.iterator]();
  console.log(it.next()); // { value: 1, done: false }
  console.log(it.next()); // { value: 2, done: false }

  console.log("\nGenerator step-by-step:");
  const gen = simpleGenerator();
  console.log(gen.next()); // runs until first yield -> { value: 1, done: false }
  console.log(gen.next()); // resumes, runs until next yield -> { value: 2, done: false }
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
// Iterator (numberRange above):
//   - Had to manually create the { next() { ... } } object
//   - Had to manually manage the `current` counter and the `done` check
//   - More code, but shows you exactly what's happening under the hood
//
// Generator (rangeGenerator above):
//   - Just write normal-looking code with a loop and `yield`
//   - JS automatically builds the iterator object for you
//   - Much less boilerplate, easier to read for anything non-trivial
//
// Rule of thumb: generators are basically "iterators, but with the
// hard part (writing next()) done for you by the language."

if (isDirectExecution()) {
  runIteratorsAndGeneratorsDemo();
}
