import { WORK_ITEMS, type WorkCategory, type WorkItem } from '../data/portfolioData';

export type WorkFilter = 'all' | WorkCategory;

export interface SpotlightCoords {
  xPercent: number;
  yPercent: number;
}

export interface MagneticOffset {
  x: number;
  y: number;
}

/**
 * Filters projects and peer-reviewed publications by category while preserving editorial ordering.
 */
export function filterWorkItems(items: WorkItem[], filter: WorkFilter): WorkItem[] {
  if (filter === 'all') {
    return items;
  }
  return items.filter((item) => item.category === filter);
}

/**
 * Looks up a specific project or publication for the Case Study Drawer.
 */
export function findWorkItemById(items: WorkItem[], id: string | null): WorkItem | null {
  if (!id) return null;
  return items.find((item) => item.id === id) ?? null;
}

/**
 * Counts work items across categories for accessible filter summaries.
 */
export function getWorkCounts(items: WorkItem[] = WORK_ITEMS): {
  all: number;
  project: number;
  publication: number;
} {
  let project = 0;
  let publication = 0;
  for (const item of items) {
    if (item.category === 'project') project += 1;
    if (item.category === 'publication') publication += 1;
  }
  return { all: items.length, project, publication };
}

/**
 * Computes clamped percentage spotlight coordinates for Liquid Glass refraction sheens.
 */
export function computeSpotlightCoords(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number }
): SpotlightCoords {
  if (rect.width <= 0 || rect.height <= 0) {
    return { xPercent: 50, yPercent: 50 };
  }
  const rawX = ((clientX - rect.left) / rect.width) * 100;
  const rawY = ((clientY - rect.top) / rect.height) * 100;
  return {
    xPercent: Math.max(0, Math.min(100, Number(rawX.toFixed(2)))),
    yPercent: Math.max(0, Math.min(100, Number(rawY.toFixed(2)))),
  };
}

/**
 * Computes subtle magnetic hover offset bounded by maxShiftPx.
 */
export function computeMagneticOffset(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxShiftPx = 6
): MagneticOffset {
  if (rect.width <= 0 || rect.height <= 0) {
    return { x: 0, y: 0 };
  }
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const normX = Math.max(-1, Math.min(1, (clientX - centerX) / (rect.width / 2)));
  const normY = Math.max(-1, Math.min(1, (clientY - centerY) / (rect.height / 2)));
  return {
    x: Number((normX * maxShiftPx).toFixed(2)),
    y: Number((normY * maxShiftPx).toFixed(2)),
  };
}

/**
 * Maps a navigation link id to its target DOM section id and optional work filter.
 */
export function resolveNavAction(navId: string): {
  sectionId: string;
  workFilter?: WorkFilter;
} {
  if (navId === 'publications') {
    return { sectionId: 'work', workFilter: 'publication' };
  }
  if (navId === 'work') {
    return { sectionId: 'work', workFilter: 'all' };
  }
  return { sectionId: navId };
}

/**
 * Formats a concise confirmation message for one-click copy toasts.
 */
export function formatCopyToast(label: string, value: string): string {
  return `${label} copied — ${value}`;
}

/**
 * Verifies that a byte buffer begins with the standard "%PDF-" signature
 * so HTML auth/error pages are never downloaded disguised as a corrupted PDF.
 */
export function isValidPdfBytes(bytes: Uint8Array): boolean {
  if (bytes.length < 5) return false;
  return (
    bytes[0] === 0x25 && // %
    bytes[1] === 0x50 && // P
    bytes[2] === 0x44 && // D
    bytes[3] === 0x46 && // F
    bytes[4] === 0x2d // -
  );
}
