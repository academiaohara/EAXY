/**
 * Paleta de animaciones: por defecto Manim (pizarra oscura); dentro de `.hoja-cuaderno`
 * las variables `--anim-*` cambian a tinta nativa sobre papel cuadriculado (sin `filter: invert`).
 */
export const MANIM = {
  blue: "var(--anim-blue, #58c4dd)",
  green: "var(--anim-green, #83c167)",
  yellow: "var(--anim-yellow, #ffd866)",
  red: "var(--anim-red, #fc6255)",
  orange: "var(--anim-orange, #ff862f)",
  purple: "var(--anim-purple, #c59bd6)",
  ink: "var(--anim-ink, #ffffff)",
  muted: "var(--anim-muted, #b8c2d0)",
  grid: "var(--anim-grid, #3d4f66)",
  surface: "var(--anim-surface, #1a2332)",
  panel: "var(--anim-panel, #222f43)",
} as const;

export type ManimColor = keyof typeof MANIM;
