import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const p1_testInput: string = "obbvb";
export const p1_testInput2: string = "roygbv";
export const p1_testInput3: string = "vbgyor";
export const p1_testInput4: string = "vvvvvv";

type Beacon = "r" | "o" | "y" | "g" | "b" | "v";
const beacons: Record<Beacon, number> = {
  r: 1,
  o: 2,
  y: 3,
  g: 4,
  b: 5,
  v: 6,
};
const parse = (path: string): Beacon[] => {
  return path.split("") as Beacon[];
};

logPartOne();

export const partOne = (item: string): number => {
  let position = beacons["r"];
  let counter = 0;
  const path = parse(item);

  for (let i = 0; i < path.length; i++) {
    const next = beacons[path[i]];
    if (next === position) {
      counter += 6;
    } else if (next > position) {
      counter = counter + (next - position);
    } else if (next < position) {
      counter = counter + (6 - (position - next));
    }
    position = next;
  }

  return counter;
};

log("P1 Result (test):", partOne(p1_testInput)); // expected: 16
log("P1 Result (test 2):", partOne(p1_testInput2)); // expected: 11
log("P1 Result (test 3):", partOne(p1_testInput3)); // expected: 30
log("P1 Result (test 4):", partOne(p1_testInput4)); // expected: 35
log("P1 Result:", partOne(input[0]));
log();

logPartTwo();

export const p2_testInput: string = "rybryb"; // target: rrbbyy
export const p2_testInput2: string = "vrvbvg";
export const p2_testInput3: string = "groovyyoyo";
export const p2_testInput4: string = "roygbvroygbvroygbv";

export const partTwo = (item: string): number => {
  const parsed = item
    .replaceAll("r", "7")
    .replaceAll("o", "2")
    .replaceAll("y", "3")
    .replaceAll("g", "4")
    .replaceAll("b", "5")
    .replaceAll("v", "6")
    .split("")
    .sort((a, b) => parseInt(b) - parseInt(a))
    .join("")
    .replaceAll("7", "r")
    .replaceAll("2", "o")
    .replaceAll("3", "y")
    .replaceAll("4", "g")
    .replaceAll("5", "b")
    .replaceAll("6", "v");

  const result = partOne(parsed);

  return result;
};

log("P2 Result (test):", partTwo(p2_testInput)); // expected: 32
log("P2 Result (test 2):", partTwo(p2_testInput2)); // expected: 33
log("P2 Result (test 3):", partTwo(p2_testInput3)); // expected: 55
log("P2 Result (test 4):", partTwo(p2_testInput4)); // expected: 103
log("P2 Result:", partTwo(input[0]));
log();
