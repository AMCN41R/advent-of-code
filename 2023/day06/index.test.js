global.console = { log: jest.fn() }
const index = require("./index");

test("part one - test", () => {
  expect(index.partOne(index.testInput)).toBe(288);
})

test("part one", () => {
  expect(index.partOne(index.input)).toBe(131376);
})

test("part two - test", () => {
  expect(index.partTwo(71530, 940200)).toBe(71503);
})

test("part two", () => {
  expect(index.partTwo(51699878, 377117112241505)).toBe(34123437);
})

