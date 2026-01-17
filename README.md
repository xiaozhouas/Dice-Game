# Dice Game

A two-player dice game inspired by the dice mechanics from *Kingdom Come: Deliverance II*, based on the classic Farkle dice game. Built with Svelte 5, TypeScript, and Tailwind CSS.

## Features

- **Two-Player Gameplay**: Compete against a friend on the same device
- **Interactive Dice Board**: Click to select dice, with visual feedback for scoring combinations
- **Real-time Probability Analysis**: See the odds of busting and potential scoring combinations
- **Session Statistics**: Track wins and losses across multiple games
- **Hot Dice Mechanics**: Score all 6 dice and roll again for bonus points
- **Responsive Design**: Works on desktop and mobile devices

## Game Rules

### Objective
Be the first player to reach the **target score** (default: 2000 points).

### Gameplay
1. **Roll**: Roll all 6 dice to start your turn
2. **Select**: Click on dice to select scoring combinations
3. **Score**: Lock in your points and decide whether to:
   - **Bank**: Add points to your total score and end your turn
   - **Continue**: Roll remaining dice to accumulate more points
4. **Bust**: If you roll and get no scoring combinations, you lose all points for that turn!

### Scoring Combinations

| Combination | Points |
|-------------|--------|
| **Single 1** | 100 |
| **Single 5** | 50 |
| **Three 1s** | 1,000 |
| **Three 2s** | 200 |
| **Three 3s** | 300 |
| **Three 4s** | 400 |
| **Three 5s** | 500 |
| **Three 6s** | 600 |
| **Four of a Kind** | 2x triplet score |
| **Five of a Kind** | 3x triplet score |
| **Six of a Kind** | 4x triplet score |
| **Small Straight (1-5)** | 500 |
| **Large Straight (2-6)** | 750 |
| **Full Straight (1-6)** | 1,500 |

### Hot Dice
If you successfully score all 6 dice in a single turn, you get "Hot Dice" and can roll all 6 dice again to continue accumulating points!

## Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd gamble
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Development

### Type Checking

```bash
npm run check
```

### Tech Stack

- **Svelte 5**: Reactive UI framework
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast development server and build tool
- **Tailwind CSS**: Utility-first CSS framework
- **Svelte Stores**: State management

## Project Structure

```
src/
├── components/          # Svelte components
│   ├── Dice.svelte
│   ├── DiceBoard.svelte
│   ├── GameControls.svelte
│   ├── GameSetup.svelte
│   ├── ProbabilityPanel.svelte
│   ├── ScoreDisplay.svelte
│   └── SessionStats.svelte
├── lib/                # Core game logic
│   ├── gameLogic.ts    # Game state management
│   ├── probability.ts  # Probability calculations
│   ├── scoring.ts      # Scoring rules and validation
│   └── types.ts        # TypeScript type definitions
├── stores/
│   └── gameStore.ts    # Global game state store
├── App.svelte          # Root component
└── main.ts             # Entry point
```

## Game Mechanics

The probability panel shows real-time statistics for the remaining dice:

- **Bust Probability**: Chance of rolling no scoring combinations
- **Expected Value**: Average points from an optimal roll
- **Combination Probabilities**: Odds of specific scoring combinations

Use these statistics to make informed decisions about when to bank points versus continuing to roll!

## License

MIT

## Credits

Inspired by the dice game mechanics from *Kingdom Come: Deliverance II* by Warhorse Studios.
