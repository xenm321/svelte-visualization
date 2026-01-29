<script lang="ts">
  import type { Snippet } from 'svelte';
  import { getDrawings } from '../api/getDrawings';
  import { getLetters } from '../api/getLetters';
  import { getPaintings } from '../api/getPaintings';
  import { getTimelines } from '../api/getTimelines';
  import type { AppData } from '../models/AppData';
  import type { Drawing } from '../models/Drawing';
  import type { Letter } from '../models/Letter';
  import type { Painting } from '../models/Painting';
  import type { Timeline } from '../models/Timeline';

  let { children } : { children?: Snippet<[AppData]> } = $props();

  let loading = $state<boolean>(true);
  let timelines = $state<Array<Timeline>>([]);
  let paintings = $state<Array<Painting>>([]);
  let drawings = $state<Array<Drawing>>([]);
  let letters = $state<Array<Letter>>([]);

  (async () => {
    timelines = await getTimelines();
    const [_paintings, _drawings, _letters] = await Promise.all([
      getPaintings(timelines),
      getDrawings(),
      getLetters(),
    ]);
    paintings = _paintings;
    drawings = _drawings;
    letters = _letters;
    loading = false;
  })();
</script>


{@render children?.({
  loading,
  timelines,
  paintings,
  drawings,
  letters
})}