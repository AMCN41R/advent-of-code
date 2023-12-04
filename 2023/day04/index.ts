import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = [
  'Card 1: 41 48 83 86 17 | 83 86  6 31 17  9 48 53',
  'Card 2: 13 32 20 16 61 | 61 30 68 82 17 32 24 19',
  'Card 3:  1 21 53 59 44 | 69 82 63 72 16 21 14  1',
  'Card 4: 41 92 73 84 69 | 59 84 76 51 58  5 54 83',
  'Card 5: 87 83 26 28 32 | 88 30 70 12 93 22 82 36',
  'Card 6: 31 18 13 56 72 | 74 77 10 23 35 67 36 11',
];

type Card = { id: number, winners: number[], yours: number[], matches: number[] };

const parse = (items: string[]): Card[] => {
  const cards: Card[] = items.map(x => {

    const game = x.split(': ');

    // const id = Number(game[0].split(' ')[1]);
    const id = Number(game[0].replace('Card', '').trim());

    const gameParts = game[1].split(' | ');

    const winners = gameParts[0].replace('  ', ' 0').split(' ').map(Number);
    const yours = gameParts[1].replace('  ', ' 0').split(' ').map(Number);

    const allNumbers = winners.concat(yours);

    const matches = utils.getDuplicateNumbers(allNumbers);

    return { id, winners, yours, matches };
  });

  return cards;
}


logPartOne();

export const partOne = (items: string[]): number => {
  const cards = parse(items);
  const scores = cards.map(x =>
    x.matches.length === 0 ? 0
      : x.matches.length === 1 ? 1
        : 2 ** (x.matches.length - 1)
  );

  return utils.sum(scores);
}

log("P1 Result (test):", partOne(testInput)); // expected: 13
log("P1 Result:", partOne(input)); // answer: 26914
log();


logPartTwo();

export const partTwo = (items: string[]): number => {
  const cards = parse(items).sort((a, b) => a.id - b.id);
  const counter: { [key: string]: number } = {};

  const increment = (id: string): void => {
    if (counter.hasOwnProperty(id)) {
      counter[id] = counter[id] + 1;
    }
    else {
      counter[id] = 1;
    }
  };

  while (cards.length > 0) {

    const card = cards.shift();
    if (!card) {
      console.warn('NO CARD');
      break;
    }

    var id = card.id.toString();

    increment(id);

    // generate winners
    const matches = card.matches.length;

    if (matches === 0) {
      continue;
    }

    const instances = counter[id];
    for (let i = 0; i < instances; i++) {
      for (let m = 1; m <= matches; m++) {

        increment((card.id + m).toString());

      }
    }
  }

  return utils.sum(Object.values(counter));
}

log("P2 Result (test):", partTwo(testInput)); // expected: 30
log("P2 Result:", partTwo(input)); // answer: 13080971
log();
