import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput1: string[] = ["xmul(2,4)%&mul[3,7]!@^do_not_mul(5,5)+mul(32,64]then(mul(11,8)mul(8,5))"];
export const testInput2: string[] = ["xmul(2,4)&mul[3,7]!^don't()_mul(5,5)+mul(32,64](mul(11,8)undo()?mul(8,5))"];

const parse = (items: string[]): string => {
  const memory = items.join("");
  return memory;
};

logPartOne();

export const partOne = (items: string[]): number => {
  const instructions = parse(items).match(/mul\(\d{1,3},\d{1,3}\)/g) || [];

  const result = instructions
    .map((i) => {
      const [a, b] = i.slice(4, -1).split(",").map(Number);
      return a * b;
    })
    .reduce(utils.add, 0);

  return result;
};

log("P1 Result (test):", partOne(testInput1)); // expected: 161
log("P1 Result:", partOne(input)); // answer: 165,225,049
log();

logPartTwo();

export const partTwo = (items: string[]): number => {
  const result = parse(items)
    .split("do()")
    .map((line) => (line.indexOf("don't()") === -1 ? line : line.substring(0, line.indexOf("don't()"))))
    .flatMap((line) => line.match(/mul\(\d{1,3},\d{1,3}\)/g) || [])
    .map((i) => {
      const [a, b] = i.slice(4, -1).split(",").map(Number);
      return a * b;
    })
    .reduce(utils.add, 0);

  return result;
};

log("P2 Result (test):", partTwo(testInput2)); // expected: 48
log("P2 Result:", partTwo(input)); // answer: 108,830,766
log();
