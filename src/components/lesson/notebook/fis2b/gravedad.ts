/** Piezas comunes del tema 1 «Campo gravitatorio» de Física 2.º Bachillerato. */

export { miles } from "../fq1b/gravedad";

/** G·M de la Tierra redondeado, en m³/s² (el que usan los retos del tema). */
export const GM_EARTH = 4e14;

/** Redondeo a seis decimales para comparar sin errores de coma flotante. */
export const round6 = (n: number) => Math.round(n * 1e6) / 1e6;

/** Periodo de una órbita circular de radio r (m) alrededor de un astro de G·M dado (m³/s²), en segundos. */
export const period = (r: number, gm: number) => 2 * Math.PI * Math.sqrt((r * r * r) / gm);
