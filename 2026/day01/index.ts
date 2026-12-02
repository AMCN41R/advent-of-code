import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = [
  "57",
  "57",
  "55",
  "57",
  "76",
  "78",
  "57",
  "45",
  "43",
  "78",
  "43",
  "76",
  "43",
  "78",
  "57",
  "45",
  "57",
  "76",
  "43",
  "43",
  "76",
];

const parse = (items: string[], sortDirection: "asc" | "desc" = "desc"): number => {
  const map = items.reduce(
    (acc, item) => {
      acc[item] = (acc[item] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  const sortFn =
    sortDirection === "asc" ? (a: [string, number], b: [string, number]) => a[1] - b[1] : (a: [string, number], b: [string, number]) => b[1] - a[1];

  const sorted = Object.entries(map).sort(sortFn);
  const top3 = sorted.slice(0, 3).map(([key, value]) => parseInt(key));

  const product = top3.reduce((acc, value) => acc * value, 1);

  return product;
};

logPartOne();

export const partOne = (items: string[]): number => {
  return parse(items, "desc");
};

log("P1 Result (test):", partOne(testInput)); // expected: 186276
log("P1 Result:", partOne(input));
log();

logPartTwo();

export const partTwo = (items: string[]): number => {
  return parse(items, "asc");
};

log("P2 Result (test):", partTwo(testInput)); // expected: 193050
log("P2 Result:", partTwo(input));
log();
