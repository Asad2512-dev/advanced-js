# Architecture

## What this is

Advanced JavaScript. Code-along notes and exercises for Advanced JavaScript topics (prototypes, ES6+, iterators/generators, modules). This project is a small set of code-along notes for common JavaScript concepts that show up once you move past the basics. I used it to practice how prototypes work, how modern syntax shortens everyday code, how iterators and generators behave, and how ES Modules compare with CommonJS in Node.js.

## Layout

- `modules/`
- `tests/`
- Root files: `iterators-generators.js`, `modern-syntax.js`, `package.json`, `prototypes.js`, `README.md`

## How the pieces fit

The pieces are the top-level files and directories listed above.

## How to run

Scripts in the root `package.json`:

- `test` — `node --test`
- `start` — `node prototypes.js && node modern-syntax.js && node iterators-generators.js && node modules/app.js`
