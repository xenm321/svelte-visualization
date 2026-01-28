<script lang="ts">
import { getDrawings } from './api/getDrawings';
import { getLetters } from './api/getLetters';
import { getPaintings } from './api/getPaintings';
import { getTimelines } from './api/getTimelines';
import Loader from './shared/ui/Loader.svelte';
import Header from './ui/Header.svelte';

let loading: boolean = $state(true);
(async () => {
  const timelines = await getTimelines();
  const [_paintings, _drawings, _letters] = await Promise.all([
    getPaintings(timelines),
    getDrawings(),
    getLetters(),
  ]);
  loading = false;
})();
</script>

<Header />
<main>
  {#if loading}
  <div class="loader-container"><Loader /></div>
  {:else}
    <div class="container">
      <section>
        Legend
      </section>
      <section>
        <div class="row">
          <div class="col-0 col-md-2">
            Timeline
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