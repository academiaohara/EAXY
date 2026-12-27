/** Estadística; Tema 3: datos, cuentas y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";
import type { Masa } from "./barras";

export const LEVEL = "Estadística; Tema 3";
const es = (v: number) => String(v).replace(".", ",").replace("-", "−");

/** Media, varianza y desviación de una variable discreta. */
export function resumen(masas: readonly Masa[]) {
  const media = masas.reduce((s, m) => s + m.v * m.p, 0);
  const cuadrados = masas.reduce((s, m) => s + m.v * m.v * m.p, 0);
  const varianza = cuadrados - media * media;
  return { media, cuadrados, varianza, sigma: Math.sqrt(varianza) };
}

/** Averías al día (lección 1): media 1,6 y desviación 0,9165. */
export const AVERIAS: readonly Masa[] = [{ v: 0, p: 0.1 }, { v: 1, p: 0.4 }, { v: 2, p: 0.3 }, { v: 3, p: 0.2 }];
/** Ingreso por persona en un polideportivo (ejercicio). */
export const INGRESO: readonly Masa[] = [{ v: 1, p: 0.1 }, { v: 2, p: 0.3 }, { v: 4, p: 0.4 }, { v: 6, p: 0.2 }];
/** Variable de la función escalonada (ejercicio). */
export const ESCALERA: readonly Masa[] = [{ v: 0, p: 0.4 }, { v: 1, p: 0.35 }, { v: 3, p: 0.25 }];

/** Reparto de la suma de `n` dados. */
export function sumaDados(n: number): Masa[] {
  let p = [1];
  for (let k = 0; k < n; k += 1) {
    const s = Array.from({ length: p.length + 5 }, () => 0);
    p.forEach((a, i) => { for (let c = 0; c < 6; c += 1) s[i + c]! += a / 6; });
    p = s;
  }
  return p.map((a, i) => ({ v: n + i, p: a }));
}

/* Reto 2: recta de densidad en [0; 2] que sale de 0,25; se arrastra su altura final. */
export const R2 = { inicio: 0.25, objetivo: 0.75, min: 0, max: 2, paso: 0.25, inicial: 1.5 } as const;
export function checkR2(h: number): Check {
  const area = R2.inicio + h;
  if (h === R2.objetivo) return { ok: true, message: "Eso es: el área vale 2 · (0,25 + 0,75) / 2 = 1. La pendiente es k = 0,25." };
  if (h === 1) return { ok: false, message: "Has puesto la altura en 1. Lo que vale 1 es el área, no la altura." };
  return { ok: false, message: `El área bajo la recta vale ${es(area)}. ${area > 1 ? "Sobra: baja" : "Falta: sube"} el extremo hasta que valga 1.` };
}

/* Reto 3: «más de 1 y como mucho 4» en una binomial (6; 0,4). */
export const R3 = { n: 6, p: 0.4, objetivo: [2, 3, 4] as readonly number[] } as const;
export function checkR3(sel: readonly number[]): Check {
  if (!sel.length) return { ok: false, message: "No has marcado ningún valor." };
  if (sel.includes(1) || sel.includes(0)) return { ok: false, message: "«Más de 1» deja fuera el 0 y el 1." };
  if (sel.includes(5) || sel.includes(6)) return { ok: false, message: "«Como mucho 4» deja fuera el 5 y el 6." };
  if (!sel.includes(4)) return { ok: false, message: "«Como mucho 4» sí incluye el 4." };
  if (sel.length < 3) return { ok: false, message: "Falta algún valor entre los dos límites." };
  return { ok: true, message: "Eso es: 2, 3 y 4. La probabilidad es la suma de esas tres barras." };
}

/* Reto 4: destipificar. N(50; 4) y P(Z < 2) = 0,9772. */
export const R4 = { mu: 50, sigma: 4, objetivo: 58, min: 38, max: 62, inicial: 50 } as const;
export function checkR4(x: number): Check {
  if (x === R4.objetivo) return { ok: true, message: "Eso es: x = 50 + 2 · 4 = 58 mm." };
  if (x === 42) return { ok: false, message: "La distancia está bien, pero al otro lado: a la izquierda de 42 solo queda el 2,28 %." };
  if (x === 52) return { ok: false, message: "Has sumado 2 mm. El 2 son desviaciones, y cada una mide 4 mm." };
  return { ok: false, message: `Has dejado el límite en ${es(x)} mm, a ${es((x - R4.mu) / R4.sigma)} desviaciones de la media. Tienen que ser 2.` };
}

/* Reto 6: despejar el tiempo. Media 5 min y P(T > t) = e^(−2). */
export const R6 = { media: 5, objetivo: 10, min: 0, max: 25, paso: 0.5, inicial: 2 } as const;
export function checkR6(t: number): Check {
  if (t === R6.objetivo) return { ok: true, message: "Eso es: t / 5 = 2, así que t = 10 min." };
  if (t === 2.5) return { ok: false, message: "Has dividido 5 entre 2. El exponente es t / 5 y tiene que valer 2." };
  return { ok: false, message: `Con t = ${es(t)}, el exponente t / 5 vale ${es(Number((t / 5).toFixed(2)))}. Tiene que valer 2.` };
}

/* Reto 7: un aviso cada 10 min de media; P(al menos 3 en 20 min) por el complementario. */
export const R7 = { opciones: [10, 20, 0.5, 2] as readonly number[], lambda: 2, objetivo: [0, 1, 2] as readonly number[] } as const;
export function checkR7(lambda: number, sel: readonly number[]): Check {
  if (lambda !== R7.lambda) return { ok: false, message: `La media no puede ser ${es(lambda)}: con un aviso cada 10 min, cuenta cuántos esperas en 20 min.` };
  if (sel.join() === R7.objetivo.join()) return { ok: true, message: "Eso es: media 2, y se resta a 1 lo que suman 0, 1 y 2 avisos." };
  if (sel.includes(3)) return { ok: false, message: "La media está bien. Pero «al menos 3» incluye el 3, así que esa barra no se resta." };
  return { ok: false, message: "La media está bien. Marca lo contrario de «al menos 3»: todos los valores menores que 3." };
}
