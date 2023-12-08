global.console = { log: jest.fn() }
const index = require("./index");

test("part one - test 1", () => {
  expect(index.partOne(index.testInput)).toBe(2);
})

test("part one - test 2", () => {
  expect(index.partOne(index.testInput)).toBe(6);
})

test("part one", () => {
  expect(index.partOne(index.input)).toBe(13771);
})

test("part two - test", () => {
  expect(index.partTwo(index.testInput)).toBe(0);
})

test("part two", () => {
  expect(index.partTwo(index.input)).toBe(0);
})

