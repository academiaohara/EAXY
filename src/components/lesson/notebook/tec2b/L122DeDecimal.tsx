"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Bit } from "./logica";
import { P, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 12 Circuitos combinacionales · 2. De decimal a binario. */

type K = "r0" | "r1" | "r2" | "r3" | "f1" | "f2" | "f3" | "lee";
const RE = ["r0", "r1", "r2", "r3"] as const;
const FR = ["f1", "f2", "f3"] as const;
export function checkDivision(s: Sel<K>) {
  const bad = RE.findIndex((k, i) => s[k] !== [0, 1, 0, 1][i]);
  if (bad >= 0) return mal(`Revisa la división de ${[26, 13, 6, 3][bad]} entre 2: ${bad % 2 ? "es impar, así que sobra 1" : "es par, así que no sobra nada"}.`);
  const f = FR.findIndex((k, i) => s[k] !== [0, 1, 1][i]);
  if (f >= 0) return mal(`Revisa el doble de ${n([0.375, 0.75, 0.5][f], 3)}: ${n([0.75, 1.5, 1][f])}. El bit es su parte entera.`);
  if (s.lee === 0) return mal("Los restos leídos de arriba abajo dan 01011, que es 11. El primer resto es el bit de menor peso: va al final.");
  return bien("Los restos, de abajo arriba, dan 11010. Las partes enteras, de arriba abajo, dan 011. Queda 11010,011.");
}

export default crear<K>({
  id: "tec2b-122",
  title: "De decimal a binario",
  hojas: [
    hoja("La parte entera", "Dividir entre dos", "Par o impar: eso dice el último bit.", [
      ["Se divide el número **entre 2** una y otra vez, hasta que el cociente sea 1. Cada **resto** es un bit."],
      ["El número se lee **de abajo arriba**: primero el último cociente y luego los restos, del último al primero.", "=45 = 101101_2"],
    ], [
      ["Divisiones sucesivas de 45", <Tabla key="t" x={90} y={26} cols={["número", "entre 2", "resto"]} widths={[100, 100, 100]} rowH={44} size={22} rows={[["45", "22", "1"], ["22", "11", "0"], ["11", "5", "1"], ["5", "2", "1"], ["2", "1", "0"]]} />],
      ["Orden de lectura", <>
        {["1", "0", "1", "1", "0"].map((b, k) => <T key={k} x={210} y={64 + k * 42} size={27} bold color={TPAL.accent}>{b}</T>)}
        <T x={150} y={232} size={27} bold color={TPAL.warn}>1</T><T x={74} y={232} size={20} color={TPAL.warn}>cociente</T>
        <Flecha x1={262} y1={236} x2={262} y2={48} color={TPAL.ink} width={5} head={11} />
        <T x={374} y={150} size={26} bold>101101</T>
      </>],
    ]),
    hoja("La parte decimal", "Multiplicar por dos", "Ahora al revés: se dobla y se mira si pasa de uno.", [
      ["Se multiplica la parte decimal **por 2**. La **parte entera** del resultado, 0 o 1, es el bit. Se sigue solo con lo que queda detrás de la coma."],
      ["Aquí se lee **de arriba abajo**. Con 0,75: 1,5 da 1 y queda 0,5; 1,0 da 1 y queda cero.", "=0{,}75 = 0{,}11_2"],
    ], [
      ["Dobles sucesivos de 0,75", <Tabla key="t" x={80} y={84} cols={["número", "por 2", "bit"]} widths={[110, 110, 100]} rowH={52} size={24} rows={[["0,75", "1,5", "1"], ["0,5", "1,0", "1"]]} />],
      ["Lectura de arriba abajo", <><T x={190} y={124} size={32} bold color={TPAL.accent}>1</T><T x={190} y={190} size={32} bold color={TPAL.accent}>1</T><Flecha x1={244} y1={92} x2={244} y2={200} width={5} head={11} /><T x={356} y={154} size={28} bold>0,11</T></>],
    ]),
    hoja("Con cuidado", "Cuántos bits y cuándo parar", "Hay decimales que en binario no se acaban nunca.", [
      ["Un número hasta 2ⁿ − 1 cabe en n bits. **914** está entre 512 y 1 023: necesita **10 bits**.", "=914 = 1110010010_2"],
      ["Muchos decimales **no terminan**: 0,1 en binario es 0,000110011… Se corta en los bits disponibles y queda un pequeño **error**."],
    ], [
      ["Bits de 914", <>{[1, 1, 1, 0, 0, 1, 0, 0, 1, 0].map((b, k) => <Bit key={k} x={42 + k * 44} y={130} v={b} w={36} h={50} />)}<T x={42} y={188} size={20} color={TPAL.muted}>512</T><T x={438} y={188} size={20} color={TPAL.muted}>1</T></>],
      ["Aproximaciones de 0,1", <Tabla key="t" x={90} y={80} cols={["bits", "valor"]} widths={[120, 180]} rowH={52} size={23} rows={[["4", "0,0625"], ["8", "0,0977"], ["12", "0,0999"]]} />],
    ]),
  ],
  eyebrow: "Haz la cuenta",
  reto: "Pasa 26,375 a binario",
  say: "Cada división deja un bit. Cada doble, otro.",
  pista: "Si el número es impar, el resto es 1. En los dobles, mira si llega a 1.",
  lead: "Completa los restos y las partes enteras. Después elige en qué orden se leen los restos.",
  hint: "Pulsa cada bit y elige el orden de lectura.",
  action: "Componer el número",
  inicial: { r0: 1, r1: 1, r2: 0, r3: 0, f1: 0, f2: 0, f3: 0, lee: 0 },
  filas: [["lee", "Los restos se leen", "lectura", ["Hacia abajo", "Hacia arriba"]]],
  toques: [...RE.map((k, i) => [k, `resto de ${[26, 13, 6, 3][i]}`, 2] as const), ...FR.map((k, i) => [k, `bit de ${n([0.375, 0.75, 0.5][i], 3)}`, 2] as const)],
  pie: [122, 310],
  caption: "Divisiones y dobles",
  panel: "Resultado",
  pruebas: (s) => {
    const r = RE.map((k) => s[k]);
    const ent = s.lee ? `1${[...r].reverse().join("")}` : `${r.join("")}1`;
    const f = FR.map((k) => s[k]).join("");
    return [["Entera, 26", ent, ent === "11010"], ["Decimal, 0,375", `0,${f}`, f === "011"]];
  },
  parado: "Cuenta sin comprobar",
  estado: (_, ok) => (ok ? "26,375 en binario" : "Hay algo que revisar"),
  placa: ["11010,011", "No es 26,375"],
  check: checkDivision,
  dibujo: (s, { toca }) => (
    <>
      {[26, 13, 6, 3].map((v, i) => <g key={v}><T x={64} y={54 + i * 34} size={19}>{`${v} : 2 = ${Math.floor(v / 2)}`}</T><Bit x={150} y={48 + i * 34} v={s[RE[i]]} w={30} h={28} toca={toca(RE[i])} /></g>)}
      <T x={204} y={156} size={17} bold color={TPAL.accent}>queda 1</T>
      {[0.375, 0.75, 0.5].map((v, i) => <g key={v}><T x={76} y={204 + i * 34} size={19}>{`${n(v, 3)} × 2 = ${n(v * 2)}`}</T><Bit x={176} y={198 + i * 34} v={s[FR[i]]} w={30} h={28} toca={toca(FR[i])} /></g>)}
      <P d="M20,178 H220" s={TPAL.steelMid} w={2} />
    </>
  ),
});
