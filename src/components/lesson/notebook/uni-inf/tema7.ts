/**
 * Fundamentos de Informática; Tema 7 (Hoja de cálculo): datos y corrección de los retos de las 5 lecciones. Ninguno se
 * compara con una fórmula escrita: `formulas.ts` calcula la hoja que ha montado el alumno y se mira lo que sale.
 */
import { copia, conModo, enTrozos, muestra, valorDe, type Formato, type HojaCalc } from "./formulas";
import type { Check } from "./tema1";
import { renglones as renglonesPy } from "./tema4";
import { siguiente } from "./tema5";

export const LEVEL_7 = "Fundamentos de Informática; Tema 7";

/** Texto o fórmulas de Excel dentro de una fórmula TeX, en renglones aparte: el «$» de las referencias va escapado. */
export const renglones = (...lines: string[]) => renglonesPy(...lines).replace(/\$/g, "\\$");
/**
 * Fórmula de Excel dentro de un enunciado (`$…$`). El dólar de una referencia no puede ir tal cual, porque cerraría la
 * fórmula: se escribe con `\textdollar`.
 */
export const xl = (f: string) => `$\\text{${f.replace(/%/g, "\\%").replace(/\$/g, "\\textdollar{}")}}$`;

/** Pone los datos de una tabla en sus celdas, desde A1. Los huecos (`""`) quedan vacíos. */
export function tablaXl(filas: readonly (readonly string[])[]): Record<string, string> {
  const out: Record<string, string> = {};
  filas.forEach((fila, f) => fila.forEach((v, c) => v !== "" && (out[`${String.fromCharCode(65 + c)}${f + 1}`] = v)));
  return out;
}

// ── 1. Referencias y copia ───────────────────────────────────────────────
export const COMPRA: HojaCalc = tablaXl([
  ["Producto", "Precio", "Unidades", "Importe"],
  ["Cuaderno", "3", "4"],
  ["Bolígrafo", "1,5", "10"],
  ["Carpeta", "5", "2"],
]);
export const IVA: HojaCalc = tablaXl([["Producto", "Precio", "IVA"], ["Silla", "100"], ["Mesa", "200"], ["Lámpara", "50"], [], ["Tipo", "0,21"]]);

export const RETO_1: HojaCalc = tablaXl([
  ["Producto", "Precio", "Unidades", "En libras"],
  ["Cuaderno", "3", "4"],
  ["Bolígrafo", "1,5", "10"],
  ["Carpeta", "5", "2"],
  [],
  ["Cambio", "0,8"],
]);
const REFS_1 = ["B2", "C2", "B6"] as const;
/** `m[k]`: modo (F4) de cada una de las tres referencias de D2. */
export const formula1 = (m: readonly number[]) => `=${REFS_1.map((r, k) => conModo(r, m[k]!)).join("*")}`;
export const hoja1 = (m: readonly number[]): HojaCalc => ({ ...RETO_1, ...Object.fromEntries([0, 1, 2].map((d) => [`D${2 + d}`, copia(formula1(m), d)])) });
/** Lo que debe salir en la fila `f`. */
export const bien1 = (f: number) => (valorDe(RETO_1, `B${f}`) as number) * (valorDe(RETO_1, `C${f}`) as number) * 0.8;
export const sale1 = (hoja: HojaCalc, f: number) => {
  const v = valorDe(hoja, `D${f}`);
  return typeof v === "number" && Math.abs(v - bien1(f)) < 1e-9;
};
export function checkR1(m: readonly number[]): Check {
  const hoja = hoja1(m);
  const f = [2, 3, 4].find((k) => !sale1(hoja, k));
  if (!f) return { ok: true, message: "Eso es: el precio y las unidades bajan con la fórmula, y el cambio se queda en la fila 6." };
  const [precio, unidades, cambio] = copia(formula1(m), f - 2).slice(1).replace(/\$/g, "").split("*") as [string, string, string];
  if (cambio !== "B6") return { ok: false, message: `En D${f} el cambio se busca en ${cambio}, que está vacía. El cambio está siempre en B6: fija su fila.` };
  if (precio !== `B${f}`) return { ok: false, message: `En D${f} se sigue usando el precio de ${precio}. El precio tiene que bajar con la fórmula.` };
  return { ok: false, message: `En D${f} se siguen usando las unidades de ${unidades}. Las unidades tienen que bajar con la fórmula.` };
}

// ── 2. Sumas, porcentajes y decimales ────────────────────────────────────
export const RAMAS: HojaCalc = tablaXl([["Rama", "Alumnos", "Parte"], ["Ciencias", "2400"], ["Derecho", "2700"], ["Ingeniería", "5250"], ["Salud", "3650"], ["Total", "=SUMA(B2:B5)"]]);

export const RETO_2: HojaCalc = tablaXl([
  ["Rama", "Alumnos"],
  ["CIENCIAS", "=SUMA(B3:B4)"],
  ["Física", "500"],
  ["Química", "400"],
  ["INGENIERÍA", "=SUMA(B6:B7)"],
  ["Mecánica", "800"],
  ["Eléctrica", "700"],
  ["DERECHO", "700"],
  ["TOTAL", "=B2+B5+B8"],
]);
export const FILAS_2 = [2, 3, 4, 5, 6, 7, 8, 9] as const;
export const ENTRE_2 = ["B8", "B9", "B2"] as const;
export const FORMATOS_2: Readonly<Record<string, Formato>> = {
  "número; 0 decimales": { dec: 0 },
  "número; 2 decimales": { dec: 2 },
  "porcentaje; 0 decimales": { pct: true, dec: 0 },
  "porcentaje; 2 decimales": { pct: true, dec: 2 },
};
export const CLAVES_2 = Object.keys(FORMATOS_2);
/** Grados que cuenta cada fila: las de las ramas ya incluyen los suyos. */
const CUBRE_2: Record<number, number[]> = { 2: [3, 4], 3: [3], 4: [4], 5: [6, 7], 6: [6], 7: [7], 8: [8], 9: [3, 4, 6, 7, 8] };
export type Estado2 = { sel: number[]; entre: string; fmt: string };
export const INICIAL_2: Estado2 = { sel: [], entre: "B8", fmt: CLAVES_2[0]! };
export const formula2 = (s: Estado2) => (s.sel.length ? `=SUMA(${enTrozos("B", s.sel)})/${s.entre}` : "");
export function checkR2(s: Estado2): Check {
  if (!s.sel.length) return { ok: false, message: "La suma está vacía: pulsa en la hoja las celdas que hay que sumar." };
  const veces = (g: number) => s.sel.filter((f) => CUBRE_2[f]!.includes(g)).length;
  if (veces(8)) return { ok: false, message: "En la suma entra Derecho, y solo se piden Ciencias e Ingeniería." };
  const doble = [3, 4, 6, 7].find((g) => veces(g) > 1);
  if (doble) return { ok: false, message: `${RETO_2[`A${doble}`]} se cuenta dos veces: una en su fila y otra en el subtotal de su rama.` };
  const falta = [3, 4, 6, 7].find((g) => veces(g) === 0);
  if (falta) return { ok: false, message: `Falta ${RETO_2[`A${falta}`]} en la suma. Puedes añadir su fila o el subtotal de su rama.` };
  if (s.entre !== "B9") return { ok: false, message: `La suma está bien, pero se divide entre ${s.entre}. La parte se compara con el total de todas las ramas.` };
  const f = FORMATOS_2[s.fmt]!;
  if (!f.pct) return { ok: false, message: "La cuenta está bien, pero se ve como un número. Se pide un porcentaje: cambia el formato." };
  if (f.dec !== 2) return { ok: false, message: "Casi: se piden dos decimales y no se ve ninguno." };
  return { ok: true, message: "Eso es: 2400 de 3100, un 77,42 %. Cada grado se ha contado una sola vez." };
}

// ── 3. SI y formato condicional ──────────────────────────────────────────
export const GRADOS: HojaCalc = tablaXl([["Grado", "Hombres", "Mujeres", "¿Doble?"], ["Física", "60", "30"], ["Química", "45", "55"], ["Mecánica", "90", "40"], ["Software", "80", "45"]]);
export const LADOS_3 = ["B2", "C2", "2*B2", "2*C2"] as const;
export const OPS_3 = [">", "<", "=", ">=", "<="] as const;
export const TXT_3 = ["SÍ", "NO"] as const;
/** Lado izquierdo, comparación, lado derecho, valor si se cumple, valor si no, y texto que la regla pone en rojo. */
export const INICIAL_3 = ["B2", ">", "C2", "SÍ", "NO", "NO"];
export const OPCIONES_3 = [LADOS_3, OPS_3, LADOS_3, TXT_3, TXT_3, TXT_3] as const;
export const formula3 = (h: readonly string[]) => `=SI(${h[0]}${h[1]}${h[2]};"${h[3]}";"${h[4]}")`;
export const hoja3 = (h: readonly string[]): HojaCalc => ({ ...GRADOS, ...Object.fromEntries([0, 1, 2, 3].map((d) => [`D${2 + d}`, copia(formula3(h), d)])) });
export const bien3 = (f: number) => (Number(GRADOS[`B${f}`]) >= 2 * Number(GRADOS[`C${f}`]) ? "SÍ" : "NO");
export function checkR3(h: readonly string[]): Check {
  const hoja = hoja3(h);
  const f = [2, 3, 4, 5].find((k) => valorDe(hoja, `D${k}`) !== bien3(k));
  if (f) {
    const [n, b, c] = [GRADOS[`A${f}`], GRADOS[`B${f}`], GRADOS[`C${f}`]];
    const porque = f === 2 ? "60 es justo el doble de 30, y «al menos el doble» incluye el caso igual" : `el doble de ${c} es ${2 * Number(c)}, y hay ${b} hombres`;
    return { ok: false, message: `En ${n} debería salir ${bien3(f)}: ${porque}.` };
  }
  if (h[5] !== "SÍ") return { ok: false, message: "La columna está bien, pero la regla pone en rojo los NO, y se piden los SÍ." };
  return { ok: true, message: "Eso es: Física y Mecánica llegan al doble. Si cambia un dato, cambian el texto y el color." };
}

// ── 4. Contar y buscar los menores ───────────────────────────────────────
export const PLAZAS: HojaCalc = tablaXl([
  ["Grado", "Alumnos", "Menores"],
  ["CIENCIAS", "=SUMA(B3:B4)"],
  ["Física", "150"],
  ["Química", "120"],
  ["INFORMÁTICA", "=B6"],
  ["Software", "95"],
  ["INGENIERÍA", "=SUMA(B8:B9)"],
  ["Mecánica", "210"],
  ["Civil", "175"],
]);
export const GRADOS_4 = [3, 4, 6, 8, 9] as const;
export const NOMBRE_4 = "GradosCIT";
export const OPS_4 = ["=", "<=", ">="] as const;
export const LIMITES_4 = ["MIN(GradosCIT)", "K.ESIMO.MENOR(GradosCIT;2)", "MAX(GradosCIT)"] as const;
export const RESTO_4 = ["0", '"NO"', '""'] as const;
export type Estado4 = { sel: number[]; op: string; lim: string; resto: string };
export const INICIAL_4: Estado4 = { sel: [2, 3, 4, 5, 6, 7, 8, 9], op: "=", lim: LIMITES_4[0], resto: "0" };
export const formula4 = (s: Estado4) => `=SI(B3${s.op}${s.lim};B3;${s.resto})`;
export const nombres4 = (s: Estado4) => ({ [NOMBRE_4]: enTrozos("B", s.sel) });
export const hoja4 = (s: Estado4): HojaCalc => ({ ...PLAZAS, ...Object.fromEntries(GRADOS_4.map((f) => [`C${f}`, copia(formula4(s), f - 3)])) });
export function checkR4(s: Estado4): Check {
  const sub = s.sel.find((f) => !(GRADOS_4 as readonly number[]).includes(f));
  if (sub) return { ok: false, message: `${NOMBRE_4} incluye el subtotal de ${PLAZAS[`A${sub}`]}. ${sub === 5 ? "Como ese apartado solo tiene un grado, 95 sale dos veces y ocupa también el segundo puesto." : "Un subtotal no es un grado: déjalo fuera."}` };
  const falta = GRADOS_4.find((f) => !s.sel.includes(f));
  if (falta) return { ok: false, message: `Falta ${PLAZAS[`A${falta}`]} en ${NOMBRE_4}: tienen que estar los cinco grados.` };
  const hoja = hoja4(s);
  const ve = (f: number) => muestra(valorDe(hoja, `C${f}`, nombres4(s)));
  if (ve(6) !== "95") return { ok: false, message: "No se ve el mínimo, que es el 95 de Software." };
  if (ve(4) !== "120") return { ok: false, message: "Se ve el mínimo, pero falta el siguiente: el 120 de Química." };
  if (ve(3) === "150") return { ok: false, message: "Salen más de dos valores. Hay que quedarse con los que no pasan del segundo más pequeño." };
  if (ve(3) !== "") return { ok: false, message: `En las demás filas se ve ${ve(3)}, y no tiene que verse nada: devuelve un texto vacío.` };
  return { ok: true, message: "Eso es: solo se ven 95 y 120. Con el nombre, la fórmula se lee casi como una frase." };
}

// ── 5. El rango de un gráfico ────────────────────────────────────────────
export const CENTROS: HojaCalc = tablaXl([
  ["Rama", "Total", "Hombres", "Mujeres"],
  ["Ciencias", "=C2+D2", "8600", "9400"],
  ["Informática", "=C3+D3", "9100", "2300"],
  ["Ingeniería", "=C4+D4", "18700", "7800"],
  ["Todas", "=C5+D5", "=SUMA(C2:C4)", "=SUMA(D2:D4)"],
]);
export const MAXIMOS_5 = ["automático", "10000", "25000"] as const;
export type Estado5 = { cols: boolean[]; filas: boolean[]; max: string };
export const INICIAL_5: Estado5 = { cols: [true, true, true, true], filas: [true, true, true, true, true], max: MAXIMOS_5[0] };
export type Serie = { n: string; v: number[] };
export type Grafico = { categorias: string[]; series: Serie[]; max: number };
/** Tope que elige el programa: el primer múltiplo de 1, 2 o 5 (por diez) que deja unas cinco líneas. */
export function topeAuto(mayor: number): { max: number; paso: number } {
  const base = 10 ** Math.floor(Math.log10(Math.max(mayor, 1) / 4));
  const paso = [1, 2, 5, 10].map((k) => k * base).find((p) => mayor / p < 7)!;
  return { max: Math.ceil((mayor * 1.0001) / paso) * paso, paso };
}
/** Lo que dibuja el programa con las columnas y las filas marcadas: sin rótulos, les pone nombres por su cuenta. */
export function grafico5(s: Estado5): Grafico {
  const filas = [2, 3, 4, 5].filter((f) => s.filas[f - 1]);
  const v = (r: string) => valorDe(CENTROS, r);
  const series = ["B", "C", "D"].filter((_, k) => s.cols[k + 1]).map((c, k): Serie => ({ n: s.filas[0] ? String(v(`${c}1`)) : `Serie${k + 1}`, v: filas.map((f) => v(`${c}${f}`) as number) }));
  const mayor = Math.max(1, ...series.flatMap((u) => u.v));
  return { categorias: filas.map((f, k) => (s.cols[0] ? String(v(`A${f}`)) : String(k + 1))), series, max: s.max === "automático" ? topeAuto(mayor).max : Number(s.max) };
}
export function checkR5(s: Estado5): Check {
  if (s.filas[4]) return { ok: false, message: "La fila 5 suma las tres ramas: su columna aplasta a las demás. Quítala de la selección." };
  if (s.cols[1]) return { ok: false, message: "La columna B es el total, y solo se comparan hombres y mujeres. Déjala fuera." };
  const falta = [2, 3, 4].find((f) => !s.filas[f - 1]);
  if (falta) return { ok: false, message: `Falta la rama ${CENTROS[`A${falta}`]}: marca la fila ${falta}.` };
  if (!s.cols[2] || !s.cols[3]) return { ok: false, message: "Hacen falta dos series: Hombres (columna C) y Mujeres (columna D)." };
  if (!s.filas[0]) return { ok: false, message: "La leyenda dice Serie1 y Serie2. Marca también la fila 1, la de los títulos de columna." };
  if (!s.cols[0]) return { ok: false, message: "En el eje X salen números en vez de ramas. Marca la columna A, la de los nombres." };
  if (s.max !== "25000") return { ok: false, message: s.max === "10000" ? "Con el tope en 10000, las columnas más altas se cortan." : "La selección está bien. Falta que el eje Y acabe en 25000." };
  return { ok: true, message: "Eso es: tres ramas, dos series con su nombre y el eje hasta 25000." };
}

export { siguiente };
