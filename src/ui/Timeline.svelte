<script lang="ts">
  import { type ScaleTime, scaleTime } from 'd3-scale';
  import { timeFormat } from 'd3-time-format';
  import { useAppContext } from '../context/appContext';
  import type { Timeline } from '../models/Timeline';

  let { timelines }: { timelines: Array<Timeline> } = $props();

  const { getSelectedPeriod, setSelectedPeriod } = useAppContext();

  let height = $state(0);

  const selectedPeriod = $derived(getSelectedPeriod());
  const startDate = $derived(timelines[0].startDate);
  const endDate = $derived(timelines[timelines.length - 1].endDate);

  const timeScale: ScaleTime<number, number> = $derived.by(() => {
    return scaleTime<number, number>().domain([startDate, endDate]).range([0, height]);
  });

  const periodMetrics = (period: Timeline, timeScale: ScaleTime<number, number>) => {
    const start = new Date(period.startYear, period.startMonth, 1);
    const endLabel = new Date(period.endYear, period.endMonth, 1);

    const heightFrom = new Date(period.startYear, period.startMonth, 0);
    const heightTo = new Date(period.endYear, period.endMonth, 25);

    const top = timeScale(start);
    const height = timeScale(heightTo) - timeScale(heightFrom);

    return {
      style: `top:${top}px; height:${height}px;`,
      startLabel: timeFormat('%b %Y')(start),
      endLabel: timeFormat('%b %Y')(endLabel)
    };
  };

  const handlePeriodSelection = (period: Timeline): void => {
    if (!selectedPeriod || selectedPeriod.id !== period.id) {
      setSelectedPeriod(period);
    } else {
      setSelectedPeriod(null);
    }
  };

  const handleKeyDown = (e: KeyboardEvent, period: Timeline): void => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handlePeriodSelection(period);
    }
  };
</script>

<div class="timeline-container" bind:clientHeight={height}>
  {#each timelines as period (period.id)}
    {@const periodMetric = periodMetrics(period, timeScale)}
    <div
      class="period-container"
      role="button"
      tabindex="0"
      class:lessen={selectedPeriod !== null && selectedPeriod.id !== period.id}
      style={periodMetric.style}
      onclick={() => handlePeriodSelection(period)}
      onkeydown={(e) => handleKeyDown(e, period)}
    >
      <div class="dates-container">
        <div class="start-date">{periodMetric.startLabel}</div>
        <div class="end-date">{periodMetric.endLabel}</div>
      </div>
      <div class="period"></div>
      <div class="location">
        <div class="city">{period.city}</div>
        <div class="country">({period.country})</div>
      </div>
    </div>
  {/each}
</div>

<style>
  .timeline-container {
    height: 1000px;
    font-size: 1.6rem;
    line-height: 1.2;
    color: var(--secondary);
  }

  .period-container {
    display: flex;
    align-items: stretch;
    position: absolute;
    left: 0;
    padding: 3px 0;
    cursor: pointer;
    transition: opacity 100ms ease;
  }

  .period {
    width: 10px;
    background-color: rgba(77, 36, 61, 0.7);
    border-radius: 8px;
  }

  .dates-container {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 70px;
  }

  .location {
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 120px;
    padding-left: 10px;
  }

  .city {
    font-weight: 600;
  }
</style>
