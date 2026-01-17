import type {
  Die,
  GameState,
  Player,
  PlayerType,
  SessionStats,
  TurnPhase,
} from './types';
import { isBust, findScoringCombinations, calculateScore } from './scoring';

/**
 * Create initial game state
 */
export function createInitialState(hostName: string, challengerName: string, targetScore: number): GameState {
  const hostPlayer: Player = {
    id: 'host',
    name: hostName || 'Host',
    score: 0,
    wins: 0,
    losses: 0,
  };

  const challengerPlayer: Player = {
    id: 'challenger',
    name: challengerName || 'Challenger',
    score: 0,
    wins: 0,
    losses: 0,
  };

  const sessionStats: SessionStats = {
    gamesPlayed: 0,
    hostWins: 0,
    challengerWins: 0,
  };

  return {
    hostPlayer,
    challengerPlayer,
    currentPlayer: 'challenger', // Challenger goes first
    dice: createInitialDice(),
    selectedDice: [],
    remainingDice: 6,
    turnScore: 0,
    turnPhase: 'roll', // Start with roll phase, not setup
    lastRollScore: 0,
    targetScore,
    sessionStats,
    message: `${challengerName || 'Challenger'}'s turn - Roll the dice!`,
  };
}

/**
 * Create initial dice array
 */
export function createInitialDice(): Die[] {
  return Array.from({ length: 6 }, (_, i) => ({
    id: i,
    value: 1,
    selected: false,
    locked: false,
  }));
}

/**
 * Roll specified number of dice and return new values
 */
export function rollDice(count: number): number[] {
  return Array.from({ length: count }, () => Math.floor(Math.random() * 6) + 1);
}

/**
 * Update dice with new rolled values
 */
export function updateDiceWithRoll(dice: Die[], count: number): Die[] {
  const newValues = rollDice(count);
  const updatedDice = [...dice];

  let valueIndex = 0;
  for (let i = 0; i < updatedDice.length; i++) {
    // Only update dice that are not locked
    if (!updatedDice[i].locked && valueIndex < count) {
      updatedDice[i] = {
        ...updatedDice[i],
        value: newValues[valueIndex],
        selected: false,
      };
      valueIndex++;
    }
  }

  return updatedDice;
}

/**
 * Toggle die selection
 */
export function toggleDieSelection(dice: Die[], dieId: number): Die[] {
  return dice.map((die) => {
    if (die.id === dieId && !die.locked) {
      return { ...die, selected: !die.selected };
    }
    return die;
  });
}

/**
 * Lock selected dice (they've been scored)
 */
export function lockSelectedDice(dice: Die[]): Die[] {
  return dice.map((die) => {
    if (die.selected) {
      return { ...die, locked: true, selected: false };
    }
    return die;
  });
}

/**
 * Calculate score for selected dice
 */
export function calculateSelectedScore(dice: Die[]): { score: number; valid: boolean } {
  const selectedDice = dice.filter((d) => d.selected);
  const selectedValues = selectedDice.map((d) => d.value);

  if (selectedValues.length === 0) {
    return { score: 0, valid: false };
  }

  const combos = findScoringCombinations(selectedValues);

  if (combos.length === 0) {
    return { score: 0, valid: false };
  }

  // Calculate the actual score based on optimal scoring
  const score = calculateScore(selectedValues);
  return { score, valid: true };
}

/**
 * Check if current player has won
 */
export function checkWinCondition(game: GameState): PlayerType | null {
  const player = game.currentPlayer === 'host' ? game.hostPlayer : game.challengerPlayer;

  if (player.score >= game.targetScore) {
    return game.currentPlayer;
  }

  return null;
}

/**
 * Switch to the other player's turn
 */
export function switchTurn(game: GameState): GameState {
  const nextPlayer: PlayerType = game.currentPlayer === 'host' ? 'challenger' : 'host';

  return {
    ...game,
    currentPlayer: nextPlayer,
    dice: createInitialDice(),
    selectedDice: [],
    remainingDice: 6,
    turnScore: 0,
    turnPhase: 'roll',
    lastRollScore: 0,
    message: `${nextPlayer === 'host' ? game.hostPlayer.name : game.challengerPlayer.name}'s turn - Roll the dice!`,
    bustMessage: undefined,
  };
}

/**
 * Handle player rolling the dice
 */
export function handleRoll(game: GameState): GameState {
  const unlockedDice = game.dice.filter((d) => !d.locked);
  const diceCount = unlockedDice.length > 0 ? unlockedDice.length : 6;

  // Roll the dice
  const updatedDice = updateDiceWithRoll(game.dice, diceCount);
  const rolledValues = updatedDice.filter((d) => !d.locked).map((d) => d.value);

  // Check for bust
  const busted = isBust(rolledValues);

  if (busted) {
    // Player busted, turn ends
    return {
      ...game,
      dice: updatedDice,
      turnPhase: 'bust',
      message: 'BUST! You rolled no scoring combinations.',
      bustMessage: `${game.currentPlayer === 'host' ? game.hostPlayer.name : game.challengerPlayer.name} busted and lost ${game.turnScore} points!`,
    };
  }

  // Find available scoring combinations
  const availableCombos = findScoringCombinations(rolledValues);

  return {
    ...game,
    dice: updatedDice,
    turnPhase: 'select',
    message: `Select dice to score or roll again.`,
  };
}

/**
 * Handle player banking their points
 */
export function handleBank(game: GameState): GameState {
  const player = game.currentPlayer === 'host' ? game.hostPlayer : game.challengerPlayer;
  const newScore = player.score + game.turnScore;

  // Update player score
  if (game.currentPlayer === 'host') {
    game.hostPlayer = { ...game.hostPlayer, score: newScore };
  } else {
    game.challengerPlayer = { ...game.challengerPlayer, score: newScore };
  }

  // Check for win
  const winner = checkWinCondition({ ...game, [game.currentPlayer === 'host' ? 'hostPlayer' : 'challengerPlayer']: { ...player, score: newScore } });

  if (winner) {
    return handleWin(game, winner);
  }

  // Switch turns
  return switchTurn({
    ...game,
    turnPhase: 'banked',
    message: `${player.name} banked ${game.turnScore} points!`,
  });
}

/**
 * Handle player continuing with remaining dice
 */
export function handleContinue(game: GameState): GameState {
  const lockedCount = game.dice.filter((d) => d.locked).length;

  // If all dice were scored, player gets "hot dice" - rolls all 6 again
  if (lockedCount === 6) {
    return {
      ...game,
      dice: createInitialDice(),
      selectedDice: [],
      remainingDice: 6,
      turnPhase: 'roll',
      message: 'Hot Dice! All dice scored - roll all 6 again!',
    };
  }

  return {
    ...game,
    turnPhase: 'roll',
    message: `Rolling ${6 - lockedCount} dice...`,
  };
}

/**
 * Handle scoring selected dice
 */
export function handleScoreSelected(game: GameState): GameState {
  const { score, valid } = calculateSelectedScore(game.dice);

  if (!valid) {
    return {
      ...game,
      message: 'Invalid selection! Please select valid scoring dice.',
    };
  }

  // Lock the selected dice
  const lockedDice = lockSelectedDice(game.dice);
  const lockedCount = lockedDice.filter((d) => d.locked).length;

  // If all dice locked, player gets hot dice
  const hotDice = lockedCount === 6;

  return {
    ...game,
    dice: lockedDice,
    turnScore: game.turnScore + score,
    lastRollScore: score,
    selectedDice: [],
    remainingDice: hotDice ? 6 : 6 - lockedCount,
    turnPhase: 'continue',
    message: hotDice
      ? `Hot Dice! You scored ${score} points with all dice! Roll again!`
      : `You scored ${score} points. Bank or continue?`,
  };
}

/**
 * Handle game win
 */
export function handleWin(game: GameState, winner: PlayerType): GameState {
  const winnerName = winner === 'host' ? game.hostPlayer.name : game.challengerPlayer.name;

  // Update session stats
  const updatedSessionStats = {
    ...game.sessionStats,
    gamesPlayed: game.sessionStats.gamesPlayed + 1,
    hostWins: winner === 'host' ? game.sessionStats.hostWins + 1 : game.sessionStats.hostWins,
    challengerWins:
      winner === 'challenger' ? game.sessionStats.challengerWins + 1 : game.sessionStats.challengerWins,
  };

  return {
    ...game,
    turnPhase: 'win',
    message: `${winnerName} wins the game!`,
    sessionStats: updatedSessionStats,
  };
}

/**
 * Start a new game (keeping session stats)
 */
export function startNewGame(game: GameState): GameState {
  return {
    ...createInitialState(game.hostPlayer.name, game.challengerPlayer.name, game.targetScore),
    sessionStats: game.sessionStats,
    turnPhase: 'roll',
  };
}

/**
 * Validate if current selection is valid
 */
export function validateCurrentSelection(game: GameState): boolean {
  const selectedDice = game.dice.filter((d) => d.selected);
  const selectedValues = selectedDice.map((d) => d.value);

  if (selectedValues.length === 0) return false;

  const combos = findScoringCombinations(selectedValues);
  return combos.length > 0;
}
