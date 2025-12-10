import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = ["L68", "L30", "R48", "L5", "R60", "L55", "L1", "L99", "R14", "L82"];

type Movement = {
  direction: "L" | "R";
  cents: number;
  distance: number;
};

const parse = (items: string[]): Movement[] => {
  return items.map((item) => {
    const direction = item.charAt(0) as "L" | "R";
    const value = parseInt(item.slice(1), 10);
    const cents = Math.floor(value / 100);
    const distance = value % 100;
    return { direction, cents, distance };
  });
};

logPartOne();

export const partOne = (items: string[]): number => {
  const movements = parse(items);
  log(movements);

  let position = 50;
  let counter = 0;

  movements.forEach((move) => {
    if (move.direction === "L") {
      position -= move.distance;
    } else {
      position += move.distance;
    }

    if (position < 0) {
      position = 100 - Math.abs(position);
    }

    if (position > 99) {
      position = position - 100;
    }

    if (position === 0) {
      counter += 1;
    }
  });

  return counter;
};

log("P1 Result (test):", partOne(testInput)); // expected: 3
log("P1 Result:", partOne(input)); // answer: 1165
log();

logPartTwo();

export const partTwo = (items: string[]): number => {
  const movements = parse(items);

  let position = 50;
  let counter = 0;

  movements.forEach((move) => {
    if (move.direction === "L") {
      if (move.distance > position && position - move.distance !== 0 && position !== 0) {
        counter += 1;
      }
      position -= move.distance;
    } else {
      if (move.distance > 100 - position && position + move.distance !== 0 && position !== 0) {
        counter += 1;
      }
      position += move.distance;
    }

    if (position < 0) {
      position = 100 - Math.abs(position);
    }

    if (position > 99) {
      position = position - 100;
    }

    if (position === 0) {
      counter += 1;
    }
    counter += move.cents;
  });

  return counter;
};

log("P2 Result (test):", partTwo(testInput)); // expected: 6
log("P2 Result:", partTwo(input)); // answer: 6496
log();
