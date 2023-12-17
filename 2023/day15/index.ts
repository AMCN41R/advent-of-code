import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = [
  'rn=1,cm-,qp=3,cm=2,qp-,pc=4,ot=9,ab=5,pc-,pc=6,ot=7',
];

const hash = (value: string): number => {
  let result = 0;
  [...value].forEach(c => {
    const a = (result + c.charCodeAt(0)) * 17;
    result = a % 256;
  });

  return result;
}

type Step = { value: string, label: string, box: number, sign: string, focalLength: number }

const parse = (items: string[]): Step[] => {
  const steps = items[0].split(',');

  const details = steps.map(x => {
    const sign = x.indexOf('=') !== -1 ? '=' : '-';
    const parts = x.split(sign);

    return {
      value: x,
      label: parts[0],
      box: hash(parts[0]),
      sign,
      focalLength: Number(parts[1]),
    }
  })

  return details;
}


logPartOne();

export const partOne = (items: string[]): number => {
  const hashes = items[0].split(',').map(hash);
  return utils.sum(hashes);
}

log("P1 Result (test):", partOne(testInput)); // expected: 1320
log("P1 Result:", partOne(input)); // answer: 510792
log();


logPartTwo();

export const partTwo = (items: string[]): number => {
  const steps = parse(items);
  const boxes: { [key: number]: Step[] } = {};

  steps.forEach(step => {
    let box = boxes[step.box] ? [...boxes[step.box]] : [];
    const labelIndex = box.map(x => x.label).indexOf(step.label);

    if (step.sign === '-') {
      if (labelIndex !== -1) {
        if (box.length < 2) {
          boxes[step.box] = [];
        }
        else {
          box.splice(labelIndex, 1);
          boxes[step.box] = box;
        }
      }
    }
    else {
      if (labelIndex !== -1) {
        box[labelIndex] = step;
        boxes[step.box] = box;
      }
      else {
        boxes[step.box] = [...box, step];
      }
    }
  });

  const results = Object.keys(boxes).flatMap(bn => {
    const boxNumber = Number(bn);
    const box = boxes[boxNumber];

    return box.map((x, i) => (1 + boxNumber) * (1 + i) * x.focalLength);
  });

  return utils.sum(results);
}

log("P2 Result (test):", partTwo(testInput)); // expected: 145
log("P2 Result:", partTwo(input)); // answer: 269410
log();
