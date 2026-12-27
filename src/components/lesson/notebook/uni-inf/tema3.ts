/**
 * Fundamentos de Informática; Tema 3 (Python II: funciones, listas, cadenas y ficheros): corrección de los retos de las
 * 8 lecciones. Cada reto se corrige ejecutando de verdad lo que el alumno ha montado con las fichas.
 */
import { py, type Check } from "./tema1";
import { codigo } from "./tema2";

export const LEVEL_3 = "Fundamentos de Informática; Tema 3";

/** Lo que escribe un programa: su salida, o el error con el que se para. */
export type Salida3 = { texto: string; error?: boolean };
const falla = (texto: string): Salida3 => ({ texto, error: true });
/** Un float de Python sin decimales se escribe con «.0». */
export const flotante = (x: number) => (Number.isInteger(x) ? `${x}.0` : String(Math.round(x * 100) / 100));

// ── 1. Funciones: corregir la función media ──────────────────────────────
export const FICHAS_1 = [
  ["define", "def"],
  ["n1 n2 n3", "n1, n2, n3"],
  [";", ":"],
  ["n1 + n2 + n3 / 3", "(n1 + n2 + n3) / 3"],
  ["retrun m", "print(m)", "return m"],
] as const;
export const SOLUCION_1 = [1, 1, 1, 1, 2] as const;
export function checkR1(f: readonly number[]): Check {
  const pistas = [
    "la palabra que define una función es más corta.",
    "los parámetros se separan con comas.",
    "la cabecera termina igual que un if o un while.",
    "tal como está, solo se divide n3 entre 3.",
    f[4] === 1 ? "print escribe la media, pero no la devuelve: el programa no podría usarla." : "la palabra que devuelve el resultado está mal escrita.",
  ];
  const mal = SOLUCION_1.findIndex((v, k) => v !== f[k]);
  if (mal < 0) return { ok: true, message: "Eso es: def, parámetros con comas, dos puntos, paréntesis en la suma y return." };
  return { ok: false, message: `Revisa ${FICHAS_1[mal]![f[mal]!]}: ${pistas[mal]}` };
}

// ── 2. Listas ────────────────────────────────────────────────────────────
/** l = [4, 7, 1]; l.append(5); l[0] = l[2] + 1; l[-1] = 0. */
export const R2 = { opciones: ["?", "0", "1", "2", "4", "5", "7"], solucion: ["2", "7", "1", "0"] } as const;
export function checkR2(v: readonly string[]): Check {
  if (v.includes("?")) return { ok: false, message: "Quedan casillas sin valor: pulsa cada una hasta elegirlo." };
  const mal = R2.solucion.findIndex((x, k) => x !== v[k]);
  if (mal < 0) return { ok: true, message: "Eso es: la lista crece con append y las demás líneas cambian una sola casilla." };
  const pista = ["la posición 2 es la tercera casilla; al valor que hay ahí se le suma 1.", "ninguna línea cambia la posición 1.", "de lis[2] se lee el valor, pero no se cambia.", "el índice -1 es la última casilla, la que añadió append."][mal]!;
  return { ok: false, message: `Revisa la posición ${mal}: ${pista}` };
}

// ── 3. Recorrer una lista: el mayor ──────────────────────────────────────
export const R3 = {
  lista: [3, 8, 5, 9],
  fines: ["len(lis) - 1", "len(lis)", "len(lis) + 1"],
  rels: ["<", ">"],
  guarda: ["i", "lis[i]"],
} as const;
export type Max3 = readonly [number, number, number];
/** Ejecuta: m = l[0]; for i in range(1, FIN): if l[i] REL m: m = GUARDA. */
export function corre3([fin, rel, guarda]: Max3): Salida3 {
  const l = R3.lista;
  let m: number = l[0];
  const tope = l.length - 1 + fin;
  for (let i = 1; i < tope; i += 1) {
    const v = l[i];
    if (v === undefined) return falla("IndexError");
    if (rel === 1 ? v > m : v < m) m = guarda === 1 ? v : i;
  }
  return { texto: String(m) };
}
export function checkR3(f: Max3): Check {
  if (f[0] === 2) return { ok: false, message: "La última posición es len(lis) - 1. Con ese fin, i llega a 4 y lis[4] no existe." };
  if (f[1] === 0) return { ok: false, message: "Así se queda con el menor: solo cambia m cuando encuentra uno más pequeño." };
  if (f[2] === 0) return { ok: false, message: "En m se guarda la posición, i, y tiene que ir el valor que hay en ella." };
  if (f[0] === 0) return { ok: false, message: "No mira la última casilla: el fin de range no entra. Justo ahí está el 9." };
  return { ok: true, message: "Eso es: range(1, len(lis)) llega hasta la última posición y m guarda siempre el mayor visto." };
}

// ── 4. Intercambiar dos casillas ─────────────────────────────────────────
export const LINEAS_4 = ["lis[i] = lis[j]", "lis[j] = lis[i]", "aux = lis[i]", "lis[j] = aux"] as const;
export const R4 = { lista: [11, 7, 12, 10], i: 0, j: 2, inicial: [0, 1, 1], solucion: [2, 0, 3] } as const;
export function corre4(lineas: readonly number[]): { l: number[]; error: boolean } {
  const l: number[] = [...R4.lista];
  const { i, j } = R4;
  let aux: number | null = null;
  for (const n of lineas) {
    if (n === 0) l[i] = l[j]!;
    else if (n === 1) l[j] = l[i]!;
    else if (n === 2) aux = l[i]!;
    else {
      if (aux === null) return { l, error: true };
      l[j] = aux;
    }
  }
  return { l, error: false };
}
export function checkR4(f: readonly number[]): Check {
  const { l, error } = corre4(f);
  if (error) return { ok: false, message: "Se usa aux antes de haber guardado nada en ella: da error." };
  if (l[R4.i] === R4.lista[R4.j] && l[R4.j] === R4.lista[R4.i]) return { ok: true, message: "Eso es: se guarda el primero, se pisa con el segundo y se recupera el guardado." };
  if (l[R4.i] === l[R4.j]) return { ok: false, message: `Las dos casillas acaban en ${l[R4.i]}: el otro valor se ha perdido. Hay que guardarlo antes de pisarlo.` };
  return { ok: false, message: "Las dos casillas no han cambiado de sitio. Sigue el valor de cada una línea a línea." };
}

// ── 5. Cadenas: limpiar e invertir ───────────────────────────────────────
export const R5 = {
  frase: "La ruta",
  metodos: ["frase", "frase.lower()", "frase.upper()"],
  rels: ["in", "not in"],
  une: ["nueva + c", "c + nueva", "c"],
  objetivo: "atural",
} as const;
export function corre5([met, rel, une]: readonly number[]): string {
  const base = met === 1 ? R5.frase.toLowerCase() : met === 2 ? R5.frase.toUpperCase() : R5.frase;
  let nueva = "";
  for (const c of base) if ((c === " ") === (rel === 0)) nueva = une === 0 ? nueva + c : une === 1 ? c + nueva : c;
  return nueva;
}
export function checkR5(f: readonly number[]): Check {
  const v = corre5(f);
  if (v === R5.objetivo) return { ok: true, message: "Eso es: en minúsculas, sin espacios y cada letra delante de lo que ya había." };
  if (f[1] === 0) return { ok: false, message: "Así solo se queda con los espacios, que es justo lo que hay que quitar." };
  if (f[2] === 2) return { ok: false, message: "En cada vuelta se borra lo anterior: solo queda la última letra." };
  if (f[2] === 0) return { ok: false, message: "Las letras salen en el mismo orden. Para darle la vuelta, la nueva va delante." };
  return { ok: false, message: "El orden ya está bien, pero la L tiene que salir en minúscula." };
}

// ── 6. Matrices ──────────────────────────────────────────────────────────
/** for i in range(len(m)): print(m[i][i + 1]). */
export const R6 = { m: [[4, 1, 8, 2], [7, 3, 6, 5], [9, 2, 1, 6]], solucion: ["0,1", "1,2", "2,3"] } as const;
export function checkR6(sel: readonly string[]): Check {
  if (sel.length === 0) return { ok: false, message: "No hay ninguna casilla marcada. Empieza por i = 0: ¿qué fila y qué columna salen?" };
  const sobra = sel.find((c) => !(R6.solucion as readonly string[]).includes(c));
  if (sobra) {
    const [i, j] = sobra.split(",").map(Number) as [number, number];
    return { ok: false, message: `La casilla de la fila ${i} y la columna ${j} no se lee: con i = ${i}, la columna es ${i + 1}.` };
  }
  if (sel.length < 3) return { ok: false, message: "Vas bien, pero faltan casillas: hay una por cada fila." };
  return { ok: true, message: "Eso es: escribe 1, 6 y 6. El primer índice es la fila y el segundo, la columna." };
}

// ── 7. Ficheros: la media de una línea ───────────────────────────────────
export const R7 = {
  linea: "Ana,6,8,7",
  seps: ['" "', '","'],
  inicios: [0, 1],
  fines: [3, 4, 5],
  suma: ["p[i]", "float(p[i])"],
} as const;
export function corre7([sep, ini, fin, conv]: readonly number[]): Salida3 {
  const p = sep === 1 ? R7.linea.split(",") : [R7.linea];
  let s = 0;
  for (let i = R7.inicios[ini!]!; i < R7.fines[fin!]!; i += 1) {
    const v = p[i];
    if (v === undefined) return falla("IndexError");
    if (conv === 0) return falla("TypeError");
    if (Number.isNaN(Number(v))) return falla("ValueError");
    s += Number(v);
  }
  return { texto: flotante(s / 3) };
}
export function checkR7(f: readonly number[]): Check {
  if (f[0] === 0) return { ok: false, message: "En la línea no hay espacios: con ese separador no se corta y p tiene un solo trozo." };
  if (f[3] === 0) return { ok: false, message: "Los trozos son texto y s es un número: no se pueden sumar sin convertir." };
  if (f[1] === 0) return { ok: false, message: "p[0] es «Ana», y no se puede convertir en número: las notas empiezan en la posición 1." };
  if (f[2] === 2) return { ok: false, message: "p tiene cuatro trozos, del 0 al 3: p[4] no existe." };
  if (f[2] === 0) return { ok: false, message: "Falta la última nota: el fin de range no entra." };
  return { ok: true, message: "Eso es: cortar por la coma, empezar en la posición 1 y convertir cada trozo. (6 + 8 + 7) / 3 = 7.0." };
}

// ── 8. El programa principal ─────────────────────────────────────────────
export const DATOS_8 = ["fila", "filas", "nombre", "m"] as const;
export const SOLUCION_8 = ["nombre", "filas", "fila", "m"] as const;
export function checkR8(f: readonly string[]): Check {
  const pistas = [
    "lee_notas necesita saber qué fichero abrir.",
    "el for recorre la lista que ha devuelto lee_notas.",
    "media recibe las notas de un solo alumno, las de esta vuelta.",
    "se pide escribir la media, que ya está calculada.",
  ];
  const mal = SOLUCION_8.findIndex((v, k) => v !== f[k]);
  if (mal < 0) return { ok: true, message: "Eso es: cada función recibe lo que ha calculado la línea anterior." };
  return { ok: false, message: `Revisa la ficha ${mal + 1}, ${f[mal]}: ${pistas[mal]}` };
}

export { codigo, py };
