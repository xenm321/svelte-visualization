<script lang="ts">
  import type { ScalePoint } from 'd3-scale';
  import { curveCatmullRomClosed, lineRadial } from 'd3-shape';
  import type { Month } from '../consts/months';
  import { useAppContext } from '../context/appContext';
  import type { MonthDrawing } from '../models/RelatedDrawing';
  import { isYearIncluded } from '../utils/isYearIncluded';

  const {
    drawings,
    monthScale,
    year
  } : {
    drawings: Array<MonthDrawing>;
    monthScale: ScalePoint<Month>;
    year: number;
  } = $props();

  const { getSelectedPeriod, getRadialScale } = useAppContext();

  const selectedPeriod = $derived(getSelectedPeriod());
  const radialScale = $derived(getRadialScale());

  const lineGenerator = lineRadial<MonthDrawing>()
    .angle((d) => monthScale(d.month) ?? 0)
    .radius((d) => radialScale?.(d.drawings.length) ?? 0)
    .curve(curveCatmullRomClosed);
</script>

<path
  class:lessen={!isYearIncluded(selectedPeriod, year)}
  d={lineGenerator(drawings)}
/>

<style>
  path {
    fill: rgba(77, 36, 61, 0.25);
    pointer-events: none;
    transition: opacity 100ms ease;
  }
</style>