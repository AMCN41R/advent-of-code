global.console = { log: jest.fn() };
const index = require("./index");

test("part one - test", () => {
  expect(index.partOne(index.testInput)).toBe(1928);
});

test("part one", () => {
  expect(index.partOne(index.input)).toBe(6_349_606_724_455);
});

test("part two - test", () => {
  expect(index.partTwo(index.testInput)).toBe(2858);
});

test("part two", () => {
  expect(index.partTwo(index.input)).toBe(0);
});
