<script lang="ts">
  import { max, range } from 'd3-array';
  import {
    scaleLinear,
    type ScaleLinear,
    type ScaleOrdinal,
    scaleOrdinal,
    type ScalePoint,
    scalePoint
  } from 'd3-scale';
  import { GRID_ITEM_PADDING } from '../consts/grid';
  import { type Month, MONTHS } from '../consts/months';
  import { SUBJECTS } from '../consts/subjects';
  import { useAppContext } from '../context/appContext';
  import type { Drawing } from '../models/Drawing';
  import type { Letter } from '../models/Letter';
  import type { Painting } from '../models/Painting';
  import { getLettersByYear } from '../utils/getLettersByYear';
  import { getMonthlyDrawingsByYear } from '../utils/getMonthlyDrawingsByYear';
  import { getPaintingsByYear } from '../utils/getPaintingsByYear';
  import { getYearlyDrawings } from '../utils/getYearlyDrawings';
  import { getNumColumns, getSvgWidth } from '../utils/svgLayout';
  import GridItem from './GridItem.svelte';
  // import PaintingsCanvas from './PaintingsCanvas.svelte';
  import Tooltip from './Tooltip.svelte';

  let {
    paintings,
    drawings,
    letters
  }: {
    paintings: Array<Painting>;
    drawings: Array<Drawing>;
    letters: Array<Letter>;
  } = $props();

  const { setRadialScale, getTooltipMeta } = useAppContext();

  let windowWidth = $state(0);
  let windowHeight = $state(0);

  const years = range(1881, 1891);

  const tooltipMeta = $derived(getTooltipMeta());

  const svgWidth = $derived(getSvgWidth(windowWidth));
  const numColumns = $derived(getNumColumns(windowWidth));
  const numRows = $derived(Math.ceil(years.length / numColumns));
  const smWidth = $derived(svgWidth / numColumns);
  const smHeight = $derived(smWidth + 40);
  const svgHeight = $derived(numRows * smHeight);

  const radius = $derived((smWidth - 2 * GRID_ITEM_PADDING) / 2);

  const maxPaintingArea = $derived(max(paintings, (d) => d.area) ?? 0);

  const maxPaintingRadius = 10;

  const yearlyDrawings = $derived(getYearlyDrawings(years, drawings));

  const maxDrawings = $derived(
    max(yearlyDrawings, (d) => max(d.months, (i) => i.drawings.length)) ?? 0
  );

  // scales
  const monthScale: ScalePoint<Month> = scalePoint<Month>()
    .domain(MONTHS)
    .range([0, 2 * Math.PI - (2 * Math.PI) / 12]);

  const paintingAreaScale: ScaleLinear<number, number> = $derived(
    scaleLinear()
      .domain([0, maxPaintingArea])
      .range([0, Math.PI * Math.pow(maxPaintingRadius, 2)])
  );
  const colorScale: ScaleOrdinal<string, string> = scaleOrdinal<string>()
    .domain(SUBJECTS.map((d) => d.subject))
    .range(SUBJECTS.map((d) => d.color));

  $effect(() => {
    setRadialScale(
      scaleLinear()
        .domain([0, maxDrawings])
        .range([0, 2 * radius])
    );
  });

  const paintingsByYear = $derived(getPaintingsByYear(paintings));
  const monthlyDrawingsByYear = $derived(getMonthlyDrawingsByYear(yearlyDrawings));
  const lettersByYear = $derived(getLettersByYear(letters));
</script>

<svelte:window bind:innerWidth={windowWidth} bind:innerHeight={windowHeight} />

<div class="viz-container">
  {#if svgWidth && svgHeight}
    <svg width={svgWidth} height={svgHeight}>
      {#each years as year, i (year)}
        <g
          transform="translate(
          {(i % numColumns) * smWidth},
          {Math.floor(i / numColumns) * smHeight})"
        >
          <GridItem
            {smWidth}
            {smHeight}
            {year}
            {radius}
            {paintingAreaScale}
            paintings={paintingsByYear.get(year) ?? []}
            drawings={monthlyDrawingsByYear.get(year) ?? []}
            letters={lettersByYear.get(year) ?? []}
            {monthScale}
            {colorScale}
          />
        </g>
      {/each}
    </svg>
    <!--<PaintingsCanvas
      width={svgWidth}
      height={svgHeight}
      {paintings}
      {radius}
      {monthScale}
      {paintingAreaScale}
      {years}
      {colorScale}
      {numColumns}
    />-->
  {/if}
  {#if tooltipMeta}
    <Tooltip {...tooltipMeta} {svgWidth} {windowHeight} />
  {/if}
</div>
