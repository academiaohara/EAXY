"use client";

import { n } from "../tec3/piezas";
import { TPAL } from "../tec1/dibujo-tec";
import { Barras, Lista, Tabla } from "../tec1b/sostenible";
import { T, Turn } from "../tec3/hoja";
import { Curvas } from "./lazo";
import { Contacto, Bobina } from "./logica";
import { P, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 13 Circuitos secuenciales · 8. Control de motores: inversión de giro y estrella-triángulo. */

type K = "ini" | "t" | "enc";
export function checkStarter({ ini, t, enc }: Sel<K>) {
  if (enc === 0) return mal("Sin enclavamiento, durante el cambio pueden coincidir los contactores de estrella y de triángulo: un cortocircuito entre fases.");
  if (enc === 1) return mal("Con contactos NA cruzados, cada contactor necesita que el otro ya esté activado. Ninguno puede arrancar.");
  if (ini) return mal("Si arranca en triángulo, la intensidad es la del arranque directo, seis veces la nominal: salta la protección.");
  if (t === 0) return mal("Con 1 segundo el motor aún está al 30 % de su velocidad. Al pasar a triángulo se produce otro pico de intensidad.");
  if (t === 2) return mal("Durante 60 segundos en estrella, el motor trabaja con un tercio de su par: se calienta y no alcanza bien su velocidad.");
  return bien("Arranca en estrella con un tercio de la intensidad y pasa a triángulo a los 6 s, casi lanzado. Los contactos NC cruzados impiden que coincidan.");
}
/** Intensidad de arranque, en veces la nominal, según el tiempo en estrella: valor aproximado de la curva del reto. */
export const inrush = (t: number, change: number, delta: boolean) => {
  const v = Math.min(1, 1 - Math.exp(-t / 2.6));
  const full = 1 + 5 * (1 - v ** 3);
  return delta || t >= change ? full : full / 3;
};

/** Pico de intensidad en los primeros diez segundos. */
export const peak = (t: number, delta: boolean) => Math.max(...Array.from({ length: 101 }, (_, k) => inrush(k / 10, [1, 6, 60][t], delta)));

export default crear<K>({
  id: "tec2b-141",
  title: "Control de motores: inversión de giro y estrella-triángulo",
  hojas: [
    hoja("Invertir el giro", "Cambiar dos fases", "Cruza dos cables y girará al revés.", [
      ["El sentido de giro de un motor trifásico depende del **orden de las fases**. Al **intercambiar dos** de ellas, gira al contrario."],
      ["Se usan **dos contactores**: KM₁ conecta las fases en orden y KM₂ las conecta con dos cruzadas. Si se cerraran **a la vez**, habría un **cortocircuito**."],
    ], [
      ["Dos fases cruzadas", <>
        {["L₁", "L₂", "L₃"].map((t, k) => <T key={t} x={70 + k * 50} y={50} size={22} bold>{t}</T>)}{["L₁", "L₂", "L₃"].map((t, k) => <T key={t} x={300 + k * 50} y={50} size={22} bold>{t}</T>)}
        <P d="M70,62 V190 M120,62 V190 M170,62 V190 M350,62 V190" w={3.4} /><P d="M300,62 V90 L400,150 V190" s={TPAL.warn} w={3.4} /><P d="M400,62 V90 L300,150 V190" s={TPAL.blueprint} w={3.4} />
        {[120, 350].map((x, k) => <g key={x}><circle cx={x} cy={230} r={40} fill={TPAL.steelLight} stroke={TPAL.ink} strokeWidth={3} /><Turn cx={x} cy={230} r={24} from={k ? 210 : -30} to={k ? -30 : 210} color={TPAL.accent} width={4} /></g>)}
        <P d="M70,190 L92,201 M170,190 L148,201 M300,190 L322,201 M400,190 L378,201" w={3.4} />
      </>],
      ["Un contactor para cada sentido", <Tabla key="t" x={70} y={74} cols={["contactor", "fases", "giro"]} widths={[120, 120, 110]} rowH={52} size={23} rows={[["KM₁", "1; 2; 3", "derecha"], ["KM₂", "3; 2; 1", "izquierda"]]} />],
    ]),
    hoja("Que no coincidan", "El enclavamiento", "Si uno entra, el otro no puede.", [
      ["Se pone un contacto **NC de cada contactor** en serie con la bobina **del otro**. Mientras KM₁ está activo, su contacto NC corta el camino a KM₂.", "=KM_1 = \\ldots\\cdot\\overline{KM_2} \\qquad KM_2 = \\ldots\\cdot\\overline{KM_1}"],
      ["Para invertir, primero se pulsa el **paro**. El relé térmico **FT₁** añade otro contacto NC: si el motor se sobrecarga, corta todo."],
    ], [
      ["Contactos cruzados", <>
        <P d="M100,40 H380 M160,40 V65 M320,40 V65 M160,115 V135 M320,115 V135 M160,185 V204 M320,185 V204 M160,260 V278 M320,260 V278 M100,278 H380" w={3} />
        <Contacto x={160} y={90} label="SB₁" color={TPAL.ok} size={20} /><Contacto x={320} y={90} label="SB₂" color={TPAL.ok} der size={20} /><Contacto x={160} y={160} nc label="KM₂" color={TPAL.warn} size={20} /><Contacto x={320} y={160} nc label="KM₁" color={TPAL.accent} der size={20} />
        <Bobina x={160} y={232} text="KM₁" w={70} /><Bobina x={320} y={232} text="KM₂" w={70} color={TPAL.warn} fill={TPAL.warnSoft} />
      </>],
      ["Protecciones en serie", <Lista key="l" x={90} y={100} items={["FT₁: abre si hay sobrecarga", "SB₀: paro general", "KM cruzados: nunca a la vez"]} size={24} gap={56} />],
    ]),
    hoja("Arrancar con calma", "Estrella-triángulo", "Un motor grande, de golpe, tumba la instalación.", [
      ["En **estrella**, cada bobina recibe la tensión de línea **dividida entre √3**. La intensidad que toma de la red baja a **un tercio**, y el par también."],
      ["Cuando ya ha cogido velocidad, un temporizador pasa a **triángulo**, la conexión normal. Hacen falta **tres contactores**: KM₁ de línea, KM₂ de triángulo y KM₃ de estrella, estos dos **enclavados**."],
    ], [
      ["Estrella y triángulo", <>
        <P d="M130,150 V70 M130,150 L62,196 M130,150 L198,196" s={TPAL.blueprint} w={8} /><circle cx={130} cy={150} r={7} fill={TPAL.ink} />
        <P d="M350,70 L276,196 H424 Z" s={TPAL.accent} w={8} /><T x={130} y={248} size={24} bold color={TPAL.blueprint}>estrella</T><T x={350} y={248} size={24} bold color={TPAL.accent}>triángulo</T>
      </>],
      ["Intensidad de arranque", <Barras key="b" x={140} y={90} w={210} max={6} h={36} gap={76} size={22} rows={[["triángulo", 6, "6 veces", TPAL.warn], ["estrella", 2, "2 veces", TPAL.ok]]} />],
    ]),
  ],
  eyebrow: "Programa el arranque",
  reto: "Poner en marcha un motor de 15 kW",
  say: "Suave al principio, el cambio a tiempo y sin que coincidan dos contactores.",
  pista: "Este motor necesita unos 5 segundos para acercarse a su velocidad.",
  lead: "El motor toma seis veces su intensidad nominal en arranque directo. La protección salta a partir de tres.",
  hint: "Elige la conexión de arranque, el tiempo y los contactos cruzados.",
  action: "Arrancar",
  inicial: { ini: 1, t: 0, enc: 0 },
  filas: [["ini", "Arranca en", "arranque", ["Estrella", "Triángulo"]], ["t", "Cambia a los, en s", "tiempo", ["1", "6", "60"]], ["enc", "Contactos cruzados", "enclavamiento", ["No hay", "NA", "NC"]]],
  caption: "Intensidad en los primeros 10 s",
  panel: "El arranque",
  pruebas: ({ ini, t, enc }) => [["Pico máximo", `${n(peak(t, ini === 1), 1)} veces`, ini === 0 && t > 0], ["A triángulo", ["con golpe", "a tiempo", "muy tarde"][t], t === 1], ["Cortocircuito", ["posible", "no arranca", "imposible"][enc], enc === 2]],
  parado: "Motor parado",
  estado: (_, ok) => (ok ? "Arranque suave" : "El arranque falla"),
  placa: ["Bien programado", "Revisa"],
  check: checkStarter,
  dibujo: ({ ini, t, enc }, { tested }) => (
    <>
      <Curvas p={{ x: 36, y: 250, w: 190, h: 180, x0: 0, x1: 10, y0: 0, y1: 6.4 }} xn="10 s" yn="intensidad" size={16} target={3} curvas={tested && enc !== 1 ? [[(x) => inrush(x, [1, 6, 60][t], ini === 1), TPAL.accent]] : []} />
      <T x={196} y={156} size={16} bold color={TPAL.muted}>límite</T>
    </>
  ),
});
