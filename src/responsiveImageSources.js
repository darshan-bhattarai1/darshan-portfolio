export function createResponsiveImageSrcSet(src, width = 1440) {
  if (!src.endsWith(".webp")) return undefined;

  const base = src.slice(0, -5);
  const candidates = [360, 600, 900]
    .filter((candidate) => candidate < width)
    .map((candidate) => `${base}-${candidate}.webp ${candidate}w`);

  return [...candidates, `${src} ${width}w`].join(", ");
}
