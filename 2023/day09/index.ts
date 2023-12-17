import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = [
  '0 3 6 9 12 15',
  '1 3 6 10 15 21',
  '10 13 16 21 30 45',
];

const parse = (items: string[]): number[][] => {
  return items.map(x => x.split(' ').map(Number));
}


logPartOne();

export const partOne = (items: string[]): number => {

  const answers: number[] = [];

  parse(items).forEach(series => {

    // nth term theory
    const n = series.length + 1;
    const a1 = series[0];

    let depth = 0;
    let d = 0;
    while (true) {
      depth++;
      const diffs = series.slice(1).reduce((record, next) => {
        const arr = record.d;
        arr.push(next - record.init);
        return { init: next, d: arr };
      }, { init: series[0], d: series });
      console.log(diffs);
      if (new Set(diffs.d).size === 1) {
        d = diffs.d[0];
        console.log('BREAK')
        break;
      }
    }

    if (depth === 1) {
      // an=a1+(n−1)d
      const an = a1 + ((n - 1) * d);
      answers.push(an);
    }
    else if (depth === 2) {
      // an2 + bn + c
      const a = d / 2;
      const sqDiff = (series[1] - (4 * a)) - (series[0] - a);
      const bnc = (a1 - sqDiff) + ((n - 1) * sqDiff);
      const an = (a * n * n) + bnc;
      answers.push(an);
    }
    else if (depth === 3) {
      // an^3 + bn^2 + cn + d
      answers.push(0);
    }
    else {
      // no idea
      console.log('NOT IMPLEMENTED DEPTH:', depth);
      answers.push(0);
    }
  });

  console.log(answers);
  return 0;
}

// log("P1 Result (test):", partOne(testInput)); // expected: 114
// log("P1 Result:", partOne(input)); // answer:
log();


logPartTwo();

export const partTwo = (items: string[]): number => {
  return 0;
}

// log("P2 Result (test):", partTwo(testInput)); // expected:
// log("P2 Result:", partTwo(input)); // answer:
log();
