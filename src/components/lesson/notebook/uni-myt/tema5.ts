/**
 * Mecánica y Termodinámica; Tema 5 (termometría y calorimetría): datos y corrección de los retos de las ocho lecciones.
 * Los retos se resuelven solo manipulando el dibujo.
 */

export const LEVEL = "Mecánica y Termodinámica; Tema 5";

export type Check = { ok: boolean; message: string };
const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;
const coma = (v: number, d = 2) => String(Number(v.toFixed(d))).replace(".", ",").replace("-", "−");

// ── 1. Escalas ──────────────────────────────────────────────────────────
/** Termómetro sin graduar: la columna mide 4 cm a 0 °C y 24 cm a 100 °C. A 35 °C mide 11 cm. */
export const R1 = { x0: 4, x100: 24, t: 35, min: 2, max: 26, step: 1, initial: 20 } as const;
export const grados = (x: number) => (100 * (x - R1.x0)) / (R1.x100 - R1.x0);
export function checkR1(x: number): Check {
  const t = grados(x);
  if (near(t, R1.t)) return { ok: true, message: "Son 20 cm para 100 °C: 0,2 cm por grado. A 35 °C, 4 + 7 = 11 cm." };
  if (x === 7) return { ok: false, message: "7 cm es lo que sube desde la marca de 0 °C, y esa marca está a 4 cm." };
  return { ok: false, message: `Con ${x} cm marcaría ${coma(t)} °C. Calcula cuántos centímetros corresponden a cada grado.` };
}

// ── 2. Dilatación ───────────────────────────────────────────────────────
/** Raíles de 10 m colocados a 10 °C que llegan a 60 °C, con α = 1,2·10⁻⁵ °C⁻¹: crecen 6 mm. Hueco en mm. */
export const R2 = { L: 10, alfa: 1.2e-5, t0: 10, t1: 60, min: 0, max: 12, step: 1, initial: 2 } as const;
export const crece = () => 1000 * R2.alfa * R2.L * (R2.t1 - R2.t0);
export function checkR2(mm: number): Check {
  if (near(mm, crece())) return { ok: true, message: "1,2 · 10⁻⁵ · 10 · 50 = 0,006 m: cada raíl crece 6 mm y la junta se cierra justo a 60 °C." };
  if (mm === 7) return { ok: false, message: "Has contado 60 grados. El raíl se colocó a 10 °C, así que solo se calienta 50." };
  return mm < crece() ? { ok: false, message: "Los raíles se tocan antes de llegar a 60 °C y se empujan." } : { ok: false, message: "No se tocan, pero sobra hueco. Se pide el mínimo." };
}

// ── 3. Líquidos y termómetros ───────────────────────────────────────────
/** Termómetro de mercurio: dilatación aparente 1,6·10⁻⁴ °C⁻¹ y tubo de 0,02 mm². Para 2 mm por grado, 250 mm³. */
export const R3 = { gama: 1.6e-4, A: 0.02, S: 2, min: 50, max: 400, step: 50, initial: 100 } as const;
export const sensibilidad = (V: number) => (R3.gama * V) / R3.A;
export function checkR3(V: number): Check {
  const S = sensibilidad(V);
  if (near(S, R3.S)) return { ok: true, message: "1,6 · 10⁻⁴ · 250 = 0,04 mm³ por grado. En un tubo de 0,02 mm² son 2 mm." };
  return { ok: false, message: `Así la columna se mueve ${coma(S)} mm por grado. ${S < R3.S ? "Hace falta más líquido en el depósito." : "Sobra líquido en el depósito."}` };
}

// ── 4. Calor específico ─────────────────────────────────────────────────
/** 2 kg de aluminio (900 J/(kg °C)) a 20 °C calentados 2 min con 600 W: 72 000 J, sube 40 °C y llega a 60 °C. */
export const R4 = { m: 2, c: 900, P: 600, min: 20, max: 120, step: 10, initial: 100, t0: 20, tiempo: 2 } as const;
export const llega = () => R4.t0 + (R4.P * 60 * R4.tiempo) / (R4.m * R4.c);
export function checkR4(T: number): Check {
  if (near(T, llega())) return { ok: true, message: "Q = 600 · 120 = 72 000 J. Entre 2 · 900 = 1800 J/°C, sube 40 °C: de 20 a 60." };
  if (T === 40) return { ok: false, message: "40 °C es lo que sube. Falta sumar la temperatura inicial." };
  return { ok: false, message: `Para llegar a ${T} °C harían falta ${coma((R4.m * R4.c * (T - R4.t0)) / 1000)} kJ. Calcula los que da la resistencia en 2 minutos.` };
}

// ── 5. Mezclas ──────────────────────────────────────────────────────────
/** 3 kg de agua a 20 °C con m kg a 80 °C; para que la mezcla quede a 40 °C, m = 1,5 kg. */
export const R5 = { m1: 3, t1: 20, t2: 80, t: 40, min: 0.5, max: 4, step: 0.5, initial: 3 } as const;
export const mezcla = (m: number) => (R5.m1 * R5.t1 + m * R5.t2) / (R5.m1 + m);
export function checkR5(m: number): Check {
  const t = mezcla(m);
  if (near(t, R5.t)) return { ok: true, message: "La fría sube 20 °C y la caliente baja 40: 3 · 20 = 1,5 · 40. La mitad de masa con el doble de salto." };
  return { ok: false, message: `Con ${coma(m)} kg la mezcla queda a ${plain(t)} °C. ${t < R5.t ? "Hace falta más agua caliente." : "Sobra agua caliente."}` };
}
const plain = (v: number) => coma(v, 1);

// ── 6. Calorímetro ──────────────────────────────────────────────────────
/** Equivalente en agua 50 g y 150 g de agua a 20 °C; metal de 250 g, 0,2 cal/(g °C), a 100 °C. Equilibrio a 36 °C. */
export const R6 = { A: 50, ma: 150, t0: 20, m: 250, c: 0.2, t1: 100, min: 20, max: 100, step: 2, initial: 60 } as const;
export const equilibrio = (A: number = R6.A) => ((R6.ma + A) * R6.t0 + R6.m * R6.c * R6.t1) / (R6.ma + A + R6.m * R6.c);
export function checkR6(T: number): Check {
  if (near(T, equilibrio())) return { ok: true, message: "(150 + 50) · 16 = 3200 cal gana el agua con el calorímetro, y 250 · 0,2 · 64 = 3200 cal cede el metal." };
  if (near(T, equilibrio(0))) return { ok: false, message: "40 °C saldría sin contar el calorímetro. Súmalo como 50 g más de agua." };
  const gana = (R6.ma + R6.A) * (T - R6.t0);
  const cede = R6.m * R6.c * (R6.t1 - T);
  return { ok: false, message: `A ${T} °C el agua y el calorímetro habrían ganado ${gana} cal y el metal habría cedido ${cede}. Tienen que coincidir.` };
}

// ── 7. Cambios de fase ──────────────────────────────────────────────────
/** 0,1 kg de hielo a −40 °C hasta agua a 50 °C: 2 + 8 + 5 kcal. Calor acumulado al final de cada tramo, en kcal. */
export type Tramos = [number, number, number];
export const R7 = { m: 0.1, ch: 0.5, L: 80, ca: 1, t0: -40, t1: 50, min: 0, max: 20, initial: [4, 8, 16] as Tramos } as const;
export const curva = (): Tramos => {
  const a = -R7.m * R7.ch * R7.t0;
  const b = a + R7.m * R7.L;
  return [a, b, b + R7.m * R7.ca * R7.t1];
};
export function checkR7(q: Tramos): Check {
  const c = curva();
  if (!near(q[0], c[0])) return { ok: false, message: "Revisa el primer tramo: 0,1 kg de hielo que sube 40 °C, con 0,5 kcal/(kg °C)." };
  if (!near(q[1] - q[0], c[1] - c[0])) return { ok: false, message: `El tramo horizontal mide ${q[1] - q[0]} kcal. Tiene que ser m·L.` };
  if (!near(q[2], c[2])) return { ok: false, message: `El último tramo mide ${q[2] - q[1]} kcal. Es agua líquida que sube 50 °C.` };
  return { ok: true, message: "2 kcal para calentar el hielo, 8 para fundirlo y 5 para calentar el agua: 15 kcal." };
}

// ── 8. Mezclas con hielo ────────────────────────────────────────────────
/** 0,9 kg de agua a 50 °C y hielo a −20 °C, en gramos: con 500 g se funde todo y queda agua a 0 °C. */
export const R8 = { m: 0.9, t: 50, th: -20, min: 100, max: 1000, step: 100, initial: 200 } as const;
export function checkR8(gramos: number): Check {
  const h = gramos / 1000;
  const cede = R8.m * R8.t;
  const calentar = -0.5 * h * R8.th;
  const fundir = 80 * h;
  const sobra = cede - calentar - fundir;
  if (Math.abs(sobra) < 1e-6) return { ok: true, message: "El agua cede 45 kcal al bajar a 0 °C. Cada kilo de hielo pide 10 + 80 = 90: medio kilo." };
  if (sobra > 0) return { ok: false, message: `Se funde todo, pero sobran ${coma(sobra)} kcal y la mezcla queda a ${coma(sobra / (R8.m + h), 1)} °C.` };
  return { ok: false, message: `El agua solo da 45 kcal: quedan ${coma(-sobra / 80, 2)} kg de hielo sin fundir.` };
}
