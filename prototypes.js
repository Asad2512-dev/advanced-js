// prototypes.js
// Notes-to-self while learning how prototypes work in JS.
// Run this file with: node prototypes.js

import { pathToFileURL } from "node:url";

function isDirectExecution() {
  return process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
}

// ---------------------------------------------------------
// 1. Constructor functions
// ---------------------------------------------------------
// Before classes existed, this is how people made "blueprints" for objects.
// Every function in JS automatically gets a `.prototype` object attached to it.
export function Animal(name, sound) {
  // `this` refers to whatever new object gets created when we call `new Animal(...)`
  this.name = name;
  this.sound = sound;
}

// ---------------------------------------------------------
// 2. Prototype methods
// ---------------------------------------------------------
// Instead of defining methods inside the constructor (which would recreate
// the function for every single instance), we put shared methods on the
// prototype so all instances can reuse the SAME function in memory.
Animal.prototype.makeSound = function () {
  return `${this.name} says ${this.sound}`;
};

// ---------------------------------------------------------
// 3. Prototype inheritance (Animal -> Dog subtype)
// ---------------------------------------------------------
export function Dog(name) {
  // Call the parent constructor so `name`/`sound` get set up correctly
  Animal.call(this, name, "Woof");
}

// This is the important part: we set Dog's prototype to be an object
// that was created FROM Animal's prototype. That links the chain:
// dogInstance -> Dog.prototype -> Animal.prototype -> Object.prototype -> null
Dog.prototype = Object.create(Animal.prototype);

// Because we overwrote Dog.prototype completely above, the `constructor`
// property got lost, so we manually point it back to Dog.
Dog.prototype.constructor = Dog;

// Add a method specific to Dog only
Dog.prototype.fetch = function () {
  return `${this.name} fetches the ball!`;
};

// ---------------------------------------------------------
// 4. Object.create() directly (no constructor functions at all)
// ---------------------------------------------------------
// You can skip constructor functions entirely and just build the chain
// by hand using Object.create(). This creates a new object whose
// prototype is exactly the object you pass in.
export const animalBase = {
  describe() {
    return `I am a ${this.type}`;
  },
};

export function createBird(type = "bird") {
  const bird = Object.create(animalBase);
  bird.type = type;
  return bird;
}

export function runPrototypeDemo() {
  const dog = new Animal("Dog", "Woof");
  const cat = new Animal("Cat", "Meow");

  console.log(dog.makeSound());
  console.log(cat.makeSound());

  // Both dog and cat share the exact same makeSound function.
  console.log(dog.makeSound === cat.makeSound);

  const puppy = new Dog("Rex");
  console.log(puppy.makeSound()); // inherited from Animal.prototype
  console.log(puppy.fetch()); // defined on Dog.prototype

  const bird = createBird();
  console.log(bird.describe());

  // ---------------------------------------------------------
  // 5. Object.getPrototypeOf()
  // ---------------------------------------------------------
  // Lets us actually inspect what an object's prototype is, instead of
  // guessing. Useful for debugging inheritance chains.
  console.log(Object.getPrototypeOf(puppy) === Dog.prototype);
  console.log(Object.getPrototypeOf(Dog.prototype) === Animal.prototype);
  console.log(Object.getPrototypeOf(bird) === animalBase);

  // ---------------------------------------------------------
  // 6. hasOwnProperty()
  // ---------------------------------------------------------
  // This tells us if a property lives directly ON the object, versus being
  // inherited from somewhere up the prototype chain.
  console.log(puppy.hasOwnProperty("name"));
  console.log(puppy.hasOwnProperty("fetch"));
  console.log(puppy.hasOwnProperty("makeSound"));

  return { dog, cat, puppy, bird };
}

// ---------------------------------------------------------
// Quick summary (see README.md for the full write-up)
// ---------------------------------------------------------
// - Every object has an internal link ([[Prototype]]) to another object.
// - When you access a property, JS looks on the object first, then walks
//   up the chain until it finds it (or hits null).
// - This is how inheritance works in JS without needing to copy methods
//   onto every single object.

if (isDirectExecution()) {
  runPrototypeDemo();
}
