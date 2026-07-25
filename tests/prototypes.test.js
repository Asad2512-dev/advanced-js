import test from "node:test";
import assert from "node:assert/strict";

import { Animal, Dog, animalBase, createBird } from "../prototypes.js";

test("prototype methods live on the prototype and instances keep own properties", () => {
  const animal = new Animal("Dog", "Woof");

  assert.equal(animal.makeSound(), "Dog says Woof");
  assert.equal(Object.hasOwn(animal, "name"), true);
  assert.equal(Object.hasOwn(animal, "makeSound"), false);
});

test("Dog instances inherit from Animal.prototype and keep own constructor state", () => {
  const puppy = new Dog("Rex");

  assert.equal(puppy.makeSound(), "Rex says Woof");
  assert.equal(puppy.fetch(), "Rex fetches the ball!");
  assert.equal(puppy.hasOwnProperty("name"), true);
  assert.equal(puppy.hasOwnProperty("fetch"), false);
  assert.equal(Object.getPrototypeOf(puppy), Dog.prototype);
  assert.equal(Object.getPrototypeOf(Dog.prototype), Animal.prototype);
});

test("Object.create builds an inherited prototype chain", () => {
  const bird = createBird();

  assert.equal(bird.describe(), "I am a bird");
  assert.equal(Object.getPrototypeOf(bird), animalBase);
  assert.equal(Object.hasOwn(bird, "describe"), false);
});