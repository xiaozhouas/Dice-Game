// Player types
export type PlayerType = 'host' | 'challenger';

export interface Player {
  id: PlayerType;
  name: string;
  score: number;
  wins: number;
  losses: number;
}

export interface Die {
  id: number;
  value: number; // 1-6
  selected: boolean;
  locked: boolean; // Already scored, can't be unselected
}

export interface ScoringCombo {
  type: 'single' | 'triplet' | 'four' | 'five' | 'six' | 'sequence' | 'straight';
  dice: number[]; // Indices of dice in the combo
  points: number;
  description: string;
}

export interface ValidationResult {
  valid: boolean;
  combos: ScoringCombo[];
  totalPoints: number;
  error?: string;
}

export type TurnPhase =
  | 'setup' // Game setup screen
  | 'roll' // Waiting for player to roll
  | 'select' // Player needs to select dice
  | 'continue' // Player can continue or bank
  | 'bust' // Player busted, turn over
  | 'win' // Game over, someone won
  | 'banked'; // Points banked successfully

export interface SessionStats {
  gamesPlayed: number;
  hostWins: number;
  challengerWins: number;
}

export interface ProbabilityBreakdown {
  combination: string;
  probability: number; // 0-1
  percentage: string;
  expectedValue: number;
}

export interface GameState {
  // Players
  hostPlayer: Player;
  challengerPlayer: Player;
  currentPlayer: PlayerType;

  // Current turn
  dice: Die[];
  selectedDice: number[];
  remainingDice: number;
  turnScore: number;
  turnPhase: TurnPhase;
  lastRollScore: number; // Points from the most recent roll

  // Game settings
  targetScore: number;

  // Session stats
  sessionStats: SessionStats;

  // Messages
  message: string;
  bustMessage?: string;
}
