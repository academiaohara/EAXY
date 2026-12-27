"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Bit } from "./logica";
import { R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 12 Circuitos combinacionales · 1. Sistemas de numeración y código binario. */

const PESO = [32, 16, 8, 4, 2, 1, 0.5, 0.25] as const;
type K = "b0" | "b1" | "b2" | "b3" | "b4" | "b5" | "b6" | "b7";
const KEYS = ["b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7"] as const;
/** Valor decimal de los ocho interruptores, con la coma tras el sexto. */
export const weigh = (bits: readonly number[]) => bits.reduce((s, b, k) => s + b * PESO[k], 0);
export function checkWeights(s: Sel<K>) {
  const v = weigh(KEYS.map((k) => s[k]));
  if (v === 45.75) return bien("32 + 8 + 4 + 1 son 45, y 0,5 + 0,25 son 0,75: el número es 101101,11 en binario.");
  if (Math.floor(v) === 45) return mal(`La parte entera está bien: 45. Pero detrás de la coma has puesto ${n(v - 45)} y se pide 0,75.`);
  return mal(`Has encendido pesos que suman ${n(v)}. Te ${v > 45.75 ? "pasas" : "quedas corto"} por ${n(Math.abs(45.75 - v))}. Empieza por el mayor peso que quepa en 45,75.`);
}

export default crear<K>({
  id: "tec2b-121",
  title: "Sistemas de numeración y código binario",
  hojas: [
    hoja("La posición manda", "Cada cifra tiene un peso", "En 347, el 3 vale trescientos. ¿Por qué?", [
      ["En un sistema **posicional**, cada cifra se multiplica por la **base** elevada a su posición. En decimal, la base es 10.", "=347 = 3\\cdot 10^2 + 4\\cdot 10^1 + 7\\cdot 10^0"],
      ["Detrás de la coma, los exponentes son **negativos**:", "=0{,}25 = 2\\cdot 10^{-1} + 5\\cdot 10^{-2}", "Una base b usa b cifras: del 0 al b − 1."],
    ], [
      ["Pesos del número 347", <>{[["3", "100"], ["4", "10"], ["7", "1"]].map(([d, w], k) => <g key={w}><R x={90 + k * 105} y={90} w={90} h={90} f={TPAL.blueprintSoft} s={TPAL.blueprint} sw={3} rx={8} /><T x={135 + k * 105} y={152} size={48} bold color={TPAL.blueprint}>{d}</T><T x={135 + k * 105} y={214} size={23} color={TPAL.muted}>{`× ${w}`}</T></g>)}</>],
      ["Pesos de 347,25", <Tabla key="t" x={30} y={110} cols={["100", "10", "1", "1/10", "1/100"]} widths={[84, 84, 84, 84, 84]} rowH={52} size={24} rows={[["3", "4", "7", "2", "5"]]} />],
    ]),
    hoja("Solo dos cifras", "El código binario", "A un circuito le basta con distinguir si hay tensión o no.", [
      ["En **binario** la base es 2 y solo hay dos cifras, **0 y 1**. Cada una es un **bit**. Los pesos se doblan: 1, 2, 4, 8, 16, 32…"],
      ["Para pasar a decimal, se **suman los pesos** de los unos:", "=101101_2 = 32 + 8 + 4 + 1 = 45"],
    ], [
      ["Pesos en binario", <>{[32, 16, 8, 4, 2, 1].map((w, k) => <g key={w}><R x={34 + k * 70} y={210 - 24 * (6 - k)} w={58} h={24 * (6 - k)} f={TPAL.accentSoft} s={TPAL.accent} sw={3} /><T x={63 + k * 70} y={244} size={24} bold color={TPAL.accent}>{String(w)}</T></g>)}</>],
      ["El número 101101", <>{[1, 0, 1, 1, 0, 1].map((b, k) => <g key={k}><Bit x={65 + k * 70} y={130} v={b} w={52} h={64} /><T x={65 + k * 70} y={200} size={23} bold={b === 1} color={b ? TPAL.accent : TPAL.steelMid}>{String([32, 16, 8, 4, 2, 1][k])}</T></g>)}<T x={240} y={256} size={25} bold>suman 45</T></>],
    ]),
    hoja("Detrás de la coma", "Mitades de mitades", "Medio, un cuarto, un octavo.", [
      ["A la derecha de la coma los pesos son **mitades**: 0,5; 0,25; 0,125…", "=0{,}11_2 = 0{,}5 + 0{,}25 = 0{,}75"],
      ["Con **n bits** se escriben 2ⁿ números distintos: con 4 bits, del 0 al 15; con 8 bits, del 0 al 255. Un grupo de 8 bits es un **byte**."],
    ], [
      ["Pesos detrás de la coma", <>{[0.5, 0.25, 0.125].map((w, k) => <g key={w}><R x={90} y={70 + k * 66} w={260 * w * 2 * 0.9} h={40} f={TPAL.accentSoft} s={TPAL.accent} sw={3} /><T x={410} y={98 + k * 66} size={24} bold color={TPAL.accent}>{n(w, 3)}</T></g>)}</>],
      ["Números que caben según los bits", <Tabla key="t" x={70} y={70} cols={["bits", "del 0 al", "números"]} widths={[90, 120, 130]} rowH={50} size={23} rows={[["2", "3", "4"], ["4", "15", "16"], ["8", "255", "256"]]} />],
    ]),
  ],
  eyebrow: "Enciende los pesos",
  reto: "Una báscula de ocho interruptores",
  say: "Empieza por el peso más grande que quepa. Lo que sobre, para el siguiente.",
  pista: "45,75 menos 32 deja 13,75. ¿Cabe el 16? No. ¿Y el 8?",
  lead: "Cada interruptor añade el peso que tiene debajo. Forma el número 45,75 en binario.",
  hint: "Pulsa los bits para encenderlos o apagarlos.",
  action: "Pesar",
  inicial: { b0: 0, b1: 1, b2: 0, b3: 0, b4: 0, b5: 0, b6: 0, b7: 0 },
  toques: KEYS.map((k, i) => [k, `bit de ${n(PESO[i])}`, 2] as const),
  caption: "Ocho interruptores",
  parado: "Sin pesar",
  estado: (s) => `Suman ${n(weigh(KEYS.map((k) => s[k])))}`,
  pie: [240, 270],
  check: checkWeights,
  dibujo: (s, { toca }) => (
    <>
      {KEYS.map((k, i) => {
        const x = 50 + i * 50 + (i > 5 ? 26 : 0);
        return <g key={k}><Bit x={x} y={130} v={s[k]} w={42} h={62} toca={toca(k)} /><T x={x} y={190} size={19} bold={s[k] === 1} color={s[k] ? TPAL.accent : TPAL.muted}>{n(PESO[i])}</T></g>;
      })}
      <T x={338} y={158} size={40} bold>,</T>
      <T x={240} y={72} size={26} bold color={TPAL.blueprint}>45,75</T>
    </>
  ),
});
