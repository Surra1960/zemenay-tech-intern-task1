export function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

export function lerp(start, end, t) {
  return start + (end - start) * clamp01(t);
}

export function remap(value, inMin, inMax, outMin = 0, outMax = 1) {
  if (inMax === inMin) return outMin;
  const t = clamp01((value - inMin) / (inMax - inMin));
  return outMin + (outMax - outMin) * t;
}

export function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Computes how far the user has scrolled inside a tall sticky container (0 at entry, 1 at bottom of sticky range).
 */
export function getStickyProgress(element) {
  if (!element) return 0;
  const rect = element.getBoundingClientRect();
  const vh = window.innerHeight || 900;
  const scrollable = Math.max(1, rect.height - vh);
  return clamp01(-rect.top / scrollable);
}

/**
 * Computes viewport reveal progress: 0 when top is below viewport bottom, 1 when element top reaches target ratio of viewport.
 */
export function getRevealProgress(element, startRatio = 0.95, endRatio = 0.4) {
  if (!element) return 0;
  const rect = element.getBoundingClientRect();
  const vh = window.innerHeight || 900;
  const startY = vh * startRatio;
  const endY = vh * endRatio;
  return clamp01((startY - rect.top) / Math.max(1, startY - endY));
}
