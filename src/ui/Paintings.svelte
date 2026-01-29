<script lang="ts">
  import { forceCollide, forceSimulation, forceX, forceY } from 'd3-force';
  import { scaleDivergingLog, type ScaleLinear, type ScaleOrdinal, type ScalePoint } from 'd3-scale';
  import { PAINTING_DEFAULT_RADIUS } from '../consts/grid';
  import type { Month } from '../consts/months';
  import type { Painting } from '../models/Painting';
  import type { PaintingSimulation } from '../models/PaintingSimulation';
  import type { TooltipMeta } from '../models/TooltipMeta';
  import { getDefaultTooltipMeta } from '../utils/getDefaultTooltipMeta';

  let {
    paintingAreaScale,
    paintings,
    monthScale,
    radius,
    isTooltipVisible = $bindable(false),
    tooltipMeta = $bindable(getDefaultTooltipMeta()),
    isPeriodSelected,
    selectedPeriod,
    colorScale
  }: {
    paintingAreaScale: ScaleLinear<number, number>;
    paintings: Array<Painting>;
    monthScale: ScalePoint<Month>;
    radius: number;
    isTooltipVisible: boolean;
    tooltipMeta: TooltipMeta;
    isPeriodSelected: boolean;
    selectedPeriod: number | null;
    colorScale: ScaleOrdinal<string, string>;
  } = $props();

  let nodes: PaintingSimulation[] = $state([]);
  const simulation = forceSimulation<PaintingSimulation>();

  simulation.on('tick', () => {
    nodes = simulation.nodes().slice();
  });

  $effect(() => {
    const newNodes = paintings.map((p) => ({ ...p, x: undefined, y: undefined }));
    nodes = newNodes;
    simulation.nodes(newNodes).alpha(1).restart();
  });

  simulation
    .force(
      'x',
      forceX<PaintingSimulation>((d) => d.month !== '' ? radius * Math.sin(monthScale(d.month) ?? 0) : 0).strength(0.5)
    )
    .force(
      'y',
      forceY<PaintingSimulation>((d) => d.month !== '' ? -1 * radius * Math.cos(monthScale(d.month) ?? 0) : 0).strength(0.5)
    )
    .force(
      'collide',
      forceCollide<PaintingSimulation>()
        .radius((d) =>
          d.widthCm === null && d.heightCm === null || d.area === null
            ? PAINTING_DEFAULT_RADIUS + 1
            : Math.sqrt(paintingAreaScale(d.area) / Math.PI) + 1
        )
        .strength(1)
    )
    .alpha(0.5)
    .alphaDecay(0.1);

  const handleMouseEnter = (e: MouseEvent, node: PaintingSimulation): void => {
    isTooltipVisible = true;
    tooltipMeta = {
      x: e.offsetX,
      y: e.offsetY,
      screenY: e.clientY,
      url: node.imageLink,
      title: node.title,
      createdIn: node.createdIn,
      date: node.month !== '' ? `${node.month} ${node.year}` : `${node.year}`,
      medium: node.medium,
      currentLocation: node.currentLocation,
      width: node.widthCm,
      height: node.heightCm,
      subject: node.subject,
    };
  };

  const handleMouseLeave = () => {
    isTooltipVisible = false;
    tooltipMeta = getDefaultTooltipMeta();
  };
</script>

{#each nodes as node}
  <circle
    class:watercolor={node.medium === 'watercolor'}
    class:print={node.medium === 'print'}
    class:lessen={isPeriodSelected && node.period !== selectedPeriod}
    cx={node.x}
    cy={node.y}
    r={node.area ? Math.sqrt(paintingAreaScale(node.area) / Math.PI) : PAINTING_DEFAULT_RADIUS}
    fill={colorScale(node.subject)}
    aria-hidden="true"
    onmouseover={(e) => handleMouseEnter(e, node)}
    onfocus={() => {}}
    onmouseleave={handleMouseLeave}
  />
{/each}

<style>
  circle {
    cursor: pointer;
    stroke: var(--white);
    transition: opacity 100ms ease;

    &.watercolor {
      stroke: var(--text);
    }

    &.print {
      stroke: var(--secondary-pale);
    }

    &.lessen {
      fill-opacity: 0.1;
      stroke-opacity: 0.1;
    }
  }
</style>
