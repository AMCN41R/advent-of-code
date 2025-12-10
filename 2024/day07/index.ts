import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = [
  "190: 10 19",
  "3267: 81 40 27",
  "83: 17 5",
  "156: 15 6",
  "7290: 6 8 6 15",
  "161011: 16 10 13",
  "192: 17 8 14",
  "21037: 9 7 18 13",
  "292: 11 6 16 20",
];

const parse = (items: string[]): { test: number; values: number[] }[] => {
  return items.map((item) => item.split(": ", 2)).map((a) => ({ test: Number(a[0]), values: a[1].split(" ").map(Number) }));
};

// could refactor to use Heap's algorithm

const generateOperatorCombinations = (length: number, operators: string[]): string[][] => {
  if (length === 0) {
    return [[]];
  }
  const combinations: string[][] = [];
  const smallerCombinations = generateOperatorCombinations(length - 1, operators);
  operators.forEach((operator) => {
    smallerCombinations.forEach((combination) => {
      combinations.push([operator, ...combination]);
    });
  });
  return combinations;
};

logPartOne();

export const partOne = (items: string[]): number => {
  const equations = parse(items);
  const operators: string[] = ["+", "*"];

  let total = 0;

  for (const equation of equations) {
    const operations = generateOperatorCombinations(equation.values.length - 1, operators);
    for (const operation of operations) {
      const sum = equation.values.reduce((s, n, i) => {
        if (i === 0) {
          return n;
        }
        const o = operation[i - 1];
        return o === "+" ? (s += n) : (s *= n);
      }, 0);
      if (sum === equation.test) {
        total += equation.test;
        break;
      }
    }
  }

  return total;
};

log("P1 Result (test):", partOne(testInput)); // expected: 3749
log("P1 Result:", partOne(input)); // answer: 28,730,327,770,375
log();

logPartTwo();

export const partTwo = (items: string[]): number => {
  const equations = parse(items);
  const operators: string[] = ["+", "*", "||"];

  let total = 0;

  for (const equation of equations) {
    const operations = generateOperatorCombinations(equation.values.length - 1, operators);

    for (const operationSet of operations) {
      const sum = equation.values.reduce((s, n, i) => {
        if (i === 0) {
          return n;
        }
        const o = operationSet[i - 1];
        return o === "+" ? (s += n) : o === "*" ? (s *= n) : Number(`${s}${n}`);
      }, 0);
      if (sum === equation.test) {
        total += equation.test;
        break;
      }
    }
  }

  return total;
};

log("P2 Result (test):", partTwo(testInput)); // expected: 11387
log("P2 Result:", partTwo(input)); // answer: 424,977,609,625,985
log();
