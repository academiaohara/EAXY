"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Press } from "../tec3/piezas";
import { Caja } from "../tec4/control";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 14 El ordenador y el microprocesador · 6. Estructura funcional del ordenador. */

const KEYS = ["p1", "p2", "p3", "p4"] as const;
type K = (typeof KEYS)[number];
const UNIDAD = ["lector", "memoria", "ALU", "pantalla"] as const;
const HACE = ["entra el código", "se busca el precio", "se suma al total", "se enseña el total"] as const;
const PORQUE = [
  "El código de barras viene de fuera: tiene que entrar por una unidad de entrada.",
  "Los precios están guardados en la memoria principal. Ninguna otra parte los tiene.",
  "Sumar es una operación aritmética: la hace la ALU, dentro de la CPU.",
  "Para que el cliente vea el total hace falta una unidad de salida.",
] as const;
export function checkPath(s: Sel<K>) {
  const bad = KEYS.findIndex((k, i) => s[k] !== i);
  if (bad >= 0) return mal(`Paso ${bad + 1}. ${PORQUE[bad]}`);
  return bien("Entrada, memoria, ALU y salida. La unidad de control ha dirigido los cuatro pasos sin tocar los datos.");
}

export default crear<K>({
  id: "tec2b-147",
  title: "Estructura funcional del ordenador",
  hojas: [
    hoja("Entrada y salida", "Las puertas del ordenador", "Por algún sitio tiene que entrar y salir la información.", [
      ["Las **unidades de entrada** convierten lo que hacemos en **señales binarias**: teclado, ratón, micrófono, cámara o lector de tarjetas."],
      ["Las **unidades de salida** hacen lo contrario: convierten las señales en algo que entendemos. Son la pantalla, la impresora o el altavoz."],
    ], [
      ["Del teclado a los bits", <><Caja x={100} y={140} w={140} h={70} text="teclado" size={25} /><Flecha x1={176} y1={140} x2={262} y2={140} width={4} head={10} /><Caja x={360} y={140} w={180} h={70} text="0100 0001" size={26} color={TPAL.accent} fill={TPAL.accentSoft} /><T x={100} y={212} size={22}>pulsas la A</T><T x={360} y={212} size={22}>llega su código</T></>],
      ["Entradas y salidas", <Tabla key="t" x={60} y={60} cols={["entrada", "salida"]} widths={[180, 180]} rowH={48} size={24} rows={[["teclado", "pantalla"], ["ratón", "impresora"], ["micrófono", "altavoz"]]} />],
    ]),
    hoja("El conjunto", "Quién se comunica con quién", "Datos por un lado y órdenes por otro.", [
      ["Los datos y los programas entran a la **memoria principal**. De ahí van las **instrucciones** a la unidad de control y los **datos** a la ALU, que devuelve los resultados."],
      ["La **unidad de control** manda **órdenes** a todas las partes: a la entrada, a la memoria, a la ALU y a la salida. En el dibujo van a trazos."],
    ], [
      ["El camino de los datos", <><Caja x={62} y={90} w={96} h={54} text="entrada" size={21} /><Caja x={240} y={90} w={130} h={54} text="memoria" size={22} color={TPAL.accent} fill={TPAL.accentSoft} /><Caja x={418} y={90} w={96} h={54} text="salida" size={21} /><Caja x={170} y={220} w={110} h={54} text="control" size={22} color={TPAL.ok} fill={TPAL.okSoft} /><Caja x={310} y={220} w={110} h={54} text="ALU" size={22} color={TPAL.ok} fill={TPAL.okSoft} /><Flecha x1={112} y1={90} x2={172} y2={90} width={4} head={9} /><Flecha x1={307} y1={90} x2={367} y2={90} width={4} head={9} /><Flecha x1={194} y1={119} x2={180} y2={190} width={4} head={9} /><Flecha x1={270} y1={119} x2={296} y2={190} width={4} head={9} /><Flecha x1={322} y1={191} x2={296} y2={121} width={4} head={9} /></>],
      ["El camino de las órdenes", <><Caja x={62} y={90} w={96} h={54} text="entrada" size={21} /><Caja x={240} y={90} w={130} h={54} text="memoria" size={22} color={TPAL.accent} fill={TPAL.accentSoft} /><Caja x={418} y={90} w={96} h={54} text="salida" size={21} /><Caja x={170} y={220} w={110} h={54} text="control" size={22} color={TPAL.ok} fill={TPAL.okSoft} /><Caja x={310} y={220} w={110} h={54} text="ALU" size={22} color={TPAL.ok} fill={TPAL.okSoft} /><P d="M114,220 H62 V121 l-6,10 M62,121 l6,10 M190,192 L216,121 l-9,7 M216,121 l1,11 M226,220 H253 l-9,-6 M253,220 l-9,6 M170,248 V282 H418 V121 l-6,10 M418,121 l6,10" s={TPAL.warn} w={3} dash="8 6" /></>],
    ]),
    hoja("Un ejemplo", "Buscar una palabra", "Una orden sencilla pasa por todas las partes.", [
      ["Escribes una palabra en un documento y pulsas «buscar». La palabra **entra** por el teclado y se guarda en la **memoria**."],
      ["La **ALU** la compara con cada palabra del texto: es una operación **lógica**. Cuando coincide, la **pantalla** la muestra resaltada."],
    ], [
      ["La palabra entra", <><Caja x={120} y={150} w={140} h={70} text="teclado" size={25} /><Flecha x1={196} y1={150} x2={276} y2={150} width={4} head={10} /><Caja x={360} y={150} w={150} h={70} text="memoria" size={25} color={TPAL.accent} fill={TPAL.accentSoft} /></>],
      ["Se compara y se enseña", <><Caja x={90} y={150} w={120} h={66} text="memoria" size={23} color={TPAL.accent} fill={TPAL.accentSoft} /><Caja x={240} y={150} w={110} h={66} text="ALU" size={23} color={TPAL.ok} fill={TPAL.okSoft} /><Caja x={392} y={150} w={120} h={66} text="pantalla" size={23} /><Flecha x1={153} y1={150} x2={182} y2={150} width={4} head={9} /><Flecha x1={298} y1={150} x2={329} y2={150} width={4} head={9} /><T x={240} y={216} size={22} bold>¿son iguales?</T></>],
    ]),
  ],
  eyebrow: "Sigue el dato",
  reto: "La caja del supermercado",
  say: "En cada paso, pregúntate qué parte sabe hacer eso.",
  pista: "Los precios ya estaban guardados antes de que llegara el cliente.",
  lead: "Pasan un paquete de galletas por la caja. Coloca la parte del ordenador que trabaja en cada paso.",
  hint: "Pulsa cada recuadro para cambiar la parte.",
  action: "Pasar las galletas",
  inicial: { p1: 1, p2: 2, p3: 1, p4: 0 },
  toques: KEYS.map((k, i) => [k, `parte del paso ${i + 1}`, 4] as const),
  caption: "Cuatro pasos y cuatro partes",
  parado: "Caja en espera",
  estado: (_, ok) => (ok ? "Total en pantalla" : "La compra se atasca"),
  pie: [240, 292],
  check: checkPath,
  dibujo: (s, { tested, toca }) => {
    const bad = KEYS.findIndex((k, i) => s[k] !== i);
    return (
      <>
        {KEYS.map((k, i) => {
          const y = 58 + i * 58;
          const [c, f] = !tested || (bad >= 0 && i > bad) ? [TPAL.blueprint, TPAL.blueprintSoft] : i === bad ? [TPAL.warn, TPAL.warnSoft] : [TPAL.ok, TPAL.okSoft];
          return (
            <g key={k}>
              <circle cx={40} cy={y} r={15} fill="#ffffff" stroke={TPAL.steelDark} strokeWidth={2} /><T x={40} y={y + 7} size={20} bold>{String(i + 1)}</T>
              <T x={70} y={y + 7} size={22} anchor="start">{HACE[i]}</T>
              <Press {...toca(k)}><R x={286} y={y - 21} w={150} h={42} f={f} s={c} sw={2.6} rx={8} /><T x={361} y={y + 8} size={23} bold color={c}>{UNIDAD[s[k]]}</T></Press>
              {i < 3 && <Flecha x1={361} y1={y + 22} x2={361} y2={y + 36} width={3} head={7} />}
            </g>
          );
        })}
      </>
    );
  },
});
