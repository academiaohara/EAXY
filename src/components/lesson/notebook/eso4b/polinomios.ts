/**
 * 4.º ESO B · 02 Polinomios y fracciones algebraicas, lecciones propias
 * (n4b-03 a n4b-11): modelos y correcciones de los retos, sin React.
 */

export type Check = { ok: boolean; message: string };

export const es = (n: number, digits = 2) =>
  (n === 0 ? 0 : n).toLocaleString("es-ES", { maximumFractionDigits: digits }).replace("-", "−");
const close = (a: number, b: number, eps = 1e-9) => Math.abs(a - b) < eps;

/** Valor de un polinomio de coeficientes [a_n, …, a_0] en x (Horner). */
export const evalPoly = (c: number[], x: number) => c.reduce((acc, k) => acc * x + k, 0);

/** Tabla de Ruffini al dividir entre x − a: fila de productos, fila de resultados (cociente y resto al final). */
export function ruffini(c: number[], a: number) {
  const mid: number[] = [];
  const bottom: number[] = [];
  c.forEach((k, i) => {
    const m = i === 0 ? 0 : bottom[i - 1]! * a;
    mid.push(m);
    bottom.push(k + m);
  });
  return { mid, bottom, quotient: bottom.slice(0, -1), rest: bottom[bottom.length - 1]! };
}

/** Escribe un polinomio: [1, −5, 7] → «x² − 5x + 7». */
export function polyText(c: number[]) {
  const n = c.length - 1;
  const sup = ["", "", "²", "³", "⁴"];
  const parts: string[] = [];
  c.forEach((k, i) => {
    if (k === 0) return;
    const d = n - i;
    const abs = Math.abs(k);
    const coef = d > 0 && abs === 1 ? "" : es(abs);
    const term = d === 0 ? es(abs) : `${coef}x${sup[d]}`;
    parts.push(parts.length === 0 ? (k < 0 ? `−${term}` : term) : `${k < 0 ? "−" : "+"} ${term}`);
  });
  return parts.join(" ") || "0";
}

/** n4b-03 · D(x) = x² − 5x + 7 = (x − 2)(x + q) + r. Solución: q = −3, r = 1. */
export function checkDivision(q: number, r: number): Check {
  if (q === -3 && r === 1) return { ok: true, message: "Conseguido: x² − 5x + 7 = (x − 2)(x − 3) + 1. Cociente x − 3 y resto 1." };
  if (r !== 1) {
    return { ok: false, message: `En x = 2 el divisor vale 0, así que d · c + r vale r = ${es(r)}. Pero D(2) = 4 − 10 + 7 = 1: el resto tiene que ser 1.` };
  }
  return {
    ok: false,
    message: `El resto ya cuadra, pero (x − 2)(x ${q < 0 ? "−" : "+"} ${es(Math.abs(q))}) da ${polyText([1, q - 2, -2 * q])}, y el término en x de D es −5x.`,
  };
}

/** n4b-04 · Ruffini para dividir 2x³ − 5x² + 3 entre x + 2: hay que poner a = −2. */
export const P04 = [2, -5, 0, 3];
export function checkRuffiniSigno(a: number): Check {
  if (a === -2) {
    const r = ruffini(P04, -2);
    return { ok: true, message: `Conseguido: x + 2 = x − (−2), así que a = −2. Cociente ${polyText(r.quotient)} y resto ${es(r.rest)}.` };
  }
  if (a === 2) return { ok: false, message: "Con a = 2 estarías dividiendo entre x − 2. Escribe el divisor como x − a: x + 2 = x − (−2)." };
  return { ok: false, message: `Con a = ${es(a)} divides entre x ${a < 0 ? "+" : "−"} ${es(Math.abs(a))}, no entre x + 2.` };
}

const sameSet = (a: number[], b: number[]) => a.length === b.length && [...a].sort((x, y) => x - y).every((v, i) => v === [...b].sort((x, y) => x - y)[i]);

/** n4b-05 · Raíces de P(x) = x³ − 2x² − 5x + 6: −2, 1 y 3. */
export const P05 = [1, -2, -5, 6];
export function checkRaices(marked: number[]): Check {
  const roots = [-2, 1, 3];
  if (sameSet(marked, roots)) return { ok: true, message: "Conseguido: P(−2) = P(1) = P(3) = 0. P(x) = (x + 2)(x − 1)(x − 3)." };
  const wrong = marked.find((m) => !roots.includes(m));
  if (wrong !== undefined) return { ok: false, message: `P(${es(wrong)}) = ${es(evalPoly(P05, wrong))}, no 0: ${es(wrong)} no es raíz.` };
  return { ok: false, message: `Llevas ${marked.length} raíz${marked.length === 1 ? "" : "es"}. Un polinomio de grado 3 puede tener hasta 3: prueba los demás divisores de 6.` };
}

/** n4b-06 · Cuadrado de lado x + b con área x² + 6x + 9: b = 3. */
export function checkCuadrado(b: number): Check {
  if (b === 3) return { ok: true, message: "Conseguido: (x + 3)² = x² + 2 · 3 · x + 3² = x² + 6x + 9." };
  return {
    ok: false,
    message: `Con lado x + ${es(b)}, el área es x² + ${es(2 * b)}x + ${es(b * b)}: ${2 * b !== 6 ? `hay ${es(2 * b)} tiras de x, no 6` : `hay ${es(b * b)} cuadraditos, no 9`}.`,
  };
}

/** n4b-07 · Factorizar x³ − 6x² + 11x − 6 = (x − 1)(x − 2)(x − 3). */
export const P07 = [1, -6, 11, -6];
export function checkFactores(r: number[]): Check {
  if (sameSet(r, [1, 2, 3])) return { ok: true, message: "Conseguido: x³ − 6x² + 11x − 6 = (x − 1)(x − 2)(x − 3)." };
  const wrong = r.find((x) => !close(evalPoly(P07, x), 0));
  if (wrong !== undefined) return { ok: false, message: `${es(wrong)} no es raíz: P(${es(wrong)}) = ${es(evalPoly(P07, wrong))}. Cada factor (x − r) necesita una raíz r.` };
  return { ok: false, message: "Has repetido una raíz. Este polinomio tiene tres raíces distintas: busca la que falta." };
}

/** n4b-08 · (x² − 4)/(x² − 2x) = (x + 2)/x salvo en x = 2: el agujero está en (2, 2). */
export function checkAgujero(x: number): Check {
  if (x === 2) return { ok: true, message: "Conseguido: en x = 2 la fracción original es 0/0. Simplificada vale (2 + 2)/2 = 2, pero la original no existe: hay un agujero en (2, 2)." };
  if (x === 0) return { ok: false, message: "En x = 0 no hay agujero: la simplificada (x + 2)/x tampoco existe ahí. Busca el valor que se va al simplificar." };
  return { ok: false, message: `En x = ${es(x)} las dos fracciones valen lo mismo. El agujero está donde se anula el factor que se ha simplificado.` };
}

/** n4b-09 · 3/(x − 1) − 2/(x + 1): cada fracción se multiplica por el denominador de la otra. */
export function checkComunDenominador(f1: string | null, f2: string | null): Check {
  if (f1 === "x + 1" && f2 === "x − 1") {
    return { ok: true, message: "Conseguido: [3(x + 1) − 2(x − 1)] / [(x − 1)(x + 1)] = (x + 5)/(x² − 1)." };
  }
  if (f1 === null || f2 === null) return { ok: false, message: "Las dos fracciones tienen que acabar con el mismo denominador: multiplica las dos." };
  return {
    ok: false,
    message: `Ahora los denominadores son (x − 1)(${f1}) y (x + 1)(${f2}). Para que coincidan, cada fracción se multiplica por el denominador de la otra.`,
  };
}

/** n4b-10 · (x² − 1)/x : (x − 1)/x² → se da la vuelta a la segunda y se tachan factores. */
export function checkCociente(flipped: boolean, crossed: string[]): Check {
  if (!flipped) return { ok: false, message: "Dividir es multiplicar por la inversa: primero da la vuelta a la segunda fracción." };
  const want = ["x − 1", "x"];
  if (crossed.length === 2 && want.every((w) => crossed.includes(w))) {
    return { ok: true, message: "Conseguido: (x − 1)(x + 1) · x · x / [x · (x − 1)] = x(x + 1) = x² + x." };
  }
  return { ok: false, message: `Has tachado ${crossed.length === 0 ? "nada" : crossed.join(" y ")}. Se pueden tachar los factores que están arriba y abajo: quedan dos parejas.` };
}

/** n4b-11 · Jardín de perímetro 70: área x(35 − x), máxima en x = 17,5. */
export function checkJardin(x: number): Check {
  const area = x * (35 - x);
  if (close(x, 17.5)) return { ok: true, message: "Conseguido: con base 17,5 m el jardín es un cuadrado y su área, 17,5² = 306,25 m², es la mayor." };
  return {
    ok: false,
    message: `Con base ${es(x, 1)} m la altura es ${es(35 - x, 1)} m y el área ${es(area)} m². Mira en la gráfica de A(x) = 35x − x² si aún puede subir.`,
  };
}
