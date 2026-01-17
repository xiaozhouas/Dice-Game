import type { ScoringCombo, ValidationResult } from './types';

// Scoring rules
const SCORING_RULES = {
  // Singles
  SINGLE_1: 100,
  SINGLE_5: 50,

  // Triplets (three of a kind)
  TRIPLETS: {
    1: 1000,
    2: 200,
    3: 300,
    4: 400,
    5: 500,
    6: 600,
  },

  // Four of a kind (2x triplet)
  FOUR_OF_A_KIND_MULTIPLIER: 2,

  // Five of a kind (3x triplet)
  FIVE_OF_A_KIND_MULTIPLIER: 3,

  // Six of a kind (4x triplet)
  SIX_OF_A_KIND_MULTIPLIER: 4,

  // Sequences
  SMALL_STRAIGHT: [1, 2, 3, 4, 5],
  LARGE_STRAIGHT: [2, 3, 4, 5, 6],
  SMALL_STRAIGHT_POINTS: 500,
  LARGE_STRAIGHT_POINTS: 750,

  // Full straight (all six dice, 1-6)
  FULL_STRAIGHT: [1, 2, 3, 4, 5, 6],
  FULL_STRAIGHT_POINTS: 1500,
};

/**
 * Count occurrences of each die value
 */
function countDice(dice: number[]): Record<number, number> {
  const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  for (const die of dice) {
    counts[die]++;
  }
  return counts;
}

/**
 * Find all possible scoring combinations in a set of dice
 * Returns a list of all valid combos (player can choose which to take)
 */
export function findScoringCombinations(dice: number[]): ScoringCombo[] {
  const combos: ScoringCombo[] = [];
  const counts = countDice(dice);
  const sortedDice = [...dice].sort((a, b) => a - b);

  // Check for full straight (1-2-3-4-5-6)
  if (dice.length === 6 && JSON.stringify(sortedDice) === JSON.stringify(SCORING_RULES.FULL_STRAIGHT)) {
    combos.push({
      type: 'straight',
      dice: [0, 1, 2, 3, 4, 5],
      points: SCORING_RULES.FULL_STRAIGHT_POINTS,
      description: 'Full Straight (1-6)',
    });
    return combos; // Full straight uses all dice, no other combos
  }

  // Check for small straight (1-2-3-4-5)
  const hasSmallStraight = SCORING_RULES.SMALL_STRAIGHT.every(val => dice.includes(val));
  if (hasSmallStraight) {
    const indices = SCORING_RULES.SMALL_STRAIGHT.map(val => dice.indexOf(val)).sort((a, b) => a - b);
    combos.push({
      type: 'sequence',
      dice: indices,
      points: SCORING_RULES.SMALL_STRAIGHT_POINTS,
      description: 'Small Straight (1-5)',
    });
  }

  // Check for large straight (2-3-4-5-6)
  const hasLargeStraight = SCORING_RULES.LARGE_STRAIGHT.every(val => dice.includes(val));
  if (hasLargeStraight) {
    const indices = SCORING_RULES.LARGE_STRAIGHT.map(val => dice.indexOf(val)).sort((a, b) => a - b);
    combos.push({
      type: 'sequence',
      dice: indices,
      points: SCORING_RULES.LARGE_STRAIGHT_POINTS,
      description: 'Large Straight (2-6)',
    });
  }

  // Check for N of a kind (3, 4, 5, or 6 of a kind)
  for (let value = 1; value <= 6; value++) {
    const count = counts[value];

    if (count === 6) {
      // Six of a kind
      const indices = dice.map((d, i) => d === value ? i : -1).filter(i => i !== -1);
      combos.push({
        type: 'six',
        dice: indices,
        points: SCORING_RULES.TRIPLETS[value] * SCORING_RULES.SIX_OF_A_KIND_MULTIPLIER,
        description: `Six ${value}s`,
      });
    } else if (count === 5) {
      // Five of a kind
      const indices = dice.map((d, i) => d === value ? i : -1).filter(i => i !== -1);
      combos.push({
        type: 'five',
        dice: indices,
        points: SCORING_RULES.TRIPLETS[value] * SCORING_RULES.FIVE_OF_A_KIND_MULTIPLIER,
        description: `Five ${value}s`,
      });
    } else if (count === 4) {
      // Four of a kind
      const indices = dice.map((d, i) => d === value ? i : -1).filter(i => i !== -1);
      combos.push({
        type: 'four',
        dice: indices,
        points: SCORING_RULES.TRIPLETS[value] * SCORING_RULES.FOUR_OF_A_KIND_MULTIPLIER,
        description: `Four ${value}s`,
      });
    } else if (count === 3) {
      // Triplets
      const indices = dice.map((d, i) => d === value ? i : -1).filter(i => i !== -1);
      combos.push({
        type: 'triplet',
        dice: indices,
        points: SCORING_RULES.TRIPLETS[value],
        description: `Three ${value}s`,
      });
    }
  }

  // Check for singles (1s and 5s)
  // Only add singles if not already part of a triplet/4/5/6 of a kind
  for (const value of [1, 5]) {
    const count = counts[value];
    const points = value === 1 ? SCORING_RULES.SINGLE_1 : SCORING_RULES.SINGLE_5;

    // Add singles for each occurrence (up to 2, since 3+ would be a triplet)
    for (let i = 0; i < Math.min(count, 2); i++) {
      const remainingDice = [...dice];
      const indices: number[] = [];

      // Find i occurrences of this value
      let found = 0;
      for (let j = 0; j < remainingDice.length && found < i + 1; j++) {
        if (remainingDice[j] === value) {
          indices.push(j);
          found++;
        }
      }

      if (indices.length > 0) {
        combos.push({
          type: 'single',
          dice: indices,
          points: points * (i + 1),
          description: `${i + 1} x ${value}${i + 1 > 1 ? 's' : ''}`,
        });
      }
    }
  }

  return combos;
}

/**
 * Validate selected dice and calculate score
 */
export function validateSelection(dice: number[], selectedIndices: number[]): ValidationResult {
  if (selectedIndices.length === 0) {
    return {
      valid: false,
      combos: [],
      totalPoints: 0,
      error: 'No dice selected',
    };
  }

  // Get the selected dice values
  const selectedDice = selectedIndices.map(i => dice[i]);

  // Find all possible scoring combinations in the selected dice
  const combos = findScoringCombinations(selectedDice);

  if (combos.length === 0) {
    return {
      valid: false,
      combos: [],
      totalPoints: 0,
      error: 'Selected dice do not form a valid scoring combination',
    };
  }

  // Calculate actual score based on optimal scoring (not sum of all possible combos)
  const totalPoints = calculateScore(selectedDice);

  return {
    valid: true,
    combos,
    totalPoints,
  };
}

/**
 * Calculate score for a given set of dice
 * Returns the actual score based on optimal scoring
 */
export function calculateScore(dice: number[]): number {
  if (dice.length === 0) return 0;

  const counts = countDice(dice);
  let totalScore = 0;

  // Check for full straight (1-2-3-4-5-6)
  if (dice.length === 6) {
    const sortedDice = [...dice].sort((a, b) => a - b);
    if (JSON.stringify(sortedDice) === JSON.stringify([1, 2, 3, 4, 5, 6])) {
      return SCORING_RULES.FULL_STRAIGHT_POINTS;
    }
  }

  // Score N of a kind (prioritize higher combinations)
  for (let value = 1; value <= 6; value++) {
    const count = counts[value];

    if (count >= 3) {
      // Score as triplet (or better)
      let multiplier = 1;
      if (count === 6) {
        multiplier = SCORING_RULES.SIX_OF_A_KIND_MULTIPLIER;
      } else if (count === 5) {
        multiplier = SCORING_RULES.FIVE_OF_A_KIND_MULTIPLIER;
      } else if (count === 4) {
        multiplier = SCORING_RULES.FOUR_OF_A_KIND_MULTIPLIER;
      }

      totalScore += SCORING_RULES.TRIPLETS[value] * multiplier;
      counts[value] = 0; // Mark as scored
    }
  }

  // Score remaining singles (1s and 5s)
  totalScore += counts[1] * SCORING_RULES.SINGLE_1;
  totalScore += counts[5] * SCORING_RULES.SINGLE_5;

  // Check for straights (only if no other scoring)
  if (totalScore === 0) {
    const hasSmallStraight = SCORING_RULES.SMALL_STRAIGHT.every(val => dice.includes(val));
    const hasLargeStraight = SCORING_RULES.LARGE_STRAIGHT.every(val => dice.includes(val));

    if (hasSmallStraight && hasLargeStraight && dice.length === 6) {
      // Already handled as full straight above
    } else if (hasSmallStraight && dice.length >= 5) {
      totalScore = SCORING_RULES.SMALL_STRAIGHT_POINTS;
    } else if (hasLargeStraight && dice.length >= 5) {
      totalScore = SCORING_RULES.LARGE_STRAIGHT_POINTS;
    }
  }

  return totalScore;
}

/**
 * Check if a roll results in a bust (no scoring combinations)
 */
export function isBust(dice: number[]): boolean {
  return findScoringCombinations(dice).length === 0;
}

/**
 * Get a description of all scoring combinations
 */
export function getScoringRulesDescription(): string {
  return `
Scoring Combinations:

Singles:
• 1 = 100 points
• 5 = 50 points

Triplets (3 of a kind):
• Three 1s = 1,000 points
• Three 2s = 200 points
• Three 3s = 300 points
• Three 4s = 400 points
• Three 5s = 500 points
• Three 6s = 600 points

4, 5, 6 of a Kind:
• Four of a kind = 2x triplet score
• Five of a kind = 3x triplet score
• Six of a kind = 4x triplet score

Straights:
• 1-2-3-4-5 (Small Straight) = 500 points
• 2-3-4-5-6 (Large Straight) = 750 points
• 1-2-3-4-5-6 (Full Straight) = 1,500 points

Bust:
• If you roll and get no scoring combinations, you bust and lose all points for that turn!
  `;
}
