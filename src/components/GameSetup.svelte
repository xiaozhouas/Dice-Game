<script lang="ts">
  import { gameStore } from '../stores/gameStore';

  let hostName = 'Host';
  let challengerName = 'Challenger';
  let targetScore = 10000;

  const targetScores = [1000, 2000, 5000, 10000, 15000, 20000];

  function startGame() {
    gameStore.init(hostName, challengerName, targetScore);
  }
</script>

<div class="game-setup">
  <div class="setup-card">
    <h1 class="game-title">🎲 Dice Game</h1>
    <p class="game-subtitle">Kingdom Come: Deliverance 2 Style</p>

    <div class="form">
      <div class="form-group">
        <label for="host-name">Host Player Name</label>
        <input
          type="text"
          id="host-name"
          bind:value={hostName}
          placeholder="Enter host name"
          class="input"
        />
      </div>

      <div class="form-group">
        <label for="challenger-name">Challenger Player Name</label>
        <input
          type="text"
          id="challenger-name"
          bind:value={challengerName}
          placeholder="Enter challenger name"
          class="input"
        />
      </div>

      <div class="form-group">
        <label for="target-score">Target Score</label>
        <select id="target-score" bind:value={targetScore} class="select">
          {#each targetScores as score}
            <option value={score}>{score.toLocaleString()} points</option>
          {/each}
        </select>
      </div>

      <button class="btn-start" on:click={startGame}>
        Start Game
      </button>

      <div class="rules-preview">
        <h3>Quick Rules</h3>
        <ul>
          <li>🎲 Roll 6 dice and score combinations</li>
          <li>💰 Bank your points or keep rolling</li>
          <li>❌ No scoring dice? You bust and lose turn points!</li>
          <li>🏆 First to reach the target score wins</li>
        </ul>
      </div>
    </div>
  </div>
</div>

<style>
  .game-setup {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
  }

  .setup-card {
    width: 100%;
    max-width: 500px;
    padding: 2.5rem;
    background: linear-gradient(145deg, #1e293b, #0f172a);
    border-radius: 24px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  }

  .game-title {
    margin: 0 0 0.5rem 0;
    font-size: 2.5rem;
    font-weight: 800;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-align: center;
  }

  .game-subtitle {
    margin: 0 0 2rem 0;
    font-size: 1rem;
    color: #94a3b8;
    text-align: center;
  }

  .form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  label {
    font-size: 0.875rem;
    font-weight: 600;
    color: #cbd5e1;
  }

  .input, .select {
    padding: 0.875rem 1rem;
    background: #334155;
    border: 2px solid #475569;
    border-radius: 8px;
    color: #e2e8f0;
    font-size: 1rem;
    transition: all 0.2s ease;
  }

  .input:focus, .select:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
  }

  .select {
    cursor: pointer;
  }

  .btn-start {
    padding: 1rem 2rem;
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    color: white;
    border: none;
    border-radius: 12px;
    font-size: 1.125rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
  }

  .btn-start:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(59, 130, 246, 0.5);
  }

  .btn-start:active {
    transform: translateY(0);
  }

  .rules-preview {
    padding: 1.5rem;
    background: rgba(59, 130, 246, 0.05);
    border: 2px solid rgba(59, 130, 246, 0.2);
    border-radius: 12px;
  }

  .rules-preview h3 {
    margin: 0 0 1rem 0;
    font-size: 1.125rem;
    font-weight: 600;
    color: #e2e8f0;
  }

  .rules-preview ul {
    margin: 0;
    padding-left: 1.25rem;
    list-style-position: inside;
  }

  .rules-preview li {
    margin-bottom: 0.5rem;
    color: #94a3b8;
    font-size: 0.875rem;
  }

  .rules-preview li:last-child {
    margin-bottom: 0;
  }
</style>
