"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras } from "../tec1b/sostenible";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Curvas } from "./lazo";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 11 Componentes de un sistema de control · 10. El amplificador operacional. */

const R2 = [15, 150, 1500] as const;
const VCC = [5, 15] as const;
type K = "ent" | "r" | "v";
/** Salida, en voltios, con 15 mV de entrada y R₁ = 0,5 kΩ; satura un voltio por debajo de la alimentación. */
export function opOut({ ent, r, v }: Sel<K>) {
  const ideal = (ent ? 1 : -1) * (R2[r] / 0.5) * 0.015;
  const top = VCC[v] - 1;
  return { ideal, real: Math.max(-top, Math.min(top, ideal)) };
}
export function checkOpamp(s: Sel<K>) {
  const { ideal, real } = opOut(s);
  if (Math.abs(ideal) > 5) return mal(`Con esa ganancia saldrían ${n(Math.abs(ideal), 0)} V. No hay alimentación para tanto: el operacional satura.`);
  if (s.ent === 0) return mal(`Por la entrada − la señal sale invertida: ${n(real)} V. El conversor no admite tensiones negativas.`);
  if (Math.abs(ideal) < 4) return mal(`Salen ${n(real)} V. El conversor apenas aprovecha su escala de 0 a 5 V.`);
  if (real < ideal) return mal(`Deberían salir ${n(ideal, 1)} V, pero con ±5 V de alimentación el operacional se queda en ${n(real, 1)}.`);
  return bien(`La ganancia es 150/0,5 = 300: los 15 mV del termopar se convierten en ${n(real, 1)} V, con el signo correcto.`);
}
const Opamp = ({ x, y, k = 1 }: { x: number; y: number; k?: number }) => <g transform={`translate(${x} ${y}) scale(${k})`} pointerEvents="none"><P d="M0,-50 V50 L84,0 Z" f={TPAL.blueprintSoft} s={TPAL.blueprint} w={3} /><T x={16} y={-17} size={24} bold>−</T><T x={16} y={33} size={24} bold>+</T></g>;

export default crear<K>({
  id: "tec2b-119",
  title: "El amplificador operacional",
  hojas: [
    hoja("Qué es", "De milivoltios a voltios", "Un triángulo que hace crecer señales diminutas.", [
      ["Un sensor puede dar solo unos **milivoltios**. El **amplificador operacional** los aumenta con la energía de su alimentación. Tiene dos entradas, la **inversora (−)** y la **no inversora (+)**, y una salida."],
      ["En el modelo ideal, por las entradas **no pasa corriente**. Con realimentación, las dos entradas están a la **misma tensión**.", "La salida nunca supera la alimentación: si la pide, el operacional **satura**."],
    ], [
      ["Símbolo del operacional", <>
        <Opamp x={190} y={150} k={1.5} />
        <P d="M90,116 H190 M90,184 H190 M316,150 H410" w={3} />
        <T x={62} y={122} size={21} bold>−</T><T x={62} y={192} size={21} bold>+</T>
        <T x={390} y={134} size={22} bold color={TPAL.warn}>salida</T>
      </>],
      ["Salida que satura", <>
        <Curvas p={{ x: 70, y: 250, w: 320, h: 200, x0: 0, x1: 12.6, y0: -15, y1: 15 }} xn="" curvas={[[(t) => 22 * Math.sin(t), TPAL.steelDark, "7 6"], [(t) => Math.max(-11, Math.min(11, 22 * Math.sin(t))), TPAL.warn]]} />
        <T x={436} y={84} size={21} bold color={TPAL.warn}>tope</T>
      </>],
    ]),
    hoja("Inversor", "Dos resistencias mandan", "La ganancia la eliges tú con dos piezas baratas.", [
      ["La corriente que llega por R₁ no puede entrar en el operacional: sigue por R₂. De ahí sale:", "=V_0 = -\\dfrac{R_2}{R_1}\\,V_1"],
      ["El signo menos indica que **invierte**. Con 0,5 y 150 kΩ la ganancia es −300: los 15 mV de un termopar pasan a **−4,5 V**.", "Solo dependen de las resistencias, no del operacional."],
    ], [
      ["Montaje inversor", <>
        <Opamp x={230} y={176} k={1.2} />
        <P d="M50,146 H110 M170,146 H230 M200,146 V70 H240 M300,70 H380 V176 M331,176 H430 M230,206 H200 V240" w={3} />
        <R x={110} y={132} w={60} h={28} s={TPAL.ink} sw={3} /><R x={240} y={56} w={60} h={28} s={TPAL.accent} f={TPAL.accentSoft} sw={3} />
        <P d="M180,240 H220 M187,248 H213 M194,256 H206" w={3} />
        <T x={140} y={120} size={22} bold>R₁</T><T x={270} y={44} size={22} bold color={TPAL.accent}>R₂</T>
        <T x={64} y={130} size={22} bold color={TPAL.blueprint}>V₁</T><T x={420} y={160} size={22} bold color={TPAL.warn}>V₀</T>
      </>],
      ["La señal sale mayor e invertida", <>
        <Curvas p={{ x: 60, y: 250, w: 280, h: 200, x0: 0, x1: 12.6, y0: -5, y1: 5 }} xn="" curvas={[[(t) => 1.1 * Math.sin(t), TPAL.blueprint], [(t) => -4.4 * Math.sin(t), TPAL.warn]]} />
        <T x={400} y={120} size={21} bold color={TPAL.blueprint}>entrada</T><T x={400} y={170} size={21} bold color={TPAL.warn}>salida</T>
      </>],
    ]),
    hoja("Restador", "El detector de error electrónico", "Dos entradas, una resta y un aumento.", [
      ["Si se usan **las dos entradas**, con resistencias iguales dos a dos, la salida es la **diferencia amplificada**:", "=V_0 = \\dfrac{R_2}{R_1}\\,(V_2 - V_1)"],
      ["Con 10 y 100 kΩ, 0,5 V en la entrada − y 0,8 V en la +, salen **3 V**. Es el comparador de un lazo: V₂ es la referencia y V₁, la medida.", "Con V₁ a cero, amplifica V₂ **sin invertirla**."],
    ], [
      ["Referencia y medida entran en el restador", <>
        <Opamp x={200} y={150} k={1.5} />
        <P d="M100,116 H200 M100,184 H200 M326,150 H410" w={3} />
        <T x={62} y={124} size={22} bold color={TPAL.warn}>0,5 V</T><T x={62} y={192} size={22} bold color={TPAL.blueprint}>0,8 V</T>
        <T x={380} y={134} size={23} bold color={TPAL.accent}>3 V</T>
        <T x={62} y={90} size={20} color={TPAL.muted}>medida</T><T x={62} y={222} size={20} color={TPAL.muted}>referencia</T>
      </>],
      ["Diferencia amplificada por diez", <Barras key="b" x={140} y={80} w={210} max={3} h={36} gap={76} size={21} rows={[["diferencia", 0.3, "0,3 V", TPAL.blueprint], ["salida", 3, "3 V", TPAL.accent]]} />],
    ]),
  ],
  eyebrow: "Amplifica",
  reto: "La señal de un termopar",
  say: "Signo, tamaño y alimentación: comprueba las tres cosas.",
  pista: "Ganancia: R₂ entre 0,5. Con 15 mV hacen falta unas 300 veces.",
  lead: "El termopar da 15 mV. El conversor admite de 0 a 5 V y quiere al menos 4 V, sin signo menos. R₁ es de 0,5 kΩ.",
  hint: "Elige la entrada, la resistencia R₂ y la alimentación.",
  action: "Conectar",
  inicial: { ent: 0, r: 0, v: 0 },
  filas: [["ent", "El termopar entra por", "entrada", ["La −", "La +"]], ["r", "R₂, en kΩ", "R2", ["15", "150", "1500"]], ["v", "Alimentación", "alimentación", ["±5 V", "±15 V"]]],
  caption: "Señal amplificada",
  panel: "En la salida",
  pruebas: (s) => {
    const { ideal, real } = opOut(s);
    return [["Signo", s.ent ? "positivo" : "negativo", s.ent === 1], ["De 4 a 5 V", `${n(real, 1)} V`, real >= 4 && real <= 5 && real === ideal], ["Satura", real === ideal ? "no" : "sí", real === ideal]];
  },
  parado: "Sin conectar",
  estado: (_, ok) => (ok ? "Señal lista para medir" : "El conversor no la lee"),
  placa: ["Buen montaje", "No vale"],
  check: checkOpamp,
  dibujo: ({ ent, r }) => (
    <>
      <Opamp x={100} y={150} k={1.05} />
      <P d="M66,126 H100 M66,174 H100 M188,150 H230 M82,126 V70 H112 M160,70 H206 V150" w={3} />
      <R x={112} y={58} w={48} h={24} f={TPAL.accentSoft} s={TPAL.accent} sw={3} />
      <T x={136} y={48} size={17} bold color={TPAL.accent}>{`${n(R2[r], 0)} kΩ`}</T>
      <R x={8} y={(ent ? 174 : 126) - 15} w={58} h={30} f={TPAL.copperLight} s={TPAL.copperDark} sw={2.6} rx={5} />
      <T x={37} y={(ent ? 174 : 126) + 6} size={16} bold color={TPAL.copperDark}>15 mV</T>
      <P d={ent ? "M66,126 H40 V104 M28,104 H52" : "M66,174 H40 V196 M28,196 H52"} w={3} />
      <T x={122} y={250} size={18} color={TPAL.muted}>{`ganancia ${n(R2[r] / 0.5, 0)}`}</T>
    </>
  ),
});
