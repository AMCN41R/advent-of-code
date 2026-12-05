import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

// prettier-ignore
export const input = "[5] [*7] [*6] [1->9] [oct] [bksp] [9] [/2] [0->8]";

// prettier-ignore
export const testInput = "[9] [*9] [/2] [1->9] [oct] [bksp]";

const parse = (input: string): string[][] => {
  const buttons = input.split(" ");

  // create an array of every combination of 3 buttons
  const combinations: string[][] = [];
  for (const button of buttons) {
    combinations.push([button]);
    for (let i = 0; i < buttons.length; i++) {
      combinations.push([button, buttons[i]]);
      for (let j = 0; j < buttons.length; j++) {
        combinations.push([button, buttons[i], buttons[j]]);
      }
    }
  }
  return combinations;
};

const compute = (value: number, button: string): number => {
  if (button === "[bksp]") {
    return value < 10 ? 0 : parseInt(value.toString().slice(0, -1));
  }
  if (button === "[oct]") {
    return parseInt(value.toString(8));
  }
  if (button.startsWith("[*")) {
    const multiplier = parseInt(button.slice(2, -1));
    return value * multiplier;
  }
  if (button.startsWith("[/")) {
    const divisor = parseInt(button.slice(2, -1));
    return Math.floor(value / divisor);
  }
  if (button.split("->").length === 2) {
    const [from, to] = button.slice(1, -1).split("->").map(Number);
    return parseInt(value.toString().replaceAll(from.toString(), to.toString()));
  }

  if (value === 0) {
    return parseInt(button.slice(1, -1));
  }

  return parseInt(`${value}${button.slice(1, -1)}`);
};

logPartOne();

export const partOne = (items: string): number => {
  const combinations = parse(items);
  const values = new Set<number>();

  for (const combination of combinations) {
    let value = 0;
    for (const button of combination) {
      value = compute(value, button);
    }
    values.add(value);
  }

  return utils.sum(Array.from(values));
};

log("P1 Result (test):", partOne(testInput)); // expected: 4268
log("P1 Result:", partOne(input));
log();

logPartTwo();

export const partTwo = (items: string): number => {
  return 0;
};

log("P2 Result (test):", partTwo(testInput)); // expected:
// log("P2 Result:", partTwo(input));
log();
