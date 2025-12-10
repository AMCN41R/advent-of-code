import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = [
  'px{a<2006:qkq,m>2090:A,rfg}',
  'pv{a>1716:R,A}',
  'lnx{m>1548:A,A}',
  'rfg{s<537:gd,x>2440:R,A}',
  'qs{s>3448:A,lnx}',
  'qkq{x<1416:A,crn}',
  'crn{x>2662:A,R}',
  'in{s<1351:px,qqz}',
  'qqz{s>2770:qs,m<1801:hdj,R}',
  'gd{a>3333:R,R}',
  'hdj{m>838:A,pv}',
  '',
  '{x=787,m=2655,a=1222,s=2876}',
  '{x=1679,m=44,a=2067,s=496}',
  '{x=2036,m=264,a=79,s=2244}',
  '{x=2461,m=1339,a=466,s=291}',
  '{x=2127,m=1623,a=2188,s=1013}',
];

type Rating = { x: number, m: number, a: number, s: number };
type Rule = { dest: string, check: (r: Rating) => boolean };

const isGreaterThan = (rating: Rating, part: string, input: number): boolean => {
  if (part === 'x') return rating.x > input
  else if (part === 'm') return rating.m > input
  else if (part === 'a') return rating.a > input
  else return rating.s > input
};

const isLessThan = (rating: Rating, part: string, input: number): boolean => {
  if (part === 'x') return rating.x < input
  else if (part === 'm') return rating.m < input
  else if (part === 'a') return rating.a < input
  else return rating.s < input
};

const parse = (items: string[]): { ratings: Rating[], workflows: { [key: string]: Rule[] } } => {
  const bi = items.indexOf('');
  const ratingsList = [...items];
  const workflowsList = ratingsList.splice(0, ratingsList.indexOf(''));
  ratingsList.splice(0, 1);

  const ratings: Rating[] = ratingsList.map(x => {
    const parts = x.replaceAll('{', '').replaceAll('}', '').split(',');
    return {
      x: Number(parts[0].split('=')[1]),
      m: Number(parts[1].split('=')[1]),
      a: Number(parts[2].split('=')[1]),
      s: Number(parts[3].split('=')[1]),
    };
  });

  const workflows: { [key: string]: Rule[] } = {};
  workflowsList.forEach(x => {

    // px{a<2006:qkq,m>2090:A,rfg}
    const parts = x.replace('}', '').split('{');
    const name = parts[0];

    // a<2006:qkq,m>2090:A,rfg
    const steps = parts[1].split(',');
    const rules: Rule[] = steps.map(s => {
      if (s.indexOf(':') === -1) {
        return { dest: s, check: _ => true };
      }
      else {
        const stepParts = s.split(':');
        if (stepParts[0].indexOf('>') !== -1) {
          const ruleParts = stepParts[0].split('>');
          return { dest: s, check: r => isGreaterThan(r, ruleParts[0], Number(ruleParts[1])) }
        }
        else {
          const ruleParts = stepParts[0].split('<');
          return { dest: s, check: r => isLessThan(r, ruleParts[0], Number(ruleParts[1])) }
        }
      }
    });

    workflows[name] = rules;
  });

  return { ratings, workflows };
}


logPartOne();

export const partOne = (items: string[]): number => {
  parse(items)
  return 0;
}

log("P1 Result (test):", partOne(testInput)); // expected: 19114
// log("P1 Result:", partOne(input)); // answer:
log();


logPartTwo();

export const partTwo = (items: string[]): number => {
  return 0;
}

log("P2 Result (test):", partTwo(testInput)); // expected:
// log("P2 Result:", partTwo(input)); // answer:
log();
