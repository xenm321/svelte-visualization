<script lang="ts">
  import type { ScaleLinear, ScalePoint } from 'd3-scale';
  import { type Month, MONTHS } from '../consts/months';
  import type { Letter } from '../models/Letter';
  import type { Timeline } from '../models/Timeline';
  import { isMonthIncluded } from '../utils/isMonthIncluded';

  const {
    letters,
    monthScale,
    radialScale,
    isPeriodSelected,
    selectedPeriod,
    year,
    timelines
  } : {
    letters: Array<Letter>;
    monthScale: ScalePoint<Month>;
    radialScale: ScaleLinear<number, number>;
    isPeriodSelected: boolean;
    selectedPeriod: number | null;
    year: number;
    timelines: Array<Timeline>;
  } = $props();
</script>

{#each MONTHS as month, i}
  {@const numberOfLetters = letters.find((l) => l.month === month)?.numberOfLetters ?? 0}
  <line
    class:lessen={isPeriodSelected && !isMonthIncluded(timelines, selectedPeriod, i, year)}
    x1={0}
    y1={0}
    x2={radialScale(numberOfLetters) * Math.sin(monthScale(month) ?? 0)}
    y2={radialScale(numberOfLetters) * Math.cos(monthScale(month) ?? 0)}
    stroke-width={2}
    stroke-linecap="round"
  />
{/each}

<style>
  line {
    stroke: var(--secondary);
    pointer-events: none;
    transition: opacity 100ms ease;
  }
</style>