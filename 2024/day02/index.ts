import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

// prettier-ignore
export const testInput: string[] = [
  "7 6 4 2 1",
  "1 2 7 8 9",
  "9 7 6 2 1",
  "1 3 2 4 5",
  "8 6 4 4 1",
  "1 3 6 7 9"
];

const parse = (items: string[]): number[][] => {
  const res = items.map((item) => {
    return item.split(" ").map((i) => Number(i));
  });

  return res;
};

const isSafe = (report: number[]): boolean => {
  for (let i = 0; i < report.length; i++) {
    if (i === report.length - 1) {
      break;
    }

    const level = report[i];
    const next = report[i + 1];
    const distance = Math.abs(level - next);

    if (level === next || distance === 0 || distance > 3) {
      return false;
    }
  }

  const isIncreasing = report.every((level, i, r) => i === r.length - 1 || level < r[i + 1]);
  const isDecreasing = report.every((level, i, r) => i === r.length - 1 || level > r[i + 1]);

  return isIncreasing || isDecreasing;
};

const getReports = (reports: number[][]): { safe: number[][]; unsafe: number[][] } => {
  const safe: number[][] = [];
  const unsafe: number[][] = [];

  reports.forEach((report) => {
    if (isSafe(report)) {
      safe.push(report);
    } else {
      unsafe.push(report);
    }
  });

  return { safe, unsafe };
};

logPartOne();

export const partOne = (items: string[]): number => {
  const reports = getReports(parse(items));
  return reports.safe.length;
};

log("P1 Result (test):", partOne(testInput)); // expected: 2
log("P1 Result:", partOne(input)); // answer: 490
log();

logPartTwo();

export const partTwo = (items: string[]): number => {
  const reports = getReports(parse(items));

  let tolerated = 0;
  reports.unsafe.forEach((report) => {
    for (let i = 0; i < report.length; i++) {
      const test = report.filter((_, j) => j !== i);
      if (isSafe(test)) {
        tolerated++;
        break;
      }
    }
  });

  const safe = reports.safe.length + tolerated;

  return safe;
};

log("P2 Result (test):", partTwo(testInput)); // expected: 4
log("P2 Result:", partTwo(input)); // answer: 536
log();
