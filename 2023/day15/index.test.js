global.console = { log: jest.fn() }
const index = require("./index");

test("part one - test", () => {
  expect(index.partOne(index.testInput)).toBe(1320);
})

test("part one", () => {
  expect(index.partOne(index.input)).toBe(510792);
})

test("part two - test", () => {
  expect(index.partTwo(index.testInput)).toBe(145);
})

test("part two", () => {
  expect(index.partTwo(index.input)).toBe(269410);
})

