<script lang="ts">
  import type { ScalePoint } from 'd3-scale';
  import { type Month, MONTHS } from '../consts/months';
  import { useAppContext } from '../context/appContext';
  import type { Letter } from '../models/Letter';
  import { isMonthIncluded } from '../utils/isMonthIncluded';

  const {
    letters,
    monthScale,
    year
  }: {
    letters: Array<Letter>;
    monthScale: ScalePoint<Month>;
    year: number;
  } = $props();

  const { getSelectedPeriod, getRadialScale } = useAppContext();

  const selectedPeriod = $derived(getSelectedPeriod());
  const radialScale = $derived(getRadialScale());
</script>

{#each MONTHS as month, i (month)}
  {@const numberOfLetters = letters.find((l) => l.month === month)?.numberOfLetters ?? 0}
  {@const scaleValue = radialScale?.(numberOfLetters) ?? 0}
  <line
    class:lessen={!isMonthIncluded(selectedPeriod, i, year)}
    x1={0}
    y1={0}
    x2={scaleValue * Math.sin(monthScale(month) ?? 0)}
    y2={scaleValue * Math.cos(monthScale(month) ?? 0)}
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
