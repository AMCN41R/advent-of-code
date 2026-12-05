import { expect, test, vi } from "vitest";
import * as index from "./index";

vi.hoisted(() => vi.spyOn(console, "log").mockImplementation(() => {}));

test("part one - test", () => {
  expect(index.partOne(index.p1_testInput)).toBe(16);
  expect(index.partOne(index.p1_testInput2)).toBe(11);
  expect(index.partOne(index.p1_testInput3)).toBe(30);
  expect(index.partOne(index.p1_testInput4)).toBe(35);
});

test("part one", () => {
  expect(index.partOne(index.input[0])).toBe(3798);
});

test("part two - test", () => {
  expect(index.partTwo(index.p2_testInput)).toBe(32);
  expect(index.partTwo(index.p2_testInput2)).toBe(33);
  expect(index.partTwo(index.p2_testInput3)).toBe(55);
  expect(index.partTwo(index.p2_testInput4)).toBe(103);
});

test("part two", () => {
  expect(index.partTwo(index.input[0])).toBe(6313);
});
