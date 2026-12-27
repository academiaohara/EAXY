"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Caja } from "../tec4/control";
import { Distribuidora, Embolo } from "./fluidos";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 08 Automatización neumática · 9. Detectores y diseño de circuitos. */

const PASO = ["A+", "A−", "B+", "B−"] as const;
type K = "f1" | "f2" | "f3" | "f4";
/** Posición de A y de B (0 dentro, 1 fuera) tras cada fase. */
export function trace({ f1, f2, f3, f4 }: Sel<K>) {
  const out = [[0, 0]];
  for (const m of [f1, f2, f3, f4]) {
    const [a, b] = out[out.length - 1];
    out.push([m < 2 ? 1 - m : a, m > 1 ? 3 - m : b]);
  }
  return out;
}
export function checkDrill(s: Sel<K>) {
  const t = trace(s);
  const loose = t.findIndex(([a, b]) => b === 1 && a === 0);
  if (loose > 0) return mal(`En la fase ${loose} la broca está abajo y la pieza, suelta: puede salir disparada.`);
  if (!t.some(([, b]) => b === 1)) return mal("La broca no baja en todo el ciclo: la pieza sale sin taladrar.");
  if (t[4][0] || t[4][1]) return mal(`Al acabar el ciclo, ${t[4][0] && t[4][1] ? "los dos cilindros siguen" : t[4][0] ? "A sigue" : "B sigue"} fuera. La pieza siguiente no puede entrar.`);
  return bien("A sujeta, B baja, B sube y A suelta: la broca solo trabaja con la pieza sujeta y el ciclo termina como empezó.");
}
const Diagrama = ({ t, x, w, y, names = ["A", "B"], size = 20 }: { t: readonly (readonly number[])[]; x: number; w: number; y: number; names?: readonly string[]; size?: number }) => (
  <g pointerEvents="none">
    {names.map((name, r) => {
      const [top, base] = [y + r * 78, y + 50 + r * 78];
      return (
        <g key={name}>
          {t.map((_, k) => <P key={k} d={`M${x + k * w},${top} V${base}`} s={TPAL.steelMid} w={1.6} />)}
          <P d={`M${x},${top} H${x + w * (t.length - 1)} M${x},${base} H${x + w * (t.length - 1)}`} s={TPAL.steelDark} w={1.6} />
          <P d={t.map((p, k) => `${k ? "L" : "M"}${x + k * w},${p[r] ? top : base}`).join(" ")} s={r ? TPAL.accent : TPAL.blueprint} w={4.4} />
          <T x={x - 18} y={(top + base) / 2 + 7} size={size + 2} bold color={r ? TPAL.accent : TPAL.blueprint}>{name}</T>
        </g>
      );
    })}
    {t.map((_, k) => <T key={k} x={x + k * w} y={y + 78 * names.length + size * 0.4} size={size - 2} color={TPAL.muted}>{String(k === t.length - 1 ? 1 : k + 1)}</T>)}
  </g>
);

export default crear<K>({
  id: "tec2b-87",
  title: "Detectores y diseño de circuitos",
  hojas: [
    hoja("Detectores", "Sentir con aire", "Un chorro de aire puede hacer de sensor: basta con ver si algo lo tapa.", [
      ["Un **presostato** convierte una presión, entre 0,6 y 10 bar, en una señal eléctrica. Un detector de **umbral** hace la función **NO**: da presión a la salida mientras no le llega a la entrada."],
      ["Los de posición usan chorros: el de **fuga** se tapa al tocar un tope; el de **réflex** nota el aire que rebota en la pieza; el de **barrera** nota que algo corta el haz.", "Trabajan a baja presión, así que su señal se **amplifica** antes de mover una válvula."],
    ], [
      ["El presostato da una señal eléctrica", <>
        <P d="M40,160 H130" w={8} s={TPAL.blueprint} />
        <R x={130} y={110} w={100} h={100} sw={3} />
        <P d="M152,122 Q184,160 152,198" s={TPAL.accent} w={4} />
        <P d="M170,160 H206" s={TPAL.steelStroke} w={5} />
        <P d="M206,140 V180 M230,160 H270 L300,142 M306,160 H400" w={3.4} />
        <T x={84} y={142} size={21} bold color={TPAL.blueprint}>presión</T>
        <T x={182} y={240} size={21} bold color={TPAL.accent}>membrana</T>
        <T x={340} y={196} size={21} bold>contacto</T>
      </>],
      ["Fuga, réflex y barrera", <>
        {["fuga", "réflex", "barrera"].map((name, k) => (
          <g key={name}>
            <R x={40} y={44 + k * 90} w={56} h={34} f={TPAL.steelMid} />
            <T x={400} y={68 + k * 90} size={22} bold>{name}</T>
          </g>
        ))}
        <R x={98} y={40} w={18} h={42} f={TPAL.woodMid} s={TPAL.woodStroke} />
        <Flecha x1={100} y1={144} x2={210} y2={148} color={TPAL.blueprint} width={3} head={8} />
        <Flecha x1={210} y1={154} x2={100} y2={160} color={TPAL.accent} width={3} head={8} />
        <R x={214} y={130} w={18} h={42} f={TPAL.woodMid} s={TPAL.woodStroke} />
        <Flecha x1={100} y1={241} x2={196} y2={241} color={TPAL.blueprint} width={3} head={8} />
        <R x={200} y={220} w={18} h={42} f={TPAL.woodMid} s={TPAL.woodStroke} />
        <R x={290} y={224} w={40} h={34} f={TPAL.steelMid} />
      </>],
    ]),
    hoja("Diagrama espacio-fase", "Dibujar el ciclo", "Cada línea cuenta la vida de un cilindro: arriba, fuera; abajo, dentro.", [
      ["El **diagrama espacio-fase** pone una línea por cilindro. Las columnas son las **fases**: cada cambio de estado. Un **+** es salir y un **−** es entrar.", "=A^+\\;B^+\\;A^-\\;B^-"],
      ["Tras **B⁺**, los dos están fuera. La fase 5 coincide con la 1: el ciclo vuelve a empezar.", "En el diagrama **espacio-tiempo** las columnas van a escala y se ven las velocidades. En el de fases solo importa el **orden**."],
    ], [
      ["Secuencia A más, B más, A menos, B menos", <Diagrama key="d" t={[[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]]} x={80} w={88} y={70} />],
      ["Los dos fuera en la fase 3", <>
        <R x={236} y={56} w={40} h={160} f={TPAL.accentSoft} s={TPAL.accent} rx={6} />
        <Diagrama t={[[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]]} x={80} w={88} y={70} />
        <T x={256} y={284} size={22} bold color={TPAL.accent}>los dos fuera</T>
      </>],
    ]),
    hoja("Proyecto", "Del problema al montaje", "En un esquema grande, los números dicen de quién es cada pieza.", [
      ["Un circuito se diseña en cuatro pasos: **planteamiento** con la secuencia, **circuito** provisional, **dimensionado** de fuerzas y tiempos, y **montaje**."],
      ["Los elementos se numeran por grupos. La primera cifra es el **cilindro**. La segunda, el papel: **0** trabajo, **1** gobierno, **par** detector del avance, **impar** detector del retroceso.", "Los que empiezan por **0** son comunes a todo el circuito."],
    ], [
      ["Cuatro pasos del diseño", <>
        {["planteamiento", "circuito", "dimensionado", "montaje"].map((name, k) => (
          <g key={name}>
            <Caja x={150 + k * 58} y={62 + k * 66} w={170} h={44} text={name} size={20} />
            {k < 3 && <Flecha x1={170 + k * 58} y1={86 + k * 66} x2={182 + k * 58} y2={104 + k * 66} color={TPAL.accent} width={3} head={7} />}
          </g>
        ))}
      </>],
      ["Numeración del grupo 1", <>
        <Embolo x={180} y={36} w={140} h={50} pos={0.3} />
        <Distribuidora x={186} y={122} s={56} tipo="5/2" act={1} nums={0} />
        <Distribuidora x={70} y={226} s={40} tipo="3/2" act={1} nums={0} />
        <Distribuidora x={320} y={226} s={40} tipo="3/2" act={1} nums={0} />
        <T x={150} y={68} size={23} bold color={TPAL.accent}>1.0</T>
        <T x={156} y={158} size={23} bold color={TPAL.accent}>1.1</T>
        <T x={44} y={254} size={23} bold color={TPAL.accent}>1.2</T>
        <T x={296} y={254} size={23} bold color={TPAL.accent}>1.3</T>
        <T x={426} y={70} size={20}>trabajo</T>
        <T x={384} y={158} size={20}>gobierno</T>
        <T x={114} y={306} size={19}>avance</T>
        <T x={362} y={306} size={19}>retroceso</T>
      </>],
    ]),
  ],
  eyebrow: "Escribe la secuencia",
  reto: "Taladrar sin soltar la pieza",
  say: "Cuenta la historia de una pieza: entra, se sujeta, se taladra, sale.",
  pista: "La broca solo puede estar abajo mientras A está fuera. Al final, todo vuelve dentro.",
  lead: "El cilindro A sujeta la pieza y el B baja la broca. Escribe un ciclo de cuatro fases que taladre con seguridad y termine como empezó.",
  hint: "Elige el movimiento de cada fase. El diagrama se dibuja con tu secuencia.",
  action: "Lanzar el ciclo",
  inicial: { f1: 2, f2: 3, f3: 0, f4: 1 },
  filas: [["f1", "Fase 1", "fase 1", PASO], ["f2", "Fase 2", "fase 2", PASO], ["f3", "Fase 3", "fase 3", PASO], ["f4", "Fase 4", "fase 4", PASO]],
  caption: "Taladradora de dos cilindros",
  panel: "Ciclo",
  pruebas: (s) => {
    const t = trace(s);
    const safe = !t.some(([a, b]) => b === 1 && a === 0);
    const home = !t[4][0] && !t[4][1];
    const drilled = t.some(([, b]) => b === 1);
    return [["Taladra", !drilled ? "no" : safe ? "sujeta" : "suelta", drilled && safe], ["Vuelve al inicio", home ? "sí" : "no", home]];
  },
  parado: "Ciclo sin lanzar",
  estado: (_, ok) => (ok ? "Pieza taladrada" : "Ciclo incorrecto"),
  check: checkDrill,
  dibujo: (s) => <Diagrama t={trace(s)} x={42} w={46} y={66} />,
});
