import * as utils from '../utils';
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + '/input.txt');

export const testInput: string[] = [
  'seeds: 79 14 55 13',
  '',
  'seed-to-soil map:',
  '50 98 2',
  '52 50 48',
  '',
  'soil-to-fertilizer map:',
  '0 15 37',
  '37 52 2',
  '39 0 15',
  '',
  'fertilizer-to-water map:',
  '49 53 8',
  '0 11 42',
  '42 0 7',
  '57 7 4',
  '',
  'water-to-light map:',
  '88 18 7',
  '18 25 70',
  '',
  'light-to-temperature map:',
  '45 77 23',
  '81 45 19',
  '68 64 13',
  '',
  'temperature-to-humidity map:',
  '0 69 1',
  '1 0 69',
  '',
  'humidity-to-location map:',
  '60 56 37',
  '56 93 4',
];

type SeedInfo = {
  id: number;
  soil: number;
  fertilizer: number;
  water: number;
  light: number;
  temperature: number;
  humidity: number;
  location: number;
};

type ActionGroup = {
  ordinal: number;
  ranges: number[][];
  getId: (seed: SeedInfo) => number;
  update: (seed: SeedInfo, dest: number) => void;
}

const getRangeMap = (items: string[]): { [key: string]: ActionGroup } => {

  const initGroup = (key: string, ordinal: number): ActionGroup => {
    switch (true) {
      case key.startsWith('seed-to-soil'):
        return { ordinal, ranges: [], getId: seed => seed.id, update: (s, d) => s.soil = d };

      case key.startsWith('soil-to-fertilizer'):
        return { ordinal, ranges: [], getId: seed => seed.soil, update: (s, d) => s.fertilizer = d };;

      case key.startsWith('fertilizer-to-water'):
        return { ordinal, ranges: [], getId: seed => seed.fertilizer, update: (s, d) => s.water = d };;

      case key.startsWith('water-to-light'):
        return { ordinal, ranges: [], getId: seed => seed.water, update: (s, d) => s.light = d };;

      case key.startsWith('light-to-temperature'):
        return { ordinal, ranges: [], getId: seed => seed.light, update: (s, d) => s.temperature = d };;

      case key.startsWith('temperature-to-humidity'):
        return { ordinal, ranges: [], getId: seed => seed.temperature, update: (s, d) => s.humidity = d };;

      case key.startsWith('humidity-to-location'):
        return { ordinal, ranges: [], getId: seed => seed.humidity, update: (s, d) => s.location = d };;

      default:
        throw new Error("Error init unmapped action group");
    }
  };

  let currentGroup: string = '';
  const rangeMap: { [key: string]: ActionGroup } = {};
  items.forEach((item, i) => {
    if (item.startsWith('seeds')) {
      // do nothing
    }
    else if (item.endsWith(':')) {
      currentGroup = item;
      rangeMap[item] = initGroup(item, i);
    }
    else if (item === '') {
      // do nothing
    }
    else {
      const range = item.split(' ').map(Number);
      rangeMap[currentGroup] = {
        ...rangeMap[currentGroup],
        ranges: [...rangeMap[currentGroup].ranges, range]
      }
    }
  });

  return rangeMap;
}

const setDestination = (seed: SeedInfo, group: ActionGroup): void => {
  const id = group.getId(seed);
  let dest = id;
  group.ranges.forEach(range => {
    if (id >= range[1] && id < range[1] + range[2]) {
      dest = (id - range[1]) + range[0];
    }
  });
  group.update(seed, dest);
};

const parse1 = (items: string[]): SeedInfo[] => {
  const seeds: SeedInfo[] = items[0].split(': ')[1].trim().split(' ').map(Number).map(s => ({
    id: s,
    soil: 0,
    fertilizer: 0,
    water: 0,
    light: 0,
    temperature: 0,
    humidity: 0,
    location: 0,
  }));

  const rangeMap = getRangeMap(items);

  seeds.forEach(seed => {

    for (const key in rangeMap) {
      if (Object.prototype.hasOwnProperty.call(rangeMap, key)) {
        const group = rangeMap[key];
        setDestination(seed, group);
      }
    }

  });

  return seeds;
}

const parse2 = (items: string[]): number => {
  // 'seeds: 79 14 55 13',
  let location = -1;

  const rangeMap = getRangeMap(items);
  const seedList = items[0].split(': ')[1].trim().split(' ').map(Number);

  for (let i = 0; i < seedList.length; i += 2) {
    const start = seedList[i];
    const length = seedList[i + 1];

    for (let s = 0; s < length; s++) {
      const seed = {
        id: start + s,
        soil: 0,
        fertilizer: 0,
        water: 0,
        light: 0,
        temperature: 0,
        humidity: 0,
        location: 0,
      }

      for (const key in rangeMap) {
        if (Object.prototype.hasOwnProperty.call(rangeMap, key)) {
          const group = rangeMap[key];
          setDestination(seed, group);
        }
      }

      if (location === -1 || seed.location < location) {
        location = seed.location;
      }
    }

  }

  return location;
}

const parse2b = (items: string[]): number => {
  const rangeMap = getRangeMap(items);
  const rangeList = Object.keys(rangeMap).map(x => rangeMap[x]).sort((a, b) => b.ordinal - a.ordinal);

  const seedList = items[0].split(': ')[1].trim().split(' ').map(Number);

  let location = -1;
  let test = 0;

  while (location === -1) {

    let prevGroupId = test;
    rangeList.forEach(group => {
      group.ranges.forEach(range => {
        if(test >= range[0] && test <= range[0] + range[2]){
          prevGroupId = (test - range[0]) + range[1];
        }
      });
    });

    let isSeed = false;
    for (let i = 0; i < seedList.length; i += 2) {
      const start = seedList[i];
      const length = seedList[i + 1];

      if (prevGroupId >= start && prevGroupId <= start+length) {
        location = test;
      }
    }

    test++;
  }

  return location;
}


logPartOne();

export const partOne = (items: string[]): number => {
  const seeds = parse1(items);
  let location = seeds.map(x => x.location).sort((a, b) => a - b)[0];

  return location;
}

log('P1 Result (test):', partOne(testInput)); // expected: 35
log('P1 Result:', partOne(input)); // answer: 389056265
log();


logPartTwo();

export const partTwo = (items: string[]): number => {
  return parse2b(items);
}

log('P2 Result (test):', partTwo(testInput)); // expected: 46
// log('P2 Result:', partTwo(input)); // answer:
log();
