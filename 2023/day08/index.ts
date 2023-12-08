import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

// answer: 2
export const testInput1: string[] = [
  'RL',
  '',
  'AAA = (BBB, CCC)',
  'BBB = (DDD, EEE)',
  'CCC = (ZZZ, GGG)',
  'DDD = (DDD, DDD)',
  'EEE = (EEE, EEE)',
  'GGG = (GGG, GGG)',
  'ZZZ = (ZZZ, ZZZ)',
];

// answer: 6
export const testInput2: string[] = [
  'LLR',
  '',
  'AAA = (BBB, BBB)',
  'BBB = (AAA, ZZZ)',
  'ZZZ = (ZZZ, ZZZ)',
];

// answer: 6
export const testInput3: string[] = [
  'LR',
  '',
  '11A = (11B, XXX)',
  '11B = (XXX, 11Z)',
  '11Z = (11B, XXX)',
  '22A = (22B, XXX)',
  '22B = (22C, 22C)',
  '22C = (22Z, 22Z)',
  '22Z = (22B, 22B)',
  'XXX = (XXX, XXX)',
];

type Node = { left: string, right: string, isStart: boolean, isEnd: boolean };
type NodeMap = { [key: string]: Node };
type Map = { directions: string, nodes: NodeMap };

const parse = (items: string[]): Map => {
  const directions = items[0];
  const nodes: NodeMap = {};
  [...items].slice(2).forEach(x => {
    const parts = x.split(' = (');
    const options = parts[1].split(', ');
    nodes[parts[0]] = {
      left: options[0],
      right: options[1].replace(')', ''),
      isStart: parts[0].endsWith('A'),
      isEnd: parts[0].endsWith('Z'),
    };
  });
  return { directions, nodes };
}


logPartOne();

export const partOne = (items: string[]): number => {
  const plan = parse(items);

  let node = plan.nodes['AAA'];
  let steps = 0;
  let end = false;

  while (!end) {
    for (let i = 0; i < plan.directions.length; i++) {
      steps++;
      const direction = plan.directions[i];
      const next = direction === 'L' ? node.left : node.right;
      if (next === 'ZZZ') {
        end = true;
      }
      else {
        node = plan.nodes[next];
      }
    }
  }

  return steps;
}

log("P1 Result (test 1):", partOne(testInput1)); // expected: 2
log("P1 Result (test 2):", partOne(testInput2)); // expected: 6
log("P1 Result:", partOne(input)); // answer: 13771
log();


logPartTwo();

export const partTwo = (items: string[]): number => {
  const plan = parse(items);

  let nodes = Object.keys(plan.nodes).reduce((starters, next) =>
    plan.nodes[next].isStart
      ? starters.concat([plan.nodes[next]])
      : starters
    , [] as Node[]);

  let steps = 0;
  let end = false;

  while (!end) {
    for (let i = 0; i < plan.directions.length; i++) {
      steps++;
      const direction = plan.directions[i];

      let enders = 0;
      let nexters: Node[] = [];

      nodes.forEach(node => {
        const next = direction === 'L' ? node.left : node.right;
        // console.log(direction, node, next,)
        if (next.endsWith('Z')) {
          enders++;
        }
        nexters.push(plan.nodes[next]);
      });

      if (enders === nodes.length) {
        end = true;
      }
      else {
        nodes = nexters;
      }

    }
  }

  return steps;
}

log("P2 Result (test):", partTwo(testInput3)); // expected: 6
// log("P2 Result:", partTwo(input)); // answer:
log();
