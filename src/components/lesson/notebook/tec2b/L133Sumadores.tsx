"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Caja } from "../tec4/control";
import { Ec, Bit, Puerta } from "./logica";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 12 Circuitos combinacionales · 13. Sumadores binarios. */

type K = "c3" | "c2" | "c1" | "s4" | "s3" | "s2" | "s1" | "s0";
const A = [0, 1, 1, 1] as const;
const B = [0, 1, 1, 0] as const;
/** Suma de dos bits y un acarreo: [suma, acarreo]. */
export const fullAdder = (a: number, b: number, c: number) => [(a + b + c) % 2, a + b + c > 1 ? 1 : 0] as const;
export function checkAdder(s: Sel<K>) {
  const car = [0, s.c1, s.c2, s.c3];
  const sum = [s.s0, s.s1, s.s2, s.s3];
  let c = 0;
  for (let k = 0; k < 4; k += 1) {
    const [a, b] = [A[3 - k], B[3 - k]];
    const [z, next] = fullAdder(a, b, c);
    const col = ["primera", "segunda", "tercera", "cuarta"][k];
    if (car[k] !== c) return mal(`Revisa el acarreo que entra en la ${col} columna: la anterior ${c ? "suma 2 o más y se lleva una" : "no llega a 2 y no se lleva nada"}.`);
    if (sum[k] !== z) return mal(`En la ${col} columna, por la derecha, ${a} + ${b} + ${c} son ${a + b + c}: se escribe ${z}${next ? " y se lleva 1" : ""}.`);
    c = next;
  }
  if (s.s4 !== c) return mal("De la última columna no se lleva nada: el quinto bit es 0.");
  return bien("7 + 6 = 13, que es 1101. En la tercera columna se suman tres unos: se escribe 1 y se lleva 1.");
}

export default crear<K>({
  id: "tec2b-133",
  title: "Sumadores binarios",
  hojas: [
    hoja("Sumar bits", "Uno y uno son diez", "Como en primaria, pero te llevas al llegar a dos.", [
      ["Las reglas son cuatro: 0 + 0 = 0; 0 + 1 = 1; 1 + 0 = 1, y 1 + 1 = **10**, es decir, se escribe 0 y **me llevo 1**."],
      ["Ese 1 es el **acarreo**. Se suma en la columna siguiente. Con tres unos: 1 + 1 + 1 = 11, se escribe 1 y se lleva 1."],
    ], [
      ["Las cuatro sumas de un bit", <Tabla key="t" x={80} y={46} cols={["b", "a", "acarreo", "suma"]} widths={[60, 60, 110, 90]} rowH={46} size={24} hot={3} rows={[["0", "0", "0", "0"], ["0", "1", "0", "1"], ["1", "0", "0", "1"], ["1", "1", "1", "0"]]} />],
      ["Suma de 3 y 1", <>
        {[["1", "1", " "], [" ", "1", "1"], [" ", "0", "1"], ["1", "0", "0"]].map((r, i) => r.map((t, k) => <T key={`${i}${k}`} x={170 + k * 60} y={76 + i * 54 + (i === 3 ? 10 : 0)} size={i ? 36 : 25} bold color={i === 0 ? TPAL.warn : i === 3 ? TPAL.accent : TPAL.ink}>{t}</T>))}
        <P d="M140,200 H320" w={3.4} /><T x={400} y={76} size={21} bold color={TPAL.warn}>acarreos</T>
      </>],
    ]),
    hoja("Con puertas", "Medio sumador", "Dos puertas bastan para sumar dos bits.", [
      ["La **suma** es 1 si los bits son distintos: es una **XOR**. El **acarreo** es 1 si los dos son 1: es una **AND**."],
      ["Es un **medio sumador**: no admite el acarreo de la columna anterior. El **sumador completo** suma **tres** bits, con dos medios sumadores y una OR."],
    ], [
      ["Medio sumador", <>
        <Puerta x={280} y={90} g="XOR" k={1.7} /><Puerta x={280} y={210} g="AND" k={1.7} />
        <P d="M110,74.7 H212 M110,105.3 H212 M180,74.7 V194.7 H212 M150,105.3 V225.3 H212" w={2.8} />
        <circle cx={180} cy={74.7} r={5} fill={TPAL.ink} /><circle cx={150} cy={105.3} r={5} fill={TPAL.ink} />
        <Ec x={92} y={82} text="a" size={25} /><Ec x={92} y={114} text="b" size={25} /><T x={402} y={98} size={23} bold color={TPAL.accent}>suma</T><T x={412} y={218} size={23} bold color={TPAL.warn}>acarreo</T>
      </>],
      ["Sumador completo", <>
        <Caja x={150} y={110} w={110} h={80} text="medio" size={22} /><Caja x={310} y={110} w={110} h={80} text="medio" size={22} /><Puerta x={330} y={230} g="OR" k={1.2} />
        <P d="M56,90 H95 M56,130 H95 M205,90 H255 M230,130 H255 M230,130 V176 H56 M365,90 H420 M150,150 V240.8 H282 M365,130 H386 V190 H264 V219.2 H282" w={2.8} />
        <Ec x={40} y={98} text="a" size={23} /><Ec x={40} y={138} text="b" size={23} /><Ec x={40} y={184} text="c" size={23} />
        <T x={446} y={98} size={21} bold color={TPAL.accent}>suma</T><T x={428} y={237} size={21} bold color={TPAL.warn}>acarreo</T>
      </>],
    ]),
    hoja("Muchos bits", "Sumadores en cadena", "Cada uno le pasa el acarreo al siguiente.", [
      ["Para sumar números de **cuatro bits** se encadenan cuatro sumadores: el acarreo de cada uno entra en el siguiente."],
      ["El resultado puede tener **un bit más**. 15 + 15 = 30 no cabe en 4 bits: sale por el último acarreo.", "Cuantas más etapas, más tarda en llegar el acarreo hasta el final."],
    ], [
      ["Cuatro sumadores encadenados", <>
        {[0, 1, 2, 3].map((k) => <g key={k}><R x={62 + k * 100} y={110} w={62} h={70} f={TPAL.blueprintSoft} s={TPAL.blueprint} sw={3} rx={6} /><T x={93 + k * 100} y={155} size={32} bold color={TPAL.blueprint}>+</T><Flecha x1={93 + k * 100} y1={182} x2={93 + k * 100} y2={222} color={TPAL.accent} width={4} head={9} /><P d={`M${78 + k * 100},80 V108 M${108 + k * 100},80 V108`} w={3} />{k > 0 && <Flecha x1={60 + k * 100} y1={145} x2={28 + k * 100} y2={145} color={TPAL.warn} width={4} head={9} />}</g>)}
        <Flecha x1={60} y1={145} x2={22} y2={145} color={TPAL.warn} width={4} head={9} />
        <T x={240} y={256} size={23} bold color={TPAL.accent}>suma</T><T x={240} y={58} size={23} bold>los dos números</T>
      </>],
      ["El resultado necesita un bit más", <Tabla key="t" x={60} y={84} cols={["", "decimal", "binario"]} widths={[110, 110, 140]} rowH={50} size={24} rows={[["sumandos", "15", "1111"], ["suma", "30", "11110"]]} />],
    ]),
  ],
  eyebrow: "Suma en binario",
  reto: "Siete más seis",
  say: "De derecha a izquierda, y sin olvidar lo que te llevas.",
  pista: "Primera columna, por la derecha: 1 + 0. No llega a 2, así que no se lleva nada.",
  lead: "Suma 0111 y 0110. Pon arriba los acarreos y abajo el resultado, con cinco bits.",
  hint: "Pulsa las casillas para cambiar 0 por 1.",
  action: "Comprobar la suma",
  inicial: { c3: 0, c2: 0, c1: 1, s4: 1, s3: 0, s2: 0, s1: 0, s0: 0 },
  toques: [["c3", "acarreo de la cuarta columna", 2], ["c2", "acarreo de la tercera columna", 2], ["c1", "acarreo de la segunda columna", 2], ["s4", "suma, bit de 16", 2], ["s3", "suma, bit de 8", 2], ["s2", "suma, bit de 4", 2], ["s1", "suma, bit de 2", 2], ["s0", "suma, bit de 1", 2]],
  caption: "Suma de dos números de cuatro bits",
  parado: "Sin comprobar",
  estado: (_, ok) => (ok ? "7 + 6 = 13" : "La suma no sale"),
  pie: [240, 296],
  check: checkAdder,
  dibujo: (s, { toca }) => (
    <>
      <T x={96} y={62} size={19} bold color={TPAL.warn}>acarreos</T><T x={86} y={250} size={19} bold color={TPAL.accent}>suma</T>
      {(["c3", "c2", "c1"] as const).map((k, i) => <Bit key={k} x={214 + i * 56} y={56} v={s[k]} w={36} h={36} toca={toca(k)} />)}
      {[A, B].map((r, i) => r.map((v, k) => <T key={`${i}${k}`} x={214 + k * 56} y={124 + i * 52} size={36} bold>{String(v)}</T>))}
      <T x={420} y={122} size={21} color={TPAL.muted}>7</T><T x={420} y={174} size={21} color={TPAL.muted}>6</T><T x={158} y={174} size={32} bold>+</T>
      <P d="M130,200 H410" w={3.6} />
      {(["s4", "s3", "s2", "s1", "s0"] as const).map((k, i) => <Bit key={k} x={158 + i * 56} y={242} v={s[k]} w={42} h={50} toca={toca(k)} />)}
    </>
  ),
});
