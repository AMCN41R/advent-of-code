import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = ["125 17"];

const parse = (items: string[]): string[] => {
  return items[0].split(" ");
};

const transform = (stone: string): string[] => {
  if (stone === "0") {
    return ["1"];
  } else if (stone.length % 2 === 0) {
    return [`${Number(stone.substring(0, stone.length / 2))}`, `${Number(stone.substring(stone.length / 2))}`];
  } else {
    return [`${Number(stone) * 2024}`];
  }
};

logPartOne();

export const partOne = (items: string[]): number => {
  let stones = parse(items);

  for (let i = 0; i < 25; i++) {
    stones = stones.reduce((arr, s) => {
      arr.push(...transform(s));
      return arr;
    }, [] as string[]);
  }

  return stones.length;
};

log("P1 Result (test):", partOne(testInput)); // expected: 55312
// log("P1 Result:", partOne(input)); // answer: 216996
log();

logPartTwo();

export const partTwo = (items: string[]): number => {
  let stones = parse(items);

  let map: { [key: string]: number } = {};

  stones.forEach((s) => {
    map[s] = 1;
  });

  for (let i = 0; i < 6; i++) {
    [...Object.entries(map)].forEach(([stone, count]) => {
      delete map[stone];
      for (let j = 0; j < count; j++) {
        transform(stone).forEach((newStone) => {
          const c = (map[newStone] || 0) + 1;
          if (i === 5) log(stone, count, j, newStone, c);
          map[newStone] = (map[newStone] || 0) + 1;
        });
      }
    });

    log(map);
    log(Object.values(map).reduce((acc, count) => acc + count, 0));
  }

  return Object.values(map).reduce((acc, count) => acc + count, 0);
};

log("P2 Result (test):", partTwo(testInput)); // expected:
// log("P2 Result:", partTwo(input)); // answer:
log();
