global.console = { log: jest.fn() };
const index = require("./index");

test("part one - test", () => {
  expect(index.partOne(index.testInput)).toBe(41);
});

test("part one", () => {
  expect(index.partOne(index.input)).toBe(5162);
});

test("part two - test", () => {
  expect(index.partTwo(index.testInput)).toBe(0);
});

// needs to be optimized
// test("part two", () => {
//   expect(index.partTwo(index.input)).toBe(1909);
// });
