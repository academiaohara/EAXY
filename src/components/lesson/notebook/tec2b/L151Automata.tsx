"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Caja } from "../tec4/control";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 14 El ordenador y el microprocesador · 10. El autómata programable. */

type K = "e" | "s" | "w";
const ENT = [8, 16, 32] as const;
const SAL = [4, 8, 16] as const;
const PAL = [2, 4, 8] as const;
/** Lo que pide la lavadora industrial: captadores, actuadores y palabras de memoria. */
export const NEED = { e: 12, s: 7, w: 4 } as const;
export function checkPlc({ e, s, w }: Sel<K>) {
  if (ENT[e] < NEED.e) return mal(`Hay ${NEED.e} captadores y solo ${ENT[e]} entradas: el autómata no se entera de lo que miden los demás.`);
  if (SAL[s] < NEED.s) return mal(`Hay ${NEED.s} elementos que mandar y solo ${SAL[s]} salidas.`);
  if (PAL[w] < NEED.w) return mal(`Cada temporizador y cada contador guarda un número y ocupa una palabra. Hacen falta ${NEED.w}.`);
  if (e > 1) return mal("Funciona, pero 32 entradas son demasiadas: el módulo de 16 basta para los 12 captadores.");
  if (s > 1) return mal("Funciona, pero 16 salidas son demasiadas: con 8 se mandan los 7 elementos.");
  if (w > 1) return mal("Funciona, pero reservas el doble de palabras de las que usan los temporizadores y los contadores.");
  return bien("12 captadores en 16 entradas, 7 elementos en 8 salidas y 4 palabras para 3 temporizadores y 1 contador.");
}

export default crear<K>({
  id: "tec2b-151",
  title: "El autómata programable",
  hojas: [
    hoja("Por dentro", "Cuatro bloques", "Un ordenador hecho para la fábrica.", [
      ["Un **autómata programable** (PLC) controla procesos industriales **en tiempo real**. Las **interfaces de entrada** reciben los captadores y las de **salida** mandan a los actuadores."],
      ["La **unidad central** tiene el procesador y la memoria. La **alimentación** parte normalmente de 24 V y lleva una **batería** para no perder el programa en un corte."],
    ], [
      ["Entradas y salidas", <><R x={90} y={60} w={300} h={200} f="#ffffff" s={TPAL.steelDark} sw={3} rx={8} /><Caja x={240} y={90} w={270} h={40} text="salidas" size={22} color={TPAL.accent} fill={TPAL.accentSoft} /><Caja x={240} y={230} w={270} h={40} text="entradas" size={22} color={TPAL.ok} fill={TPAL.okSoft} /><Flecha x1={240} y1={68} x2={240} y2={32} width={4} head={9} /><Flecha x1={240} y1={292} x2={240} y2={252} width={4} head={9} /><T x={330} y={44} size={20} bold>actuadores</T><T x={330} y={290} size={20} bold>captadores</T></>],
      ["Los cuatro bloques", <><R x={90} y={60} w={300} h={200} f="#ffffff" s={TPAL.steelDark} sw={3} rx={8} /><Caja x={240} y={90} w={270} h={40} text="salidas" size={22} color={TPAL.accent} fill={TPAL.accentSoft} /><Caja x={240} y={230} w={270} h={40} text="entradas" size={22} color={TPAL.ok} fill={TPAL.okSoft} /><Caja x={162} y={160} w={116} h={64} text="alimentación" size={19} color={TPAL.warn} fill={TPAL.warnSoft} /><Caja x={314} y={160} w={122} h={64} text="unidad central" size={17} /><Flecha x1={36} y1={160} x2={102} y2={160} width={4} head={9} color={TPAL.warn} /><T x={52} y={144} size={20} bold color={TPAL.warn}>24 V</T></>],
    ]),
    hoja("El ciclo", "Mirar, pensar y actuar", "Da la misma vuelta sin descanso.", [
      ["El autómata **lee todas las entradas** y guarda su estado. Después **ejecuta el programa** con esos valores y, al final, **actualiza las salidas**."],
      ["Una vuelta dura unos milisegundos. Un aviso **más corto que la vuelta** puede pasar sin que el autómata lo vea."],
    ], [
      ["Una vuelta", <><Caja x={240} y={80} w={190} h={54} text="leer entradas" size={23} color={TPAL.ok} fill={TPAL.okSoft} /><Caja x={240} y={160} w={190} h={54} text="ejecutar programa" size={23} /><Caja x={240} y={240} w={190} h={54} text="escribir salidas" size={23} color={TPAL.accent} fill={TPAL.accentSoft} /><Flecha x1={240} y1={109} x2={240} y2={131} width={3.6} head={8} /><Flecha x1={240} y1={189} x2={240} y2={211} width={3.6} head={8} /><P d="M337,240 H390 V80 H339 l10,-7 M339,80 l10,7" w={3.6} /></>],
      ["Un aviso demasiado corto", <><P d="M50,120 H430" w={3} />{[0, 1, 2, 3].map((k) => <g key={k}><circle cx={90 + k * 100} cy={120} r={9} fill={TPAL.ok} /><T x={90 + k * 100} y={96} size={20} bold color={TPAL.ok}>lee</T></g>)}<P d="M50,220 H222 V178 H256 V220 H430" s={TPAL.warn} w={4} /><T x={240} y={262} size={22} bold color={TPAL.warn}>nadie lo ha visto</T></>],
    ]),
    hoja("La memoria", "Tres zonas", "Cada cosa ocupa lo que necesita.", [
      ["La memoria del **sistema** guarda el sistema operativo del fabricante, en ROM o EPROM. La de **usuario** guarda el programa que escribimos."],
      ["La memoria de **datos** es RAM. Una entrada o una salida ocupa **un bit**: está activa o no. Un **temporizador** o un **contador** guarda un número y ocupa **una palabra**."],
    ], [
      ["Las tres zonas", <>{[["sistema", "ROM o EPROM", TPAL.ink, "#ffffff"], ["datos", "RAM", TPAL.ok, TPAL.okSoft], ["usuario", "el programa", TPAL.blueprint, TPAL.blueprintSoft]].map(([t, u, c, f], k) => <g key={t}><Caja x={160} y={86 + k * 74} w={170} h={60} text={t} size={25} color={c} fill={f} /><T x={264} y={94 + k * 74} size={22} anchor="start">{u}</T></g>)}</>],
      ["Lo que ocupa cada dato", <Tabla key="t" x={70} y={56} cols={["dato", "ocupa"]} widths={[190, 150]} rowH={46} size={24} rows={[["entrada", "1 bit"], ["salida", "1 bit"], ["temporizador", "1 palabra"], ["contador", "1 palabra"]]} />],
    ]),
  ],
  eyebrow: "Elige el autómata",
  reto: "Una lavadora de hotel",
  say: "Separa primero lo que informa de lo que actúa.",
  pista: "Los contadores no se conectan a ninguna entrada: están dentro.",
  lead: "Lleva 9 detectores, 3 pulsadores, 4 electroválvulas, 2 contactores y 1 piloto. El programa usa 3 temporizadores y 1 contador. Elige lo justo.",
  hint: "Elige los módulos y las palabras de memoria.",
  action: "Conectar",
  inicial: { e: 0, s: 2, w: 0 },
  filas: [["e", "Entradas", "entradas", ["8", "16", "32"]], ["s", "Salidas", "salidas", ["4", "8", "16"]], ["w", "Palabras de datos", "palabras", ["2", "4", "8"]]],
  caption: "Autómata de la lavadora",
  panel: "Conexión",
  pruebas: (s) => [["Captadores", ["faltan entradas", "todos", "sobran entradas"][s.e], s.e === 1], ["Actuadores", ["faltan salidas", "todos", "sobran salidas"][s.s], s.s === 1], ["Palabras", ["faltan", "bastan", "sobran"][s.w], s.w === 1]],
  parado: "Sin conectar",
  estado: (_, ok) => (ok ? "Lo justo y necesario" : "No es el adecuado"),
  check: checkPlc,
  dibujo: ({ e, s, w }, { tested }) => {
    const puntos = (n: number, usados: number, y: number, color: string, soft: string) => Array.from({ length: n }, (_, k) => {
      const porFila = 8;
      return <circle key={k} cx={42 + (k % porFila) * 23} cy={y + Math.floor(k / porFila) * 17} r={6.4} fill={tested && k < usados ? color : soft} stroke={color} strokeWidth={1.8} />;
    });
    return (
      <>
        <R x={20} y={32} w={206} h={242} f="#ffffff" s={TPAL.steelDark} sw={3} rx={8} />
        <T x={30} y={54} size={17} bold color={TPAL.accent} anchor="start">{`${SAL[s]} salidas`}</T>{puntos(SAL[s], NEED.s, 70, TPAL.accent, TPAL.accentSoft)}
        <T x={30} y={124} size={17} bold color={TPAL.blueprint} anchor="start">{`${PAL[w]} palabras`}</T>
        {Array.from({ length: PAL[w] }, (_, k) => <R key={k} x={32 + k * 23} y={134} w={19} h={24} f={tested && k < NEED.w ? TPAL.blueprint : TPAL.blueprintSoft} s={TPAL.blueprint} sw={1.8} />)}
        <T x={30} y={186} size={17} bold color={TPAL.ok} anchor="start">{`${ENT[e]} entradas`}</T>{puntos(ENT[e], NEED.e, 204, TPAL.ok, TPAL.okSoft)}
      </>
    );
  },
});
