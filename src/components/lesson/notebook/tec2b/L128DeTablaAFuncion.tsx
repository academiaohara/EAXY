"use client";

import { combinations } from "../interactivos/Puertas";
import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { TruthTable } from "../tec3/control";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Press } from "../tec3/piezas";
import { Ec, Bit, Puerta } from "./logica";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 12 Circuitos combinacionales · 8. De la tabla de verdad a la función. */

type K = "p2" | "p1" | "p0" | "q2" | "q1" | "q0";
const PK = ["p2", "p1", "p0"] as const;
const QK = ["q2", "q1", "q0"] as const;
const LETRA = ["c", "b", "a"] as const;
/** Fila de la tabla en la que un producto de tres letras vale 1; cada bit dice si la letra va sin barra (1) o con ella (0). */
export const rowOf = (bits: readonly number[]) => bits[0] * 4 + bits[1] * 2 + bits[2];
export function checkMinterms(s: Sel<K>) {
  for (const [keys, row] of [[PK, 3], [QK, 6]] as const) {
    const got = rowOf(keys.map((k) => s[k]));
    if (got !== row) return mal(`El producto unido a la fila ${row} vale 1 en la fila ${got}. Donde la fila tiene un 0, la letra lleva barra.`);
  }
  return bien("Cada producto vale 1 en su fila y 0 en las demás. Al sumarlos se obtiene justo la columna S.");
}

export default crear<K>({
  id: "tec2b-128",
  title: "De la tabla de verdad a la función",
  hojas: [
    hoja("Minterms", "Un producto para cada uno", "Cada fila con un 1 da un producto.", [
      ["Se miran las filas con **S = 1**. En cada una se escribe un producto con **todas** las variables: sin barra si valen 1, **con barra si valen 0**."],
      ["Después se **suman** los productos. Es la **primera forma canónica**. Con 1 en las filas 1 y 2:", "=S = \\overline{b}\\cdot a + b\\cdot\\overline{a}"],
    ], [
      ["De la fila al producto", <>
        {[["c", "0"], ["b", "1"], ["a", "1"]].map(([l, v], k) => <g key={l}><T x={110 + k * 90} y={70} size={24} bold color={TPAL.blueprint}>{l}</T><Bit x={110 + k * 90} y={112} v={Number(v)} w={50} h={52} /><Flecha x1={110 + k * 90} y1={146} x2={110 + k * 90} y2={186} width={4} head={9} /><Ec x={110 + k * 90} y={226} text={k ? l : "{c}"} size={32} color={TPAL.accent} /></g>)}
        <Ec x={400} y={226} text="{c}·b·a" size={28} />
      </>],
      ["Dos filas, dos productos", <><Tabla x={50} y={46} cols={["b", "a", "S"]} widths={[70, 70, 70]} rowH={46} size={24} rows={[["0", "0", "0"], ["0", "1", "1"], ["1", "0", "1"], ["1", "1", "0"]]} /><Flecha x1={268} y1={161} x2={310} y2={161} color={TPAL.accent} width={4} head={9} /><Flecha x1={268} y1={207} x2={310} y2={207} color={TPAL.accent} width={4} head={9} /><Ec x={370} y={169} text="{b}·a" size={27} color={TPAL.accent} /><Ec x={370} y={215} text="b·{a}" size={27} color={TPAL.accent} /></>],
    ]),
    hoja("Maxterms", "O contar los ceros", "Si hay pocos ceros, sale más corto.", [
      ["También se puede partir de las filas con **S = 0**. En cada una se escribe una **suma**, con las letras **al revés**: con barra si valen 1."],
      ["Después se **multiplican** las sumas. Es la **segunda forma canónica**. Con un solo cero, en la fila 3:", "=S = \\overline{b} + \\overline{a}"],
    ], [
      ["Una función con un solo cero", <><Tabla x={50} y={46} cols={["b", "a", "S"]} widths={[70, 70, 70]} rowH={46} size={24} hot={3} rows={[["0", "0", "1"], ["0", "1", "1"], ["1", "0", "1"], ["1", "1", "0"]]} /><Flecha x1={268} y1={253} x2={310} y2={253} color={TPAL.accent} width={4} head={9} /><Ec x={380} y={261} text="{b} + {a}" size={27} color={TPAL.accent} /></>],
      ["Cuándo usar cada forma", <Tabla key="t" x={30} y={80} cols={["forma", "se mira", "queda"]} widths={[110, 120, 190]} rowH={54} size={22} rows={[["primera", "los unos", "suma de productos"], ["segunda", "los ceros", "producto de sumas"]]} />],
    ]),
    hoja("Forma abreviada", "Solo los números de fila", "Se escribe la lista y ya está.", [
      ["Como cada producto corresponde a una fila, basta con dar los **números de las filas** con 1:", "=S = \\sum(1, 4, 7)", "El orden de las letras importa: c vale 4, b vale 2 y a vale 1."],
      ["Para los ceros se usa el símbolo de producto, ∏. Un circuito directo gasta una AND por cada 1: por eso conviene **simplificar** antes de montar."],
    ], [
      ["Números de fila con un uno", <TruthTable key="t" x={140} y={22} w={200} heads={["c", "b", "a"]} rowH={30} rows={combinations(3).map((bits, k) => ({ bits, want: [1, 4, 7].includes(k) }))} />],
      ["Circuito directo de una función", <>
        <Puerta x={170} y={90} g="AND" k={1.6} /><Puerta x={170} y={200} g="AND" k={1.6} /><Puerta x={330} y={145} g="OR" k={1.6} />
        <P d="M240,90 V130.6 H266 M240,200 V159.4 H266" w={2.8} />
        <Ec x={66} y={98} text="{b}·a" size={24} /><Ec x={66} y={208} text="b·{a}" size={24} /><T x={424} y={153} size={26} bold color={TPAL.accent}>S</T>
      </>],
    ]),
  ],
  eyebrow: "Escribe los productos",
  reto: "Pon las barras que faltan",
  say: "Sigue la flecha hasta su fila y léela letra a letra.",
  pista: "La fila 3 es c = 0, b = 1 y a = 1.",
  lead: "La función vale 1 en las filas 3 y 6. Cada producto debe valer 1 solo en la fila a la que está unido.",
  hint: "Pulsa una letra para ponerle o quitarle la barra.",
  action: "Comprobar la función",
  inicial: { p2: 1, p1: 1, p0: 1, q2: 1, q1: 1, q0: 1 },
  toques: [...PK.map((k, i) => [k, `letra ${LETRA[i]} de la fila 3`, 2] as const), ...QK.map((k, i) => [k, `letra ${LETRA[i]} de la fila 6`, 2] as const)],
  caption: "Tabla y función",
  parado: "Sin comprobar",
  estado: (_, ok) => (ok ? "Coincide con la tabla" : "No coincide"),
  pie: [350, 290],
  check: checkMinterms,
  dibujo: (s, { tested, toca }) => (
    <>
      <Tabla x={24} y={32} cols={["fila", "c", "b", "a", "S"]} widths={[42, 34, 34, 34, 36]} rowH={29} size={17} rows={Array.from({ length: 8 }, (_, k) => [String(k), String(k >> 2), String((k >> 1) & 1), String(k & 1), k === 3 || k === 6 ? "1" : "0"])} />
      {([[PK, 3, 162.5], [QK, 6, 249.5]] as const).map(([keys, row, y]) => {
        const good = rowOf(keys.map((k) => s[k])) === row;
        return (
          <g key={row}>
            <Flecha x1={212} y1={y} x2={258} y2={y - (row === 6 ? 20 : 30)} color={tested ? (good ? TPAL.ok : TPAL.warn) : TPAL.steelDark} width={4} head={9} />
            {keys.map((k, i) => (
              <Press key={k} {...toca(k)}>
                <R x={270 + i * 62} y={(row === 6 ? 202 : 106) - 2} w={52} h={54} f={TPAL.accentSoft} s={tested ? (good ? TPAL.ok : TPAL.warn) : TPAL.accent} sw={2.6} rx={7} />
                <Ec x={296 + i * 62} y={(row === 6 ? 236 : 140)} text={s[k] ? LETRA[i] : `{${LETRA[i]}}`} size={30} color={TPAL.accent} />
              </Press>
            ))}
          </g>
        );
      })}
      <T x={358} y={188} size={28} bold>+</T>
      <T x={240} y={66} size={26} bold anchor="start">S =</T>
    </>
  ),
});
