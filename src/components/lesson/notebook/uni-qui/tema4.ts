/** Química; Tema 4: datos y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Química; Tema 4";

/** Volumen que se arrastra en los retos con émbolo, en litros enteros. */
export const EMBOLO = { min: 1, max: 12, x: 40, y: 58, w: 150, h: 216 } as const;

/** Lección 1: 6 L a 300 K; se calienta a 450 K sin cambiar la presión. */
export const R1 = { V1: 6, T1: 300, T2: 450, objetivo: 9, inicial: 6 } as const;
export function checkR1(V: number): Check {
  if (V === R1.objetivo) return { ok: true, message: "Eso es: la temperatura se ha multiplicado por 1,5 y el volumen también." };
  if (V === 4) return { ok: false, message: "Has dividido entre 1,5. A presión constante, al calentar el gas ocupa más." };
  if (V === R1.V1) return { ok: false, message: "Con el mismo volumen y más temperatura, la presión subiría." };
  return { ok: false, message: `Has dejado ${V} L. A presión constante, V/T no cambia.` };
}

/** Lección 2: 2 mol de A; se añade B hasta que la fracción molar de A sea 0,25. */
export const R2 = { nA: 2, min: 0, max: 8, inicial: 1, objetivo: 6 } as const;
export function checkR2(nB: number): Check {
  if (nB === R2.objetivo) return { ok: true, message: "Eso es: 2 de 8 moles son de A, así que su fracción molar es 0,25." };
  if (nB === 8) return { ok: false, message: "Con 8 mol de B el total es 10, no 8: la fracción molar se calcula sobre el total." };
  return { ok: false, message: `Con ${nB} mol de B el total es ${R2.nA + nB} mol, y A no es la cuarta parte.` };
}

/** Lección 4: solo vapor; 12 mmHg en 12 L y presión de vapor 24 mmHg. */
export const R4 = { k: 144, pv: 24, inicial: 12, objetivo: 6 } as const;
export function checkR4(V: number): Check {
  if (V === R4.objetivo) return { ok: true, message: "Eso es: a la mitad de volumen la presión se duplica y llega a 24 mmHg." };
  if (V > R4.objetivo) return { ok: false, message: "Todavía no está saturado: la barra del vapor no ha llegado al tope." };
  return { ok: false, message: "Te has pasado: ya hay líquido. Se pide el volumen en el que justo se satura." };
}

/** Lección 5: aire y vapor; el vapor ejerce 16 mmHg en 12 L y la presión de vapor es 32 mmHg. */
export const R5 = { kGas: 480, kVap: 192, pv: 32, inicial: 12, objetivo: 3 } as const;
export function checkR5(V: number): Check {
  if (V === R5.objetivo) return { ok: true, message: "Eso es: en 3 L solo caben como vapor 32 × 3 = 96 de las 192 unidades; la otra mitad es líquido." };
  if (V === 6) return { ok: false, message: "En 6 L justo se satura: todavía no hay líquido." };
  if (V > 6) return { ok: false, message: "Aquí no condensa nada: la barra del vapor no ha llegado al tope." };
  return { ok: false, message: V > R5.objetivo ? "Ha condensado menos de la mitad." : "Ha condensado más de la mitad." };
}
