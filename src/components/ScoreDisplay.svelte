<script lang="ts">
  import { currentPlayer, otherPlayer } from '../stores/gameStore';
  import type { Player } from '../lib/types';

  let current: Player | null = null;
  let other: Player | null = null;
  let targetScore: number = 0;

  currentPlayer.subscribe((player) => {
    current = player;
  });

  otherPlayer.subscribe((player) => {
    other = player;
  });

  import { gameStore } from '../stores/gameStore';
  gameStore.subscribe((game) => {
    if (game) {
      targetScore = game.targetScore;
    }
  });

  function getProgressPercentage(score: number): number {
    return Math.min((score / targetScore) * 100, 100);
  }
</script>

<div class="score-display">
  <div class="player-card current-player">
    <div class="player-header">
      <h3 class="player-name">{current?.name || 'Player 1'}</h3>
      <span class="player-badge">Current Turn</span>
    </div>
    <div class="player-score">
      <span class="score">{current?.score || 0}</span>
      <span class="target"> / {targetScore}</span>
    </div>
    <div class="progress-bar">
      <div
        class="progress-fill current"
        style="width: {getProgressPercentage(current?.score || 0)}%"
      ></div>
    </div>
  </div>

  <div class="player-card other-player">
    <div class="player-header">
      <h3 class="player-name">{other?.name || 'Player 2'}</h3>
    </div>
    <div class="player-score">
      <span class="score">{other?.score || 0}</span>
      <span class="target"> / {targetScore}</span>
    </div>
    <div class="progress-bar">
      <div
        class="progress-fill other"
        style="width: {getProgressPercentage(other?.score || 0)}%"
      ></div>
    </div>
  </div>
</div>

<style>
  .score-display {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 1.5rem;
    background: linear-gradient(145deg, #1e293b, #0f172a);
    border-radius: 16px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  }

  .player-card {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding: 1.25rem;
    border-radius: 12px;
    transition: all 0.3s ease;
  }

  .player-card.current-player {
    background: linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(37, 99, 235, 0.1));
    border: 2px solid #3b82f6;
  }

  .player-card.other-player {
    background: linear-gradient(135deg, rgba(100, 116, 139, 0.1), rgba(71, 85, 105, 0.1));
    border: 2px solid #475569;
  }

  .player-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .player-name {
    margin: 0;
    font-size: 1.125rem;
    font-weight: 600;
    color: #e2e8f0;
  }

  .player-badge {
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    color: white;
    padding: 0.25rem 0.75rem;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .player-score {
    display: flex;
    align-items: baseline;
    gap: 0.25rem;
  }

  .score {
    font-size: 2rem;
    font-weight: 700;
    color: #10b981;
  }

  .target {
    font-size: 1rem;
    color: #94a3b8;
    font-weight: 500;
  }

  .progress-bar {
    width: 100%;
    height: 8px;
    background: #334155;
    border-radius: 4px;
    overflow: hidden;
  }

  .progress-fill {
    height: 100%;
    border-radius: 4px;
    transition: width 0.5s ease;
  }

  .progress-fill.current {
    background: linear-gradient(90deg, #3b82f6, #2563eb);
  }

  .progress-fill.other {
    background: linear-gradient(90deg, #64748b, #475569);
  }
</style>
