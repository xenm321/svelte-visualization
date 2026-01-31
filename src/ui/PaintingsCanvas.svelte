<script lang="ts">
  import { forceCollide, forceSimulation, forceX, forceY } from 'd3-force';
  import type { ScaleLinear, ScaleOrdinal, ScalePoint } from 'd3-scale';
  import { onMount } from 'svelte';
  import { PAINTING_DEFAULT_RADIUS } from '../consts/grid';
  import type { Month } from '../consts/months';
  import { useAppContext } from '../context/appContext';
  import type { Painting } from '../models/Painting';
  import type { PaintingSimulation } from '../models/PaintingSimulation';
  import type { RgbString } from '../models/RgbString';
  import { generateUniqueColor } from '../utils/generateUniqueColor';
  import { getYearsTranslationsByYear } from '../utils/getYearsTranslationsByYear';

  let {
    paintingAreaScale,
    paintings,
    monthScale,
    radius,
    width,
    height,
    numColumns,
    years,
    colorScale
  }: {
    paintingAreaScale: ScaleLinear<number, number>;
    paintings: Array<Painting>;
    monthScale: ScalePoint<Month>;
    radius: number;
    width: number;
    height: number;
    numColumns: number;
    years: Array<number>;
    colorScale: ScaleOrdinal<string, string>;
  } = $props();

  const { setTooltipMeta } = useAppContext();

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

  const yearsTranslations = $derived(
    getYearsTranslationsByYear(years, width, height, numColumns, radius)
  );

  let canvasElement: HTMLCanvasElement | null;
  let context: CanvasRenderingContext2D | null;
  let hiddenCanvasElement: HTMLCanvasElement | null;
  let hiddenContext: CanvasRenderingContext2D | null;

  onMount(() => {
    if (!canvasElement || !hiddenCanvasElement) return;

    context = canvasElement.getContext('2d');
    if (!context) return;

    context.scale(window.devicePixelRatio, window.devicePixelRatio);
    hiddenContext = hiddenCanvasElement.getContext('2d', {
      willReadFrequently: true
    });
    if (!hiddenContext) return;

    hiddenContext.scale(window.devicePixelRatio, window.devicePixelRatio);
  });

  // eslint-disable-next-line svelte/prefer-svelte-reactivity
  const nodesColors = new Map<RgbString, PaintingSimulation>();

  const handleSimulationEnd = (): void => {
    nodesColors.clear();
    context?.clearRect(0, 0, width, height);
    hiddenContext?.clearRect(0, 0, width, height);

    nodes.forEach((node) => {
      if (!context || !hiddenContext) return;

      context.fillStyle = colorScale(node.subject);
      switch (node.medium) {
        case 'oil':
          context.strokeStyle = '#FFFAFC';
          break;
        case 'watercolor':
          context.strokeStyle = '#160E13';
          break;
        case 'print':
          context.strokeStyle = '#BC5D9A';
          break;
      }

      // Draw the circle
      const r = node.area
        ? Math.sqrt(paintingAreaScale(node.area) / Math.PI)
        : PAINTING_DEFAULT_RADIUS;
      context.beginPath();
      context.arc(node.x ?? 0, node.y ?? 0, r, 0, 2 * Math.PI);
      context.fill();
      context.stroke();

      const color = generateUniqueColor((c) => nodesColors.has(c));
      nodesColors.set(color, node);
      hiddenContext.fillStyle = color;
      hiddenContext.strokeStyle = color;

      hiddenContext.beginPath();
      hiddenContext.arc(node.x ?? 0, node.y ?? 0, r, 0, 2 * Math.PI);
      hiddenContext.fill();
      hiddenContext.stroke();
    });
  };

  simulation
    .force(
      'x',
      forceX<PaintingSimulation>((d) => {
        const translation = yearsTranslations.get(d.year)?.translationX ?? 0;
        return d.month !== ''
          ? translation + radius * Math.sin(monthScale(d.month) ?? 0)
          : translation;
      }).strength(0.5)
    )
    .force(
      'y',
      forceY<PaintingSimulation>((d) => {
        const translation = yearsTranslations.get(d.year)?.translationY ?? 0;
        return d.month !== ''
          ? translation - radius * Math.cos(monthScale(d.month) ?? 0)
          : translation;
      }).strength(0.5)
    )
    .force(
      'collide',
      forceCollide<PaintingSimulation>()
        .radius((d) =>
          (d.widthCm === null && d.heightCm === null) || d.area === null
            ? PAINTING_DEFAULT_RADIUS + 1
            : Math.sqrt(paintingAreaScale(d.area) / Math.PI) + 1
        )
        .strength(1)
    )
    .alpha(0.5)
    .alphaDecay(0.1)
    .on('end', handleSimulationEnd);

  let currentColor: RgbString | null = null;
  const handleMouseMove = (event: MouseEvent) => {
    if (!hiddenContext) return;

    const mouseX = event.layerX;
    const mouseY = event.layerY;

    const imageData = hiddenContext.getImageData(
      mouseX * window.devicePixelRatio,
      mouseY * window.devicePixelRatio,
      1,
      1
    ).data;

    const colorRGB: RgbString = `rgb(${imageData[0]},${imageData[1]},${imageData[2]})`;
    if (colorRGB !== currentColor) {
      if (colorRGB !== 'rgb(0,0,0)') {
        currentColor = colorRGB;
        const nodeInfo = nodesColors.get(colorRGB);
        if (nodeInfo) {
          setTooltipMeta({
            x: mouseX,
            y: mouseY,
            screenY: event.clientY,
            url: nodeInfo.imageLink,
            title: nodeInfo.title,
            createdIn: nodeInfo.createdIn,
            date: nodeInfo.month !== '' ? `${nodeInfo.month} ${nodeInfo.year}` : `${nodeInfo.year}`,
            medium: nodeInfo.medium,
            currentLocation: nodeInfo.currentLocation,
            width: nodeInfo.widthCm,
            height: nodeInfo.heightCm,
            subject: nodeInfo.subject
          });
        }
      } else {
        setTooltipMeta(null);
      }
    }
  };
</script>

<canvas
  width={width * window.devicePixelRatio}
  height={height * window.devicePixelRatio}
  bind:this={canvasElement}
></canvas>

<canvas
  class="hidden-canvas"
  width={width * window.devicePixelRatio}
  height={height * window.devicePixelRatio}
  bind:this={hiddenCanvasElement}
  onmousemove={handleMouseMove}
></canvas>

<style>
  canvas {
    position: absolute;
    top: 0;
    left: 0;
    max-width: 100%;
  }
  .hidden-canvas {
    opacity: 0;
  }
</style>
