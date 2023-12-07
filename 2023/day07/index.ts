import * as utils from "../utils";
const { logPartOne, logPartTwo } = utils;
const log = console.log;

export const input = utils.getLines(__dirname + "/input.txt");

export const testInput: string[] = [
  '32T3K 765', // 1
  'T55J5 684', // 4
  'KK677 28',  // 3
  'KTJJT 220', // 2
  'QQQJA 483', // 5
];

type Game = {
  hand: string,
  cards: number[],
  bid: number,
  type: string,
  typeRank: number
};

// lower number = better hand
const getType = (cards: number[]): [number, string] => {
  const set = new Set(cards);

  if (set.size === 1) {
    return [1, 'FIVE']; // 5 of a kind
  }
  if (set.size === 4) {
    return [6, 'ONE']; // 1 pair
  }
  if (set.size === 5) {
    return [7, 'HIGH']; // high card
  }

  const dupes = utils.getDuplicateNumbers(cards);
  const dupesSet = new Set(dupes);

  if (dupes.length === 3) {
    return dupesSet.size === 1
      ? [2, 'FOUR'] // 4 of a kind
      : [3, 'HOUSE']; // full house;
  }
  else {
    return dupesSet.size === 1
      ? [4, 'THREE'] // 3 of a kind
      : [5, 'TWO']; // 2 pair
  }
};

const bestJokerHand = (hand: string): string => {
  const jokers = [...hand].reduce((sum, next) => next === 'J' ? sum + 1 : sum, 0);
  const rest = hand.replaceAll('J', '');
  const restSet = new Set(rest);

  if (jokers === 5) {
    return hand;
  }
  if (jokers === 4) {
    return hand.replaceAll('J', rest[0]);
  }
  if (jokers === 3) {
    if (restSet.size === 1) {
      return hand.replaceAll('J', rest[0]);
    }
    const best = getCard(rest[0]) > getCard(rest[1]) ? rest[0] : rest[1];
    return hand.replaceAll('J', best);
  }
  if (jokers === 2) {
    if (restSet.size === 1) {
      return hand.replaceAll('J', rest[0]);
    }
    if (restSet.size === 2) {
      const dupes = utils.getDuplicates([...rest]);
      return hand.replaceAll('J', dupes[0]);
    }
    const best = [...rest].map(x => ({ x, n: getCard(x) })).sort((a, b) => b.n - a.n)[0].x;
    return hand.replaceAll('J', best);
  }

  // only one joker
  if (restSet.size === 1) {
    return hand.replaceAll('J', rest[0]);
  }
  if (restSet.size === 2) {
    const dupes = utils.getDuplicates([...rest]);
    return hand.replaceAll('J', dupes[0]);
  }
  if (restSet.size === 3) {
    const dupes = utils.getDuplicates([...rest]);
    return hand.replaceAll('J', dupes[0]);
  }
  // else 4
  const best = [...rest].map(x => ({ x, n: getCard(x) })).sort((a, b) => b.n - a.n)[0].x;
  return hand.replaceAll('J', best);
};

const getCardWithJoker = (card: string) => card === 'J' ? 1 : getCard(card);

const getCard = (card: string): number => {
  return card === 'A' ? 14
    : card === 'K' ? 13
      : card == 'Q' ? 12
        : card === 'J' ? 11
          : card === 'T' ? 10
            : Number(card);
};

const parse = (items: string[]): Game[] => {
  const games: Game[] = items.map(x => x.split(' ')
  ).map(x => {
    const hand = x[0];
    const cards = [...hand].map(getCard);
    const type = getType(cards);
    return {
      hand,
      cards,
      bid: Number(x[1]),
      type: type[1],
      typeRank: type[0],
    }
  });

  return games;
}

const getScore = (games: Game[]): number => {
  const scores = games.sort((a, b) => {
    if (a.typeRank !== b.typeRank) {
      return b.typeRank - a.typeRank;
    }
    for (let i = 0; i < a.cards.length; i++) {
      if (a.cards[i] !== b.cards[i]) {
        return a.cards[i] - b.cards[i];
      }
    }
    log('SHOULD NOT GET HERE');
    return b.cards[0] - a.cards[0];
  }).map((x, i) => ({ ...x, rank: i + 1, score: (i + 1) * x.bid }));

  return utils.sum(scores.map(x => x.score));
}


logPartOne();

export const partOne = (items: string[]): number => {
  const games = parse(items)
  const score = getScore(games);

  return score;
}

log("P1 Result (test):", partOne(testInput)); // expected: 6440
log("P1 Result:", partOne(input)); // answer: 250453939
log();


logPartTwo();

export const partTwo = (items: string[]): number => {
  const games = parse(items).map(game => {
    const bestHand = bestJokerHand(game.hand);
    const newCards = [...bestHand].map(getCard);
    const newType = getType(newCards);
    return {
      type: newType[1],
      typeRank: newType[0],
      bid: game.bid,
      cards: [...game.hand].map(getCardWithJoker)
    }
  }).sort((a, b) => {
    if (a.typeRank !== b.typeRank) {
      return b.typeRank - a.typeRank;
    }
    for (let i = 0; i < a.cards.length; i++) {
      if (a.cards[i] !== b.cards[i]) {
        return a.cards[i] - b.cards[i];
      }
    }
    log('SHOULD NOT GET HERE');
    return 0;
  }).map((x, i) => ({ ...x, rank: i + 1, score: (i + 1) * x.bid }));

  const score = utils.sum(games.map(x => x.score));

  return score;
}

log("P2 Result (test):", partTwo(testInput)); // expected: 5905
log("P2 Result:", partTwo(input)); // answer: 248652697
log();
