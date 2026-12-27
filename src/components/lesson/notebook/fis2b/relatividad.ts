import { round6 } from "./gravedad";

/** Cálculo común del tema 8 «Relatividad» de Física 2.º Bachillerato. */

export const C_LIGHT = 3e8;

/** Factor de Lorentz para una velocidad β = v / c. */
export const gamma = (beta: number) => round6(1 / Math.sqrt(1 - beta * beta));
