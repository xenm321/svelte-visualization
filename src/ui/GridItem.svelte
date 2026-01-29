<script lang="ts">
  import { type ScaleLinear, type ScalePoint } from 'd3-scale';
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

  const {
    smWidth,
    smHeight,
    year,
    radius,
    paintingAreaScale,
    paintingDefaultRadius,
    paintings,
    maxDrawings,
    drawings,
    letters,
    isTooltipVisible = $bindable(false),
    tooltipMeta = $bindable(getDefaultTooltipMeta()),
    isPeriodSelected,
    selectedPeriod,
    radialScale,
    monthScale,
    timelines
  }: {
    smWidth: number;
    smHeight: number;
    year: number;
    radius: number;
    paintingAreaScale: ScaleLinear<number, number>;
    paintingDefaultRadius: number;
    paintings: Array<Painting>;
    maxDrawings: number;
    drawings: Array<MonthDrawing>;
    letters: Array<Letter>;
    isTooltipVisible: boolean;
    tooltipMeta: TooltipMeta;
    isPeriodSelected: boolean;
    selectedPeriod: number | null;
    radialScale: ScaleLinear<number, number>;
    monthScale: ScalePoint<Month>;
    timelines: Array<Timeline>;
  } = $props();

  let isWorkTooltipVisible = false;
  const handleMouseEnter = (): void => {
    isWorkTooltipVisible = true;
  };

  const handleMouseLeave = (): void => {
    isWorkTooltipVisible = false;
  };

  const getTextTranslate = (padding: number, a: number): [number, number] => {
    return [(radius + 30) * Math.sin(a), -1 * (radius + 30) * Math.cos(a)];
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
      {@const translateMonth = getTextTranslate(a, 30)}
      {@const translateTooltip = getTextTranslate(a, 48)}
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
        transform="translate({translateMonth[0]}, {translateMonth[1]})
        rotate({rotate})"
        text-anchor="middle"
        dominant-baseline="middle">{month.slice(0, 3)}
      </text>
      <text
        class="work-tooltip"
        class:visible={isWorkTooltipVisible}
        transform="translate({translateTooltip[0]}, {translateTooltip[1]})
        rotate({rotate})"
        text-anchor="middle"
        dominant-baseline="middle"
      >
        {paintings.filter((p) => p.month === month && p.year === year).length}p,
        {drawings.find((d) => d.month === month)?.drawings.length ?? '-'}d,
        {letters.find((l) => l.month === month && l.year === year)?.numberOfLetters ?? '-'}l
      </text>
    {/each}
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