import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = [
  "....#.....",
  ".........#",
  "..........",
  "..#.......",
  ".......#..",
  "..........",
  ".#..^.....",
  "........#.",
  "#.........",
  "......#...",
];

type position = { r: number; c: number };
type direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

const parse = (items: string[]): { start: position; map: string[][] } => {
  const l = items[0].length + 2;

  // prettier-ignore
  const padded = [
    Array.from({ length: l }, () => "x"),
    ...items.map((item) => `x${item}x`.split("")),
    Array.from({ length: l }, () => "x"),
  ]

  for (let r = 0; r < padded.length; r++) {
    const row = padded[r];
    for (let c = 0; c < row.length; c++) {
      if (row[c] === "^") {
        return { start: { r, c }, map: padded };
      }
    }
  }

  throw new Error("No start position found");
};

const move = (pos: position, dir: direction): position => {
  switch (dir) {
    case "UP":
      return { r: pos.r - 1, c: pos.c };
    case "DOWN":
      return { r: pos.r + 1, c: pos.c };
    case "LEFT":
      return { r: pos.r, c: pos.c - 1 };
    case "RIGHT":
      return { r: pos.r, c: pos.c + 1 };
  }
};

const turn = (dir: direction): direction => {
  switch (dir) {
    case "UP":
      return "RIGHT";
    case "DOWN":
      return "LEFT";
    case "LEFT":
      return "UP";
    case "RIGHT":
      return "DOWN";
  }
};

const runPath = (map: string[][], start: position): { p: position; d: direction }[] | "loop" => {
  let direction: direction = "UP";
  let position = { ...start };

  const visited: { p: position; d: direction }[] = [{ p: position, d: direction }];

  while (true) {
    const { r, c } = move(position, direction);
    const cell = map[r][c];

    if (cell === "#") {
      direction = turn(direction);
    } else if (cell === "." || cell === "^") {
      position = { r, c };
      if (visited.some((x) => x.p.r === r && x.p.c === c && x.d === direction)) {
        return "loop";
      }
      visited.push({ p: position, d: direction });
    } else {
      break;
    }
  }

  return visited;
};

logPartOne();

export const partOne = (items: string[]): number => {
  const { start, map } = parse(items);
  const path = runPath(map, start);

  if (path === "loop") {
    throw new Error("Loop detected");
  }

  const visited = new Set(path.map((x) => `${x.p.r}|${x.p.c}`));

  return visited.size;
};

log("P1 Result (test):", partOne(testInput)); // expected: 41
log("P1 Result:", partOne(input)); // answer: 5162
log();

logPartTwo();

export const partTwo = (items: string[]): number => {
  const { start, map } = parse(items);
  const path = runPath(map, start);

  if (path === "loop") {
    throw new Error("Loop detected");
  }

  const targets: position[] = [...new Set(path.map((x) => `${x.p.r}|${x.p.c}`))].map((x) => x.split("|").map(Number)).map(([r, c]) => ({ r, c }));

  let loops = 0;

  for (const target of targets) {
    const newMap = map.map((row) => [...row]);

    if (newMap[target.r][target.c] === "^") {
      continue;
    }

    newMap[target.r][target.c] = "#";

    const newPath = runPath(newMap, start);

    if (newPath === "loop") {
      loops++;
    }
  }

  return loops;
};

log("P2 Result (test):", partTwo(testInput)); // expected: 6
// needs to be optimized
//log("P2 Result:", partTwo(input)); // answer: 1909
log();
