/** Ondas y Electromagnetismo; Tema 7: datos y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Ondas y Electromagnetismo; Tema 7";

const n = (v: number) => String(v).replace(".", ",").replace("-", "−");

export const R1 = { A: 3, T: 4, t: { min: 0, max: 6 }, x: { min: -4, max: 4 }, inicial: [2, 1], solucion: [1, 3] } as const;
export function checkR1(t: number, x: number): Check {
  if (t === R1.solucion[0] && x === R1.solucion[1]) return { ok: true, message: "Eso es: sale del centro hacia arriba y en un cuarto de periodo llega a x = A = 3 cm." };
  if (x !== R1.A) return { ok: false, message: `En un máximo la elongación es la amplitud, 3 cm; has puesto ${n(x)} cm.` };
  if (t === R1.T) return { ok: false, message: "Tras un periodo entero vuelve al centro: el primer máximo llega antes." };
  return { ok: false, message: `La altura está bien, pero no el instante: desde el centro hasta el máximo pasa un cuarto de periodo, no ${n(t)} s.` };
}

export const R2 = { A0: 8, min: 0, max: 8, inicial: 6, solucion: 2 } as const;
export function checkR2(a: number): Check {
  if (a === R2.solucion) return { ok: true, message: "Eso es: 8, 4, 2. Cada periodo multiplica por el mismo factor." };
  if (a === 0) return { ok: false, message: "Has restado 4 cm cada periodo. La exponencial no resta: multiplica por el mismo factor." };
  if (a === 4) return { ok: false, message: "4 cm es la amplitud tras un solo periodo. Se pide tras dos." };
  return { ok: false, message: `Has puesto ${n(a)} cm. En cada periodo la amplitud se divide entre 2.` };
}

export const R3 = { lambda: 4, inicial: 5, min: 2, max: 7, paso: 0.5, solucion: 4 } as const;
export function checkR3(x: number): Check {
  if (x === R3.solucion) return { ok: true, message: "Eso es: con signo + avanza hacia −x y en T/4 recorre λ/4 = 1 m." };
  if (x === 6) return { ok: false, message: "La distancia está bien, pero el sentido no: con ωt + kx la onda va hacia −x." };
  if (x === R3.inicial) return { ok: false, message: "La cresta no se ha movido todavía." };
  return { ok: false, message: `La has dejado en x = ${n(x)} m. En un cuarto de periodo recorre un cuarto de λ.` };
}

export const R4 = { inicial: 2, min: 1, max: 6, paso: 0.5, solucion: 4 } as const;
export function checkR4(lam: number): Check {
  if (lam === R4.solucion) return { ok: true, message: "Eso es: la velocidad se duplica y, con la misma f, también λ." };
  if (lam === 1) return { ok: false, message: "Al tensar, la onda va más deprisa: λ crece, no baja." };
  if (lam === R4.inicial) return { ok: false, message: "La frecuencia la fija quien agita, pero λ = v/f cambia al cambiar v." };
  return { ok: false, message: `Has puesto λ = ${n(lam)} m. La velocidad va con la raíz de la tensión: √4 = 2.` };
}

/** Posiciones en doceavos de la longitud. */
export const R5 = { partes: 12, solucion: [4, 8] } as const;
export function checkR5(nodos: readonly number[]): Check {
  const s = [...nodos].sort((a, b) => a - b);
  if (s.join() === R5.solucion.join()) return { ok: true, message: "Eso es: tercer armónico, tres vientres y nodos interiores en L/3 y 2L/3." };
  if (s.length !== 2) return { ok: false, message: `Has marcado ${s.length}. El armónico n tiene n − 1 nodos entre los extremos.` };
  return { ok: false, message: "Son dos, pero los nodos reparten la cuerda en trozos iguales." };
}

export const R6 = { r1: 5, beta1: 80, inicial: 20, min: 5, max: 60, paso: 5, solucion: 50 } as const;
export const nivelR6 = (r: number) => R6.beta1 - 20 * Math.log10(r / R6.r1);
export function checkR6(r: number): Check {
  if (r === R6.solucion) return { ok: true, message: "Eso es: 20 dB menos son 100 veces menos intensidad, o sea 10 veces más lejos." };
  if (r === 10) return { ok: false, message: "Al doblar la distancia solo se pierden unos 6 dB." };
  return { ok: false, message: `A ${r} m hay ${n(Math.round(nivelR6(r) * 10) / 10)} dB. Cada 10 veces de distancia se pierden 20 dB.` };
}

export const R7 = { v: 340, inicial: 0, min: -102, max: 102, paso: 17, factor: 1.25, solucion: 68 } as const;
export function checkR7(vs: number): Check {
  if (vs === R7.solucion) return { ok: true, message: "Eso es: 340 / (340 − 68) = 1,25, con el foco acercándose." };
  if (vs < 0) return { ok: false, message: "Así el foco se aleja y la frecuencia baja. Tiene que acercarse al oyente." };
  if (vs === 85) return { ok: false, message: "Has sumado el 25 % a la velocidad del sonido. La del foco está en el denominador." };
  return { ok: false, message: `Con ${vs} m/s no sale 1,25. Plantea v / (v − v_F) = 1,25.` };
}

export const R8 = { inicial: [1, -1], solucion: [-1, 1] } as const;
export function checkR8(num: number, den: number): Check {
  if (num === -1 && den === 1) return { ok: true, message: "Eso es: al alejarse de la pared oye el eco más grave." };
  if (num === 1 && den === -1) return { ok: false, message: "Esa es la de quien corre hacia la pared: el eco saldría más agudo." };
  return { ok: false, message: "Así los dos efectos se compensan. Como receptor y como foco se está alejando." };
}
