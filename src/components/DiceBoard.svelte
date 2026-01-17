<script lang="ts">
  import { gameStore } from '../stores/gameStore';
  import Dice from './Dice.svelte';
  import type { Die } from '../lib/types';

  let dice: Die[] = [];
  let turnPhase: string = '';
  let rolling = false;

  gameStore.subscribe((game) => {
    if (game) {
      dice = game.dice;
      turnPhase = game.turnPhase;
    }
  });

  function handleDieClick(dieId: number) {
    if (turnPhase !== 'select') return;
    gameStore.toggleDie(dieId);
  }

  function canClickDie(die: Die): boolean {
    return turnPhase === 'select' && !die.locked;
  }
</script>

<div class="dice-board">
  <div class="dice-grid">
    {#each dice as die (die.id)}
      <div
        class="die-container"
        class:clickable="{canClickDie(die)}"
        on:click={() => handleDieClick(die.id)}
        role="button"
        tabindex="0"
        on:keydown={(e) => e.key === 'Enter' && handleDieClick(die.id)}
        aria-label="Die showing {die.value}"
      >
        <Dice {die} rolling="{rolling}" />
      </div>
    {/each}
  </div>

  {#if turnPhase === 'select'}
    <p class="instruction">Click dice to select scoring combinations</p>
  {:else if turnPhase === 'roll'}
    <p class="instruction">Press Roll to start your turn</p>
  {:else if turnPhase === 'continue'}
    <p class="instruction">Bank your points or continue rolling</p>
  {/if}
</div>

<style>
  .dice-board {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
  }

  .dice-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    padding: 1.5rem;
    background: linear-gradient(145deg, #1e293b, #0f172a);
    border-radius: 16px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  }

  .die-container {
    transition: transform 0.2s ease;
  }

  .die-container.clickable {
    cursor: pointer;
  }

  .die-container.clickable:hover {
    transform: scale(1.05);
  }

  .die-container.clickable:active {
    transform: scale(0.95);
  }

  .instruction {
    color: #94a3b8;
    font-size: 0.875rem;
    text-align: center;
    margin: 0;
    font-weight: 500;
  }

  @media (max-width: 640px) {
    .dice-grid {
      grid-template-columns: repeat(3, 1fr);
      gap: 0.75rem;
      padding: 1rem;
    }
  }
</style>
