// prototypes.js
// Run this file with: node prototypes.js

import { pathToFileURL } from "node:url";

function isDirectExecution() {
  return process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
}

// ---------------------------------------------------------
// 1. Constructor functions
// ---------------------------------------------------------
// Before classes, constructor functions were a common way to build objects.
// Every function gets a `.prototype` object.
export function Animal(name, sound) {
  this.name = name;
  this.sound = sound;
}

// ---------------------------------------------------------
// 2. Prototype methods
// ---------------------------------------------------------
// Shared methods live on the prototype so every instance can reuse them.
Animal.prototype.makeSound = function () {
  return `${this.name} says ${this.sound}`;
};

// ---------------------------------------------------------
// 3. Prototype inheritance (Animal -> Dog subtype)
// ---------------------------------------------------------
export function Dog(name) {
  Animal.call(this, name, "Woof");
}

// Link Dog instances to Animal.prototype through Dog.prototype.
Dog.prototype = Object.create(Animal.prototype);

// Reset constructor after replacing Dog.prototype.
Dog.prototype.constructor = Dog;

Dog.prototype.fetch = function () {
  return `${this.name} fetches the ball!`;
};

// ---------------------------------------------------------
// 4. Object.create() directly (no constructor functions at all)
// ---------------------------------------------------------
// Object.create() builds a new object with the supplied prototype.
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

  // Both instances use the same method.
  console.log(dog.makeSound === cat.makeSound);

  const puppy = new Dog("Rex");
  console.log(puppy.makeSound()); // inherited from Animal.prototype
  console.log(puppy.fetch()); // defined on Dog.prototype

  const bird = createBird();
  console.log(bird.describe());

  // 5. Object.getPrototypeOf()
  // Lets us inspect an object's prototype directly.
  console.log(Object.getPrototypeOf(puppy) === Dog.prototype);
  console.log(Object.getPrototypeOf(Dog.prototype) === Animal.prototype);
  console.log(Object.getPrototypeOf(bird) === animalBase);

  // 6. hasOwnProperty()
  // Shows whether a property belongs to the object itself.
  console.log(puppy.hasOwnProperty("name"));
  console.log(puppy.hasOwnProperty("fetch"));
  console.log(puppy.hasOwnProperty("makeSound"));

  return { dog, cat, puppy, bird };
}

// Quick summary:
// - Every object has an internal link ([[Prototype]]) to another object.
// - Property lookup starts on the object and moves up the chain.
// - Shared methods live on the prototype instead of being copied everywhere.

if (isDirectExecution()) {
  runPrototypeDemo();
}
