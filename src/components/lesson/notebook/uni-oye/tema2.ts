/** Ondas y Electromagnetismo; Tema 2: datos y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";
import { potencialEsferas } from "./capas";

export const LEVEL = "Ondas y Electromagnetismo; Tema 2";

const menos = (v: number) => String(v).replace("-", "−");
/** Carga en unidades de q: 2 → «+2q», 0 → «0». */
export const enQ = (v: number) => (v === 0 ? "0" : `${v > 0 ? "+" : "−"}${Math.abs(v) === 1 ? "" : Math.abs(v)}q`);

/** 2.1: corteza con una carga en el hueco. */
export const R1 = { hueco: 2, total: 1, min: -4, max: 4 } as const;
export function checkR1(int: number, ext: number): Check {
  if (int === -R1.hueco && ext === R1.total + R1.hueco) return { ok: true, message: "Eso es: la cara interior compensa la carga del hueco y el resto de la corteza queda fuera." };
  if (int !== -R1.hueco) return { ok: false, message: "Una Gauss dentro del metal tiene E = 0: debe encerrar carga total nula. Revisa la cara interior." };
  return { ok: false, message: `Las dos caras deben sumar la carga de la corteza, ${enQ(R1.total)}. Ahora suman ${enQ(int + ext)}.` };
}

/** 2.2: esfera de radio 1 y corteza de radios 2 y 3. */
export const R2 = { qa: 2, min: -8, max: 4, solucion: -5 } as const;
export const superficiesR2 = (qb: number) => [{ r: 1, q: R2.qa }, { r: 2, q: -R2.qa }, { r: 3, q: R2.qa + qb }];
export function checkR2(qb: number): Check {
  if (Math.abs(potencialEsferas(superficiesR2(qb), 1)) < 1e-9) return { ok: true, message: "Eso es: las tres capas suman cero en la esfera." };
  if (qb === -R2.qa) return { ok: false, message: "Así es nulo el potencial de la corteza, no el de la esfera: faltan las capas interiores." };
  return { ok: false, message: "El potencial de la esfera todavía no es cero. Suma k·q/radio de las tres caras." };
}

/** 2.3: esfera a tierra dentro de una corteza aislada (radios 1, 2 y 3). */
export const R3 = { total: 5, min: -5, max: 5, solucion: -2 } as const;
export const superficiesR3 = (qa: number) => [{ r: 1, q: qa }, { r: 2, q: -qa }, { r: 3, q: R3.total + qa }];
export function checkR3(qa: number): Check {
  if (Math.abs(potencialEsferas(superficiesR3(qa), 1)) < 1e-9) return { ok: true, message: "Eso es: V = 0 en la esfera y la corteza conserva su carga." };
  if (qa === 0) return { ok: false, message: "A tierra no quiere decir sin carga: quiere decir potencial cero." };
  if (qa === -R3.total) return { ok: false, message: "La esfera no tiene que anular toda la carga de la corteza, solo su propio potencial." };
  return { ok: false, message: "El potencial de la esfera no es cero. Suma k·q/radio de las tres caras." };
}

/** 2.4: esferas de radios 2R y R unidas; carga total 6q. */
export const R4 = { total: 6, inicial: 3, solucion: 4 } as const;
export function checkR4(grande: number): Check {
  const pequena = R4.total - grande;
  if (grande === R4.solucion) return { ok: true, message: "Eso es: el doble de radio, el doble de carga, y el mismo potencial." };
  if (grande === pequena) return { ok: false, message: "Cargas iguales no dan potenciales iguales: la pequeña queda a más potencial." };
  return { ok: false, message: `La grande está a ${menos(grande)}/2 y la pequeña a ${menos(pequena)}/1 (en unidades de kq/R). Deben coincidir.` };
}

/** 2.5: C1 con la pareja C2, C3; los tres iguales a C. */
export type Union = "serie" | "paralelo";
export type Montaje = { pareja: Union; resto: Union };
export function equivalente({ pareja, resto }: Montaje): number {
  const g = pareja === "paralelo" ? 2 : 0.5;
  return resto === "paralelo" ? 1 + g : g / (1 + g);
}
export const R5 = { objetivo: 1.5, inicial: { pareja: "paralelo", resto: "serie" } as Montaje, solucion: { pareja: "serie", resto: "paralelo" } as Montaje };
export function checkR5(m: Montaje): Check {
  const c = equivalente(m);
  if (Math.abs(c - R5.objetivo) < 1e-9) return { ok: true, message: "Eso es: C/2 de la pareja en serie, más C en paralelo, son 3C/2." };
  if (c === 3) return { ok: false, message: "Todo en paralelo suma 3C: te pasas." };
  if (c < 1) return { ok: false, message: "Con C1 en serie el total queda por debajo de C. Necesitas más que C." };
  return { ok: false, message: "Ese montaje no da 3C/2. En serie se suman los inversos; en paralelo, las capacidades." };
}

/** 2.6: chapa metálica de grosor x (en octavos de d). */
export const R6 = { factor: 4, inicial: 2, solucion: 6 } as const;
export function checkR6(x: number): Check {
  if (x === R6.solucion) return { ok: true, message: "Eso es: queda d/4 de aire y C se multiplica por 4." };
  if (x === 4) return { ok: false, message: "Con media separación de chapa queda d/2 de aire: C solo se duplica." };
  if (x === 2) return { ok: false, message: "La chapa no se suma: lo que manda es el aire que queda, d − x." };
  return { ok: false, message: "Mira cuánto aire queda: C crece lo mismo que se reduce ese hueco." };
}

/** 2.7: dieléctrico εr = 2 sin batería. Factores de C, Q, V, E y U. */
export const FACTORES = ["×1", "×2", "×1/2"] as const;
export const MAGNITUDES = ["C", "Q", "V", "E", "U"] as const;
export const R7 = { inicial: [0, 0, 0, 0, 0], solucion: [1, 0, 2, 2, 2] } as const;
export function checkR7(v: readonly number[]): Check {
  if (R7.solucion.every((s, i) => v[i] === s)) return { ok: true, message: "Eso es: Q se conserva, C se duplica y V, E y U bajan a la mitad." };
  if (v[1] !== 0) return { ok: false, message: "El interruptor está abierto: la carga no tiene por dónde salir ni entrar." };
  if (v[0] !== 1) return { ok: false, message: "La capacidad depende del material: C se multiplica por εr." };
  if (v[2] !== 2) return { ok: false, message: "Con Q fija y C doble, revisa V = Q/C." };
  if (v[3] !== 2) return { ok: false, message: "Las placas no se han movido: E = V/d sigue a V." };
  return { ok: false, message: "Revisa la energía: con Q fija, U = Q²/(2C)." };
}
