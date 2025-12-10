import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

// prettier-ignore
export const testInput: string[] = [
  "89010123",
  "78121874",
  "87430965",
  "96549874",
  "45678903",
  "32019012",
  "01329801",
  "10456732",
];

type position = { r: number; c: number };
type path = { start: position; end: position };

const parse = (items: string[]): number[][] => {
  return items.map((item) => item.split("").map(Number));
};

const isInGrid = (pos: position, grid: number[][]): boolean => {
  return pos.r >= 0 && pos.r < grid.length && pos.c >= 0 && pos.c < grid[0].length;
};
const isIncremental = (pos: position, newPos: position, grid: number[][]): boolean => {
  return grid[newPos.r][newPos.c] === grid[pos.r][pos.c] + 1;
};

const getValidNeighbours = (pos: position, grid: number[][]): position[] => {
  const neighbours: position[] = [];
  const directions = [
    { r: 0, c: -1 },
    { r: 0, c: 1 },
    { r: -1, c: 0 },
    { r: 1, c: 0 },
  ];

  for (const dir of directions) {
    const newPos = { r: pos.r + dir.r, c: pos.c + dir.c };
    if (isInGrid(newPos, grid) && isIncremental(pos, newPos, grid)) {
      neighbours.push(newPos);
    }
  }

  return neighbours;
};

const dfs = (grid: number[][], node: position, visited: position[], paths: position[][]): position[][] => {
  visited.push(node);
  const nodeValue = grid[node.r][node.c];
  if (nodeValue === 9) {
    paths.push(visited);
    return paths;
  }

  const neighbours = getValidNeighbours(node, grid);
  for (const neighbour of neighbours) {
    if (visited.find((v) => v.r === neighbour.r && v.c === neighbour.c)) {
      continue;
    }
    dfs(grid, neighbour, [...visited], paths);
  }

  return paths;
};

logPartOne();

export const partOne = (items: string[]): number => {
  const grid = parse(items);

  let result = new Set<string>();

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      if (grid[r][c] === 0) {
        const paths = dfs(grid, { r, c }, [], []);
        paths.forEach((path) => {
          const o = path[0];
          const n = path[path.length - 1];
          result.add(`${o.r}|${o.c}-${n.r}|${n.c}`);
        });
      }
    }
  }
  return result.size;
};

log("P1 Result (test):", partOne(testInput)); // expected: 36
log("P1 Result:", partOne(input)); // answer: 652
log();

logPartTwo();

export const partTwo = (items: string[]): number => {
  const grid = parse(items);

  let result = new Set<string>();

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      if (grid[r][c] === 0) {
        const paths = dfs(grid, { r, c }, [], []);
        paths.forEach((path) => {
          const pn = path.map((p) => `${p.r}|${p.c}`).join("-");
          result.add(pn);
        });
      }
    }
  }
  return result.size;
};

log("P2 Result (test):", partTwo(testInput)); // expected: 81
log("P2 Result:", partTwo(input)); // answer: 1432
log();
