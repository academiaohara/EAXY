"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Memo } from "./maquina";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 14 El ordenador y el microprocesador · 2. Celdas y direcciones de memoria. */

type K = "p1" | "p2" | "p3";
const PASOS = ["A → X", "B → A", "X → B", "A → B"] as const;
const MUEVE = [[0, 2], [1, 0], [2, 1], [0, 1]] as const;
/** Contenido de A, B y X después de cada copia. Copiar no vacía la celda de origen, pero machaca la de destino. */
export function copies(s: Sel<K>) {
  const mem = [7, 4, 0];
  return [s.p1, s.p2, s.p3].map((p) => {
    const [from, to] = MUEVE[p];
    mem[to] = mem[from];
    return [...mem];
  });
}
export function checkSwap(s: Sel<K>) {
  const h = copies(s);
  const [a, b] = h[2];
  if (a === 4 && b === 7) return bien("La celda X guarda el 7 mientras el 4 ocupa su sitio. Sin esa copia, el primer cambio habría borrado uno de los dos valores.");
  const perdido = h.findIndex((m) => !m.includes(7) || !m.includes(4));
  if (perdido >= 0) return mal(`En el paso ${perdido + 1} se escribe encima del ${h[perdido].includes(7) ? 4 : 7} y no queda ninguna copia: ese valor se ha perdido.`);
  return mal(`No se ha perdido nada, pero al final A vale ${a} y B vale ${b}: todavía no están cambiados.`);
}

export default crear<K>({
  id: "tec2b-143",
  title: "Celdas y direcciones de memoria",
  hojas: [
    hoja("Celdas", "Cada dato, en su casilla", "Como los buzones de un portal.", [
      ["La memoria está dividida en **celdas**. Cada una tiene un número, su **dirección**, y dentro un **contenido**. Son cosas distintas: el número del buzón no es la carta."],
      ["Los programas usan la dirección para llegar al dato. Pedir la celda **1103** devuelve lo que contiene: una **D**."],
    ], [
      ["Dirección y contenido", <><Memo x={40} y={120} w={80} h={64} size={27} celdas={[["1101", "P"], ["1102", "E"], ["1103", "D"], ["1104", "R"], ["1105", "O"]]} /><T x={240} y={72} size={22} bold color={TPAL.blueprint}>direcciones</T><T x={240} y={222} size={22} bold>contenidos</T></>],
      ["Leer la celda 1103", <><Memo x={40} y={120} w={80} h={64} size={27} celdas={[["1101", "P"], ["1102", "E"], ["1103", "D"], ["1104", "R"], ["1105", "O"]]} hot={2} /><Flecha x1={240} y1={44} x2={240} y2={86} width={4} head={10} color={TPAL.blueprint} /><Flecha x1={240} y1={192} x2={240} y2={236} width={4} head={10} color={TPAL.accent} /><T x={240} y={266} size={25} bold color={TPAL.accent}>D</T></>],
    ]),
    hoja("Tamaños", "Bit, byte y palabra", "¿Cuánto cabe en una celda?", [
      ["La unidad más pequeña es el **bit**: un 0 o un 1. Casi todos los fabricantes hacen celdas de **8 bits**, es decir, de un **byte**. Es lo mínimo que tiene dirección propia."],
      ["Los bytes se agrupan en **palabras**. Una de 16 bits tiene **2 bytes**. La mayoría de las instrucciones operan con palabras enteras."],
    ], [
      ["Un byte son ocho bits", <>{[0, 1, 0, 0, 0, 1, 0, 0].map((b, k) => <g key={k}><R x={64 + k * 44} y={110} w={44} h={56} f={b ? TPAL.accentSoft : "#ffffff"} /><T x={86 + k * 44} y={146} size={27} bold color={b ? TPAL.accent : TPAL.muted}>{String(b)}</T></g>)}<P d="M64,186 V198 H416 V186" s={TPAL.blueprint} /><T x={240} y={228} size={24} bold color={TPAL.blueprint}>1 byte</T></>],
      ["Tamaños habituales", <Tabla key="t" x={70} y={70} cols={["nombre", "bits", "bytes"]} widths={[160, 90, 90]} rowH={46} size={23} rows={[["byte", "8", "1"], ["palabra de 16", "16", "2"], ["palabra de 32", "32", "4"]]} />],
    ]),
    hoja("Leer y escribir", "Leer no gasta; escribir borra", "Una de las dos operaciones es peligrosa.", [
      ["**Leer** no cambia nada: el dato sigue en la celda por muchas veces que se lea."],
      ["**Escribir** es destructivo: el contenido nuevo ocupa el sitio y el **anterior desaparece**. Si hacía falta, había que copiarlo antes."],
    ], [
      ["Leer la celda A", <><Memo x={50} y={110} w={100} h={64} size={28} celdas={[["A", "3"], ["B", "9"]]} hot={0} /><Flecha x1={100} y1={182} x2={100} y2={230} width={4} head={10} color={TPAL.ok} /><T x={100} y={262} size={26} bold color={TPAL.ok}>3</T><T x={364} y={150} size={22}>A sigue valiendo 3</T></>],
      ["Copiar A en B", <><Memo x={40} y={110} w={70} h={64} size={28} celdas={[["A", "3"], ["B", "9"]]} /><Flecha x1={196} y1={142} x2={270} y2={142} width={4} head={10} /><T x={232} y={124} size={21} bold>A → B</T><Memo x={290} y={110} w={70} h={64} size={28} celdas={[["A", "3"], ["B", "3"]]} hot={1} /><T x={240} y={230} size={23} bold color={TPAL.warn}>el 9 se ha perdido</T></>],
    ]),
  ],
  eyebrow: "Mueve los datos",
  reto: "Cambiar dos valores de sitio",
  say: "Antes de escribir en una celda, mira si lo que hay dentro está copiado.",
  pista: "Es como cambiar el contenido de dos vasos: hace falta un tercero.",
  lead: "La celda A contiene un 7 y la B un 4. Intercámbialos con tres copias. La celda X está libre.",
  hint: "Elige qué copia se hace en cada paso. La flecha va del origen al destino.",
  action: "Ejecutar",
  inicial: { p1: 1, p2: 3, p3: 2 },
  filas: [["p1", "Paso 1", "paso 1", PASOS], ["p2", "Paso 2", "paso 2", PASOS], ["p3", "Paso 3", "paso 3", PASOS]],
  caption: "Contenido de la memoria",
  panel: "Al terminar",
  pruebas: (s) => { const [a, b] = copies(s)[2]; return [["A debe valer 4", String(a), a === 4], ["B debe valer 7", String(b), b === 7]]; },
  parado: "Sin ejecutar",
  estado: (_, ok) => (ok ? "Intercambiados" : "No están cambiados"),
  placa: ["Bien hecho", "Revisa"],
  check: checkSwap,
  dibujo: (s, { tested }) => {
    const h = copies(s);
    return (
      <>
        {["A", "B", "X"].map((c, k) => <T key={c} x={108 + k * 48} y={52} size={21} bold color={TPAL.blueprint}>{c}</T>)}
        {[[7, 4, 0], ...h].map((m, i) => (
          <g key={i}>
            <T x={76} y={86 + i * 50} size={18} color={TPAL.muted} anchor="end">{i ? `paso ${i}` : "inicio"}</T>
            {m.map((v, k) => {
              const nuevo = i > 0 && tested && MUEVE[[s.p1, s.p2, s.p3][i - 1]][1] === k;
              return <g key={k}><R x={84 + k * 48} y={62 + i * 50} w={48} h={36} f={nuevo ? TPAL.accentSoft : "#ffffff"} s={nuevo ? TPAL.accent : TPAL.steelStroke} /><T x={108 + k * 48} y={88 + i * 50} size={22} bold>{i && !tested ? "" : v ? String(v) : ""}</T></g>;
            })}
          </g>
        ))}
      </>
    );
  },
});
