<script lang="ts">
  import type { ScaleLinear } from 'd3-scale';
  import type { Snippet } from 'svelte';
  import type { Timeline } from '../models/Timeline';
  import type { TooltipMeta } from '../models/TooltipMeta';
  import { provideAppContext } from '../context/appContext';

  let { children }: { children?: Snippet } = $props();

  let radialScale: ScaleLinear<number, number> | null = $state(null);
  let selectedPeriod: Timeline | null = $state(null);
  let tooltipMeta: TooltipMeta | null = $state(null);

  provideAppContext({
    getSelectedPeriod: (): Timeline | null => selectedPeriod,
    setSelectedPeriod: (v: Timeline | null) => (selectedPeriod = v),
    getRadialScale: (): ScaleLinear<number, number> | null => radialScale,
    setRadialScale: (v: ScaleLinear<number, number>) => (radialScale = v),
    getTooltipMeta: (): TooltipMeta | null => tooltipMeta,
    setTooltipMeta: (v: TooltipMeta | null) => (tooltipMeta = v)
  });
</script>

{@render children?.()}
