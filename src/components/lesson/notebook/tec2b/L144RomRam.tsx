"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras, Tabla } from "../tec1b/sostenible";
import { T } from "../tec3/hoja";
import { Caja } from "../tec4/control";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 14 El ordenador y el microprocesador · 3. ROM, RAM y memoria auxiliar. */

type K = "prog" | "med" | "aj";
const TIPOS = ["ROM", "RAM", "EEPROM"] as const;
/** ¿Sirve la memoria? Tiene que conservarse sin corriente, dejarse escribir o no gastarse, según el dato. */
export const survives = (tipo: number) => tipo !== 1;
export function checkMemories({ prog, med, aj }: Sel<K>) {
  if (prog === 1) return mal("Tras un apagón, la RAM se queda vacía: el termostato no tendría programa con el que arrancar.");
  if (prog === 2) return mal("La EEPROM lo conservaría, pero se puede reescribir por error. El programa no cambia nunca: basta una memoria de solo lectura.");
  if (med === 0) return mal("La temperatura cambia a cada momento y en la ROM no se puede escribir.");
  if (med === 2) return mal("Con cien escrituras por segundo, la EEPROM se gastaría en menos de una hora. La medida no hace falta conservarla.");
  if (aj === 0) return mal("Quien vive en la casa cambia la temperatura elegida, y en la ROM no se puede escribir.");
  if (aj === 1) return mal("Después de un apagón, la casa olvidaría la temperatura elegida: la RAM se borra sin corriente.");
  return bien("El programa va en ROM porque no cambia; la medida, en RAM porque cambia sin parar; y el ajuste, en EEPROM, porque cambia alguna vez y debe sobrevivir al apagón.");
}

export default crear<K>({
  id: "tec2b-144",
  title: "ROM, RAM y memoria auxiliar",
  hojas: [
    hoja("Memoria central", "La que recuerda y la que olvida", "¿Qué pasa cuando se va la luz?", [
      ["Para ejecutarse, un programa debe estar en la **memoria central**, unida directamente a la CPU. En la **RAM** se puede leer y escribir, pero al cortar la corriente **se borra**."],
      ["La **ROM** es de **solo lectura**: lo que lleva escrito permanece aunque no haya corriente. Guarda lo que el ordenador necesita para arrancar."],
    ], [
      ["La RAM, antes y después del apagón", <>{[["con corriente", "1011", TPAL.ok, TPAL.okSoft], ["sin corriente", "", TPAL.warn, TPAL.warnSoft]].map(([t, v, c, f], k) => <g key={t}><R x={60 + k * 200} y={90} w={160} h={90} f={f} s={c} sw={3} rx={8} /><T x={140 + k * 200} y={146} size={32} bold color={c}>{v || "vacía"}</T><T x={140 + k * 200} y={216} size={22} bold>{t}</T></g>)}<T x={240} y={62} size={25} bold color={TPAL.blueprint}>RAM</T></>],
      ["La ROM, antes y después del apagón", <>{["con corriente", "sin corriente"].map((t, k) => <g key={t}><R x={60 + k * 200} y={90} w={160} h={90} f={TPAL.okSoft} s={TPAL.ok} sw={3} rx={8} /><T x={140 + k * 200} y={146} size={32} bold color={TPAL.ok}>1011</T><T x={140 + k * 200} y={216} size={22} bold>{t}</T></g>)}<T x={240} y={62} size={25} bold color={TPAL.blueprint}>ROM</T></>],
    ]),
    hoja("Familia ROM", "Unas se borran y otras no", "Cada letra de más es una posibilidad más.", [
      ["La **ROM** viene escrita de fábrica. La **PROM** la escribe el usuario **una sola vez**."],
      ["La **EPROM** se borra con **luz ultravioleta**. La **EEPROM** se borra con una **señal eléctrica**, sin sacarla del aparato, aunque admite un número limitado de escrituras: del orden de **100 000**."],
    ], [
      ["Quién la escribe", <Tabla key="t" x={60} y={90} cols={["memoria", "se escribe"]} widths={[140, 220]} rowH={50} size={24} rows={[["ROM", "en fábrica"], ["PROM", "una vez"]]} />],
      ["Cómo se borra", <Tabla key="t" x={60} y={50} cols={["memoria", "se borra"]} widths={[140, 220]} rowH={46} size={24} rows={[["ROM", "nunca"], ["PROM", "nunca"], ["EPROM", "con ultravioleta"], ["EEPROM", "con electricidad"]]} />],
    ]),
    hoja("Memoria auxiliar", "Grande, pero lenta", "Lo que no cabe en la mesa va al armario.", [
      ["La memoria central es muy rápida, pero **pequeña y cara**. Para guardar mucho se usa la **memoria auxiliar** o masiva: discos duros, unidades de estado sólido y cintas."],
      ["Conserva los datos **hasta que alguien los borra**. A cambio, tarda más en leerlos. Por eso el programa se **carga** en la RAM antes de ejecutarse."],
    ], [
      ["Capacidad típica de un portátil", <Barras key="b" x={150} y={100} w={210} max={512} h={36} gap={76} size={22} rows={[["RAM", 16, "16 GB", TPAL.blueprint], ["disco", 512, "512 GB", TPAL.accent]]} />],
      ["Abrir un programa", <><Caja x={90} y={150} w={120} h={70} text="disco" size={24} color={TPAL.accent} fill={TPAL.accentSoft} /><Caja x={250} y={150} w={110} h={70} text="RAM" size={24} /><Caja x={400} y={150} w={100} h={70} text="CPU" size={24} color={TPAL.ok} fill={TPAL.okSoft} /><P d="M152,150 H184 l-10,-8 M184,150 l-10,8 M307,150 H340 l-10,-8 M340,150 l-10,8" w={3.4} /><T x={170} y={98} size={21} bold>cargar</T><T x={326} y={98} size={21} bold>ejecutar</T></>],
    ]),
  ],
  eyebrow: "Elige las memorias",
  reto: "Un termostato a prueba de apagones",
  say: "Hazte dos preguntas: ¿cambia?, ¿tiene que sobrevivir?",
  pista: "La EEPROM se gasta si se escribe sin parar.",
  lead: "Un termostato guarda su programa, la temperatura que mide cien veces por segundo y la que elige quien vive en la casa. Pon cada cosa en la memoria adecuada.",
  hint: "Elige una memoria para cada dato y corta la corriente.",
  action: "Cortar la corriente",
  inicial: { prog: 1, med: 2, aj: 1 },
  filas: [["prog", "Programa; no cambia", "programa", TIPOS], ["med", "Medida; cambia sin parar", "medida", TIPOS], ["aj", "Ajuste; cambia a veces", "ajuste", TIPOS]],
  caption: "El termostato, al volver la luz",
  panel: "Tras el apagón",
  pruebas: (s) => [["Programa", survives(s.prog) ? "sigue" : "borrado", s.prog === 0], ["Ajuste", s.aj === 0 ? "no se cambia" : survives(s.aj) ? "sigue" : "borrado", s.aj === 2]],
  parado: "Con corriente",
  estado: (_, ok) => (ok ? "Arranca como estaba" : "Algo va mal"),
  check: checkMemories,
  dibujo: (s, { tested }) => (
    <>
      {([["programa", s.prog, "código"], ["medida", s.med, "21,4 °C"], ["ajuste", s.aj, "20 °C"]] as const).map(([t, tipo, v], k) => {
        const vacia = tested && !survives(tipo);
        return (
          <g key={t}>
            <T x={16} y={72 + k * 78} size={19} bold anchor="start">{t}</T>
            <T x={16} y={94 + k * 78} size={18} color={TPAL.blueprint} anchor="start">{TIPOS[tipo]}</T>
            <R x={114} y={44 + k * 78} w={112} h={58} f={vacia ? "#ffffff" : TPAL.blueprintSoft} s={vacia ? TPAL.steelMid : TPAL.blueprint} sw={2.6} rx={6} />
            <T x={170} y={81 + k * 78} size={23} bold color={vacia ? TPAL.muted : TPAL.ink}>{vacia ? "vacía" : v}</T>
          </g>
        );
      })}
    </>
  ),
});
