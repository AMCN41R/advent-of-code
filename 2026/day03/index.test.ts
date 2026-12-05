import { expect, test, vi } from "vitest";
import * as index from "./index";

vi.hoisted(() => vi.spyOn(console, "log").mockImplementation(() => {}));

test("part one - test", () => {
  expect(index.partOne(index.testInput)).toBe(2);
  expect(index.partOne(index.testInput2)).toBe(5);
  expect(index.partOne(index.testInput3)).toBe(30);
});

test("part one", () => {
  expect(index.partOne(index.input)).toBe(334);
});

test("part two - test", () => {
  expect(index.partTwo(index.testInput)).toBe(0);
});

test("part two", () => {
  expect(index.partTwo(index.input)).toBe(0);
});
