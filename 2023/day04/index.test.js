global.console = { log: jest.fn() }
const index = require("./index");

test("part one - test", () => {
  expect(index.partOne(index.testInput)).toBe(13);
})

test("part one", () => {
  expect(index.partOne(index.input)).toBe(26914);
})

test("part two - test", () => {
  expect(index.partTwo(index.testInput)).toBe(30);
})

test("part two", () => {
  expect(index.partTwo(index.input)).toBe(13080971);
})

