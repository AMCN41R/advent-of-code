import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

type Race = { time: number, recordDistance: number };

// Time:      7  15   30
// Distance:  9  40  200
// 71530 / 940200
export const testInput: Race[] = [
  { time: 7, recordDistance: 9 },
  { time: 15, recordDistance: 40 },
  { time: 30, recordDistance: 200 },
];

// Time:        51     69     98     78
// Distance:   377   1171   1224   1505
// 51699878 / 377117112241505
export const input: Race[] = [
  { time: 51, recordDistance: 377 },
  { time: 69, recordDistance: 1171 },
  { time: 98, recordDistance: 1224 },
  { time: 78, recordDistance: 1505 },
];

const calculateNumberOfWinOptions = (race: Race): number => {
  let options = 0;
  for (let i = 1; i < race.time; i++) {
    const timeToTravel = race.time - i;
    const distance = i * timeToTravel;
    if (distance > race.recordDistance) {
      options++;
    }
  }
  return options
}


logPartOne();

export const partOne = (items: Race[]): number => {
  const raceOptions = items.map(calculateNumberOfWinOptions);
  return utils.product(raceOptions);
}

log("P1 Result (test):", partOne(testInput)); // expected: 288
log("P1 Result:", partOne(input)); // answer: 131376
log();


logPartTwo();

export const partTwo = (time: number, recordDistance: number): number => {
  return calculateNumberOfWinOptions({ time, recordDistance });
}

log("P2 Result (test):", partTwo(71530, 940200)); // expected: 71503
log("P2 Result:", partTwo(51699878, 377117112241505)); // answer: 34123437
log();
