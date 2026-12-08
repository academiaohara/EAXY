/**
 * 4.º ESO A · 14 Cálculo de probabilidades (n4a-105 a n4a-112): datos y
 * correcciones de los retos, sin React, para los tests.
 */

export type Check = { ok: boolean; message: string };

export const es = (n: number, digits = 2) =>
  n.toLocaleString("es-ES", { maximumFractionDigits: digits }).replace("-", "−");
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
/** Fracción irreducible como texto: 6/36 → «1/6». */
export const frac = (a: number, b: number) => {
  const g = gcd(a, b) || 1;
  return b / g === 1 ? String(a / g) : `${a / g}/${b / g}`;
};
const sameSet = (a: number[], b: number[]) => a.length === b.length && [...a].sort((x, y) => x - y).every((v, i) => v === [...b].sort((x, y) => x - y)[i]);

/** Generador con semilla (igual en servidor y navegador). */
export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** n4a-105 · Chincheta: «punta arriba» con probabilidad real 0,37. Tiradas reproducibles. */
export const P_CHINCHETA = 0.37;
export function tiradas(n: number) {
  const r = seeded(2026);
  let ups = 0;
  for (let i = 0; i < n; i++) if (r() < P_CHINCHETA) ups++;
  return ups;
}
export function checkEstimacion(n: number, estimate: number): Check {
  if (n < 100) return { ok: false, message: `Con ${n} tiradas la frecuencia todavía cambia mucho. Lanza al menos 100 veces antes de estimar.` };
  const h = tiradas(n) / n;
  if (Math.abs(estimate - h) <= 0.05) {
    return { ok: true, message: `Conseguido: en ${n} tiradas salió punta arriba ${tiradas(n)} veces, h = ${es(h, 3)}. Tu estimación ${es(estimate)} está cerca de la frecuencia relativa.` };
  }
  return { ok: false, message: `Tu estimación es ${es(estimate)}, pero la frecuencia relativa de «punta arriba» es ${es(h, 3)}. Coloca P cerca de ella.` };
}

/** n4a-106 · Dodecaedro 1..12: suceso «número primo». */
export const PRIMOS_12 = [2, 3, 5, 7, 11];
export function checkPrimos(marked: number[]): Check {
  if (sameSet(marked, PRIMOS_12)) return { ok: true, message: "Conseguido: 2, 3, 5, 7 y 11 son primos. P[primo] = 5/12." };
  const extra = marked.filter((n) => !PRIMOS_12.includes(n));
  const missing = PRIMOS_12.filter((n) => !marked.includes(n));
  if (extra.length) return { ok: false, message: `Has marcado ${extra.join(", ")}, que no ${extra.length === 1 ? "es primo" : "son primos"}. ${extra.includes(1) ? "El 1 no es primo." : ""}`.trim() };
  return { ok: false, message: `Faltan casos favorables: ${missing.length === 1 ? "hay otro primo" : `hay ${missing.length} primos más`} entre 1 y 12.` };
}

/** Casillas de dos dados: índice r · 6 + v, con r y v de 0 a 5 (dado rojo y verde). */
export const cells = (pred: (r: number, v: number) => boolean) =>
  Array.from({ length: 36 }, (_, i) => i).filter((i) => pred(Math.floor(i / 6) + 1, (i % 6) + 1));

/** n4a-107 · Dos dados: «la diferencia es mayor que 3». */
export const DIF_MAYOR_3 = cells((r, v) => Math.abs(r - v) > 3);
export function checkDiferencia(marked: number[]): Check {
  if (sameSet(marked, DIF_MAYOR_3)) return { ok: true, message: "Conseguido: 6 casillas de 36 (diferencias 4 y 5). P = 6/36 = 1/6." };
  const wrong = marked.filter((i) => !DIF_MAYOR_3.includes(i));
  if (wrong.length) {
    const i = wrong[0]!;
    const r = Math.floor(i / 6) + 1,
      v = (i % 6) + 1;
    return { ok: false, message: `La casilla (${r}, ${v}) tiene diferencia ${Math.abs(r - v)}, que no es mayor que 3.` };
  }
  return { ok: false, message: `Llevas ${marked.length} casillas y hay más con diferencia 4 o 5. Mira también las de la diagonal contraria.` };
}

/** n4a-108 · Urna de 3 verdes y 2 rojas; sale verde y no se devuelve: quedan 2 verdes y 2 rojas. */
export function checkUrnaTras(green: number, red: number): Check {
  if (green === 2 && red === 2) return { ok: true, message: "Conseguido: quedan 2 verdes y 2 rojas. Ahora P[verde] = 2/4 = 1/2, no 3/5: la 2.ª extracción depende de la 1.ª." };
  if (green === 3 && red === 2) return { ok: false, message: "Así sería con reemplazamiento. Aquí la bola verde no se devuelve." };
  return { ok: false, message: `En la urna hay ${green} verdes y ${red} rojas. Solo ha salido una bola, verde, y no se ha devuelto.` };
}

/** Resultados de tres monedas: índice binario con 1 = cara; bit 2 = 1.ª moneda. */
export const COINS3 = Array.from({ length: 8 }, (_, i) => [(i >> 2) & 1, (i >> 1) & 1, i & 1]);
/** n4a-109 · «Exactamente dos caras». */
export const DOS_CARAS = COINS3.map((c, i) => (c[0]! + c[1]! + c[2]! === 2 ? i : -1)).filter((i) => i >= 0);
export function checkDosCaras(marked: number[]): Check {
  if (sameSet(marked, DOS_CARAS)) return { ok: true, message: "Conseguido: CCX, CXC y XCC. P = 3 · (1/2)³ = 3/8." };
  const wrong = marked.filter((i) => !DOS_CARAS.includes(i));
  if (wrong.length) {
    const c = COINS3[wrong[0]!]!;
    return { ok: false, message: `${c.map((b) => (b ? "C" : "X")).join("")} tiene ${c.reduce((s, b) => s + b, 0)} caras, no exactamente 2.` };
  }
  return { ok: false, message: `Llevas ${marked.length} resultados. La cruz puede estar en cualquiera de las tres monedas.` };
}

/**
 * n4a-110 · Cuadrado de área 1: la columna V (3/5) y la R (2/5) se parten por
 * P[2.ª verde / 1.ª]. Sin reemplazamiento: tras V, 2/4; tras R, 3/4. Los cortes van en cuartos.
 */
export function checkCuadrado(cutV: number, cutR: number): Check {
  if (cutV === 2 && cutR === 3) {
    return { ok: true, message: "Conseguido: P[V y V] = 3/5 · 2/4 = 3/10 y P[R y V] = 2/5 · 3/4 = 3/10." };
  }
  if (cutV !== 2) {
    return { ok: false, message: `Tras sacar verde quedan 2 verdes de 4: la parte verde de la columna V tiene que ser 2/4, y es ${cutV}/4.` };
  }
  return { ok: false, message: `Tras sacar roja quedan 3 verdes de 4: la parte verde de la columna R tiene que ser 3/4, y es ${cutR}/4.` };
}

/** n4a-111 · Árbol de dos extracciones (VV, VR, RV, RR): «la segunda bola es verde». */
export const HOJAS = ["VV", "VR", "RV", "RR"] as const;
export function checkRamas(marked: string[]): Check {
  const want = ["VV", "RV"];
  if (marked.length === 2 && want.every((w) => marked.includes(w))) {
    return { ok: true, message: "Conseguido: P[2.ª verde] = 3/5 · 2/4 + 2/5 · 3/4 = 3/10 + 3/10 = 3/5. Igual que la 1.ª: sin ver la 1.ª bola, la 2.ª tiene la misma probabilidad." };
  }
  const wrong = marked.filter((m) => !want.includes(m));
  if (wrong.length) return { ok: false, message: `En el camino ${wrong[0]} la segunda bola es roja.` };
  return { ok: false, message: "Falta un camino: la segunda puede ser verde tanto si la primera fue verde como si fue roja." };
}

/** n4a-112 · Dos dados: «un 6 en alguno de los dos». */
export const ALGUN_6 = cells((r, v) => r === 6 || v === 6);
export function checkAlgun6(marked: number[]): Check {
  if (sameSet(marked, ALGUN_6)) return { ok: true, message: "Conseguido: 11 casillas. P = 11/36 = 1 − (5/6)², el contrario de «ningún 6»." };
  const wrong = marked.filter((i) => !ALGUN_6.includes(i));
  if (wrong.length) return { ok: false, message: `La casilla (${Math.floor(wrong[0]! / 6) + 1}, ${(wrong[0]! % 6) + 1}) no tiene ningún 6.` };
  return {
    ok: false,
    message: `Llevas ${marked.length} casillas. Cuentan toda la fila y toda la columna del 6 (el (6, 6) una sola vez).`,
  };
}
