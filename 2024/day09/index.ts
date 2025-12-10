import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;
const logBlocks = (blocks: number[]) => console.log(blocks.map((x) => (x === -1 ? "." : x)).join(""));

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = ["2333133121414131402"];
export const testInput2: string[] = ["1313165"];
export const testInput3: string[] = ["9953877292941"];

const parse = (items: string[]): number[] => {
  return items[0].split("").map(Number);
};

logPartOne();

export const partOne = (items: string[]): number => {
  const diskMap = parse(items);

  let fileId = 0;
  const memory = diskMap.reduce((arr, diskItem, i) => {
    if (i % 2 === 0) {
      for (let j = 0; j < diskItem; j++) {
        arr.push(fileId);
      }
      fileId++;
    } else {
      for (let j = 0; j < diskItem; j++) {
        arr.push(-1);
      }
    }
    return arr;
  }, [] as number[]);

  for (let i = memory.length - 1; i > 0; i--) {
    const block = memory[i];
    if (block === -1) {
      continue;
    }
    const nextSpace = memory.indexOf(-1);
    if (nextSpace === -1) {
      break;
    }
    memory[nextSpace] = block;
    memory[i] = -1;
  }

  const result = memory
    .filter((x) => x !== -1)
    .map((x, i) => x * i)
    .reduce((a, b) => a + b, 0);

  return result;
};

log("P1 Result (test):", partOne(testInput)); // expected: 1928
log("P1 Result:", partOne(input)); // answer: 6,349,606,724,455
log();

logPartTwo();

export const partTwo = (items: string[]): number => {
  const diskMap = parse(items);

  let fileId = 0;
  const memoryBlocks = diskMap.reduce((arr, diskItem, i) => {
    if (i % 2 === 0) {
      for (let j = 0; j < diskItem; j++) {
        arr.push(fileId.toString());
      }
      fileId++;
    } else {
      for (let j = 0; j < diskItem; j++) {
        arr.push(".");
      }
    }
    return arr;
  }, [] as string[]);

  let memory = memoryBlocks.join("");
  // log(memory);

  let count: number = 0;
  const moved = new Set<string>();
  for (let i = memory.length - 1; i > 0; i--) {
    const block = memory[i];
    if (block === "0" || block === "." || moved.has(block)) {
      continue;
    }
    count++;
    if (memory[i - 1] === block) {
      continue;
    }
    // process
    const spaceRequired = "".padStart(count, ".");
    const nextSpace = memory.indexOf(spaceRequired);

    if (nextSpace === -1 || nextSpace >= i) {
      count = 0;
      moved.add(block);
      // log(memory);
      continue;
    }

    for (let j = 0; j < count; j++) {
      const index = i + j;
      memory = memory.substring(0, index) + "." + memory.substring(index + 1);
      memory = memory.substring(0, nextSpace + j) + block + memory.substring(nextSpace + j + 1);
    }

    moved.add(block);
    count = 0;
    // log(memory);
  }

  const result = memory.split("").reduce((sum, item, i) => (item === "." ? sum : sum + Number(item) * i), 0);

  return result;
};

log("P2 Result (test):", partTwo(testInput)); // expected: 2858
log("P2 Result (test 2):", partTwo(testInput2)); // expected: 169
log("P2 Result (test 3):", partTwo(testInput3)); // expected: 5768
log("P2 Result:", partTwo(input)); // answer: 116,430,418,945 -- too low
log();
