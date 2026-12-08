/** Piezas comunes del tema 12 «Fuerzas gravitatorias» de Física y Química 1.º Bachillerato. */

/** Entero redondeado con los miles separados por un espacio a partir de cinco cifras: 2000, 16 000, 345 600. */
export const miles = (n: number) => {
  const t = String(Math.round(n));
  return t.length < 5 ? t : t.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
};
