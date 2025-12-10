import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = ["3   4", "4   3", "2   5", "1   3", "3   9", "3   3"];

const parse = (items: string[]): { left: number[]; right: number[] } => {
  const res = items
    .map((item) => {
      const [a, b] = item.split("   ").map(Number);
      return { a, b };
    })
    .reduce(
      (obj, { a, b }) => {
        obj.left.push(a);
        obj.right.push(b);
        return obj;
      },
      { left: [] as number[], right: [] as number[] }
    );

  return res;
};

logPartOne();

export const partOne = (items: string[]): number => {
  const parsed = parse(items);
  const left = parsed.left.sort((a, b) => a - b);
  const right = parsed.right.sort((a, b) => a - b);

  const result = left.reduce((acc, curr, i) => {
    return acc + Math.abs(curr - right[i]);
  }, 0);

  return result;
};

log("P1 Result (test):", partOne(testInput)); // expected: 11
log("P1 Result:", partOne(input)); // answer: 2066446
log();

logPartTwo();

export const partTwo = (items: string[]): number => {
  const parsed = parse(items);

  const right = parsed.right.reduce((obj, curr) => {
    obj[curr] = (obj[curr] || 0) + 1;
    return obj;
  }, {} as { [key: number]: number });

  const result = parsed.left.reduce((acc, curr) => {
    return acc + curr * (right[curr] || 0);
  }, 0);

  return result;
};

log("P2 Result (test):", partTwo(testInput)); // expected: 31
log("P2 Result:", partTwo(input)); // answer: 24931009
log();
