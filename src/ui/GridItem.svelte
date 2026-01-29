<script lang="ts">
  import { type ScaleLinear, type ScaleOrdinal, type ScalePoint } from 'd3-scale';
  import { GRID_ITEM_PADDING } from '../consts/grid';
  import { type Month, MONTHS } from '../consts/months';
  import type { Letter } from '../models/Letter';
  import type { Painting } from '../models/Painting';
  import type { MonthDrawing } from '../models/RelatedDrawing';
  import type { Timeline } from '../models/Timeline';
  import type { TooltipMeta } from '../models/TooltipMeta';
  import { getDefaultTooltipMeta } from '../utils/getDefaultTooltipMeta';
  import { isMonthIncluded } from '../utils/isMonthIncluded';
  import { isYearIncluded } from '../utils/isYearIncluded';
  import { radiansToDegrees } from '../utils/radiansToDegrees';
  import Drawings from './Drawings.svelte';
  import Letters from './Letters.svelte';
  import Paintings from './Paintings.svelte';

  let {
    smWidth,
    smHeight,
    year,
    radius,
    paintingAreaScale,
    paintings,
    drawings,
    letters,
    isTooltipVisible = $bindable(false),
    tooltipMeta = $bindable(getDefaultTooltipMeta()),
    isPeriodSelected,
    selectedPeriod,
    radialScale,
    monthScale,
    timelines,
    colorScale
  }: {
    smWidth: number;
    smHeight: number;
    year: number;
    radius: number;
    paintingAreaScale: ScaleLinear<number, number>;
    paintings: Array<Painting>;
    drawings: Array<MonthDrawing>;
    letters: Array<Letter>;
    isTooltipVisible: boolean;
    tooltipMeta: TooltipMeta;
    isPeriodSelected: boolean;
    selectedPeriod: number | null;
    radialScale: ScaleLinear<number, number>;
    monthScale: ScalePoint<Month>;
    timelines: Array<Timeline>;
    colorScale: ScaleOrdinal<string, string>;
  } = $props();

  let isWorkTooltipVisible = $state(false);
  const handleMouseEnter = (): void => {
    isWorkTooltipVisible = true;
  };

  const handleMouseLeave = (): void => {
    isWorkTooltipVisible = false;
  };

  const getTextTranslate = (padding: number, a: number): [number, number] => {
    return [(radius + padding) * Math.sin(a), -1 * (radius + padding) * Math.cos(a)];
  }
</script>

<g transform="translate({smWidth / 2}, 0)">
  <g transform="translate(0, {GRID_ITEM_PADDING + radius})">
    <circle
      cx="0"
      cy="0"
      r={radius}
      aria-hidden="true"
      onmouseenter={handleMouseEnter}
      onmouseleave={handleMouseLeave}
    />
    {#each MONTHS as month, i}
      {@const a = monthScale(month) ?? 0}
      {@const isLessen = isPeriodSelected && !isMonthIncluded(timelines, selectedPeriod, i, year)}
      {@const rotate = a <= Math.PI / 2 || a >= (3 * Math.PI) / 2 ? radiansToDegrees(a) : radiansToDegrees(a) - 180}
      {@const translateMonth = getTextTranslate(30, a)}
      {@const translateTooltip = getTextTranslate(48, a)}
      <line
        class:lessen={isLessen}
        x1="0"
        y1="0"
        x2={radius * Math.sin(a)}
        y2={-1 * radius * Math.cos(a)}
        stroke-linecap="round"
      />
      <text
        class="month-label"
        class:lessen={isLessen}
        transform="translate({translateMonth[0]}, {translateMonth[1]}) rotate({rotate})"
        text-anchor="middle"
        dominant-baseline="middle">{month.slice(0, 3)}
      </text>
      <text
        class="work-tooltip"
        class:visible={isWorkTooltipVisible}
        transform="translate({translateTooltip[0]}, {translateTooltip[1]}) rotate({rotate})"
        text-anchor="middle"
        dominant-baseline="middle"
      >
        {paintings.filter((p) => p.month === month && p.year === year).length}p,
        {drawings.find((d) => d.month === month)?.drawings.length ?? '-'}d,
        {letters.find((l) => l.month === month && l.year === year)?.numberOfLetters ?? '-'}l
      </text>
    {/each}
    <Paintings
      {paintingAreaScale}
      {paintings}
      {monthScale}
      {radius}
      bind:isTooltipVisible
      bind:tooltipMeta
      {isPeriodSelected}
      {selectedPeriod}
      {colorScale}
    />
    <Drawings
      {timelines}
      {drawings}
      {monthScale}
      {radialScale}
      {isPeriodSelected}
      {selectedPeriod}
      {year}
    />
    <Letters
      {timelines}
      {letters}
      {monthScale}
      {radialScale}
      {isPeriodSelected}
      {selectedPeriod}
      {year}
    />
  </g>
  <text
    class:lessen={isPeriodSelected && !isYearIncluded(timelines, selectedPeriod, year)}
    x={0}
    y={smHeight - 5}
    text-anchor="middle"
  >
    {year}
  </text>
</g>

<style>
  circle {
    fill: var(--white);
    stroke: none;
  }
  line {
    stroke: var(--text);
    stroke-opacity: 0.2;
    &.lessen {
      opacity: 0;
    }
  }
  .month-label,
  .work-tooltip {
    font-size: 1.4rem;
  }
  .work-tooltip {
    opacity: 0;
    transition: opacity 200ms ease;
    &.visible {
      opacity: 1;
    }
  }
  text {
    pointer-events: none;
  }
</style>