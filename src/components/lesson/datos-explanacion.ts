/**
 * Datos compartidos por el dibujo `d2-7-explanacion` y la práctica `explanacion-desmonte` (DT2, tema 7).
 * Módulo sin dependencias para no crear importaciones circulares entre diagramas y mesa de dibujo.
 */
type Pt = [number, number];
/** Terreno plano de prueba: cota c a lo largo de la recta y = 300 − 75(c − 10,6) + 0,25(x − 300). */
export const EXPLANACION = (() => {
  const curva = (c: number): [Pt, Pt] => { const y = (x: number) => 300 - 75 * (c - 10.6) + 0.25 * (x - 300); return [[60, y(60)], [580, y(580)]]; };
  const borde: [Pt, Pt] = [[120, 300], [560, 300]];
  const i = 30; // intervalo del talud 1:1 a la escala del dibujo (30 por metro)
  const ceros: Pt[] = [[120, 300], [300, 270], [480, 240]];
  return { curva, borde, i, ceros };
})();
