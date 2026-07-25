# Advanced JavaScript

![Node.js 18+](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)

This project is a small set of code-along notes for common JavaScript concepts that show up once you move past the basics. I used it to practice how prototypes work, how modern syntax shortens everyday code, how iterators and generators behave, and how ES Modules compare with CommonJS in Node.js.

## Learning Objectives

This project demonstrates:

- Prototype Chain
- Constructor Functions
- Object.create()
- Prototype Inheritance
- ES6+ Features
- Object Destructuring
- Array Destructuring
- Nested Destructuring
- Spread Operator
- Rest Parameters
- Optional Chaining
- Nullish Coalescing
- Template Literals
- Arrow Functions
- Iterators
- Generators
- ES Modules
- CommonJS comparison

## Project Structure

```text
advanced-js/
├── README.md
├── package.json
├── prototypes.js
├── modern-syntax.js
├── iterators-generators.js
├── modules/
│   ├── app.js
│   └── math.js
└── tests/
    ├── iterators-generators.test.js
    ├── math.test.js
    ├── modern-syntax.test.js
    └── prototypes.test.js
```

## Prerequisites

- Node.js 18+ or the current LTS release
- npm

## Installation

```bash
git clone https://github.com/Asad2512-dev/advanced-js.git
cd advanced-js
npm install
```

This project uses only Node.js built-in features, so no additional packages are required.

## Running the Project

```bash
npm start
```

The `start` script runs every demo in sequence:

- `prototypes.js` demonstrates constructor functions, prototype methods, `Object.create()`, property lookup, and `hasOwnProperty()`.
- `modern-syntax.js` demonstrates destructuring, spread, rest, optional chaining, nullish coalescing, template literals, and arrow functions.
- `iterators-generators.js` demonstrates custom iterators, `next()`, generator functions, `yield`, and `for...of`.
- `modules/app.js` demonstrates ES Module imports from `modules/math.js`.

You can also run the files individually if you want to focus on one topic at a time:

```bash
node prototypes.js
node modern-syntax.js
node iterators-generators.js
node modules/app.js
```

## Running Tests

```bash
npm test
```

The test suite uses Node's built-in test runner. It checks the exported functions, prototype relationships, iterator completion behavior, generator completion behavior, optional chaining edge cases, rest parameters with empty input, and the math module's divide-by-zero handling.

## Syntax Validation

```bash
npm run check
```

This command runs `node --check` on the executable source files. It is useful because it catches syntax problems quickly without running the demos, which makes it easier to spot broken edits before they turn into runtime errors.

## Project Walkthrough

### `prototypes.js`

This file is about how JavaScript objects inherit behavior. It starts with constructor functions, which are the older pre-class way to build repeated objects. Shared behavior is added with prototype methods so every instance can use the same function.

It also uses `Object.create()` to build an object with another object as its prototype. That makes the property lookup path easy to see: JavaScript checks the object first, then walks up the prototype chain until it finds the property or reaches `null`.

The examples also use `hasOwnProperty()` so it is clear which values belong directly to the object and which values are inherited.

### `modern-syntax.js`

This file collects several ES6+ features that make everyday code shorter and clearer. Object destructuring pulls values out of an object, and nested destructuring reaches into nested objects and arrays in one step. Array destructuring does the same for arrays.

Spread syntax is used to combine arrays and copy objects with overrides. Rest parameters collect any extra function arguments into an array, which also makes it easy to handle empty input safely. Optional chaining keeps missing nested properties from throwing errors, and nullish coalescing shows the difference between valid empty values like `0` and truly missing values like `null` or `undefined`.

The file also includes template literals and arrow functions so the README matches the code actually in the repository.

### `iterators-generators.js`

This file compares a custom iterator with a generator-based solution. The custom iterator uses `Symbol.iterator` to make an object work with `for...of`. Its `next()` method returns the `{ value, done }` shape that JavaScript expects.

The generator examples use `function*` and `yield` to pause and resume execution. That keeps the range logic much smaller while still producing values one at a time. The file also shows how generators are iterable by default, so they work directly inside `for...of` loops.

### `modules/math.js`

This file exports a small set of math helpers using ES Module syntax. The named exports are `pi`, `add`, `subtract`, `multiply`, and `divide`.

### `modules/app.js`

This file imports the math helpers and runs them in a small demo. It shows named imports, uses the exported `pi` value in a calculation, and demonstrates the divide-by-zero error handling from `math.js`.

## ES Modules vs CommonJS

| Topic | ES Modules | CommonJS |
|---|---|---|
| Syntax | `import` / `export` | `require()` / `module.exports` |
| Loading behavior | Static and analyzed before execution | Dynamic at runtime |
| Browser support | Native support in modern browsers | Not native |
| Node.js support | Supported in modern Node.js with `"type": "module"` | Supported by default in older and current Node.js projects |
| Tree shaking | Better support because imports are static | Limited |
| Typical usage | Modern front-end code and newer Node.js projects | Older Node.js codebases and scripts |

This repository uses ES Modules because `package.json` sets `"type": "module"`. The README examples use `import` and `export`, while the CommonJS examples are included only for comparison.

## Key Concepts Learned

The main thing this project taught me is that JavaScript is very flexible, but the syntax only makes sense when you understand what the language is doing underneath. Prototypes explain how objects share methods. Destructuring, spread, rest, and optional chaining make common data work easier to read. Iterators and generators show how JavaScript can produce values one at a time. Modules tie everything together by showing how code can be split into small, reusable files.

## Sample Output

Running `npm start` prints output similar to this:

```text
Dog says Woof
Cat says Meow
true
Rex says Woof
Rex fetches the ball!
I am a bird
true
true
true
true
false
false
Ali 22
Multan
red green
blue
Sara 90
[ 1, 2, 3, 4, 5, 6 ]
{ theme: 'dark', fontSize: 18 }
10
Ali [ 'Sara', 'Zain' ]
coder123
undefined
hi
undefined
10
0
The Keyboard costs $45
Hello,
This is a multi-line message.
Bye!
25
5
Welcome, Guest!
Welcome, Ali!
Custom iterator output:
1
2
3
4
5
{ value: 1, done: false }
{ value: 2, done: false }

Generator step-by-step:
{ value: 1, done: false }
{ value: 2, done: false }
{ value: 3, done: false }
{ value: undefined, done: true }

Generator used in for...of:
1
2
3
4
5
add(5, 3) = 8
subtract(5, 3) = 2
multiply(5, 3) = 15
divide(6, 3) = 2
pi = 3.14159
area of circle with radius 4 = 50.26544
Caught error: Cannot divide by zero
```

## Acceptance Criteria Checklist

- [x] Prototype chain
- [x] ES6+ syntax
- [x] Iterators
- [x] Generators
- [x] ES Modules vs CommonJS
- [x] Annotated exercises

## Future Improvements

1. Add more focused mini exercises for each topic.
2. Add README links to line numbers in the source files for faster navigation.
3. Expand the iterator example to include a reversed or stepped range.
4. Add a second math module example that imports and exports objects, not just functions.
5. Add a simple CI workflow that runs `npm test` and `npm run check` on every push.

## License

MIT.
