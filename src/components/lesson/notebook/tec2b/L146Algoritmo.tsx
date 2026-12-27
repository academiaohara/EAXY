"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Lista, Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Caja } from "../tec4/control";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 14 El ordenador y el microprocesador · 5. Hardware, software y algoritmos. */

type K = "i" | "p" | "f";
const INI = [0, 2] as const;
const PASO = [5, 7, 8] as const;
const FIN = [24, 25] as const;
/** Tornillos que caen antes de parar, o `null` si el contador se salta el final. */
export function dropped({ i, p, f }: Sel<K>) {
  const falta = FIN[f] - INI[i];
  return falta % PASO[p] === 0 ? falta : null;
}
export function checkAlgorithm(s: Sel<K>) {
  const d = dropped(s);
  const v = [0, 1, 2, 3].map((k) => INI[s.i] + PASO[s.p] * k).join(", ");
  if (d === null) return mal(`El contador vale ${v}… y se salta el ${FIN[s.f]}. La máquina no para nunca: no es un algoritmo.`);
  if (d !== 24) return mal(`La máquina para, pero en la caja han caído ${d} tornillos y se piden 24.`);
  return bien("El contador pasa por 0, 8, 16 y 24, y ahí se detiene. Tiene principio, final y hace siempre lo mismo.");
}

export default crear<K>({
  id: "tec2b-146",
  title: "Hardware, software y algoritmos",
  hojas: [
    hoja("Hardware", "Lo que se puede tocar", "Chips, placas, cables y pantallas.", [
      ["El **hardware** son los objetos: circuitos integrados, placas, memorias, fuentes de alimentación, teclados e impresoras."],
      ["Para fabricarlo, se **insertan** los componentes en la placa, se **sueldan** todos en una pasada, se **montan** las placas en su soporte y se **prueban** las conexiones."],
    ], [
      ["Una placa con sus componentes", <><R x={90} y={50} w={300} h={210} f={TPAL.okSoft} s={TPAL.ok} sw={3} rx={8} /><Caja x={180} y={120} w={110} h={80} text="CPU" size={24} /><Caja x={320} y={100} w={90} h={40} text="RAM" size={21} color={TPAL.accent} fill={TPAL.accentSoft} /><Caja x={320} y={160} w={90} h={40} text="ROM" size={21} color={TPAL.accent} fill={TPAL.accentSoft} /><P d="M235,100 H275 M235,112 H252 V160 H275 M130,260 V234 M160,260 V234 M190,260 V234 M220,260 V234" s={TPAL.copperDark} w={3} /></>],
      ["De los componentes al equipo", <>{["insertar", "soldar", "montar", "probar"].map((t, k) => <g key={t}><Caja x={66 + k * 116} y={150} w={92} h={58} text={t} size={21} color={k === 3 ? TPAL.ok : TPAL.blueprint} fill={k === 3 ? TPAL.okSoft : TPAL.blueprintSoft} />{k < 3 && <Flecha x1={114 + k * 116} y1={150} x2={135 + k * 116} y2={150} width={3.4} head={8} />}</g>)}</>],
    ]),
    hoja("Software", "Lo que le da órdenes", "Tres familias de programas.", [
      ["El **software** es el conjunto de programas. El de **control** es el **sistema operativo**: reparte los recursos del ordenador entre los demás programas."],
      ["El de **tratamiento** sirve para crear programas (editores, traductores) o para un trabajo concreto (textos, hojas de cálculo). El de **mantenimiento** cuida el equipo: antivirus, recuperación de datos."],
    ], [
      ["Cada capa se apoya en la de abajo", <>{[["aplicaciones", TPAL.accent, TPAL.accentSoft], ["sistema operativo", TPAL.blueprint, TPAL.blueprintSoft], ["hardware", TPAL.ink, "#ffffff"]].map(([t, c, f], k) => <Caja key={t} x={240} y={86 + k * 72} w={280} h={58} text={t} size={24} color={c} fill={f} />)}</>],
      ["Tres tipos de software", <Tabla key="t" x={40} y={66} cols={["tipo", "ejemplo"]} widths={[180, 220]} rowH={50} size={23} rows={[["control", "sistema operativo"], ["tratamiento", "hoja de cálculo"], ["mantenimiento", "antivirus"]]} />],
    ]),
    hoja("Algoritmo", "Una receta que siempre acaba", "Antes de programar, hay que saber qué pasos dar.", [
      ["Un **algoritmo** es un método para resolver un problema. Prevé todas las situaciones, no deja dudas, tiene un principio y **termina en un tiempo finito**."],
      ["Si se repite algo, hay que asegurar que la condición de parada **llega a cumplirse**. Contando de 3 en 3 desde 0 se pasa por 9, pero **nunca por 10**."],
    ], [
      ["Qué debe cumplir", <Lista key="l" x={70} y={90} gap={48} size={24} items={["prevé todos los casos", "no deja dudas", "tiene principio y final", "acaba en un tiempo finito"]} />],
      ["De 3 en 3 no se llega a 10", <><P d="M40,170 H440" w={3} />{[0, 3, 6, 9, 12].map((v) => <g key={v}><circle cx={60 + v * 28} cy={170} r={8} fill={TPAL.blueprint} /><T x={60 + v * 28} y={210} size={23} bold>{String(v)}</T></g>)}{[0, 3, 6, 9].map((v) => <P key={v} d={`M${60 + v * 28},158 q42,-54 80,-4`} s={TPAL.blueprint} w={2.6} />)}<circle cx={340} cy={170} r={9} fill="#ffffff" stroke={TPAL.warn} strokeWidth={3.4} /><T x={340} y={244} size={23} bold color={TPAL.warn}>10</T></>],
    ]),
  ],
  eyebrow: "Haz que pare a tiempo",
  reto: "Cajas de 24 tornillos",
  say: "Escribe los valores del contador, uno detrás de otro.",
  pista: "El contador tiene que pasar justo por el valor final.",
  lead: "Una máquina suelta tornillos a puñados iguales, los suma en un contador y se detiene cuando el contador vale exactamente el final. Haz que cada caja lleve 24.",
  hint: "Elige el valor inicial, el puñado y el valor final.",
  action: "Llenar una caja",
  inicial: { i: 1, p: 1, f: 0 },
  filas: [["i", "El contador empieza en", "empieza en", ["0", "2"]], ["p", "Cada puñado lleva", "puñado", ["5", "7", "8"]], ["f", "Para cuando vale", "final", ["24", "25"]]],
  caption: "Llenado de una caja",
  panel: "La caja",
  pruebas: (s) => { const d = dropped(s); return [["Se detiene", d === null ? "nunca" : "sí", d !== null], ["Lleva 24", d === null ? "se desborda" : String(d), d === 24]]; },
  parado: "Máquina parada",
  estado: (_, ok) => (ok ? "Caja cerrada" : "Caja mal llena"),
  placa: ["Sí es algoritmo", "Revisa"],
  check: checkAlgorithm,
  dibujo: (s, { tested }) => {
    const d = dropped(s);
    const alto = !tested ? 0 : d === null ? 74 : d * 2.4;
    return (
      <>
        <Caja x={122} y={52} w={190} h={34} text={`contador = ${INI[s.i]}`} size={20} />
        <Flecha x1={122} y1={70} x2={122} y2={88} width={3} head={8} />
        <Caja x={122} y={106} w={190} h={34} text={`suelta y suma ${PASO[s.p]}`} size={20} color={TPAL.accent} fill={TPAL.accentSoft} />
        <Flecha x1={122} y1={124} x2={122} y2={142} width={3} head={8} />
        <Caja x={122} y={160} w={190} h={34} text={`¿vale ${FIN[s.f]}?`} size={20} color={TPAL.ok} fill={TPAL.okSoft} />
        <P d="M218,160 H232 V106 H222 l8,-6 M222,106 l8,6" w={2.6} /><T x={206} y={192} size={16} bold color={TPAL.muted}>no; repite</T>
        {alto > 0 && <R x={76} y={278 - alto} w={92} h={alto} f={d === 24 ? TPAL.okSoft : TPAL.warnSoft} s="none" sw={0} />}
        <P d="M74,206 V278 H170 V206" w={3.4} />
        <T x={122} y={250} size={20} bold color={!tested ? TPAL.muted : d === 24 ? TPAL.ok : TPAL.warn}>{!tested ? "vacía" : d === null ? "no para" : String(d)}</T>
      </>
    );
  },
});
