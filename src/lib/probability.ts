import type { ProbabilityBreakdown } from './types';
import { isBust } from './scoring';

/**
 * Calculate total possible outcomes for rolling N dice
 */
function totalOutcomes(diceCount: number): number {
  return Math.pow(6, diceCount);
}

/**
 * Generate all possible outcomes for rolling N dice
 * This is computationally expensive, so we use mathematical formulas instead
 */

/**
 * Calculate probability of getting at least one specific value
 */
function probabilityAtLeastOne(diceCount: number, value: number): number {
  // P(at least one) = 1 - P(none)
  // P(none) = (5/6)^diceCount
  return 1 - Math.pow(5 / 6, diceCount);
}

/**
 * Calculate probability of getting exactly k occurrences of a specific value
 */
function probabilityExactlyK(diceCount: number, value: number, k: number): number {
  // Binomial distribution: C(n,k) * p^k * (1-p)^(n-k)
  // where p = 1/6
  const p = 1 / 6;
  const n = diceCount;

  // Calculate binomial coefficient C(n,k)
  function binomial(n: number, k: number): number {
    if (k < 0 || k > n) return 0;
    if (k === 0 || k === n) return 1;

    let result = 1;
    for (let i = 0; i < k; i++) {
      result = result * (n - i) / (i + 1);
    }
    return result;
  }

  return binomial(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
}

/**
 * Calculate probability of getting a triplet of a specific value
 */
function probabilityTriplet(diceCount: number, value: number): number {
  // Probability of getting exactly 3, 4, 5, or 6 of the same value
  let prob = 0;
  for (let k = 3; k <= diceCount; k++) {
    prob += probabilityExactlyK(diceCount, value, k);
  }
  return prob;
}

/**
 * Calculate probability of getting any triplet
 */
function probabilityAnyTriplet(diceCount: number): number {
  // Use inclusion-exclusion principle
  // P(any triplet) = 6 * P(triplet of specific value) - overlaps
  // But overlaps (multiple triplets) are rare, so we approximate

  let prob = 0;

  // For each value, calculate probability of triplet+
  for (let value = 1; value <= 6; value++) {
    prob += probabilityTriplet(diceCount, value);
  }

  // Subtract overlaps (two triplets simultaneously, which means 6 dice with 3 of one kind and 3 of another)
  if (diceCount === 6) {
    // Number of ways to have two triplets: C(6,3) * 5 * C(3,3) / 6^6
    // Actually: choose 3 positions for first triplet, then 3 for second
    // And there are C(6,2) ways to choose which two values
    const twoTripletsOutcomes = (6 * 5 / 2) * 20; // C(6,2) * C(6,3)
    const twoTripletsProb = twoTripletsOutcomes / totalOutcomes(diceCount);
    prob -= twoTripletsProb; // Subtract double-counted cases
  }

  return prob;
}

/**
 * Calculate probability of small straight (1-2-3-4-5)
 */
function probabilitySmallStraight(diceCount: number): number {
  if (diceCount < 5) return 0;

  // Number of ways to get 1-2-3-4-5 in exactly 5 dice
  // For 6 dice, we need to count all permutations that contain 1-2-3-4-5

  if (diceCount === 5) {
    // 5! permutations = 120 outcomes
    return 120 / totalOutcomes(5);
  }

  if (diceCount === 6) {
    // We need to count outcomes that contain all 5 required numbers
    // Total outcomes with at least one of each 1-5
    // Use inclusion-exclusion or count directly

    // Count: for each extra die (6 options), and all permutations of the 5 required
    // But this overcounts when the extra die is also one of 1-5

    // Better: count all 6-dice outcomes containing 1,2,3,4,5
    // Total ways = sum over x=1 to 6 of [number of outcomes with x copies of a number from 1-5, and all others present]

    // Simpler: total outcomes - outcomes missing at least one of {1,2,3,4,5}
    const total = totalOutcomes(6);
    const missing = 5 * Math.pow(5, 6); // Missing each specific number
    const missingTwo = 10 * Math.pow(4, 6); // Missing any two
    const missingThree = 10 * Math.pow(3, 6); // Missing any three
    const missingFour = 5 * Math.pow(2, 6); // Missing any four
    const missingFive = 1 * Math.pow(1, 6); // Missing all five

    // Inclusion-exclusion
    const validOutcomes = total - missing + missingTwo - missingThree + missingFour - missingFive;

    return validOutcomes / total;
  }

  return 0;
}

/**
 * Calculate probability of large straight (2-3-4-5-6)
 */
function probabilityLargeStraight(diceCount: number): number {
  // Same as small straight, just different numbers
  return probabilitySmallStraight(diceCount);
}

/**
 * Calculate probability of full straight (1-2-3-4-5-6)
 */
function probabilityFullStraight(diceCount: number): number {
  if (diceCount < 6) return 0;

  // 6! = 720 permutations
  return 720 / totalOutcomes(6);
}

/**
 * Calculate probability of busting (no scoring dice)
 */
export function probabilityOfBust(diceCount: number): number {
  // Bust = no 1s, no 5s, no triplets, no straights
  // Non-scoring dice values: 2, 3, 4, 6 (but 3 of them would be a triplet)

  if (diceCount === 0) return 0;

  // Count outcomes with no scoring combinations
  // This means: no 1s, no 5s, no triplets of any kind, no straights

  // For straights, we need to be at least 5 dice, and they need specific values
  let bustOutcomes = 0;

  // Generate all possible outcomes and count non-scoring ones
  // For small dice counts, we can iterate
  if (diceCount <= 6) {
    const total = totalOutcomes(diceCount);
    let bustCount = 0;

    // Generate all combinations
    function generate(current: number[], depth: number) {
      if (depth === diceCount) {
        if (isBust(current)) {
          bustCount++;
        }
        return;
      }

      for (let value = 1; value <= 6; value++) {
        generate([...current, value], depth + 1);
      }
    }

    generate([], 0);
    return bustCount / total;
  }

  return 0;
}

/**
 * Calculate expected value of rolling N dice
 * This is the average score you'd get if you always take the optimal scoring
 */
export function expectedValue(diceCount: number): number {
  if (diceCount === 0) return 0;

  // Calculate by summing (probability * points) for all outcomes
  // This is computationally expensive, so we'll estimate

  const total = totalOutcomes(diceCount);
  let totalScore = 0;

  // For each possible outcome, calculate the score
  function generate(current: number[], depth: number) {
    if (depth === diceCount) {
      // Calculate maximum possible score for this roll
      const { combos } = findBestCombination(current);
      const score = combos.reduce((sum, combo) => sum + combo.points, 0);
      totalScore += score;
      return;
    }

    for (let value = 1; value <= 6; value++) {
      generate([...current, value], depth + 1);
    }
  }

  if (diceCount <= 6) {
    generate([], 0);
    return totalScore / total;
  }

  return 0;
}

/**
 * Find the best scoring combination for a given roll
 */
function findBestCombination(dice: number[]): { combos: any[]; score: number } {
  // This is a simplified version - in the full game, players can choose which combos to take
  // For probability calculations, we want to know what's possible

  const combos = [];

  // Check for straights first (highest priority)
  const sorted = [...dice].sort((a, b) => a - b);
  if (dice.length === 6 && JSON.stringify(sorted) === JSON.stringify([1, 2, 3, 4, 5, 6])) {
    return { combos: [{ type: 'straight', points: 1500 }], score: 1500 };
  }

  // Check for small straight
  if (dice.includes(1) && dice.includes(2) && dice.includes(3) && dice.includes(4) && dice.includes(5)) {
    combos.push({ type: 'sequence', points: 500, description: 'Small Straight' });
  }

  // Check for large straight
  if (dice.includes(2) && dice.includes(3) && dice.includes(4) && dice.includes(5) && dice.includes(6)) {
    combos.push({ type: 'sequence', points: 750, description: 'Large Straight' });
  }

  // Count occurrences
  const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  for (const die of dice) {
    counts[die]++;
  }

  // Check for N of a kind
  for (let value = 1; value <= 6; value++) {
    const count = counts[value];
    const tripletScore = value === 1 ? 1000 : value * 100;

    if (count === 6) {
      combos.push({ type: 'six', points: tripletScore * 4, description: `Six ${value}s` });
    } else if (count === 5) {
      combos.push({ type: 'five', points: tripletScore * 3, description: `Five ${value}s` });
    } else if (count === 4) {
      combos.push({ type: 'four', points: tripletScore * 2, description: `Four ${value}s` });
    } else if (count === 3) {
      combos.push({ type: 'triplet', points: tripletScore, description: `Three ${value}s` });
    } else if (value === 1 && count > 0) {
      combos.push({ type: 'single', points: count * 100, description: `${count} x 1s` });
    } else if (value === 5 && count > 0) {
      combos.push({ type: 'single', points: count * 50, description: `${count} x 5s` });
    }
  }

  const score = combos.reduce((sum, combo) => sum + combo.points, 0);
  return { combos, score };
}

/**
 * Get probability breakdown for a given number of dice
 */
export function calculateProbabilities(diceCount: number): ProbabilityBreakdown[] {
  const breakdown: ProbabilityBreakdown[] = [];

  if (diceCount === 0) {
    return breakdown;
  }

  // Probability of busting
  const bustProb = probabilityOfBust(diceCount);
  breakdown.push({
    combination: 'Bust (no scoring dice)',
    probability: bustProb,
    percentage: `${(bustProb * 100).toFixed(1)}%`,
    expectedValue: 0,
  });

  // Probability of getting at least one 1 or 5
  const probOneOrFive = 1 - Math.pow(4 / 6, diceCount); // Complement of getting neither
  breakdown.push({
    combination: 'At least one 1 or 5',
    probability: probOneOrFive,
    percentage: `${(probOneOrFive * 100).toFixed(1)}%`,
    expectedValue: probOneOrFive * 75, // Rough estimate
  });

  // Probability of any triplet
  const probTriplet = probabilityAnyTriplet(diceCount);
  breakdown.push({
    combination: 'Three of a kind',
    probability: probTriplet,
    percentage: `${(probTriplet * 100).toFixed(1)}%`,
    expectedValue: probTriplet * 400, // Rough estimate
  });

  // Probability of straights
  if (diceCount >= 5) {
    const probSmallStraight = probabilitySmallStraight(diceCount);
    breakdown.push({
      combination: 'Small Straight (1-5)',
      probability: probSmallStraight,
      percentage: `${(probSmallStraight * 100).toFixed(2)}%`,
      expectedValue: probSmallStraight * 500,
    });

    const probLargeStraight = probabilityLargeStraight(diceCount);
    breakdown.push({
      combination: 'Large Straight (2-6)',
      probability: probLargeStraight,
      percentage: `${(probLargeStraight * 100).toFixed(2)}%`,
      expectedValue: probLargeStraight * 750,
    });
  }

  if (diceCount >= 6) {
    const probFullStraight = probabilityFullStraight(diceCount);
    breakdown.push({
      combination: 'Full Straight (1-6)',
      probability: probFullStraight,
      percentage: `${(probFullStraight * 100).toFixed(2)}%`,
      expectedValue: probFullStraight * 1500,
    });
  }

  // Expected value of the roll
  const ev = expectedValue(diceCount);
  breakdown.push({
    combination: 'Expected Value',
    probability: 1,
    percentage: 'Average',
    expectedValue: ev,
  });

  return breakdown;
}
