<script lang="ts">
  import type { ScaleLinear } from 'd3-scale';
  import { getDrawings } from './api/getDrawings';
  import { getLetters } from './api/getLetters';
  import { getPaintings } from './api/getPaintings';
  import { getTimelines } from './api/getTimelines';
  import Loader from './shared/ui/Loader.svelte';
  import Header from './ui/Header.svelte';
  import Legend from './ui/Legend.svelte';
  import Timeline from './ui/Timeline.svelte';
  import type { Timeline as TimeLineModel } from './models/Timeline';

  let loading = $state<boolean>(true);
  let timelines = $state<Array<TimeLineModel>>([]);

  (async () => {
    timelines = await getTimelines();
    const [_paintings, _drawings, _letters] = await Promise.all([
      getPaintings(timelines),
      getDrawings(),
      getLetters(),
    ]);
    loading = false;
  })();

  let radialScale: ScaleLinear<number, number> | null = $state(null);
  let isPeriodSelected: boolean = $state(false);
  let selectedPeriod: number | null = $state(null);
</script>

<Header/>
<main>
  {#if loading}
    <div class="loader-container">
      <Loader />
    </div>
  {:else}
    <div class="container">
      <section>
        <Legend {radialScale}/>
      </section>
      <section>
        <div class="row">
          <div class="col-0 col-md-2">
            <Timeline {timelines} bind:isPeriodSelected bind:selectedPeriod />
          </div>
          <div class="col-12 col-md-10">
            Grid
          </div>
        </div>
      </section>
      <section>
        Notes
        Sources
      </section>
    </div>
  {/if}
</main>

<style>
  .loader-container {
    text-align: center;
  }
</style>