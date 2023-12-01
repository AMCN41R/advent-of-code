import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = [
  '1abc2',
  'pqr3stu8vwx',
  'a1b2c3d4e5f',
  'treb7uchet',
];

export const testInput2: string[] = [
  'two1nine',
  'eightwothree',
  'abcone2threexyz',
  'xtwone3four',
  '4nineeightseven2',
  'zoneight234',
  '7pqrstsixteen',
];

const numbers: [string, number][] = [
  ['1', 1], ['2', 2], ['3', 3], ['4', 4], ['5', 5], ['6', 6], ['7', 7], ['8', 8], ['9', 9],
  ['one', 1], ['two', 2], ['three', 3], ['four', 4], ['five', 5], ['six', 6], ['seven', 7], ['eight', 8], ['nine', 9],
];


logPartOne();

export const partOne = (items: string[]): number => {
  return items.map(x => [...x].filter(x => Number(x)))
    .map(x => Number(`${x[0]}${x[x.length - 1]}`))
    .reduce(utils.add, 0);
}

log("P1 Result (test):", partOne(testInput)); // expected: 142
log("P1 Result:", partOne(input)); // answer: 56042
log();


logPartTwo();

export const partTwo = (items: string[]): number => {

  const parse = (val: string) => {
    const idx1 = numbers.map(n => [val.indexOf(n[0]), n[1]]).filter(f => f[0] !== -1);
    const idx2 = numbers.map(n => [val.lastIndexOf(n[0]), n[1]]).filter(f => f[0] !== -1);
    const a = [...idx1, ...idx2].sort((a, b) => a[0] - b[0]);
    return Number(`${a[0][1]}${a[a.length - 1][1]}`);
  }

  return utils.sum(items.map(x => parse(x)));
}

log("P2 Result (test):", partTwo(testInput2)); // expected: 281
log("P2 Result:", partTwo(input)); // answer: 55358
log();
