import * as utils from '../utils';
import * as dsp from '../dsp';
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = [
  '2413432311323',
  '3215453535623',
  '3255245654254',
  '3446585845452',
  '4546657867536',
  '1438598798454',
  '4457876987766',
  '3637877979653',
  '4654967986887',
  '4564679986453',
  '1224686865563',
  '2546548887735',
  '4322674655533',
];

const parse = (items: string[]): number[][] => items.map(x => [...x].map(Number));

const canMove = (vertex: number, next: number, map: number[][]): boolean => {
  try {
    const start = dsp.toPoint(vertex);
    const startVal = map[start.row][start.idx];

    const step = dsp.toPoint(next);
    const stepVal = map[step.row][step.idx];

    return true;
  } catch (error) {
    return false;
  }
}


logPartOne();

export const partOne = (items: string[]): number => {
  const start: dsp.Pos = { row: 0, idx: 0 };
  const end: dsp.Pos = { row: items.length - 1, idx: items[0].length - 1 }
  const map = parse(items);

  const result = dsp.dijkstraPriority(map, dsp.toVertex(start), dsp.toVertex(end), canMove);

  return result;
}

log("P1 Result (test):", partOne(testInput)); // expected: 102
// log("P1 Result:", partOne(input)); // answer:
log();


logPartTwo();

export const partTwo = (items: string[]): number => {
  return 0;
}

log("P2 Result (test):", partTwo(testInput)); // expected:
// log("P2 Result:", partTwo(input)); // answer:
log();
