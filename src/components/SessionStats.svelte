<script lang="ts">
  import { gameStore } from '../stores/gameStore';

  let gamesPlayed = 0;
  let hostWins = 0;
  let challengerWins = 0;
  let hostName = 'Host';
  let challengerName = 'Challenger';

  gameStore.subscribe((game) => {
    if (game) {
      gamesPlayed = game.sessionStats.gamesPlayed;
      hostWins = game.sessionStats.hostWins;
      challengerWins = game.sessionStats.challengerWins;
      hostName = game.hostPlayer.name;
      challengerName = game.challengerPlayer.name;
    }
  });

  function getHostWinPercentage(): number {
    if (gamesPlayed === 0) return 0;
    return Math.round((hostWins / gamesPlayed) * 100);
  }

  function getChallengerWinPercentage(): number {
    if (gamesPlayed === 0) return 0;
    return Math.round((challengerWins / gamesPlayed) * 100);
  }
</script>

<div class="session-stats">
  <h2 class="stats-title">Session Stats</h2>

  <div class="stats-overview">
    <div class="stat-item">
      <span class="stat-label">Games Played</span>
      <span class="stat-value">{gamesPlayed}</span>
    </div>
  </div>

  <div class="player-stats">
    <div class="player-stat">
      <h3 class="player-name">{hostName}</h3>
      <div class="stat-row">
        <span class="stat-row-label">Wins</span>
        <span class="stat-row-value">{hostWins}</span>
      </div>
      <div class="stat-row">
        <span class="stat-row-label">Win Rate</span>
        <span class="stat-row-value">{getHostWinPercentage()}%</span>
      </div>
    </div>

    <div class="player-stat">
      <h3 class="player-name">{challengerName}</h3>
      <div class="stat-row">
        <span class="stat-row-label">Wins</span>
        <span class="stat-row-value">{challengerWins}</span>
      </div>
      <div class="stat-row">
        <span class="stat-row-label">Win Rate</span>
        <span class="stat-row-value">{getChallengerWinPercentage()}%</span>
      </div>
    </div>
  </div>
</div>

<style>
  .session-stats {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 1.5rem;
    background: linear-gradient(145deg, #1e293b, #0f172a);
    border-radius: 16px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  }

  .stats-title {
    margin: 0;
    font-size: 1.25rem;
    font-weight: 700;
    color: #e2e8f0;
  }

  .stats-overview {
    padding: 1rem;
    background: rgba(59, 130, 246, 0.1);
    border: 1px solid rgba(59, 130, 246, 0.3);
    border-radius: 8px;
  }

  .stat-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .stat-label {
    font-size: 0.875rem;
    font-weight: 500;
    color: #94a3b8;
  }

  .stat-value {
    font-size: 1.5rem;
    font-weight: 700;
    color: #3b82f6;
  }

  .player-stats {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .player-stat {
    padding: 1rem;
    background: rgba(100, 116, 139, 0.1);
    border: 1px solid rgba(100, 116, 139, 0.3);
    border-radius: 8px;
  }

  .player-name {
    margin: 0 0 0.75rem 0;
    font-size: 1rem;
    font-weight: 600;
    color: #e2e8f0;
  }

  .stat-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
  }

  .stat-row:last-child {
    margin-bottom: 0;
  }

  .stat-row-label {
    font-size: 0.875rem;
    color: #94a3b8;
  }

  .stat-row-value {
    font-size: 1rem;
    font-weight: 600;
    color: #10b981;
  }
</style>
