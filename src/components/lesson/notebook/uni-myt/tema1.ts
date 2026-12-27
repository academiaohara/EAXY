/**
 * Mecánica y Termodinámica; Tema 1 (magnitudes y cinemática): datos y corrección de los retos de las ocho lecciones.
 * Los retos se resuelven solo manipulando el dibujo; aquí se comprueba el estado al que se ha llevado.
 */

export const LEVEL = "Mecánica y Termodinámica; Tema 1";

export type Check = { ok: boolean; message: string };
type Par = [number, number];
const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;

// ── 1. Dimensiones ──────────────────────────────────────────────────────
/** Exponentes de L, M y T. */
export type Dim = readonly [number, number, number];
export const BASES = ["L", "M", "T"] as const;
/** F = G·m₁·m₂/r²: las barras de la derecha empiezan en las de m₁m₂/r² y hay que llevarlas a las de la fuerza. */
export const R1 = { fuerza: [1, 1, -2] as Dim, resto: [-2, 2, 0] as Dim, min: -3, max: 3 } as const;
/** Exponentes de G que corresponden a unas barras del segundo miembro. */
export const dimG = (barras: Dim): Dim => [barras[0] - R1.resto[0], barras[1] - R1.resto[1], barras[2] - R1.resto[2]];
export function checkR1(barras: Dim): Check {
  const mal = BASES.filter((_, k) => barras[k] !== R1.fuerza[k]);
  if (mal.length === 0) return { ok: true, message: "Los dos miembros tienen las mismas dimensiones, así que G tiene dimensiones L³M⁻¹T⁻²: en el SI, m³/(kg·s²)." };
  return { ok: false, message: `Aún no es homogénea: los dos miembros no coinciden en el exponente de ${mal.length > 1 ? `${mal.slice(0, -1).join(", ")} y ${mal[mal.length - 1]}` : mal[0]}.` };
}

// ── 2. Vector velocidad ─────────────────────────────────────────────────
/** r = (2t; 4t − t²). En t = 1 está en (2; 3) y su velocidad es (2; 2): la punta va a (4; 5). */
export const R2 = { r: (t: number): Par => [2 * t, 4 * t - t * t], punto: [2, 3] as Par, punta: [4, 3] as Par, min: [0, 0] as Par, max: [7, 5] as Par } as const;
export function checkR2(punta: Par): Check {
  const vx = punta[0] - R2.punto[0];
  const vy = punta[1] - R2.punto[1];
  if (vx === 2 && vy === 2) return { ok: true, message: "La velocidad es (2; 2) m/s: tangente a la trayectoria y en el sentido en que se recorre." };
  if (vx === 0 && vy === 0) return { ok: false, message: "La velocidad no es nula en ese instante: deriva cada coordenada y sustituye t = 1." };
  if (vx !== vy) return { ok: false, message: "El vector no es tangente a la trayectoria: revisa la derivada de cada coordenada en t = 1." };
  if (vx < 0) return { ok: false, message: "Es tangente, pero va al revés: la partícula avanza hacia la derecha." };
  return { ok: false, message: "La dirección es la buena, pero no el módulo: la componente x vale 2 m/s." };
}

// ── 3. Componentes intrínsecas ──────────────────────────────────────────
/** v = 3 en la dirección x y a = (2; 3): a_n = 3 y el radio de curvatura es 9/3 = 3. */
export const R3 = { v: 3, a: [2, 3] as Par, min: 1, max: 5, step: 0.5, initial: 1.5 } as const;
export const radioCurvatura = (v: number, an: number) => (v * v) / an;
export function checkR3(radio: number): Check {
  const bueno = radioCurvatura(R3.v, R3.a[1]);
  if (near(radio, bueno)) return { ok: true, message: "Radio 3 m: es v² entre la componente normal, 9/3. La componente tangencial no influye en la curvatura." };
  if (radio < bueno) return { ok: false, message: "Círculo demasiado cerrado: para girar así a 3 m/s haría falta una aceleración normal mayor." };
  return { ok: false, message: "Círculo demasiado abierto: con esa aceleración normal la trayectoria se curva más." };
}

// ── 4. De la aceleración a la velocidad ─────────────────────────────────
/** v₀ = 1; a = 2 de 0 a 2 s y a = −1 de 2 a 4 s: v(2) = 5 y v(4) = 3. */
export const R4 = { v0: 1, a1: 2, a2: -1, min: -1, max: 6, step: 0.5, initial: { v2: 2, v4: 2 } } as const;
export function checkR4(v2: number, v4: number): Check {
  if (!near(v2, 5)) return { ok: false, message: "En t = 2 s: el área bajo la aceleración en los dos primeros segundos es lo que aumenta la velocidad desde 1 m/s." };
  if (!near(v4, 3)) return { ok: false, message: "En t = 2 s está bien. Entre 2 y 4 s el área queda bajo el eje, así que la velocidad disminuye en esa cantidad." };
  return { ok: true, message: "v(2) = 1 + 4 = 5 m/s y v(4) = 5 − 2 = 3 m/s: cada tramo suma el área de la aceleración con su signo." };
}

// ── 5. Frenada ──────────────────────────────────────────────────────────
/** A 20 m/s con a = −4 m/s² hacen falta 400/8 = 50 m; el muro está en x = 100 m. */
export const R5 = { v0: 20, a: 4, muro: 100, min: 0, max: 90, step: 5, initial: 80 } as const;
export const frenada = (v0: number, a: number) => (v0 * v0) / (2 * a);
export function checkR5(x: number): Check {
  const fin = x + frenada(R5.v0, R5.a);
  if (near(fin, R5.muro)) return { ok: true, message: "Necesita 50 m para parar, así que el último punto para empezar a frenar está a 50 m del muro." };
  if (fin > R5.muro) return { ok: false, message: "Choca: al llegar al muro aún lleva velocidad. La distancia de frenado es v₀²/(2a)." };
  return { ok: false, message: "Se para antes del muro, pero se puede empezar a frenar más tarde." };
}

// ── 6. Movimiento circular ──────────────────────────────────────────────
/** R = 2, ω = 1 y α = 0,5 en (2; 0), en sentido antihorario: a_t = 1 hacia arriba y a_n = 2 hacia el centro. */
export const R6 = { R: 2, w: 1, alfa: 0.5, punto: [2, 0] as Par, punta: [2, 1] as Par, min: [-1, -2] as Par, max: [4, 2] as Par } as const;
export function checkR6(punta: Par): Check {
  const an = R6.punto[0] - punta[0];
  const at = punta[1] - R6.punto[1];
  if (an === 2 && at === 1) return { ok: true, message: "Componente normal 2 m/s² hacia el centro y tangencial 1 m/s² en el sentido del giro." };
  if (an === 0) return { ok: false, message: "Falta la componente normal: en una circunferencia siempre hay aceleración hacia el centro, aunque ω no cambie." };
  if (an < 0) return { ok: false, message: "La componente normal apunta hacia fuera: tiene que ir hacia el centro." };
  if (an !== 2) return { ok: false, message: "La componente normal no vale eso: es ω²R." };
  return { ok: false, message: "La componente normal está bien. La tangencial es αR y, como gira cada vez más deprisa, va en el sentido del giro." };
}

// ── 7. Coordenadas polares ──────────────────────────────────────────────
/** En (0; 2), con ρ = 2, ρ′ = 1 y θ′ = 1: v = 1·u_ρ + 2·u_θ = (−2; 1), punta en (−2; 3). */
export const R7 = { punto: [0, 2] as Par, dRho: 1, dTheta: 1, punta: [1, 3] as Par, min: [-3, 0] as Par, max: [3, 4] as Par } as const;
export function checkR7(punta: Par): Check {
  const radial = punta[1] - R7.punto[1];
  const angular = R7.punto[0] - punta[0];
  if (radial === 1 && angular === 2) return { ok: true, message: "1 m/s alejándose del origen y ρθ′ = 2 m/s en el sentido en que crece θ." };
  if (radial !== 1) return { ok: false, message: "La componente radial es ρ′: 1 m/s alejándose del origen." };
  if (angular < 0) return { ok: false, message: "θ crece en sentido antihorario: en ese punto, eso es hacia la izquierda." };
  return { ok: false, message: "La componente angular no es θ′, sino ρθ′: hay que multiplicar por la distancia al origen." };
}

// ── 8. Tiro parabólico ──────────────────────────────────────────────────
/** Con g = 10 m/s² hay que pasar por (40; 20). Valen (20; 20), (10; 25) y (40; 25). */
export const R8 = { g: 10, blanco: [40, 20] as Par, v: [25, 10] as Par, min: [5, 5] as Par, max: [45, 35] as Par, step: 5 } as const;
/** Altura del proyectil al pasar por la vertical x. */
export const alturaTiro = (v: Par, x: number) => {
  const t = x / v[0];
  return v[1] * t - (R8.g * t * t) / 2;
};
export function checkR8(v: Par): Check {
  const y = alturaTiro(v, R8.blanco[0]);
  if (Math.abs(y - R8.blanco[1]) < 0.01) return { ok: true, message: "Da en el blanco. No es la única solución: hay otras velocidades iniciales que también pasan por ese punto." };
  if (y < 0) return { ok: false, message: "Cae al suelo antes de llegar a la vertical del blanco." };
  return { ok: false, message: y < R8.blanco[1] ? "Pasa por debajo del blanco." : "Pasa por encima del blanco." };
}
