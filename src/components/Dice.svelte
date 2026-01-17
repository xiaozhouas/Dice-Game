<script lang="ts">
  import type { Die } from '../lib/types';

  export let die: Die;
  export let rolling = false;

  function getDotPositions(value: number): number[][] {
    // Returns positions of dots for each die face
    // Grid is 3x3, positions are [row, col] from 0-2
    const positions: Record<number, number[][]> = {
      1: [[1, 1]],
      2: [
        [0, 0],
        [2, 2],
      ],
      3: [
        [0, 0],
        [1, 1],
        [2, 2],
      ],
      4: [
        [0, 0],
        [0, 2],
        [2, 0],
        [2, 2],
      ],
      5: [
        [0, 0],
        [0, 2],
        [1, 1],
        [2, 0],
        [2, 2],
      ],
      6: [
        [0, 0],
        [0, 2],
        [1, 0],
        [1, 2],
        [2, 0],
        [2, 2],
      ],
    };
    return positions[value];
  }
</script>

<div
  class="die-wrapper"
  class:selected="{die.selected}"
  class:locked="{die.locked}"
  class:rolling="{rolling}"
>
  <div class="die">
    {#each getDotPositions(die.value) as [row, col]}
      <div class="dot" style="grid-row: {row + 1}; grid-column: {col + 1};"></div>
    {/each}
  </div>
</div>

<style>
  .die-wrapper {
    width: 80px;
    height: 80px;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .die-wrapper:hover:not(.locked) {
    transform: scale(1.05);
  }

  .die-wrapper.selected {
    transform: scale(1.1);
  }

  .die-wrapper.selected .die {
    box-shadow: 0 0 0 4px #3b82f6, 0 10px 25px rgba(0, 0, 0, 0.3);
  }

  .die-wrapper.locked {
    cursor: not-allowed;
    opacity: 0.9;
  }

  .die-wrapper.locked .die {
    box-shadow: 0 0 0 3px #22c55e, 0 5px 15px rgba(0, 0, 0, 0.2);
  }

  .die-wrapper.rolling {
    animation: roll 0.5s ease-out;
  }

  .die {
    width: 100%;
    height: 100%;
    background: linear-gradient(145deg, #ffffff, #e6e6e6);
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2), inset 0 2px 4px rgba(255, 255, 255, 0.5);
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);
    gap: 4px;
    padding: 12px;
    transition: all 0.2s ease;
  }

  .dot {
    width: 100%;
    height: 100%;
    background: radial-gradient(circle, #1a1a1a 0%, #333333 100%);
    border-radius: 50%;
    box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.5);
  }

  @keyframes roll {
    0% {
      transform: rotate(0deg) scale(1);
    }
    25% {
      transform: rotate(90deg) scale(1.15);
    }
    50% {
      transform: rotate(180deg) scale(1.1);
    }
    75% {
      transform: rotate(270deg) scale(1.05);
    }
    100% {
      transform: rotate(360deg) scale(1);
    }
  }
</style>
