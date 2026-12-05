import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

// prettier-ignore
export const testInput: string[] = [
  "rgbrgbrgbr", // 3
  "?rv",        // 2
  "o??v???y",   // 5
  "??bg?v??",   // 4
  "??b?????",   // 1
  "???"         // 1
];

const parse = (items: string[]) => {};

logPartOne();

export const partOne = (items: string[]): number => {
  let count = 0;
  for (const item of items) {
    const chars = item.split("");
    const uniqueChars = new Set(chars);

    if (uniqueChars.size === 1 || (uniqueChars.size === 2 && uniqueChars.has("?"))) {
      count = count + 1;
    }
  }

  return count;
};

log("P1 Result (test):", partOne(testInput)); // expected: 16
// log("P1 Result:", partOne(input));
log();

logPartTwo();

export const partTwo = (items: string[]): number => {
  return 0;
};

log("P2 Result (test):", partTwo(testInput)); // expected:
// log("P2 Result:", partTwo(input));
log();
