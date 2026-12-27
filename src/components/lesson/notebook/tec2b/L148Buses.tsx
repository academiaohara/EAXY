"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { T } from "../tec3/hoja";
import { Caja } from "../tec4/control";
import { P, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 14 El ordenador y el microprocesador · 7. El microprocesador y sus buses. */

type K = "m" | "n";
const DIR = [16, 20, 24] as const;
const DAT = [8, 16, 32] as const;
/** Memoria que alcanza, en kB; lecturas por palabra de 32 bits y patas ocupadas. */
export const chip = ({ m, n }: Sel<K>) => ({ kb: 2 ** (DIR[m] - 10), reads: 32 / DAT[n], pins: DIR[m] + DAT[n] });
const cabe = (kb: number) => (kb >= 1024 ? `${kb / 1024} MB` : `${kb} kB`);
export function checkBus(s: Sel<K>) {
  const { kb, reads, pins } = chip(s);
  if (kb < 1024) return mal("Con 16 patas de dirección solo se alcanzan 64 kB. Para 1 MB hacen falta más: cada pata añadida duplica la memoria.");
  if (reads > 2) return mal(`Con 8 patas de datos hacen falta ${reads} lecturas para una palabra de 32 bits, y se admiten 2.`);
  if (pins > 38) return mal(`Entre dirección y datos se ocupan ${pins} patas y solo hay 38 libres. Quita las que sobran.`);
  return bien("Con 20 patas de dirección se alcanza justo 1 MB, y dos lecturas de 16 bits completan la palabra. Se ocupan 36 patas.");
}
const Bus = ({ y, text, color, both = false, w = 9 }: { y: number; text: string; color: string; both?: boolean; w?: number }) => <><P d={`M170,${y} H300`} s={color} w={w} /><P d={`M296,${y - 11} L314,${y} L296,${y + 11}${both ? ` M174,${y - 11} L156,${y} L174,${y + 11}` : ""}`} s={color} w={4} /><T x={235} y={y - 13} size={22} bold color={color}>{text}</T></>;

export default crear<K>({
  id: "tec2b-148",
  title: "El microprocesador y sus buses",
  hojas: [
    hoja("Una pastilla", "Toda la CPU en un chip", "Solo se comunica por sus patas.", [
      ["Un **microprocesador** es una CPU completa dentro de **una sola pastilla**. Los más sencillos tenían unas 40 patas; los de los ordenadores actuales pasan de mil."],
      ["Las patas se reparten en tres grupos: **dirección**, **datos** y **control**. Los hilos que las unen con la memoria y los periféricos forman un **bus**."],
    ], [
      ["Una pastilla de 40 patas", <><P d={Array.from({ length: 20 }, (_, k) => `M${59 + k * 19},104 V84 M${59 + k * 19},204 V224`).join(" ")} s={TPAL.steelDark} w={4} /><rect x={44} y={104} width={392} height={100} rx={8} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={3.4} /><T x={240} y={164} size={28} bold color={TPAL.blueprint}>microprocesador</T></>],
      ["Los tres buses", <><Caja x={84} y={160} w={130} h={210} text="CPU" size={28} /><Caja x={390} y={160} w={130} h={210} text="memoria" size={25} color={TPAL.ink} fill="#ffffff" /><Bus y={98} text="dirección" color={TPAL.accent} /><Bus y={170} text="datos" color={TPAL.ok} both /><Bus y={242} text="control" color={TPAL.warn} both /></>],
    ]),
    hoja("Dirección", "Hasta dónde llega", "Una pata más, el doble de memoria.", [
      ["Por cada pata de dirección va un bit. Con **m patas** se pueden escribir **2ᵐ direcciones** distintas, una por byte.", "=2^{16} = 65\\,536 \\; \\mathrm{bytes} = 64 \\; \\mathrm{kB}"],
      ["Con 20 patas se llega a 1 MB; con 32, a 4 GB. **Cada pata añadida duplica** la memoria que se alcanza."],
    ], [
      ["Con 2 patas, 4 direcciones", <Tabla key="t" x={90} y={50} cols={["patas", "celda"]} widths={[150, 150]} rowH={46} size={25} rows={[["0 0", "0"], ["0 1", "1"], ["1 0", "2"], ["1 1", "3"]]} />],
      ["Memoria que se alcanza", <Tabla key="t" x={80} y={50} cols={["patas", "memoria"]} widths={[130, 190]} rowH={46} size={25} rows={[["16", "64 kB"], ["20", "1 MB"], ["24", "16 MB"], ["32", "4 GB"]]} />],
    ]),
    hoja("Datos", "Cuánto trae en cada viaje", "Más carriles, menos viajes.", [
      ["Con **n patas de datos** se leen o escriben **n bits de una vez**. Para una palabra de 32 bits, un micro de 8 patas necesita **4 viajes**."],
      ["Uno de 32 patas lo hace **en un solo viaje**: es más rápido, pero también más caro y con más hilos que llevar por la placa."],
    ], [
      ["Con 8 patas: 4 viajes", <>{[0, 1, 2, 3].map((k) => <Caja key={k} x={96 + k * 96} y={140} w={82} h={60} text="8 bits" size={23} color={TPAL.ok} fill={TPAL.okSoft} />)}<T x={240} y={222} size={24} bold>8 + 8 + 8 + 8 = 32</T></>],
      ["Viajes para 32 bits", <Tabla key="t" x={80} y={70} cols={["patas de datos", "viajes"]} widths={[190, 130]} rowH={48} size={25} rows={[["8", "4"], ["16", "2"], ["32", "1"]]} />],
    ]),
  ],
  eyebrow: "Elige la pastilla",
  reto: "El micro de una impresora",
  say: "Primero la memoria, después los viajes, y al final cuenta las patas.",
  pista: "Con 16 patas se alcanzan 64 kB, y cada una más lo duplica.",
  lead: "El micro de una impresora debe alcanzar 1 MB de memoria y leer una palabra de 32 bits en 2 viajes como mucho. Solo quedan 38 patas para dirección y datos.",
  hint: "Elige cuántas patas van a cada bus.",
  action: "Probar el micro",
  inicial: { m: 0, n: 2 },
  filas: [["m", "Patas de dirección", "dirección", ["16", "20", "24"]], ["n", "Patas de datos", "datos", ["8", "16", "32"]]],
  caption: "Micro y memoria",
  panel: "Prueba",
  pruebas: (s) => { const { kb, reads, pins } = chip(s); return [["Memoria ≥ 1 MB", cabe(kb), kb >= 1024], ["Viajes ≤ 2", String(reads), reads <= 2], ["Patas ≤ 38", String(pins), pins <= 38]]; },
  parado: "Sin probar",
  estado: (_, ok) => (ok ? "Cabe y cumple" : "No sirve este reparto"),
  placa: ["Micro elegido", "Revisa"],
  check: checkBus,
  dibujo: (s) => (
    <>
      <Caja x={48} y={150} w={64} h={190} text="micro" size={20} /><Caja x={196} y={150} w={72} h={190} text="memoria" size={16} color={TPAL.ink} fill="#ffffff" />
      {([[106, DIR[s.m], TPAL.accent, "dirección"], [204, DAT[s.n], TPAL.ok, "datos"]] as const).map(([y, c, color, t]) => (
        <g key={t}><P d={Array.from({ length: c }, (_, k) => `M81,${y + (k - (c - 1) / 2) * 1.9} H159`).join(" ")} s={color} w={1} /><T x={120} y={y - 38} size={17} bold color={color}>{t}</T><circle cx={120} cy={y} r={14} fill="#ffffff" stroke={color} strokeWidth={2} /><T x={120} y={y + 7} size={19} bold color={color}>{String(c)}</T></g>
      ))}
    </>
  ),
});
