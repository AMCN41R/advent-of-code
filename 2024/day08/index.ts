import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = [
  "............",
  "........0...",
  ".....0......",
  ".......0....",
  "....0.......",
  "......A.....",
  "............",
  "............",
  "........A...",
  ".........A..",
  "............",
  "............",
];

type position = { r: number; c: number };

const parse = (items: string[]): { maxRowIndex: number; maxColIndex: number; map: Map<string, position[]> } => {
  const grid: string[][] = items.map((line) => line.split(""));
  const map = new Map<string, position[]>();
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      const cell = grid[r][c];
      if (cell !== ".") {
        if (!map.has(cell)) {
          map.set(cell, []);
        }
        map.get(cell)?.push({ r, c });
      }
    }
  }
  return { maxRowIndex: grid.length - 1, maxColIndex: grid[0].length - 1, map };
};

const isInBounds = (p: position, maxRowIndex: number, maxColIndex: number): boolean => {
  const { r, c } = p;
  return r >= 0 && r <= maxRowIndex && c >= 0 && c <= maxColIndex;
};

logPartOne();

export const partOne = (items: string[]): number => {
  const { map, maxRowIndex, maxColIndex } = parse(items);

  const keys = Array.from(map.keys());

  const antiNodes = [] as position[];

  for (const k of keys) {
    const positions = map.get(k);
    if (!positions) {
      continue;
    }
    const nodes = positions.reduce((arr, current, i, all) => {
      if (i === all.length - 1) {
        return arr;
      }
      const thoseAhead = all.slice(i + 1);
      for (const next of thoseAhead) {
        const diff = { r: next.r - current.r, c: next.c - current.c };
        const bck: position = { r: current.r - diff.r, c: current.c - diff.c };
        if (isInBounds(bck, maxRowIndex, maxColIndex)) {
          arr.push(bck);
        }
        const fwd: position = { r: next.r + diff.r, c: next.c + diff.c };
        if (isInBounds(fwd, maxRowIndex, maxColIndex)) {
          arr.push(fwd);
        }
      }
      return arr;
    }, [] as position[]);

    antiNodes.push(...nodes);
  }

  const result = new Set<string>(antiNodes.map((p) => `${p.r}|${p.c}`));

  return result.size;
};

log("P1 Result (test):", partOne(testInput)); // expected: 14
log("P1 Result:", partOne(input)); // answer: 295
log();

logPartTwo();

export const partTwo = (items: string[]): number => {
  const { map, maxRowIndex, maxColIndex } = parse(items);

  const keys = Array.from(map.keys());

  const antiNodes = [] as position[];

  for (const k of keys) {
    const positions = map.get(k);
    if (!positions) {
      continue;
    }
    const nodes = positions.reduce((arr, current, i, all) => {
      arr.push(current);
      if (i === all.length - 1) {
        return arr;
      }
      const thoseAhead = all.slice(i + 1);
      for (const next of thoseAhead) {
        const diff = { r: next.r - current.r, c: next.c - current.c };

        let bck: position = { r: current.r - diff.r, c: current.c - diff.c };
        while (isInBounds(bck, maxRowIndex, maxColIndex)) {
          arr.push(bck);
          bck = { r: bck.r - diff.r, c: bck.c - diff.c };
        }

        let fwd: position = { r: next.r + diff.r, c: next.c + diff.c };
        while (isInBounds(fwd, maxRowIndex, maxColIndex)) {
          arr.push(fwd);
          fwd = { r: fwd.r + diff.r, c: fwd.c + diff.c };
        }
      }
      return arr;
    }, [] as position[]);

    antiNodes.push(...nodes);
  }

  const result = new Set<string>(antiNodes.map((p) => `${p.r}|${p.c}`));

  return result.size;

  return 0;
};

log("P2 Result (test):", partTwo(testInput)); // expected: 34
log("P2 Result:", partTwo(input)); // answer: 1034
log();
