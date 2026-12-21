export interface ResponsiveImageMeta {
  avifSrcSet: string;
  webpSrcSet: string;
  width: number;
  height: number;
}

const RESPONSIVE_MAP: Record<string, { widths: number[]; width: number; height: number }> = {
  sage_hero_kitchen_1797866040371: { widths: [480, 800, 1200], width: 1200, height: 896 },
  sage_l_shaped_kitchen_1797866041262: { widths: [480, 800, 1200], width: 1200, height: 896 },
  sage_u_shaped_kitchen_1797866040750: { widths: [480, 800, 1200], width: 1200, height: 896 },
  sage_parallel_kitchen_1797866044058: { widths: [480, 800, 1200], width: 1200, height: 896 },
  sage_island_kitchen_1797866041995: { widths: [480, 800, 1200], width: 1376, height: 768 },
  sage_detail_pantry_1797866044021: { widths: [400, 640, 896], width: 896, height: 1200 },
};

export function getResponsiveImageMeta(src: string): ResponsiveImageMeta | null {
  const match = /^\/src\/assets\/images\/([a-z0-9_]+)\.jpg$/i.exec(src);
  if (!match) return null;

  const baseName = match[1];
  const entry = RESPONSIVE_MAP[baseName];
  if (!entry) return null;

  return {
    avifSrcSet: entry.widths.map((w) => `/images/${baseName}-${w}.avif ${w}w`).join(', '),
    webpSrcSet: entry.widths.map((w) => `/images/${baseName}-${w}.webp ${w}w`).join(', '),
    width: entry.width,
    height: entry.height,
  };
}
