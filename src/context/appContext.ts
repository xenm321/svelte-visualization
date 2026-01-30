import { getContext, setContext } from 'svelte';
import type { ScaleLinear } from 'd3-scale';
import type { Timeline } from '../models/Timeline';
import type { TooltipMeta } from '../models/TooltipMeta';

export type AppContext = {
  getSelectedPeriod: () => Timeline | null;
  setSelectedPeriod: (v: Timeline | null) => void;

  getRadialScale: () => ScaleLinear<number, number> | null;
  setRadialScale: (v: ScaleLinear<number, number>) => void;

  getTooltipMeta: () => TooltipMeta | null;
  setTooltipMeta: (v: TooltipMeta | null) => void;
};

export const APP_CONTEXT_KEY: unique symbol = Symbol('APP_CONTEXT');

export function provideAppContext(ctx: AppContext) {
  setContext(APP_CONTEXT_KEY, ctx);
}

export function useAppContext(): AppContext {
  const ctx = getContext<AppContext>(APP_CONTEXT_KEY);
  if (!ctx) {
    throw new Error(
      'AppContext is not provided. Call provideAppContext() in an ancestor component.'
    );
  }
  return ctx;
}
