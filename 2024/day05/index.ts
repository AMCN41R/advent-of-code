import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = [
  "47|53",
  "97|13",
  "97|61",
  "97|47",
  "75|29",
  "61|13",
  "75|53",
  "29|13",
  "97|29",
  "53|29",
  "61|53",
  "97|53",
  "61|29",
  "47|13",
  "75|47",
  "97|75",
  "47|61",
  "75|61",
  "47|29",
  "75|13",
  "53|13",
  "",
  "75,47,61,53,29",
  "97,61,53,29,13",
  "75,29,13",
  "75,97,47,61,53",
  "61,13,29",
  "97,13,75,29,47",
];

type Rules = { [key: number]: { before: number[]; after: number[] } };

const parse = (items: string[]): { rules: Rules; ok: number[][]; broken: number[][] } => {
  const [rulesString, updatesString] = items.join("^").split("^^", 2);

  const rules = rulesString.split("^").reduce((obj, x) => {
    const [left, right] = x.split("|", 2).map(Number);
    if (obj[left]) {
      obj[left] = { ...obj[left], after: [...obj[left].after, right] };
    } else {
      obj[left] = { before: [], after: [right] };
    }

    if (obj[right]) {
      obj[right] = { ...obj[right], before: [...obj[right].before, left] };
    } else {
      obj[right] = { before: [left], after: [] };
    }

    return obj;
  }, {} as Rules);

  const updates = updatesString.split("^").map((x) => x.split(",").map(Number));

  const ok: number[][] = [];
  const broken: number[][] = [];

  updates.forEach((update) => {
    let isBroken = false;

    for (let i = 0; i < update.length; i++) {
      const target = update[i];
      const rule = rules[target];

      const before = [...update];
      const after = before.splice(i);
      after.shift();

      isBroken = before.filter((value) => rule.after.includes(value)).length > 0 || after.filter((value) => rule.before.includes(value)).length > 0;

      if (isBroken) {
        broken.push(update);
        break;
      }
    }

    if (!isBroken) {
      ok.push(update);
    }
  });

  return { rules, ok, broken };
};

const bubbleSort = (update: number[], rules: Rules) => {
  const arrayLength = update.length;
  let isSwapped;

  for (let i = 0; i < arrayLength; i++) {
    isSwapped = false;

    for (let j = 0; j < arrayLength - i - 1; j++) {
      const rule = rules[update[j]];
      if (rule.before.includes(update[j + 1])) {
        // swap elements
        [update[j], update[j + 1]] = [update[j + 1], update[j]];
        isSwapped = true;
      }
    }

    // if no elements were swapped in the inner loop, we're done
    if (!isSwapped) {
      break;
    }
  }

  return update;
};

logPartOne();

export const partOne = (items: string[]): number => {
  const { ok } = parse(items);

  const result = ok.map((x) => x[(x.length + 1) / 2 - 1]).reduce((a, b) => a + b, 0);

  return result;
};

log("P1 Result (test):", partOne(testInput)); // expected: 143
log("P1 Result:", partOne(input)); // answer: 5064
log();

logPartTwo();

export const partTwo = (items: string[]): number => {
  const { broken, rules } = parse(items);

  const fixed: number[][] = [];

  broken.forEach((update) => {
    const updated = bubbleSort(update, rules);
    fixed.push(updated);
  });

  const result = fixed.map((x) => x[(x.length + 1) / 2 - 1]).reduce((a, b) => a + b, 0);

  return result;
};

log("P2 Result (test):", partTwo(testInput)); // expected: 123
log("P2 Result:", partTwo(input)); // answer: 5152
log();
