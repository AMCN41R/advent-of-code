import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = [
  '1, 1',
  '1, 6',
  '8, 3',
  '3, 4',
  '5, 5',
  '8, 9',
];

type pos = { x: number, y: number };

const key = (pos: pos): string => `${pos.x}#${pos.y}`;

const parse = (items: string[]) => {
  const xs = new Set<number>();
  const ys = new Set<number>();

  let minX = Infinity;
  let minY = Infinity;

  let maxX = 0;
  let maxY = 0;

  const points = items.map(i => {
    const parts = i.split(', ');
    const x = Number(parts[0]);
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    xs.add(x);

    const y = Number(parts[1]);
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
    ys.add(y);
    return { x, y };
  });

  const perimeter = points.filter(p => p.x === minX || p.x === maxX || p.y === minY || p.y === maxY);

  const pSet = new Set<string>(perimeter.map(key));
  const centre = points.filter(x => !pSet.has(key(x)));

  return {
    xs: [...xs].sort((a, b) => a - b),
    ys: [...ys].sort((a, b) => a - b),
    minX, maxX, minY, maxY,
    points,
    centre,
    perimeter,
  };
}


logPartOne();

export const partOne = (items: string[]): number => {
  const data = parse(items);
  console.log(data);

  const grid: { [key: string]: number } = {};

  for (let y = data.minY; y <= data.maxY; y++) {
    for (let x = data.minX; x <= data.maxX; x++) {



    }
  }

  return 0;
}

log("P1 Result (test):", partOne(testInput)); // expected: 17
// log("P1 Result:", partOne(input)); // answer:
log();


logPartTwo();

export const partTwo = (items: string[]): number => {
  return 0;
}

log("P2 Result (test):", partTwo(testInput)); // expected:
// log("P2 Result:", partTwo(input)); // answer:
log();
