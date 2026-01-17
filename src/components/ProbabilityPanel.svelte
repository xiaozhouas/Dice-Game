<script lang="ts">
  import { probabilities, gameStore } from '../stores/gameStore';
  import type { ProbabilityBreakdown } from '../lib/types';

  let probs: ProbabilityBreakdown[] = [];
  let diceCount: number = 6;

  probabilities.subscribe((value) => {
    probs = value;
  });

  gameStore.subscribe((game) => {
    if (game) {
      const unlockedDice = game.dice.filter((d) => !d.locked);
      diceCount = unlockedDice.length > 0 ? unlockedDice.length : 6;
    }
  });
</script>

<div class="probability-panel">
  <h2 class="panel-title">Next Roll Probabilities</h2>
  <p class="dice-count">Rolling {diceCount} {diceCount === 1 ? 'die' : 'dice'}</p>

  <div class="probability-list">
    {#each probs as prob (prob.combination)}
      <div class="probability-item">
        <div class="prob-header">
          <span class="prob-name">{prob.combination}</span>
          <span class="prob-percent">{prob.percentage}</span>
        </div>
        {#if prob.combination !== 'Expected Value'}
          <div class="prob-bar">
            <div
              class="prob-fill"
              style="width: {prob.probability * 100}%"
              class:high="{prob.probability > 0.3}"
              class:medium="{prob.probability > 0.1 && prob.probability <= 0.3}"
              class:low="{prob.probability <= 0.1}"
            ></div>
          </div>
        {:else}
          <div class="expected-value">
            <span class="ev-label">Expected Value:</span>
            <span class="ev-value">{prob.expectedValue.toFixed(0)} pts</span>
          </div>
        {/if}
      </div>
    {/each}
  </div>

  <div class="probability-tip">
    <p>💡 Higher bust probability with fewer dice!</p>
  </div>
</div>

<style>
  .probability-panel {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 1.5rem;
    background: linear-gradient(145deg, #1e293b, #0f172a);
    border-radius: 16px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  }

  .panel-title {
    margin: 0;
    font-size: 1.25rem;
    font-weight: 700;
    color: #e2e8f0;
  }

  .dice-count {
    margin: 0;
    color: #94a3b8;
    font-size: 0.875rem;
    font-weight: 500;
  }

  .probability-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .probability-item {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .prob-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .prob-name {
    font-size: 0.875rem;
    font-weight: 500;
    color: #cbd5e1;
  }

  .prob-percent {
    font-size: 0.875rem;
    font-weight: 600;
    color: #e2e8f0;
  }

  .prob-bar {
    width: 100%;
    height: 6px;
    background: #334155;
    border-radius: 3px;
    overflow: hidden;
  }

  .prob-fill {
    height: 100%;
    border-radius: 3px;
    transition: width 0.3s ease;
  }

  .prob-fill.high {
    background: linear-gradient(90deg, #10b981, #059669);
  }

  .prob-fill.medium {
    background: linear-gradient(90deg, #f59e0b, #d97706);
  }

  .prob-fill.low {
    background: linear-gradient(90deg, #ef4444, #dc2626);
  }

  .expected-value {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem;
    background: rgba(59, 130, 246, 0.1);
    border: 1px solid rgba(59, 130, 246, 0.3);
    border-radius: 6px;
  }

  .ev-label {
    font-size: 0.875rem;
    font-weight: 500;
    color: #94a3b8;
  }

  .ev-value {
    font-size: 1rem;
    font-weight: 700;
    color: #3b82f6;
  }

  .probability-tip {
    padding: 0.75rem;
    background: rgba(245, 158, 11, 0.1);
    border: 1px solid rgba(245, 158, 11, 0.3);
    border-radius: 8px;
  }

  .probability-tip p {
    margin: 0;
    font-size: 0.875rem;
    color: #fbbf24;
    text-align: center;
  }
</style>
