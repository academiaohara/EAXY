"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Bit } from "./logica";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 12 Circuitos combinacionales · 3. Hexadecimal y códigos BCD. */

type K = "a3" | "a2" | "a1" | "a0" | "b3" | "b2" | "b1" | "b0";
const KEYS = ["a3", "a2", "a1", "a0", "b3", "b2", "b1", "b0"] as const;
const val = (b: readonly number[]) => b.reduce((s, x) => s * 2 + x, 0);
export function checkDisplay(s: Sel<K>) {
  const b = KEYS.map((k) => s[k]);
  const [t, u] = [val(b.slice(0, 4)), val(b.slice(4))];
  if (val(b) === 59) return mal("Has escrito 59 en binario natural. En BCD cada cifra va por separado: cuatro bits para el 5 y cuatro para el 9.");
  if (t > 9 || u > 9) return mal(`El grupo ${(t > 9 ? b.slice(0, 4) : b.slice(4)).join("")} vale ${t > 9 ? t : u}. En BCD no hay cifras mayores que 9: el visor se queda en blanco.`);
  if (t !== 5) return mal(`Las decenas marcan ${t} y deben marcar 5.`);
  if (u !== 9) return mal(`Las unidades marcan ${u} y deben marcar 9.`);
  return bien("0101 es 5 y 1001 es 9. Cada cifra decimal lleva sus cuatro bits.");
}
const SEG = ["abcdef", "bc", "abged", "abgcd", "fgbc", "afgcd", "afgedc", "abc", "abcdefg", "abcdfg"];
const SEGD: Record<string, string> = { a: "M6,0 H34", b: "M40,6 V34", c: "M40,46 V74", d: "M6,80 H34", e: "M0,46 V74", f: "M0,6 V34", g: "M6,40 H34" };
const Cifra = ({ x, y, v }: { x: number; y: number; v: number }) => <g transform={`translate(${x} ${y})`} pointerEvents="none">{Object.entries(SEGD).map(([k, d]) => <path key={k} d={d} stroke={(SEG[v] ?? "").includes(k) ? "#dc2626" : "#334155"} strokeWidth={8} strokeLinecap="round" />)}</g>;

export default crear<K>({
  id: "tec2b-123",
  title: "Hexadecimal y códigos BCD",
  hojas: [
    hoja("Hexadecimal", "Dieciséis cifras", "Tras el 9 vienen letras: A es 10 y F es 15.", [
      ["En **base 16** las cifras van del 0 al 9 y de la A a la F. Cada una equivale a **cuatro bits**, porque 2⁴ = 16."],
      ["Para pasar de binario a hexadecimal se agrupan los bits **de cuatro en cuatro desde la derecha**:", "=10110100_2 = \\mathrm{B4}_{16}", "Es una forma corta de escribir binario."],
    ], [
      ["Cifras a partir del nueve", <Tabla key="t" x={60} y={66} cols={["A", "B", "C", "D", "E", "F"]} widths={[60, 60, 60, 60, 60, 60]} rowH={54} size={24} rows={[["10", "11", "12", "13", "14", "15"]]} />],
      ["Grupos de cuatro bits", <>
        {[1, 0, 1, 1, 0, 1, 0, 0].map((b, k) => <Bit key={k} x={70 + k * 44 + (k > 3 ? 34 : 0)} y={110} v={b} w={36} h={50} />)}
        <Flecha x1={136} y1={146} x2={136} y2={186} width={4} head={9} /><Flecha x1={346} y1={146} x2={346} y2={186} width={4} head={9} />
        <T x={136} y={232} size={40} bold color={TPAL.accent}>B</T><T x={346} y={232} size={40} bold color={TPAL.accent}>4</T>
      </>],
    ]),
    hoja("De decimal a hexadecimal", "Dividir entre dieciséis", "Mismo método, otra base.", [
      ["Se divide entre 16 y se anotan los **restos**. Con 4 735: restos 15, 7 y 2, y último cociente 1.", "=4735 = \\mathrm{127F}_{16}"],
      ["Al revés, se suman las cifras por sus pesos: 1, 16, 256, 4 096…", "=\\mathrm{5DD}_{16} = 5\\cdot 256 + 13\\cdot 16 + 13 = 1501"],
    ], [
      ["Divisiones de 4 735 entre 16", <Tabla key="t" x={60} y={60} cols={["número", "entre 16", "resto"]} widths={[120, 120, 120]} rowH={50} size={24} rows={[["4735", "295", "15; F"], ["295", "18", "7"], ["18", "1", "2"]]} />],
      ["Pesos de 5DD", <>{[["5", "256"], ["D", "16"], ["D", "1"]].map(([d, w], k) => <g key={w}><R x={90 + k * 105} y={90} w={90} h={90} f={TPAL.accentSoft} s={TPAL.accent} sw={3} rx={8} /><T x={135 + k * 105} y={152} size={46} bold color={TPAL.accent}>{d}</T><T x={135 + k * 105} y={216} size={23} color={TPAL.muted}>{`× ${w}`}</T></g>)}</>],
    ]),
    hoja("BCD", "Cada cifra, por su cuenta", "Un reloj digital no convierte: guarda cifra a cifra.", [
      ["En **BCD** cada cifra decimal se escribe con **cuatro bits**. El natural usa los pesos 8, 4, 2, 1. Se usa en visores, relojes y contadores."],
      ["Hay otros: el **Aiken**, de pesos 2, 4, 2, 1, y el de **exceso 3**, que suma 3 a cada cifra antes de codificarla.", "Los seis códigos que sobran, del 10 al 15, no se usan en el natural."],
    ], [
      ["El número 342 en BCD natural", <>{[["3", "0011"], ["4", "0100"], ["2", "0010"]].map(([d, b], k) => <g key={d}><T x={100 + k * 140} y={110} size={44} bold>{d}</T><Flecha x1={100 + k * 140} y1={126} x2={100 + k * 140} y2={164} width={4} head={9} /><R x={44 + k * 140} y={174} w={112} h={48} f={TPAL.accentSoft} s={TPAL.accent} sw={3} rx={6} /><T x={100 + k * 140} y={207} size={26} bold color={TPAL.accent}>{b}</T></g>)}</>],
      ["El cinco en tres códigos", <Tabla key="t" x={80} y={74} cols={["código", "el 5"]} widths={[170, 150]} rowH={50} size={24} rows={[["natural", "0101"], ["Aiken", "1011"], ["exceso 3", "1000"]]} />],
    ]),
  ],
  eyebrow: "Enciende el visor",
  reto: "Un reloj que marca 59",
  say: "Cada cifra tiene sus cuatro cables. No los mezcles.",
  pista: "Pesos de cada grupo: 8, 4, 2 y 1. El 5 es 4 + 1.",
  lead: "El visor recibe BCD natural: cuatro bits para las decenas y cuatro para las unidades. Haz que marque 59.",
  hint: "Pulsa los ocho bits.",
  action: "Encender el visor",
  inicial: { a3: 0, a2: 0, a1: 1, a0: 1, b3: 1, b2: 0, b1: 1, b0: 1 },
  toques: KEYS.map((k, i) => [k, `${i < 4 ? "decenas" : "unidades"}, bit de ${[8, 4, 2, 1][i % 4]}`, 2] as const),
  caption: "Visor de dos cifras",
  parado: "Visor apagado",
  estado: (_, ok) => (ok ? "Marca 59" : "No marca 59"),
  pie: [240, 296],
  check: checkDisplay,
  dibujo: (s, { tested, toca }) => {
    const b = KEYS.map((k) => s[k]);
    return (
      <>
        <R x={160} y={34} w={160} h={116} f="#0f172a" s={TPAL.steelStroke} sw={3} rx={8} />
        <Cifra x={184} y={52} v={tested ? val(b.slice(0, 4)) : 99} /><Cifra x={256} y={52} v={tested ? val(b.slice(4)) : 99} />
        <P d="M126,206 V178 H204 V154 M354,206 V178 H276 V154" s={TPAL.steelDark} w={4} />
        {KEYS.map((k, i) => <g key={k}><Bit x={60 + i * 44 + (i > 3 ? 52 : 0)} y={230} v={s[k]} w={36} h={44} toca={toca(k)} /><T x={60 + i * 44 + (i > 3 ? 52 : 0)} y={270} size={17} color={TPAL.muted}>{String([8, 4, 2, 1][i % 4])}</T></g>)}
      </>
    );
  },
});
