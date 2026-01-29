<script lang="ts">
  import type { ScaleLinear, ScalePoint } from 'd3-scale';
  import { curveCatmullRomClosed, lineRadial } from 'd3-shape';
  import type { Month } from '../consts/months';
  import type { MonthDrawing } from '../models/RelatedDrawing';
  import type { Timeline } from '../models/Timeline';
  import { isYearIncluded } from '../utils/isYearIncluded';

  const {
    drawings,
    monthScale,
    radialScale,
    isPeriodSelected,
    selectedPeriod,
    year,
    timelines
  } : {
    drawings: Array<MonthDrawing>;
    monthScale: ScalePoint<Month>;
    radialScale: ScaleLinear<number, number>;
    isPeriodSelected: boolean;
    selectedPeriod: number | null;
    year: number;
    timelines: Array<Timeline>;
  } = $props();

  const lineGenerator = lineRadial<MonthDrawing>()
    .angle((d) => monthScale(d.month) ?? 0)
    .radius((d) => radialScale(d.drawings.length))
    .curve(curveCatmullRomClosed);
</script>

<path
  class:lessen={isPeriodSelected && !isYearIncluded(timelines, selectedPeriod, year)}
  d={lineGenerator(drawings)}
/>

<style>
  path {
    fill: rgba(77, 36, 61, 0.25);
    pointer-events: none;
    transition: opacity 100ms ease;
  }
</style>