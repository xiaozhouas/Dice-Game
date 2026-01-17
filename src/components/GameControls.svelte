<script lang="ts">
  import { gameStore } from '../stores/gameStore';

  let turnPhase: string = '';
  let turnScore: number = 0;
  let message: string = '';
  let canScore = false;

  gameStore.subscribe((game) => {
    if (game) {
      turnPhase = game.turnPhase;
      turnScore = game.turnScore;
      message = game.message;
      canScore = gameStore.isSelectionValid(game);
    }
  });

  function handleRoll() {
    gameStore.roll();
  }

  function handleScore() {
    gameStore.scoreSelected();
  }

  function handleBank() {
    gameStore.bank();
  }

  function handleContinue() {
    gameStore.continue();
  }

  function handleBustConfirm() {
    gameStore.confirmBust();
  }
</script>

<div class="game-controls">
  <div class="message-box">
    <p class="message">{message}</p>
  </div>

  <div class="turn-score">
    <span class="score-label">Turn Score:</span>
    <span class="score-value">{turnScore}</span>
  </div>

  <div class="buttons">
    {#if turnPhase === 'roll'}
      <button class="btn btn-primary" on:click={handleRoll}>
        Roll Dice
      </button>
    {:else if turnPhase === 'select'}
      <button
        class="btn btn-success"
        disabled={!canScore}
        on:click={handleScore}
      >
        Score Selected
      </button>
    {:else if turnPhase === 'continue'}
      <div class="button-group">
        <button class="btn btn-warning" on:click={handleContinue}>
          Continue Rolling
        </button>
        <button class="btn btn-success" on:click={handleBank}>
          Bank {turnScore} Points
        </button>
      </div>
    {:else if turnPhase === 'bust'}
      <button class="btn btn-danger" on:click={handleBustConfirm}>
        Continue
      </button>
    {/if}
  </div>
</div>

<style>
  .game-controls {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 1.5rem;
    background: linear-gradient(145deg, #1e293b, #0f172a);
    border-radius: 16px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  }

  .message-box {
    background: rgba(59, 130, 246, 0.1);
    border: 1px solid rgba(59, 130, 246, 0.3);
    border-radius: 8px;
    padding: 1rem;
    min-height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .message {
    color: #e2e8f0;
    font-size: 1rem;
    font-weight: 500;
    text-align: center;
    margin: 0;
  }

  .turn-score {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    background: rgba(16, 185, 129, 0.1);
    border: 1px solid rgba(16, 185, 129, 0.3);
    border-radius: 8px;
  }

  .score-label {
    color: #94a3b8;
    font-size: 0.875rem;
    font-weight: 500;
  }

  .score-value {
    color: #10b981;
    font-size: 1.5rem;
    font-weight: 700;
  }

  .buttons {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .button-group {
    display: flex;
    gap: 0.75rem;
  }

  .button-group button {
    flex: 1;
  }

  .btn {
    padding: 0.875rem 1.5rem;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    border: none;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }

  .btn:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
  }

  .btn:active:not(:disabled) {
    transform: translateY(0);
  }

  .btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .btn-primary {
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    color: white;
  }

  .btn-success {
    background: linear-gradient(135deg, #10b981, #059669);
    color: white;
  }

  .btn-warning {
    background: linear-gradient(135deg, #f59e0b, #d97706);
    color: white;
  }

  .btn-danger {
    background: linear-gradient(135deg, #ef4444, #dc2626);
    color: white;
  }

  @media (max-width: 640px) {
    .button-group {
      flex-direction: column;
    }
  }
</style>
