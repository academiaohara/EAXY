/** Ondas y Electromagnetismo: retos de las lecciones 3.6, 6.9, 6.10 y 7.9. */
import type { Check } from "../uni-inf/tema1";

export type Reto = { inicial: number; objetivo: number; min: number; max: number; paso: number; bien: string; bajo: string; alto: string };

/** C = 100 µF; τ = 2 s pide R = 20 kΩ. */
export const RC: Reto = { inicial: 5, objetivo: 20, min: 5, max: 40, paso: 5, bien: "Eso es: τ = 20 kΩ · 100 µF = 2 s.", bajo: "Se carga demasiado deprisa: la constante de tiempo es menor de 2 s.", alto: "Se carga demasiado despacio: la constante de tiempo pasa de 2 s." };
/** L = 2 H; τ = 0,25 s pide R = 8 Ω. */
export const RL: Reto = { inicial: 2, objetivo: 8, min: 2, max: 16, paso: 2, bien: "Eso es: τ = L/R = 2/8 = 0,25 s.", bajo: "La corriente tarda demasiado: en el circuito RL, τ = L/R baja al subir R.", alto: "Ahora llega antes de tiempo: τ es menor de 0,25 s." };
/** L = 0,5 H y C = 200 µF: ω₀ = 100 rad/s. */
export const AC: Reto = { inicial: 50, objetivo: 100, min: 25, max: 200, paso: 25, bien: "Eso es: en ω = 100 rad/s las dos reactancias valen 50 Ω y se anulan.", bajo: "Todavía manda el condensador: sube la frecuencia.", alto: "Ahora manda la bobina: baja la frecuencia." };
/** ω₀ = 10 rad/s y γ = 1 s⁻¹. */
export const FORZADA: Reto = { inicial: 6, objetivo: 10, min: 2, max: 18, paso: 1, bien: "Eso es: cerca de la frecuencia propia la amplitud es máxima.", bajo: "La amplitud todavía crece si subes la frecuencia.", alto: "Te has pasado de la resonancia." };

export function checkReto(r: Reto, v: number): Check {
  return v === r.objetivo ? { ok: true, message: r.bien } : { ok: false, message: v < r.objetivo ? r.bajo : r.alto };
}

/** Amplitud forzada con F₀/m, ω₀ y γ. */
export const amplitud = (w: number, f = 4, w0 = 10, g = 1) => f / Math.hypot(w0 * w0 - w * w, 2 * g * w);
