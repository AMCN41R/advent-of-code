global.console = { log: jest.fn() };
const index = require("./index");

test("part one - test", () => {
  expect(index.partOne(index.testInput)).toBe(3749);
});

test("part one", () => {
  expect(index.partOne(index.input)).toBe(28_730_327_770_375);
});

test("part two - test", () => {
  expect(index.partTwo(index.testInput)).toBe(11387);
});

test("part two", () => {
  expect(index.partTwo(index.input)).toBe(424_977_609_625_985);
});
