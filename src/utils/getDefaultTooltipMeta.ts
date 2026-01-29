import type { TooltipMeta } from '../models/TooltipMeta';

export const getDefaultTooltipMeta = (): TooltipMeta => {
  return {
    x: 0,
    y: 0,
    screenY: 0,
    url: '',
    title: '',
    createdIn: '',
    date: '',
    medium: '',
    currentLocation: '',
    subject: '',
    width: 0,
    height: 0,
  }
}