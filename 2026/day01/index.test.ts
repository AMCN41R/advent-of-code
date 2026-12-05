import { expect, test, vi } from "vitest";
import * as index from "./index";

vi.hoisted(() => vi.spyOn(console, "log").mockImplementation(() => {}));

test("part one - test", () => {
  expect(index.partOne(index.testInput)).toBe(186276);
});

test("part one", () => {
  expect(index.partOne(index.input)).toBe(485695285);
});

test("part two - test", () => {
  expect(index.partTwo(index.testInput)).toBe(193050);
});

test("part two", () => {
  expect(index.partTwo(index.input)).toBe(104035328);
});
