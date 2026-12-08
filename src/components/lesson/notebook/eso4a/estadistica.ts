/**
 * 4.º ESO A · 13 Estadística (n4a-97 a n4a-104): datos y correcciones de los
 * retos, sin React, para los tests.
 */

export type Check = { ok: boolean; message: string };

/** Número en español: coma decimal, espacio fino en los miles (desde 10 000) y signo menos tipográfico. */
export const es = (n: number, digits = 2) =>
  n.toLocaleString("es-ES", { maximumFractionDigits: digits }).replace(/\./g, " ").replace("-", "−");
const close = (a: number, b: number, eps = 1e-9) => Math.abs(a - b) < eps;

export const mean = (xs: number[]) => xs.reduce((s, x) => s + x, 0) / xs.length;
export const variance = (xs: number[]) => {
  const m = mean(xs);
  return xs.reduce((s, x) => s + (x - m) ** 2, 0) / xs.length;
};

/**
 * Posición del percentil k en N datos ordenados (criterio del curso): si
 * N · k / 100 es entero, media de ese dato y el siguiente; si no, el dato
 * siguiente a esa posición.
 */
export function percentile(sorted: number[], k: number) {
  const pos = (sorted.length * k) / 100;
  if (Number.isInteger(pos)) return (sorted[pos - 1]! + sorted[pos]!) / 2;
  return sorted[Math.ceil(pos) - 1]!;
}

/** n4a-97 · Muestra de 6 de 24 alumnos repartida como la población: 12, 8 y 4 → 3, 2 y 1. */
export const CLASES = [
  { name: "A", size: 12 },
  { name: "B", size: 8 },
  { name: "C", size: 4 },
] as const;
export function checkMuestra(counts: number[]): Check {
  const total = counts.reduce((s, c) => s + c, 0);
  if (total !== 6) return { ok: false, message: `La muestra tiene ${total} alumnos y tiene que tener 6.` };
  const want = [3, 2, 1];
  const wrong = CLASES.filter((_, i) => counts[i] !== want[i]);
  if (wrong.length === 0) {
    return { ok: true, message: "Conseguido: 6 es la cuarta parte de 24, así que se toma la cuarta parte de cada clase: 3, 2 y 1." };
  }
  const c = wrong[0]!;
  const i = CLASES.indexOf(c);
  return {
    ok: false,
    message: `La clase ${c.name} tiene ${c.size} de los 24 alumnos (${es((c.size / 24) * 100, 1)} %), pero en tu muestra tiene ${counts[i]} de 6. La muestra tiene que repartirse igual que la población.`,
  };
}

/** n4a-98 · Estaturas de 20 alumnos e histograma en intervalos de 5 cm desde 150. */
export const ESTATURAS = [151, 153, 156, 157, 158, 159, 160, 161, 162, 162, 163, 164, 166, 167, 168, 168, 171, 172, 174, 158];
export const INTERVALOS = [150, 155, 160, 165, 170, 175];
export const freqs = () =>
  INTERVALOS.slice(0, -1).map((a, i) => ESTATURAS.filter((x) => x >= a && x < INTERVALOS[i + 1]!).length);
export function checkHistograma(bars: number[]): Check {
  const f = freqs();
  const i = f.findIndex((v, k) => v !== bars[k]);
  if (i < 0) return { ok: true, message: `Conseguido: las frecuencias son ${f.join(", ")} y suman 20.` };
  return {
    ok: false,
    message: `La barra de [${INTERVALOS[i]}, ${INTERVALOS[i + 1]}) mide ${bars[i]}, y ese no es el número de datos del intervalo. Cuenta los puntos que caen en él (el extremo derecho no entra).`,
  };
}

/** n4a-99 · El punto de apoyo que equilibra los datos es la media. */
export const DATOS_MEDIA = [2, 3, 3, 5, 7, 10];
export function checkEquilibrio(fulcrum: number): Check {
  const m = mean(DATOS_MEDIA);
  if (close(fulcrum, m)) return { ok: true, message: `Conseguido: x̄ = 30/6 = 5. Las desviaciones a la izquierda (−3, −2, −2) y a la derecha (2, 5) suman 0.` };
  const sum = DATOS_MEDIA.reduce((s, x) => s + (x - fulcrum), 0);
  return {
    ok: false,
    message: `Con el apoyo en ${es(fulcrum, 1)}, las desviaciones suman ${es(sum, 1)}: la regla cae hacia la ${sum > 0 ? "derecha" : "izquierda"}.`,
  };
}

/** n4a-100 · Cuatro datos (enteros de 0 a 10) con media 5 y desviación típica 2. */
export function checkDesviacion(xs: number[]): Check {
  const m = mean(xs);
  if (!close(m, 5)) return { ok: false, message: `La media es ${es(m)}, no 5. Primero ajusta los datos para que sumen 20.` };
  const v = variance(xs);
  if (!close(v, 4)) {
    return {
      ok: false,
      message: `Media 5, pero la varianza es ${es(v)} y σ = √${es(v)}${Number.isInteger(Math.sqrt(v)) ? ` = ${es(Math.sqrt(v))}` : ` ≈ ${es(Math.sqrt(v))}`}. Para σ = 2 la varianza tiene que ser 4: los cuadrados de las desviaciones tienen que sumar 16.`,
    };
  }
  return { ok: true, message: `Conseguido: media 5 y varianza ${xs.map((x) => `${es((x - 5) ** 2)}`).join(" + ")} = 16, entre 4 = 4. σ = 2.` };
}

/** n4a-101 · Grupo A: x̄ = 160, σ = 8 (C.V. = 5 %). Grupo B: x̄ = 120. σ de B con el mismo C.V. */
export function checkCV(sigmaB: number): Check {
  const cv = (sigmaB / 120) * 100;
  if (close(sigmaB, 6)) return { ok: true, message: "Conseguido: 6/120 = 0,05 = 5 %, el mismo C.V. que A (8/160)." };
  return {
    ok: false,
    message: `Con σ = ${es(sigmaB, 1)}, el C.V. de B es ${es(sigmaB, 1)}/120 ${Number.isInteger(cv * 100) ? "=" : "≈"} ${es(cv, 2)} %, y el de A es 8/160 = 5 %.`,
  };
}

/** n4a-102 · Cuartiles de 11 datos ordenados. */
export const DATOS_Q = [3, 4, 4, 5, 6, 7, 8, 8, 9, 11, 12];
export function checkCuartiles(q1: number, me: number, q3: number): Check {
  const t = [percentile(DATOS_Q, 25), percentile(DATOS_Q, 50), percentile(DATOS_Q, 75)];
  const names = ["Q₁", "Me", "Q₃"];
  const got = [q1, me, q3];
  const pos = [2.75, 5.5, 8.25];
  const i = got.findIndex((g, k) => !close(g, t[k]!));
  if (i < 0) return { ok: true, message: "Conseguido: Q₁ = 4 (3.er dato), Me = 7 (6.º dato) y Q₃ = 9 (9.º dato)." };
  return {
    ok: false,
    message: `${names[i]} está en ${es(got[i]!, 1)}. Su posición es 11 · ${[0.25, 0.5, 0.75][i]!.toLocaleString("es-ES")} = ${es(pos[i]!)}, que no es entera: se toma el dato ${Math.ceil(pos[i]!)}.º.`,
  };
}

/** n4a-103 · Caja de Q₁ = 160,5 a Q₃ = 169,5: el bigote derecho llega al mayor dato que no pasa de 183. */
export const ESTATURAS_CLASE = [149, 150, 154, 156, 160, 161, 162, 163, 164, 165, 166, 167, 168, 168, 169, 170, 171, 172, 175, 189];
export function checkBigote(end: number): Check {
  if (close(end, 175)) {
    return { ok: true, message: "Conseguido: el límite es 169,5 + 1,5 · 9 = 183. El bigote llega a 175, el mayor dato por debajo; 189 queda fuera, como atípico." };
  }
  if (end > 175) {
    return { ok: false, message: `El bigote no puede acabar en ${es(end, 1)}: tiene que acabar en un dato, y 189 pasa del límite 169,5 + 1,5 · 9 = 183.` };
  }
  return { ok: false, message: `El bigote acaba en ${es(end, 1)}, pero hay datos más altos que no pasan del límite 183. Llega hasta el mayor de ellos.` };
}

/** n4a-104 · Percentil 60 de las 15 notas del grupo A. */
export const NOTAS_A = [18, 20, 22, 22, 23, 24, 25, 25, 27, 28, 30, 30, 31, 32, 35];
export function checkPercentil(p: number): Check {
  if (close(p, 27.5)) return { ok: true, message: "Conseguido: 15 · 0,6 = 9 es entero, así que P₆₀ es la media de los datos 9.º y 10.º: (27 + 28)/2 = 27,5." };
  return { ok: false, message: `Has puesto P₆₀ en ${es(p, 1)}. Calcula su posición: 15 · 60/100 = 9. Si es entera, se hace la media de ese dato y el siguiente.` };
}
