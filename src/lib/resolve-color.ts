/**
 * Resolves any CSS color (var(), color-mix(), oklch()…) to an `rgba()` string,
 * for canvas and p5, which cannot read CSS variables or newer color syntax.
 * Browser only. Resolved against `scope`, so light/dark tokens apply.
 */
export function resolveColor(
  value: string,
  scope: Element = document.documentElement
) {
  const probe = document.createElement("span")
  probe.style.color = value
  scope.appendChild(probe)
  const computed = getComputedStyle(probe).color
  probe.remove()

  // The browser computes color-mix() etc. to color(srgb …); paint it to read back plain channels
  const ctx = document
    .createElement("canvas")
    .getContext("2d", { willReadFrequently: true })
  if (!ctx) return computed
  ctx.fillStyle = computed
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data
  return `rgba(${r}, ${g}, ${b}, ${+(a / 255).toFixed(3)})`
}
