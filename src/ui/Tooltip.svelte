<script lang="ts">
  import { fly, fade } from "svelte/transition";
  import { SUBJECTS } from "../consts/subjects";

  const {
    x,
    y,
    url,
    title,
    createdIn,
    date,
    medium,
    currentLocation,
    width,
    height,
    subject,
    svgWidth,
    screenY,
    windowHeight
  }: {
    x: number;
    y: number;
    url: string;
    title: string;
    createdIn: string;
    date: string;
    medium: string;
    currentLocation: string;
    width: number;
    height: number;
    subject: string;
    svgWidth: number;
    screenY: number;
    windowHeight: number;
  } = $props();

  const tooltipStyles = $derived.by(() => {
    const left = x <= svgWidth / 2 ? `${x + 10}px` : 'auto';
    const right = x > svgWidth / 2 ? `${svgWidth - x + 10}px` : 'auto';
    const top = screenY < windowHeight - 330 ? `${y + 10}px` : `${y - 310}px`;

    return `left: ${left};right: ${right};top:${top}`;
  });

  const imageStyles = $derived.by(() => {
    const imageWidth = width === null
      ? '300px'
      : `${(300 * width) / height}px`;

    return `background-image: url(${url}); width: ${imageWidth}px;`;
  });

  const subjectStyles = $derived.by(() => {
    const color = SUBJECTS.find((s) => s.subject === subject)?.color;
    if (!color) return '';

    return `background-color: ${color}`;
  });

</script>

<div
  class="tooltip"
  style={tooltipStyles}
  in:fly={{ y: 10, duration: 200, delay: 200 }}
  out:fade
>
  <div class="image" style={imageStyles}></div>
  <div class="metadata">
    <div class="subject" style={subjectStyles}></div>
    <h3 class="title">{title}</h3>
    <div class="date">{createdIn}, {date}</div>
    <div class="medium">medium: {medium}</div>
    <div class="current-location">{currentLocation}</div>
    <div class="dimensions">
      {width !== null ? `${width} x ${height} cm` : ""}
    </div>
  </div>
</div>

<style>
  .tooltip {
    display: flex;
    position: absolute;
    height: 300px;
    background-color: var(--white);
    border-radius: var(--radius);
    box-shadow: 0 2px 6px 0 rgba(22, 14, 19, 0.2);

    @media (max-width: 767.02px) {
      position: fixed;
      flex-direction: column;
      top: auto !important;
      left: 0 !important;
      right: 0 !important;
      bottom: 0;
      width: calc(100% + var(--gutter));
      height: 400px;
    }
  }

  .image {
    flex-shrink: 0;
    height: 100%;
    background-repeat: no-repeat;
    background-size: auto 100%;
    background-position: center;
    @media (max-width: 767.02px) {
      width: 100%;
      height: 200px;
    }
  }

  .metadata {
    position: relative;
    max-width: 600px;
    padding: 20px 30px 10px 25px;
    overflow: hidden;

    div {
      margin: 5px 0;
    }

    @media (max-width: 767.02px) {
      height: 200px;
    }
  }

  .title {
    margin-bottom: 1.2rem;
    font-family: var(--font-secondary), serif;
  }

  .subject {
    position: absolute;
    top: 0;
    left: 0;
    width: 15px;
    height: 100%;
    margin: 0 !important;
  }
</style>
