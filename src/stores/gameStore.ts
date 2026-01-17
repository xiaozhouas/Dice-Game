import { writable, derived } from 'svelte/store';
import type { GameState } from '../lib/types';
import {
  createInitialState,
  handleRoll,
  handleBank,
  handleContinue,
  handleScoreSelected,
  startNewGame,
  toggleDieSelection,
  validateCurrentSelection,
} from '../lib/gameLogic';
import { calculateProbabilities } from '../lib/probability';

function createGameStore() {
  const { subscribe, set, update } = writable<GameState | null>(null);

  return {
    subscribe,
    set,

    /**
     * Initialize a new game session
     */
    init: (hostName: string, challengerName: string, targetScore: number) => {
      const initialState = createInitialState(hostName, challengerName, targetScore);
      set(initialState);
    },

    /**
     * Roll the dice
     */
    roll: () => {
      update((game) => {
        if (!game || game.turnPhase !== 'roll') return game;
        return handleRoll(game);
      });
    },

    /**
     * Toggle die selection
     */
    toggleDie: (dieId: number) => {
      update((game) => {
        if (!game) return game;
        return {
          ...game,
          dice: toggleDieSelection(game.dice, dieId),
        };
      });
    },

    /**
     * Score the selected dice
     */
    scoreSelected: () => {
      update((game) => {
        if (!game || game.turnPhase !== 'select') return game;
        return handleScoreSelected(game);
      });
    },

    /**
     * Bank points and end turn
     */
    bank: () => {
      update((game) => {
        if (!game || game.turnPhase !== 'continue') return game;
        return handleBank(game);
      });
    },

    /**
     * Continue rolling with remaining dice
     */
    continue: () => {
      update((game) => {
        if (!game || game.turnPhase !== 'continue') return game;
        return handleContinue(game);
      });
    },

    /**
     * Confirm bust and switch turns
     */
    confirmBust: () => {
      update((game) => {
        if (!game || game.turnPhase !== 'bust') return game;
        // Switch to other player's turn
        const nextPlayer = game.currentPlayer === 'host' ? 'challenger' : 'host';
        return {
          ...game,
          currentPlayer: nextPlayer,
          dice: createInitialState(nextPlayer === 'host' ? game.hostPlayer.name : game.challengerPlayer.name, nextPlayer === 'host' ? game.challengerPlayer.name : game.hostPlayer.name, game.targetScore).dice,
          turnScore: 0,
          turnPhase: 'roll',
          message: `${nextPlayer === 'host' ? game.hostPlayer.name : game.challengerPlayer.name}'s turn`,
          bustMessage: undefined,
        };
      });
    },

    /**
     * Start a new game
     */
    newGame: () => {
      update((game) => {
        if (!game) return game;
        return startNewGame(game);
      });
    },

    /**
     * Check if current selection is valid
     */
    isSelectionValid: (game: GameState | null) => {
      if (!game) return false;
      return validateCurrentSelection(game);
    },
  };
}

export const gameStore = createGameStore();

// Derived store for probability calculations
export const probabilities = derived(gameStore, ($game) => {
  if (!$game) return [];

  const unlockedDice = $game.dice.filter((d) => !d.locked);
  const diceCount = unlockedDice.length > 0 ? unlockedDice.length : 6;

  return calculateProbabilities(diceCount);
});

// Derived store for current player
export const currentPlayer = derived(gameStore, ($game) => {
  if (!$game) return null;
  return $game.currentPlayer === 'host' ? $game.hostPlayer : $game.challengerPlayer;
});

// Derived store for other player
export const otherPlayer = derived(gameStore, ($game) => {
  if (!$game) return null;
  return $game.currentPlayer === 'host' ? $game.challengerPlayer : $game.hostPlayer;
});
