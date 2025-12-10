global.console = { log: jest.fn() };
const index = require("./index");

test("part one - test", () => {
  expect(index.partOne(index.testInput1)).toBe(161);
});

test("part one", () => {
  expect(index.partOne(index.input)).toBe(165_225_049);
});

test("part two - test", () => {
  expect(index.partTwo(index.testInput2)).toBe(48);
});

test("part two", () => {
  expect(index.partTwo(index.input)).toBe(108_830_766);
});
