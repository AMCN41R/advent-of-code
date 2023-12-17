import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = [
  'O....#....',
  'O.OO#....#',
  '.....##...',
  'OO.#O....O',
  '.O.....O#.',
  'O.#..O.#.#',
  '..O..#O..O',
  '.......O..',
  '#....###..',
  '#OO..#....',
];

// const parse = (items: string[]) => {
//   const grid = items.map(row => [...row]);

//   for (let rowIndex = grid.length - 1; rowIndex >= 0; rowIndex--) {
//     const row = grid[rowIndex];

//     for (let colIndex = 0; colIndex < row.length; colIndex++) {
//       const item = row[colIndex];

//       if (rowIndex > 0 && item === 'O') {
//         if (grid[rowIndex-1][colIndex] === '.') {
//           grid[rowIndex-1][colIndex] = 'O';
//           grid[rowIndex][colIndex] = '.';
//         }
//       }

//     }
//   }

//   console.log(grid.map(x => x.join('')).join('\n'));
//   return grid;
// }
const parse = (items: string[]) => {
  const grid = items.map(row => [...row]);
  let moves = 999;

  while (moves > 0) {
    moves = 0;
    for (let rowIndex = 0; rowIndex < grid.length; rowIndex++) {
      const row = grid[rowIndex];

      for (let colIndex = 0; colIndex < row.length; colIndex++) {
        const item = row[colIndex];

        if (rowIndex > 0 && item === 'O') {
          if (grid[rowIndex - 1][colIndex] === '.') {
            moves++;
            grid[rowIndex - 1][colIndex] = 'O';
            grid[rowIndex][colIndex] = '.';
          }
        }

      }
    }
  }

  // console.log(grid.map(x => x.join('')).join('\n'));
  return grid;
}


logPartOne();

export const partOne = (items: string[]): number => {
  const grid = parse(items);
  const height = grid.length;
  const result = utils.sum(
    grid.map((x, i) => x.join('').replaceAll('.', '').replaceAll('#', '').length * (height - i))
  );
  return result;
}

log("P1 Result (test):", partOne(testInput)); // expected: 136
log("P1 Result:", partOne(input)); // answer: 107430
log();


logPartTwo();

export const partTwo = (items: string[]): number => {
  return 0;
}

log("P2 Result (test):", partTwo(testInput)); // expected:
// log("P2 Result:", partTwo(input)); // answer:
log();
