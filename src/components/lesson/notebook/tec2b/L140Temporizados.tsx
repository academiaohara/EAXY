"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";
import { Fila } from "./lazo";
import { Contacto, Bobina, Crono } from "./logica";
import { P, bien, crear, hoja, mal, type Sel } from "./montaje";
import { Cota } from "./principios";

/** Tecnología Industrial II · 13 Circuitos secuenciales · 7. Circuitos secuenciales con temporizadores. */

const SEG = [10, 20, 30, 40] as const;
type K = "a" | "ca" | "b" | "cb";
/** ¿Gira el ventilador a los `t` segundos de pulsar? KT₂ empieza a contar cuando termina KT₁. */
export function fanOn({ a, ca, b, cb }: Sel<K>, t: number) {
  const [k1, k2] = [t >= SEG[a], t >= SEG[a] + SEG[b]];
  return (ca ? !k1 : k1) && (cb ? !k2 : k2);
}
export function checkTimers(s: Sel<K>) {
  if (s.ca) return mal("Con el contacto de KT₁ normalmente cerrado, el ventilador gira al principio y se para cuando KT₁ termina: justo al revés.");
  if (!s.cb) return mal("El contacto de KT₂ está abierto hasta que termina de contar: el ventilador no arranca hasta entonces y ya no se para.");
  if (SEG[s.a] !== 10) return mal(`El ventilador arranca a los ${SEG[s.a]} segundos y se pide a los 10.`);
  if (SEG[s.b] !== 30) return mal(`El ventilador gira ${SEG[s.b]} segundos y debe girar 30. KT₂ empieza a contar cuando arranca el ventilador, no al pulsar.`);
  return bien("KT₁ abre el camino a los 10 s y KT₂ lo corta 30 s después: gira del segundo 10 al 40.");
}

export default crear<K>({
  id: "tec2b-140",
  title: "Circuitos secuenciales con temporizadores",
  hojas: [
    hoja("Un retraso", "Encender más tarde", "Pulsas, sueltas y a los diez segundos se enciende.", [
      ["El temporizador necesita la orden **todo el tiempo que cuenta**. Como el pulsador se suelta, hace falta **realimentarlo** con un contacto inmediato."],
      ["Una vez que termina, su contacto **NA temporizado** cierra y enciende la lámpara. En forma de ecuación:", "=KT_1 = \\overline{SB_2}\\cdot(SB_1 + KT_1) \\qquad H_1 = KT_1"],
    ], [
      ["Temporizador con realimentación", <>
        <P d="M90,30 H400 M170,30 V38 M170,88 V104 H240 V113 M170,104 V113 M170,163 V176 H240 V163 M170,176 V200" w={3} /><Contacto x={170} y={63} nc label="SB₂" color={TPAL.warn} /><Contacto x={170} y={138} label="SB₁" color={TPAL.ok} /><Contacto x={240} y={138} label="KT₁" color={TPAL.accent} der /><Bobina x={170} y={226} text="KT₁" w={70} />
        <P d="M350,30 V113 M350,163 V206 M350,246 V270 M90,270 H400 M170,254 V270" w={3} /><Contacto x={350} y={138} label="KT₁" color={TPAL.accent} der /><circle cx={350} cy={226} r={20} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} /><P d="M336,212 L364,240 M364,212 L336,240" w={2.4} /><T x={394} y={233} size={20} bold>H₁</T>
      </>],
      ["La lámpara se enciende a los 10 s", <><Crono x={120} y={90} w={44} gap={76} h={36} size={22} filas={[["SB₁", [0, 1, 0, 0, 0, 0, 0], TPAL.ok], ["KT₁", [0, 1, 1, 1, 1, 1, 1], TPAL.blueprint], ["H₁", [0, 0, 0, 1, 1, 1, 1], TPAL.accent]]} /><Cota x1={164} y1={266} x2={252} y2={266} text="10 s" tx={208} ty={294} size={21} /></>],
    ]),
    hoja("En cadena", "Uno detrás de otro", "El final de uno es el principio del siguiente.", [
      ["Se pueden **encadenar**: el contacto del primero alimenta la bobina del segundo. Así cada tiempo se cuenta **desde el anterior**."],
      ["Ejemplo: H₁ se enciende al pulsar; **a los 20 s** se añade H₂, y **30 s después** se apagan las dos. En total, **50 s**."],
    ], [
      ["Dos temporizadores encadenados", <><Fila x={26} y={130} items={["pulsador", "KT₁; 20 s", "KT₂; 30 s"]} w={104} size={19} /><T x={240} y={212} size={22} bold color={TPAL.accent}>H₂ entra al acabar KT₁</T></>],
      ["Las dos lámparas", <><Crono x={90} y={110} w={34} gap={84} h={40} size={23} filas={[["H₁", [0, 1, 1, 1, 1, 1, 0, 0], TPAL.blueprint], ["H₂", [0, 0, 0, 1, 1, 1, 0, 0], TPAL.accent]]} /><Cota x1={124} y1={230} x2={192} y2={230} text="20 s" tx={158} ty={260} size={21} /><Cota x1={192} y1={230} x2={294} y2={230} text="30 s" tx={243} ty={260} size={21} /></>],
    ]),
    hoja("Abrir o cerrar", "Dos contactos por temporizador", "El mismo reloj puede encender una cosa y apagar otra.", [
      ["El contacto **NA temporizado** cierra al terminar la cuenta: sirve para **encender** con retraso."],
      ["El **NC temporizado** se abre al terminar: sirve para **apagar** pasado un tiempo. Con uno de cada en serie, algo funciona **solo durante un rato**."],
    ], [
      ["Contacto que cierra al terminar", <><g transform="translate(100 150) scale(2)"><Contacto x={0} y={0} color={TPAL.ok} /></g><Crono x={230} y={130} w={36} gap={80} h={38} size={21} filas={[["KT", [0, 1, 1, 1, 1, 1], TPAL.blueprint], ["NA", [0, 0, 0, 1, 1, 1], TPAL.ok]]} /></>],
      ["Contacto que abre al terminar", <><g transform="translate(100 150) scale(2)"><Contacto x={0} y={0} nc color={TPAL.warn} /></g><Crono x={230} y={130} w={36} gap={80} h={38} size={21} filas={[["KT", [0, 1, 1, 1, 1, 1], TPAL.blueprint], ["NC", [1, 1, 1, 0, 0, 0], TPAL.warn]]} /></>],
    ]),
  ],
  eyebrow: "Ajusta los tiempos",
  reto: "Un ventilador que espera y se cansa",
  say: "Primero decide qué contacto enciende y cuál apaga. Luego, los segundos.",
  pista: "KT₂ empieza a contar cuando KT₁ termina.",
  lead: "Al pulsar, el horno se apaga. El ventilador debe arrancar a los 10 s y girar 30 s. Los contactos de KT₁ y KT₂ van en serie con él.",
  hint: "Elige el tiempo y el contacto de cada temporizador.",
  action: "Pulsar",
  inicial: { a: 1, ca: 0, b: 3, cb: 0 },
  filas: [["a", "KT₁, en segundos", "tiempo de KT1", ["10", "20", "30", "40"]], ["ca", "Contacto de KT₁", "contacto de KT1", ["NA", "NC"]], ["b", "KT₂, en segundos", "tiempo de KT2", ["10", "20", "30", "40"]], ["cb", "Contacto de KT₂", "contacto de KT2", ["NA", "NC"]]],
  caption: "Ventilador durante 80 segundos",
  panel: "Al pulsar",
  pruebas: (s) => {
    const on = [0, 10, 20, 30, 40, 50, 60, 70].filter((t) => fanOn(s, t));
    return [["Arranca", on.length ? `a los ${on[0]} s` : "nunca", on[0] === 10], ["Gira", on.length ? (on[on.length - 1] === 70 ? "sin parar" : `${on.length * 10} s`) : "nada", on.length === 3 && on[2] === 30]];
  },
  parado: "Sin pulsar",
  estado: (_, ok) => (ok ? "Gira del 10 al 40" : "No gira cuando debe"),
  check: checkTimers,
  dibujo: (s, { tested }) => {
    const t = [0, 10, 20, 30, 40, 50, 60, 70];
    return (
      <>
        <P d="M20,64 H46 M96,64 H122 M172,64 H190" w={3} />
        <g transform="translate(71 64) rotate(-90)"><Contacto x={0} y={0} nc={s.ca === 1} color={TPAL.blueprint} /></g><g transform="translate(147 64) rotate(-90)"><Contacto x={0} y={0} nc={s.cb === 1} color={TPAL.accent} /></g>
        <circle cx={208} cy={64} r={18} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} /><T x={208} y={71} size={19} bold>M</T>
        <T x={71} y={102} size={17} bold color={TPAL.blueprint}>KT₁</T><T x={147} y={102} size={17} bold color={TPAL.accent}>KT₂</T>
        <T x={62} y={136} size={16} bold color={TPAL.ok}>lo pedido</T><Crono x={26} y={172} w={24} h={24} filas={[["", t.map((v) => (v >= 10 && v < 40 ? 1 : 0)), TPAL.ok]]} />
        <T x={62} y={204} size={16} bold color={TPAL.steelDark}>lo que hace</T><Crono x={26} y={240} w={24} h={24} filas={[["", t.map((v) => (tested && fanOn(s, v) ? 1 : 0)), tested ? TPAL.accent : TPAL.steelMid]]} />
        {[0, 20, 40, 60, 80].map((v) => <T key={v} x={26 + v * 2.4} y={262} size={15} color={TPAL.muted}>{`${v} s`}</T>)}
      </>
    );
  },
});
