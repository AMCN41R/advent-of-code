import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = [
  "MMMSXXMASM",
  "MSAMXMSMSA",
  "AMXSXMAAMM",
  "MSAMASMSMX",
  "XMASAMXAMM",
  "XXAMMXXAMA",
  "SMSMSASXSS",
  "SAXAMASAAA",
  "MAMMMXMMMM",
  "MXMXAXMASX",
];

const parse = (items: string[]): string[][] => {
  const rowLength = items[0].length;
  const pad = "".padEnd(rowLength, "o");
  const padded = [pad, pad, pad, ...items, pad, pad, pad];

  return padded.map((item) => `ooo${item}ooo`.split(""));
};

logPartOne();

export const partOne = (items: string[]): number => {
  const rows = parse(items);

  const up = (r: number, c: number): string => `X${rows[r - 1][c]}${rows[r - 2][c]}${rows[r - 3][c]}`;
  const down = (r: number, c: number): string => `X${rows[r + 1][c]}${rows[r + 2][c]}${rows[r + 3][c]}`;
  const left = (r: number, c: number): string => `X${rows[r][c - 1]}${rows[r][c - 2]}${rows[r][c - 3]}`;
  const right = (r: number, c: number): string => `X${rows[r][c + 1]}${rows[r][c + 2]}${rows[r][c + 3]}`;
  const upLeft = (r: number, c: number): string => `X${rows[r - 1][c - 1]}${rows[r - 2][c - 2]}${rows[r - 3][c - 3]}`;
  const upRight = (r: number, c: number): string => `X${rows[r - 1][c + 1]}${rows[r - 2][c + 2]}${rows[r - 3][c + 3]}`;
  const downLeft = (r: number, c: number): string => `X${rows[r + 1][c - 1]}${rows[r + 2][c - 2]}${rows[r + 3][c - 3]}`;
  const downRight = (r: number, c: number): string => `X${rows[r + 1][c + 1]}${rows[r + 2][c + 2]}${rows[r + 3][c + 3]}`;

  let total = 0;

  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    for (let c = 0; c < row.length; c++) {
      const cell = row[c];

      if (cell === "X") {
        // do something
        const cellTotal = [up(r, c), down(r, c), left(r, c), right(r, c), upLeft(r, c), upRight(r, c), downLeft(r, c), downRight(r, c)].filter(
          (x) => x === "XMAS"
        ).length;

        total += cellTotal;
      }
    }
  }

  return total;
};

log("P1 Result (test):", partOne(testInput)); // expected: 18
log("P1 Result:", partOne(input)); // answer: 2464
log();

logPartTwo();

export const partTwo = (items: string[]): number => {
  const rows = parse(items);

  const upLeft = (r: number, c: number): string => `${rows[r - 1][c - 1]}`;
  const upRight = (r: number, c: number): string => `${rows[r - 1][c + 1]}`;
  const downLeft = (r: number, c: number): string => `${rows[r + 1][c - 1]}`;
  const downRight = (r: number, c: number): string => `${rows[r + 1][c + 1]}`;

  let total = 0;

  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    for (let c = 0; c < row.length; c++) {
      const cell = row[c];

      if (cell === "A") {
        // do something
        const UL = upLeft(r, c);
        const UR = upRight(r, c);
        const DL = downLeft(r, c);
        const DR = downRight(r, c);

        if ((UL === "M" && DR === "S") || (UL === "S" && DR === "M")) {
          if ((UR === "M" && DL === "S") || (UR === "S" && DL === "M")) {
            total++;
          }
        }
      }
    }
  }

  return total;
};

log("P2 Result (test):", partTwo(testInput)); // expected: 9
log("P2 Result:", partTwo(input)); // answer: 1982
log();
