import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = [
  'Game 1: 3 blue, 4 red; 1 red, 2 green, 6 blue; 2 green',
  'Game 2: 1 blue, 2 green; 3 green, 4 blue, 1 red; 1 green, 1 blue',
  'Game 3: 8 green, 6 blue, 20 red; 5 blue, 4 red, 13 green; 5 green, 1 red',
  'Game 4: 1 green, 3 red, 6 blue; 3 green, 6 red; 3 green, 15 blue, 14 red',
  'Game 5: 6 red, 1 blue, 3 green; 2 blue, 1 red, 2 green',
];

type GameSet = { red: number, green: number, blue: number };
type Game = { id: number, sets: GameSet[], maxRed: number, maxGreen: number, maxBlue: number }

const parse = (items: string[]): Game[] => {
  const games = items.map(x => {
    const gameParts = x.split(': ');
    const id = Number(gameParts[0].split(' ')[1]);

    let maxRed = 0;
    let maxGreen = 0;
    let maxBlue = 0;

    const sets: GameSet[] = gameParts[1].split('; ').map<GameSet>(s => {
      const blocks = s.split(', ');

      const set = blocks.map(b => b.split(' ')).reduce<GameSet>((prev, val) => {
        const rgb = val[1] === 'red' ? { ...prev, red: Number(val[0]) }
          : val[1] === 'green' ? { ...prev, green: Number(val[0]) }
            : val[1] === 'blue' ? { ...prev, blue: Number(val[0]) }
              : prev;

        if (rgb.red > maxRed) maxRed = rgb.red;
        if (rgb.green > maxGreen) maxGreen = rgb.green;
        if (rgb.blue > maxBlue) maxBlue = rgb.blue;

        return rgb;
      }, { red: 0, green: 0, blue: 0 })

      return set;
    });

    return { id, sets, maxRed, maxGreen, maxBlue }
  });

  return games;
}


logPartOne();

export const partOne = (items: string[]): number => {
  const games = parse(items);
  const winners = games.filter(g => g.maxRed <= 12 && g.maxGreen <= 13 && g.maxBlue <= 14).map(x => x.id);

  return utils.sum(winners);
}

log("P1 Result (test):", partOne(testInput)); // expected: 8
log("P1 Result:", partOne(input)); // answer: 2776
log();


logPartTwo();

export const partTwo = (items: string[]): number => {
  const games = parse(items);
  const powers = games.map(x => x.maxRed * x.maxGreen * x.maxBlue);

  return utils.sum(powers);
}

log("P2 Result (test):", partTwo(testInput)); // expected: 2286
log("P2 Result:", partTwo(input)); // answer:
log();
