import * as utils from "../utils";
import * as fs from 'fs'
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = [
  'R 6 (#70c710)',
  'D 5 (#0dc571)',
  'L 2 (#5713f0)',
  'D 2 (#d2c081)',
  'R 2 (#59c680)',
  'D 2 (#411b91)',
  'L 5 (#8ceee2)',
  'U 2 (#caa173)',
  'L 1 (#1b58a2)',
  'U 2 (#caa171)',
  'R 2 (#7807d2)',
  'U 3 (#a77fa3)',
  'L 2 (#015232)',
  'U 2 (#7a21e3)',
];

type Instruction = { direction: string, distance: number, color: string };

const parse = (items: string[]): Instruction[] => {
  return items.map(x => {
    const parts = x.replaceAll('(', '').replaceAll(')', '').split(' ');
    return {
      direction: parts[0],
      distance: Number(parts[1]),
      color: parts[2],
    };
  })
};

const dig = (instructions: Instruction[]): { [key: number]: number[] } => {
  const digMap: { [key: number]: number[] } = {};

  // start
  let y = 0;
  let x = 0;
  digMap[y] = [x];

  instructions.forEach(i => {
    for (let index = 1; index <= i.distance; index++) {

      switch (i.direction) {
        case 'U': y--; break;
        case 'D': y++; break;
        case 'L': x--; break;
        case 'R': x++; break;
      }

      digMap[y] = (digMap[y] ?? []).concat([x]);
    }
  });

  return digMap;
};

const draw = (digMap: { [key: number]: number[] }): void => {
  const flat = Object.values(digMap).map(x => [...new Set(x.sort((a, b) => a - b))]);
  const grid = flat.map(row => {
    const r: string[] = [];
    const rowSet = new Set(row);
    for (let i = 0; i <= row[row.length - 1]; i++) {
      r.push(rowSet.has(i) ? '#' : '.');
    }
    return r.join('');
  });
  // console.log(grid.join('\n'))
  // fs.writeFile('map.txt', grid.join('\n'), null, ()=>{})
}

const fill = (digMap: { [key: number]: number[] }): number => {
  const rows = Object.values(digMap).map(x => [...new Set(x.sort((a, b) => a - b))]);

  let count = false;
  let counter = 0;

  rows.forEach(row => {
    row.forEach(node => {



    });
  });

  return counter;
}

logPartOne();

export const partOne = (items: string[]): number => {
  const i = parse(items);
  const m = dig(i);
  const f = fill(m);
  // draw(m)

  // 53553 - too low
  // 137960 - too high

  return f;
}

log("P1 Result (test):", partOne(testInput)); // expected: 62
log("P1 Result:", partOne(input)); // answer:
log();


logPartTwo();

export const partTwo = (items: string[]): number => {
  return 0;
}

log("P2 Result (test):", partTwo(testInput)); // expected:
// log("P2 Result:", partTwo(input)); // answer:
log();
