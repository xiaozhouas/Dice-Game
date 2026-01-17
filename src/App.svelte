<script lang="ts">
  import { gameStore } from './stores/gameStore';
  import GameSetup from './components/GameSetup.svelte';
  import DiceBoard from './components/DiceBoard.svelte';
  import GameControls from './components/GameControls.svelte';
  import ScoreDisplay from './components/ScoreDisplay.svelte';
  import ProbabilityPanel from './components/ProbabilityPanel.svelte';
  import SessionStats from './components/SessionStats.svelte';

  let gamePhase = 'setup';
  let turnPhase = '';
  let bustMessage = '';
  let winner = '';

  gameStore.subscribe((game) => {
    if (game) {
      gamePhase = game.turnPhase === 'setup' ? 'setup' : 'playing';
      turnPhase = game.turnPhase;
      bustMessage = game.bustMessage || '';

      if (game.turnPhase === 'win') {
        winner = game.currentPlayer === 'host' ? game.hostPlayer.name : game.challengerPlayer.name;
      }
    } else {
      gamePhase = 'setup';
    }
  });

  function handleNewGame() {
    gameStore.newGame();
  }
</script>

<main>
  {#if gamePhase === 'setup'}
    <GameSetup />
  {:else}
    <div class="game-container">
      <header class="game-header">
        <h1>🎲 Dice Game</h1>
        <button class="btn-new-game" on:click={handleNewGame}>
          New Game
        </button>
      </header>

      {#if turnPhase === 'win'}
        <div class="win-screen">
          <div class="win-content">
            <h2 class="win-title">🏆 {winner} Wins!</h2>
            <p class="win-message">Congratulations on reaching the target score!</p>
            <button class="btn-play-again" on:click={handleNewGame}>
              Play Again
            </button>
          </div>
        </div>
      {:else}
        <div class="game-layout">
          <div class="main-section">
            <ScoreDisplay />
            <DiceBoard />

            {#if bustMessage}
              <div class="bust-message">
                <p class="bust-text">{bustMessage}</p>
              </div>
            {/if}

            <GameControls />
          </div>

          <aside class="sidebar">
            <ProbabilityPanel />
            <SessionStats />
          </aside>
        </div>
      {/if}
    </div>
  {/if}
</main>

<style>
  :global(body) {
    margin: 0;
    min-height: 100vh;
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
    color: #e2e8f0;
    font-family: system-ui, -apple-system, sans-serif;
  }

  main {
    min-height: 100vh;
  }

  .game-container {
    min-height: 100vh;
    padding: 2rem;
  }

  .game-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
    padding: 1.5rem 2rem;
    background: linear-gradient(145deg, #1e293b, #0f172a);
    border-radius: 16px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  }

  .game-header h1 {
    margin: 0;
    font-size: 2rem;
    font-weight: 800;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .btn-new-game {
    padding: 0.75rem 1.5rem;
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 0.875rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
  }

  .btn-new-game:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(59, 130, 246, 0.5);
  }

  .win-screen {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 50vh;
  }

  .win-content {
    text-align: center;
    padding: 3rem;
    background: linear-gradient(145deg, #1e293b, #0f172a);
    border-radius: 24px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
    border: 2px solid #fbbf24;
  }

  .win-title {
    margin: 0 0 1rem 0;
    font-size: 3rem;
    font-weight: 800;
    background: linear-gradient(135deg, #fbbf24, #f59e0b);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .win-message {
    margin: 0 0 2rem 0;
    font-size: 1.25rem;
    color: #94a3b8;
  }

  .btn-play-again {
    padding: 1rem 2.5rem;
    background: linear-gradient(135deg, #10b981, #059669);
    color: white;
    border: none;
    border-radius: 12px;
    font-size: 1.125rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4);
  }

  .btn-play-again:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(16, 185, 129, 0.5);
  }

  .game-layout {
    display: grid;
    grid-template-columns: 1fr 350px;
    gap: 2rem;
    align-items: start;
  }

  .main-section {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .sidebar {
    position: sticky;
    top: 2rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .bust-message {
    padding: 1rem;
    background: linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(220, 38, 38, 0.1));
    border: 2px solid #ef4444;
    border-radius: 12px;
    animation: shake 0.5s ease-in-out;
  }

  .bust-text {
    margin: 0;
    font-size: 1.125rem;
    font-weight: 600;
    color: #fca5a5;
    text-align: center;
  }

  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-10px); }
    75% { transform: translateX(10px); }
  }

  @media (max-width: 1024px) {
    .game-layout {
      grid-template-columns: 1fr;
    }

    .sidebar {
      position: static;
    }
  }

  @media (max-width: 640px) {
    .game-container {
      padding: 1rem;
    }

    .game-header {
      flex-direction: column;
      gap: 1rem;
      text-align: center;
    }

    .game-header h1 {
      font-size: 1.5rem;
    }
  }
</style>
