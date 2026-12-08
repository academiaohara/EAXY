/**
 * 4.º ESO B · 11 Combinatoria (n4b-23 a n4b-30): correcciones de los retos,
 * sin React. Cada reto se construye en el dibujo; aquí solo se comprueba.
 */

export type Check = { ok: boolean; message: string };

export const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
export const V = (m: number, n: number) => fact(m) / fact(m - n);
export const Cnk = (m: number, n: number) => V(m, n) / fact(n);
export const es = (n: number) => n.toLocaleString("es-ES").replace(/\./g, " ");

const key = (xs: number[]) => xs.join(",");
const distinct = (rows: number[][]) => new Set(rows.map(key)).size;

/** n4b-23 · Tabla de dos entradas para dado (6) y moneda (2). */
export function checkTabla(cols: number, rows: number): Check {
  if ((cols === 6 && rows === 2) || (cols === 2 && rows === 6)) {
    return { ok: true, message: "Conseguido: 6 caras del dado por 2 de la moneda, 6 · 2 = 12 casillas, una por resultado." };
  }
  return {
    ok: false,
    message: `La tabla tiene ${cols} × ${rows} = ${cols * rows} casillas. Una dirección es para el dado y la otra para la moneda: ¿cuántas opciones tiene cada uno?`,
  };
}

/** n4b-24 · Árbol de campeón y subcampeón entre 4: hay que podar las ramas «X-X». */
export const FINALISTAS = ["A", "B", "C", "D"] as const;
export function checkPoda(pruned: string[]): Check {
  const wrong = pruned.filter((b) => b[0] !== b[2]);
  const missing = FINALISTAS.filter((p) => !pruned.includes(`${p}-${p}`));
  if (!wrong.length && !missing.length) {
    return { ok: true, message: "Conseguido: quedan 4 · 3 = 12 ramas. El subcampeón no puede ser el campeón." };
  }
  if (wrong.length) return { ok: false, message: `Has podado ${wrong[0].replace("-", " campeón y ")} subcampeón, que sí es posible.` };
  return { ok: false, message: `Aún queda la rama ${missing[0]} campeón y ${missing[0]} subcampeón: nadie puede ganar las dos cosas.` };
}

/** n4b-25 · Ocho banderas de 3 franjas con 2 colores, todas distintas: VR₂,₃ = 2³. */
export function checkBanderas(flags: number[][]): Check {
  const d = distinct(flags);
  if (d === 8) return { ok: true, message: "Conseguido: 2 · 2 · 2 = 2³ = 8 banderas distintas. No cabe ni una más." };
  return { ok: false, message: `Hay ${d} banderas distintas de 8: ${8 - d} se repite${8 - d === 1 ? "" : "n"}. Cambia franjas hasta que no haya dos iguales.` };
}

/** n4b-26 · Seis parejas (delegado, subdelegado) entre A, B y C: V₃,₂ = 6. */
export function checkCargos(rows: number[][]): Check {
  const same = rows.findIndex((r) => r[0] === r[1]);
  if (same >= 0) return { ok: false, message: `En la fila ${same + 1}, la misma persona tiene los dos cargos. Sin repetición.` };
  const d = distinct(rows);
  if (d === 6) return { ok: true, message: "Conseguido: 3 para delegado por 2 para subdelegado, V₃,₂ = 3 · 2 = 6. AB y BA son distintas: importa el orden." };
  return { ok: false, message: `Hay ${d} parejas distintas de 6: alguna está repetida.` };
}

/** n4b-27 · Seis bancos con A, B y C en orden distinto: P₃ = 3! = 6. */
export function checkBancos(rows: number[][]): Check {
  const d = distinct(rows);
  if (d === 6) return { ok: true, message: "Conseguido: P₃ = 3! = 3 · 2 · 1 = 6 maneras de sentar a los tres." };
  return { ok: false, message: `Hay ${d} órdenes distintos de 6. Intercambia a dos amigos en los bancos repetidos.` };
}

/** n4b-28 · Todos los apretones de manos entre 5 amigos: 5 · 4 / 2 = 10. */
export function checkApretones(edges: string[]): Check {
  const n = new Set(edges).size;
  if (n === 10) return { ok: true, message: "Conseguido: cada uno da 4 apretones, 5 · 4 = 20, pero así cada apretón se cuenta dos veces: 20 : 2 = 10." };
  return { ok: false, message: `Llevas ${n} apretones. Cada amigo tiene que estar unido con los otros cuatro.` };
}

/** n4b-29 · Seis mezclas de 2 colores entre 4, todas distintas: C₄,₂ = 6. */
export function checkMezclas(rows: number[][]): Check {
  const bad = rows.findIndex((r) => r.length !== 2);
  if (bad >= 0) return { ok: false, message: `La mezcla ${bad + 1} lleva ${rows[bad].length} color${rows[bad].length === 1 ? "" : "es"}: tienen que ser 2.` };
  const d = distinct(rows.map((r) => [...r].sort()));
  if (d === 6) return { ok: true, message: "Conseguido: C₄,₂ = V₄,₂ : P₂ = 12 : 2 = 6. Rojo con azul es lo mismo que azul con rojo." };
  return { ok: false, message: `Hay ${d} mezclas distintas de 6: alguna se repite.` };
}

/** n4b-30 · Tres regalos distintos entre 6 personas, uno como mucho por persona: 6 · 5 · 4. */
export function checkRegalos(available: number[]): Check {
  const [a, b, c] = available;
  if (a === 6 && b === 5 && c === 4) return { ok: true, message: "Conseguido: 6 · 5 · 4 = 120 = V₆,₃. Los regalos son distintos (importa el orden) y nadie repite." };
  if (a === 6 && b === 6 && c === 6) return { ok: false, message: "Así sería si a alguien le pudieran tocar dos regalos (6³, como los polos). Aquí no." };
  return {
    ok: false,
    message: `Quedan ${a}, ${b} y ${c} candidatos. La bicicleta puede ir a cualquiera; los patines, a cualquiera menos quien tiene la bicicleta…`,
  };
}
