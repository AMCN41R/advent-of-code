import * as fs from "fs";
import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = [
  '467..114..',
  '...*......',
  '..35..633.',
  '......#...',
  '617*......',
  '.....+.58.',
  '..592.....',
  '......755.',
  '...$.*....',
  '.664.598..',
];

type LineItem = {
  item: string,
  value: number,
  isNumber: boolean,
  lineNumber: number,
  lineIndex: number,
  points: Point[],
  adjacent: Point[],
};

type Line = { lineItems: LineItem[] };

type Point = { x: number, y: number };

const parseItem = (part: string, isNumber: boolean, partIndex: number, y: number): LineItem => {
  const points: Point[] = [];
  for (let x = partIndex; x < part.length + partIndex; x++) {
    points.push({ x, y });
  }
  const adj: Point[] = [];
  if (!isNumber) {
    const x = partIndex;
    adj.push({ x: x - 1, y }); // L
    adj.push({ x: x + 1, y }); // R
    adj.push({ x, y: y - 1 }); // U
    adj.push({ x, y: y + 1 }); // D
    adj.push({ x: x - 1, y: y - 1 }); // UL
    adj.push({ x: x - 1, y: y + 1 }); // DL
    adj.push({ x: x + 1, y: y - 1 }); // UR
    adj.push({ x: x + 1, y: y + 1 }); // DR
  }
  return {
    item: part,
    value: isNumber ? Number(part) : 0,
    isNumber,
    lineNumber: y,
    lineIndex: partIndex,
    points,
    adjacent: adj,
  }
}

const parse = (items: string[]): Line[] => {
  const result: Line[] = [];
  const width = items[0].length - 1;

  for (let y = 0; y < items.length; y++) {
    const line = items[y];
    const lineItems: LineItem[] = [];

    for (let x = 0; x < line.length; x++) {
      const p = line[x];
      if (p === '.') continue;
      if (isNaN(Number(p))) {
        lineItems.push(parseItem(p, false, x, y));
        continue;
      }
      let i = 1;
      let n = [...p];
      while (x < width) {
        if (isNaN(Number(line[x + i]))) break;
        n.push(line[x + i]);
        i++;
      }
      lineItems.push(parseItem(n.join(''), true, x, y));
      x += (i - 1);
    }

    result.push({ lineItems });
  }

  return result;
}


logPartOne();

export const partOne = (items: string[]): number => {
  const lines = parse(items);

  let numbers: LineItem[] = [];
  let points: Point[] = [];
  lines.forEach(l => {
    numbers = numbers.concat(l.lineItems.filter(f => f.isNumber));
    points = points.concat(l.lineItems.filter(f => !f.isNumber).flatMap(x => x.adjacent));
  });

  const parts: number[] = [];
  numbers.forEach(n => {
    let isHit = false;
    n.points.forEach(p => {
      if (points.find(f => f.x === p.x && f.y === p.y)) {
        isHit = true;
      }
    });
    if (isHit) {
      parts.push(n.value);
    }
  });

  return utils.sum(parts);
}

// log("P1 Result (test):", partOne(testInput)); // expected: 4361
// log("P1 Result:", partOne(input)); // answer: 540212
log();


logPartTwo();

export const partTwo = (items: string[]): number => {
  const lines = parse(items);
  //fs.writeFile('./lines.json', JSON.stringify(lines), null, () => { });

  const numbers = lines.flatMap(x => x.lineItems).filter(x => x.isNumber);
  const gears = lines.flatMap(x => x.lineItems).filter(x => !x.isNumber && x.item === '*');

  // const g = gears.filter(x => x.lineNumber > 0 && x.lineNumber < 140 && x.lineIndex > 0 && x.lineIndex < 140 && x.adjacent.length !== 8);
  // const g2 = gears.filter(x => (x.lineNumber === 0 || x.lineNumber === 139 || x.lineIndex === 0 || x.lineIndex === 139) && x.adjacent.length !== 5);
  // console.log('G', g)
  // console.log('G2', g2)

  const target: number[] = [];

  gears.forEach(gear => {
    const adjN = new Set<number>();
    gear.adjacent.forEach(point => {
      numbers.forEach(num => {
        if (num.points.find(n => n.x === point.x && n.y === point.y)) {
          adjN.add(num.value);
        }
      });
    });
    if ([...adjN].length === 2) {
      target.push(utils.product([...adjN]))
    }
    // console.log('ADJ', [...adjN])
  })

  console.log('TARGET', [...target])

  // 86,541,024
  // 30,790,782
  // 86,619,648

  return utils.sum([...target]);
}

log("P2 Result (test):", partTwo(testInput)); // expected: 467835
// log("P2 Result:", partTwo(input)); // answer: 86619648 -> too low
log();
