# Advanced JavaScript - Code Along Notes

These are my notes and exercises from working through some advanced JavaScript topics: prototypes, ES6+ syntax, iterators/generators, and modules. Each concept has its own file so I can run them separately and mess around with the code.

## Project structure

```text
advanced-javascript/
│
├── README.md
├── package.json
├── prototypes.js
├── modern-syntax.js
├── iterators-generators.js
└── modules/
    ├── math.js
    └── app.js
└── tests/
    ├── prototypes.test.js
    ├── modern-syntax.test.js
    ├── iterators-generators.test.js
    └── math.test.js
```

## How to run this project

You need Node.js installed (v14+ is fine since we're using ES modules).

```bash
# clone/download the project, then cd into it
cd advanced-javascript

# no dependencies to install, this is all vanilla JS

# run the checks and tests
npm test
npm run check
npm start

# run each file individually:
node prototypes.js
node modern-syntax.js
node iterators-generators.js
node modules/app.js
```

(Or use the npm scripts: `npm run prototypes`, `npm run syntax`, `npm run iterators`, `npm run app`, `npm test`, `npm run check`, `npm start`)

---

## 1. Prototypes

### What is a prototype?

Every object in JavaScript has a hidden link to another object called its **prototype**. When you try to access a property or method on an object, JS first checks if the object has it directly. If not, it looks at the object's prototype. If it's not there either, it keeps going up... and up... until it either finds the property or hits `null` (the end of the chain).

This chain of "look here, then look up, then look up again" is called the **prototype chain**.

### Why does JS use prototypes?

JavaScript doesn't have "classical" inheritance like Java or C++ under the hood (even though the `class` keyword looks like it does - that's just syntax sugar). Instead, objects inherit directly from other objects. This is called **prototypal inheritance**.

The big benefit: shared methods only need to exist ONCE in memory, on the prototype, instead of being copied onto every single instance.

```js
function Animal(name) {
  this.name = name;
}

// This method lives once, on Animal.prototype
Animal.prototype.speak = function () {
  console.log(`${this.name} makes a sound`);
};

const dog = new Animal("Rex");
dog.speak(); // Rex makes a sound
```

Expected output:

```
Rex makes a sound
```

### The chain in action

```js
console.log(Object.getPrototypeOf(dog) === Animal.prototype); // true
console.log(dog.hasOwnProperty("name"));  // true  - set directly on the instance
console.log(dog.hasOwnProperty("speak")); // false - inherited from the prototype
```

See `prototypes.js` for the full walkthrough, including `Object.create()` and manually building an inheritance chain between two constructor functions.

---

## 2. ES6+ Syntax

### Destructuring

Pulls values out of arrays/objects into their own variables, so you don't have to write `obj.property` repeatedly.

```js
const user = { name: "Ali", age: 22 };
const { name, age } = user;
console.log(name, age); // Ali 22
```

### Spread vs Rest

These use the exact same `...` syntax but do opposite things:

- **Spread** expands an array/object into individual items.
- **Rest** collects multiple items into one array.

```js
// spread - expanding
const combined = [...[1, 2], ...[3, 4]];
console.log(combined); // [1, 2, 3, 4]

// rest - collecting
function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3)); // 6
```

### Optional chaining (`?.`)

Prevents crashes when reading a property that might not exist.

```js
const user = { profile: { name: "Ali" } };
console.log(user.profile?.name);   // Ali
console.log(user.settings?.theme); // undefined, no error thrown
```

### Nullish coalescing (`??`)

Like `||`, but only falls back on `null`/`undefined` - not on other falsy values like `0` or `""`.

```js
console.log(0 || 5);  // 5  (probably not what you want)
console.log(0 ?? 5);  // 0  (correct if 0 is a valid value)
```

See `modern-syntax.js` for all of these plus template literals, arrow functions, and default parameters.

---

## 3. Iterators

An iterator is any object with a `.next()` method that returns `{ value, done }`. Objects become "iterable" (usable in `for...of`) by implementing `[Symbol.iterator]`.

```js
const range = {
  from: 1,
  to: 3,
  [Symbol.iterator]() {
    let current = this.from;
    const last = this.to;
    return {
      next() {
        return current <= last
          ? { value: current++, done: false }
          : { value: undefined, done: true };
      },
    };
  },
};

for (const n of range) console.log(n);
```

Expected output:

```
1
2
3
```

---

## 4. Generators

Generators (`function*`) are a shortcut for writing iterators. Instead of manually managing state, you use `yield` to pause and resume execution.

```js
function* countUp() {
  yield 1;
  yield 2;
  yield 3;
}

for (const num of countUp()) {
  console.log(num);
}
```

Expected output:

```
1
2
3
```

**Iterator vs Generator:** an iterator requires you to manually build the `{ next() {...} }` object and track state yourself. A generator does that work for you automatically - you just write what looks like normal sequential code with `yield` statements. See `iterators-generators.js` for a side-by-side comparison.

---

## 5. ES Modules vs CommonJS

There are two module systems in JavaScript/Node:

| | ES Modules (`import`/`export`) | CommonJS (`require`/`module.exports`) |
|---|---|---|
| Syntax | `import x from './file.js'` | `const x = require('./file.js')` |
| Loading | Static, resolved at compile time | Dynamic, resolved at runtime |
| Where used | Browsers natively, modern Node (`"type": "module"`) | Older Node.js projects by default |
| File extension needed | Yes, e.g. `./math.js` | Not required, e.g. `require('./math')` |
| Top-level `await` | Supported | Not supported |

Example (ES Modules, what we use in this project):

```js
// math.js
export function add(a, b) {
  return a + b;
}

// app.js
import { add } from "./math.js";
console.log(add(2, 3)); // 5
```

Equivalent in CommonJS (just for comparison, not used here):

```js
// math.js
function add(a, b) {
  return a + b;
}
module.exports = { add };

// app.js
const { add } = require("./math");
console.log(add(2, 3)); // 5
```

This project uses ES Modules (`"type": "module"` in `package.json`) since that's the modern standard going forward.

The repository also includes `tests/` with Node.js test cases that double as annotated exercises for the core examples.

---

## Checklist - acceptance criteria

- [x] Explained the JavaScript prototype chain (README + `prototypes.js`)
- [x] Destructuring demonstrated (`modern-syntax.js`)
- [x] Spread operator demonstrated (`modern-syntax.js`)
- [x] Rest parameters demonstrated (`modern-syntax.js`)
- [x] Optional chaining demonstrated (`modern-syntax.js`)
- [x] Iterators demonstrated (`iterators-generators.js`)
- [x] Generators demonstrated (`iterators-generators.js`)
- [x] ES Modules vs CommonJS explained (README)
- [x] Automated tests added (`tests/`)
