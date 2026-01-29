<script lang="ts">
  import { max, range } from 'd3-array';
  import { scaleLinear, type ScaleLinear } from 'd3-scale';
  import type { Drawing } from '../models/Drawing';
  import type { Painting } from '../models/Painting';
  import { getYearlyDrawings } from '../utils/getYearlyDrawings';
  import { getNumColumns, getSvgWidth } from '../utils/svgLayout';
  import Tooltip from './Tooltip.svelte';

  let {
    paintings,
    drawings,
    radialScale = $bindable(null),
    isPeriodSelected,
    selectedPeriod
  }: {
    paintings: Painting[];
    drawings: Array<Drawing>;
    radialScale?: ScaleLinear<number, number> | null,
    isPeriodSelected: boolean,
    selectedPeriod: number | null
  } = $props();

  let windowWidth = $state(0);
  let windowHeight = $state(0);

  const years = range(1881, 1891);

  const svgWidth = $derived(getSvgWidth(windowWidth));
  const numColumns = $derived(getNumColumns(windowWidth));
  const numRows = $derived(Math.ceil(years.length / numColumns));
  const smWidth = $derived(svgWidth / numColumns);
  const smHeight = $derived(smWidth + 40);
  const svgHeight = $derived(numRows * smHeight);

  const maxPaintingArea = $derived(max(paintings, (d) => d.area) ?? 0);

  const maxPaintingRadius = 10;
  const paintingDefaultRadius = 3;
  const paintingAreaScale = $derived(scaleLinear().domain([0, maxPaintingArea]).range([0, Math.PI * Math.pow(maxPaintingRadius, 2)]));

  const yearlyDrawings = $derived(getYearlyDrawings(years, drawings));

  const maxDrawings = $derived(max(yearlyDrawings, (d) =>
    max(d.months, (i) => i.drawings.length)
  ));

  // tooltip
  let isTooltipVisible = $state(false);
  let tooltipMeta = $state({
    x: 0,
    y: 0,
    screenY: 0,
    url: '',
    title: '',
    createdIn: '',
    date: '',
    medium: '',
    currentLocation: '',
    subject: '',
    width: 0,
    height: 0,
  });


</script>

<svelte:window bind:innerWidth={windowWidth} bind:innerHeight={windowHeight}/>

<div class="viz-container">
  {#if svgWidth && svgHeight}
    <svg width={svgWidth} height={svgHeight}>
      {#each years as year, i}
        <g
            transform="translate(
            {(i % numColumns) * smWidth},
            {Math.floor(i / numColumns) * smHeight})"
        >
          <rect x={0} y={0} width={smWidth} height={smHeight}/>
        </g>
      {/each}
    </svg>
  {/if}
  {#if isTooltipVisible}
    <Tooltip {...tooltipMeta} {svgWidth} {windowHeight} />
  {/if}
</div>