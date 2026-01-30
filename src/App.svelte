<script lang="ts">
  import AppContextProvider from './providers/AppContextProvider.svelte';
  import AppDataProvider from './providers/AppDataProvider.svelte';
  import Loader from './shared/ui/Loader.svelte';
  import Grid from './ui/Grid.svelte';
  import Header from './ui/Header.svelte';
  import Legend from './ui/Legend.svelte';
  import Timeline from './ui/Timeline.svelte';
</script>

<AppDataProvider>
  {#snippet children(data)}
    <Header />
    <main>
      {#if data.loading}
        <div class="loader-container">
          <Loader />
        </div>
      {:else}
        <AppContextProvider>
          <div class="container">
            <section>
              <Legend />
            </section>
            <section>
              <div class="row">
                <div class="col-0 col-md-2">
                  <Timeline timelines={data.timelines} />
                </div>
                <div class="col-12 col-md-10">
                  <Grid
                    paintings={data.paintings}
                    drawings={data.drawings}
                    letters={data.letters}
                  />
                </div>
              </div>
            </section>
          </div>
        </AppContextProvider>
      {/if}
    </main>
  {/snippet}
</AppDataProvider>

<style>
  .loader-container {
    text-align: center;
  }
</style>
