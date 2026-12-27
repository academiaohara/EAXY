"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Caja } from "../tec4/control";
import { Ec, Bit, Puerta, Crono } from "./logica";
import { P, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 13 Circuitos secuenciales · 2. Biestable R-S. */

type K = "s1" | "r1" | "s2" | "r2" | "s3" | "r3";
export function checkLatch(s: Sel<K>) {
  if ([[s.s1, s.r1], [s.s2, s.r2], [s.s3, s.r3]].some(([a, b]) => a && b)) return mal("Has puesto S y R a 1 a la vez. Es la combinación prohibida: las dos salidas quedan a 0 y dejan de ser contrarias.");
  if (!s.s1) return mal("En el primer momento la alarma está apagada y tiene que dispararse: hace falta un 1 en S.");
  if (s.r2) return mal("En el segundo momento un 1 en R apagaría la alarma, y nadie la ha rearmado.");
  if (s.s2) return mal("El ladrón ya ha cerrado la ventana: en el segundo momento S vale 0. La alarma sigue sonando porque el biestable lo recuerda.");
  if (!s.r3) return mal("Para callar la alarma hace falta un 1 en R. Con las dos entradas a 0, seguiría sonando.");
  return bien("S la dispara, con 0 y 0 se mantiene sonando y R la apaga. El biestable recuerda que alguien abrió la ventana.");
}
const Cruce = ({ s, r, qv, x = 0, y = 0 }: { s: string; r: string; qv: readonly [string, string]; x?: number; y?: number }) => (
  <g transform={`translate(${x} ${y})`} pointerEvents="none">
    <Puerta x={200} y={80} g="NOR" k={1.5} /><Puerta x={200} y={200} g="NOR" k={1.5} />
    <P d="M80,66.5 H140 M80,213.5 H140 M266,80 H330 M266,200 H330 M286,80 V116 L122,160 V186.5 H140 M286,200 V164 L122,120 V93.5 H140" w={3} />
    <circle cx={286} cy={80} r={5} fill={TPAL.ink} /><circle cx={286} cy={200} r={5} fill={TPAL.ink} />
    <T x={60} y={74} size={24} bold color={TPAL.warn}>{r}</T><T x={60} y={221} size={24} bold color={TPAL.ok}>{s}</T>
    <Ec x={352} y={88} text={qv[0]} size={25} color={TPAL.accent} /><Ec x={352} y={208} text={qv[1]} size={25} color={TPAL.accent} />
  </g>
);

export default crear<K>({
  id: "tec2b-135",
  title: "Biestable R-S",
  hojas: [
    hoja("Un bit de memoria", "Dos puertas cruzadas", "Cada una vigila a la otra.", [
      ["Un **biestable** tiene **dos estados estables** y se queda en uno hasta que se le manda cambiar. Guarda **un bit**."],
      ["El más sencillo son **dos puertas NOR** con las salidas cruzadas. Tiene dos entradas, **S** y **R**, y dos salidas contrarias, Q y Q negada."],
    ], [
      ["Símbolo del biestable R-S", <><Caja x={240} y={150} w={140} h={160} text="" /><P d="M100,110 H170 M100,190 H170 M310,110 H380 M310,190 H380" w={3.4} /><T x={194} y={119} size={27} bold color={TPAL.ok}>S</T><T x={194} y={199} size={27} bold color={TPAL.warn}>R</T><T x={286} y={119} size={27} bold color={TPAL.accent}>Q</T><Ec x={286} y={199} text="{Q}" size={27} color={TPAL.accent} /></>],
      ["Dos NOR con las salidas cruzadas", <Cruce key="c" x={34} y={12} s="S" r="R" qv={["Q", "{Q}"]} />],
    ]),
    hoja("Las órdenes", "Set y reset", "S de poner. R de quitar.", [
      ["**S = 1** pone Q a 1. **R = 1** pone Q a 0. Con **las dos a 0**, Q **se queda como estaba**: esa es la memoria."],
      ["Con **las dos a 1** hay un problema: las dos salidas valen 0 y ya no son contrarias. Y al soltar a la vez, no se sabe en qué estado quedará. Está **prohibida**."],
    ], [
      ["Tabla del biestable R-S", <Tabla key="t" x={80} y={46} cols={["S", "R", "Q"]} widths={[80, 80, 160]} rowH={46} size={24} hot={0} rows={[["0", "0", "no cambia"], ["1", "0", "1"], ["0", "1", "0"], ["1", "1", "prohibida"]]} />],
      ["Cronograma del biestable", <Crono key="c" x={90} y={100} w={48} gap={76} h={36} size={24} filas={[["S", [0, 1, 0, 0, 0, 0, 1], TPAL.ok], ["R", [0, 0, 0, 1, 0, 0, 0], TPAL.warn], ["Q", [0, 1, 1, 0, 0, 0, 1], TPAL.accent]]} />],
    ]),
    hoja("Con permiso", "La entrada de reloj", "Solo hace caso cuando el reloj lo dice.", [
      ["Si se añaden dos **AND** a la entrada, S y R solo actúan cuando el **reloj** está a 1. Mientras está a 0, el biestable **guarda**."],
      ["También puede actuar solo en el **flanco**, el instante en que el reloj cambia. Así ignora lo que pase el resto del tiempo. En el símbolo se marca con un **triángulo**."],
    ], [
      ["Dos AND dan paso con el reloj", <>
        <Puerta x={150} y={80} g="AND" k={1.4} /><Puerta x={150} y={220} g="AND" k={1.4} /><Caja x={300} y={150} w={92} h={190} text="R-S" size={26} />
        <P d="M56,67.4 H94 M56,232.6 H94 M56,150 H78 M78,92.6 V207.4 M78,92.6 H94 M78,207.4 H94 M211.6,80 H254 M211.6,220 H254 M346,80 H400 M346,220 H400" w={3} />
        <T x={38} y={75} size={23} bold color={TPAL.ok}>S</T><T x={38} y={241} size={23} bold color={TPAL.warn}>R</T><T x={32} y={157} size={20} bold color={TPAL.blueprint}>reloj</T><T x={418} y={88} size={23} bold color={TPAL.accent}>Q</T><Ec x={418} y={228} text="{Q}" size={23} color={TPAL.accent} />
      </>],
      ["Nivel y flanco del reloj", <><Crono x={80} y={170} w={80} h={70} filas={[["", [0, 1, 0, 1], TPAL.steelDark]]} /><Flecha x1={160} y1={226} x2={160} y2={182} color={TPAL.accent} width={5} head={10} /><Flecha x1={320} y1={226} x2={320} y2={182} color={TPAL.accent} width={5} head={10} /><T x={240} y={258} size={23} bold color={TPAL.accent}>flancos de subida</T><T x={200} y={84} size={22} bold color={TPAL.blueprint}>nivel alto</T></>],
    ]),
  ],
  eyebrow: "Da las órdenes",
  reto: "Una alarma que no se olvida",
  say: "¿Qué ve el biestable en cada momento? Uno abre, nadie toca, tú rearmas.",
  pista: "S vale 1 solo mientras la ventana está abierta. R, solo mientras pulsas el rearme.",
  lead: "Primero alguien abre la ventana. Después la cierra, pero la alarma sigue. Por último, pulsas el rearme y calla.",
  hint: "Pulsa los valores de S y R en cada momento.",
  action: "Reproducir la escena",
  inicial: { s1: 0, r1: 0, s2: 1, r2: 0, s3: 0, r3: 0 },
  toques: [["s1", "S al abrir", 2], ["r1", "R al abrir", 2], ["s2", "S al cerrar", 2], ["r2", "R al cerrar", 2], ["s3", "S al rearmar", 2], ["r3", "R al rearmar", 2]],
  caption: "Tres momentos",
  parado: "Sin reproducir",
  estado: (_, ok) => (ok ? "Suena, sigue y calla" : "La alarma no responde bien"),
  pie: [240, 292],
  check: checkLatch,
  dibujo: (s, { tested, toca }) => {
    const pares = [["s1", "r1"], ["s2", "r2"], ["s3", "r3"]] as const;
    let state = 0;
    return (
      <>
        <T x={52} y={124} size={24} bold color={TPAL.ok}>S</T><T x={52} y={180} size={24} bold color={TPAL.warn}>R</T><T x={52} y={240} size={22} bold color={TPAL.accent}>alarma</T>
        {pares.map(([a, b], i) => {
          const x = 160 + i * 120;
          const both = s[a] && s[b];
          state = both ? 0 : s[a] ? 1 : s[b] ? 0 : state;
          return (
            <g key={a}>
              <T x={x} y={70} size={21} bold>{["abre", "cierra", "rearme"][i]}</T>
              <Bit x={x} y={116} v={s[a]} w={48} h={44} toca={toca(a)} /><Bit x={x} y={172} v={s[b]} w={48} h={44} toca={toca(b)} />
              <T x={x} y={240} size={21} bold color={!tested ? TPAL.muted : both ? TPAL.warn : state ? TPAL.accent : TPAL.steelDark}>{!tested ? "?" : both ? "prohibida" : state ? "suena" : "callada"}</T>
            </g>
          );
        })}
        <P d="M96,206 H450" s={TPAL.steelMid} w={2} />
      </>
    );
  },
});
