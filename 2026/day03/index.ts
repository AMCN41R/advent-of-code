import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

// prettier-ignore
export const testInput: string[] = [
  "#..#",
  ".##.",
  ".##.",
  "#..#"
];

// prettier-ignore
export const testInput2: string[] = [
  "#.#.#",
  ".....",
  "#.#.#",
  ".....",
  "#.#.#",
];

// prettier-ignore
export const testInput3: string[] = [
  "#####",
  "#####",
  "#####",
  "#####",
  "#####",
];

type Point = {
  row: number;
  col: number;
};
type Grid = {
  trees: Point[];
  maxRow: number;
  maxCol: number;
};
const parse = (items: string[]): Grid => {
  const treeMap: Point[] = [];

  for (let row = 0; row < items.length; row++) {
    for (let col = 0; col < items[row].length; col++) {
      const char = items[row][col];
      if (char === "#") {
        treeMap.push({ row, col });
      }
    }
  }

  return {
    trees: treeMap,
    maxRow: items.length - 1,
    maxCol: items[0].length - 1,
  };
};

const countSquares = (grid: Grid): number => {
  let count = 0;

  for (const tree of grid.trees) {
    let distance = 1;
    while (true) {
      // check if next corners are out of bounds
      if (tree.row + distance > grid.maxRow || tree.col + distance > grid.maxCol) {
        break;
      }

      const corners = [
        { row: tree.row, col: tree.col + distance }, // right
        { row: tree.row + distance, col: tree.col }, // down
        { row: tree.row + distance, col: tree.col + distance }, // diagonal
      ];

      // check if all corners are trees
      if (corners.every((corner) => grid.trees.some((tree) => tree.row === corner.row && tree.col === corner.col))) {
        count++;
      }

      distance++;
    }
  }

  return count;
};

logPartOne();

export const partOne = (items: string[]): number => {
  const grid = parse(items);
  const count = countSquares(grid);

  return count;
};

log("P1 Result (test):", partOne(testInput)); // expected: 2
log("P1 Result (test2):", partOne(testInput2)); // expected: 5
log("P1 Result (test3):", partOne(testInput3)); // expected: 30
log("P1 Result:", partOne(input));
log();

logPartTwo();

export const partTwo = (items: string[]): number => {
  return 0;
};

log("P2 Result (test):", partTwo(testInput)); // expected:
// log("P2 Result:", partTwo(input));
log();
