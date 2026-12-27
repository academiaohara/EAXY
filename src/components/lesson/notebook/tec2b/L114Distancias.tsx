"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 11 Componentes de un sistema de control · 5. Medida de distancias y ángulos. */

const PISTAS = [5, 7, 10] as const;
type K = "tipo" | "cod" | "p";
export function checkEncoder({ tipo, cod, p }: Sel<K>) {
  if (tipo === 0) return mal("El disco incremental cuenta desde que se enciende. Tras el apagón no sabe hacia dónde apunta la antena.");
  if (cod === 0) return mal("En binario natural cambian varios bits a la vez: entre 3 (0011) y 4 (0100) puede leer cualquier cosa.");
  const a = 360 / 2 ** PISTAS[p];
  if (a > 3) return mal(`Con ${PISTAS[p]} pistas hay ${2 ** PISTAS[p]} posiciones: ${n(a, 1)}° entre una y otra. Se piden 3° o menos.`);
  if (PISTAS[p] === 10) return mal("Con 10 pistas hay 1 024 posiciones. Son demasiado finas para este disco: el lector no distingue una de otra.");
  return bien(`El disco absoluto sabe su posición al encenderse, el código Gray cambia un solo bit cada vez y 7 pistas dan ${n(a, 1)}° de resolución.`);
}
const Disco = ({ x, y, r, pistas, gray = true, inc = false }: { x: number; y: number; r: number; pistas: number; gray?: boolean; inc?: boolean }) => {
  const at = (rad: number, a: number) => `${q(x + rad * Math.cos(a))},${q(y + rad * Math.sin(a))}`;
  const tramos: string[] = [];
  const m = Math.min(pistas, 6);
  const arco = (r0: number, r1: number, a0: number, a1: number) => `M${at(r0, a0)} L${at(r1, a0)} A${q(r1)},${q(r1)} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${at(r1, a1)} L${at(r0, a1)} A${q(r0)},${q(r0)} 0 ${a1 - a0 > Math.PI ? 1 : 0} 0 ${at(r0, a0)} Z`;
  if (inc) for (let k = 0; k < 32; k += 2) tramos.push(arco(r * 0.78, r * 0.95, (k * Math.PI) / 16, ((k + 1) * Math.PI) / 16));
  else for (let b = 0; b < m; b += 1) {
    const [r0, w] = [r * 0.26, (r * 0.7) / m];
    const total = 2 ** m;
    let from = -1;
    for (let k = 0; k <= total; k += 1) {
      const code = gray ? k ^ (k >> 1) : k;
      const on = k < total && (code >> (m - 1 - b)) & 1;
      if (on && from < 0) from = k;
      if (!on && from >= 0) { tramos.push(arco(r0 + b * w, r0 + (b + 1) * w, (from * 2 * Math.PI) / total, (k * 2 * Math.PI) / total)); from = -1; }
    }
  }
  return <g pointerEvents="none"><circle cx={x} cy={y} r={r} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} /><path d={tramos.join(" ")} fill={TPAL.blueprint} /><circle cx={x} cy={y} r={r * 0.13} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={2.4} /></g>;
};

export default crear<K>({
  id: "tec2b-114",
  title: "Medida de distancias y ángulos",
  hojas: [
    hoja("Con el eco", "Radar, ultrasonidos y láser", "La onda va y vuelve: por eso se divide entre dos.", [
      ["Se emite un impulso y se mide lo que **tarda en volver**. Como recorre la distancia dos veces:", "=D = \\dfrac{v\\,\\Delta t}{2}"],
      ["El **radar** mide de 100 m a más de 10 km. Los **ultrasonidos** viajan a 340 m/s en el aire y sirven para menos de 100 m: un eco a los 10 ms son **1,7 m**. El **láser**, para distancias medias."],
    ], [
      ["La onda va y vuelve", <>
        <R x={40} y={100} w={70} h={90} f={TPAL.blueprintSoft} s={TPAL.blueprint} sw={3} rx={6} />
        <R x={390} y={60} w={30} h={170} f={TPAL.stoneMid} s={TPAL.stoneStroke} sw={3} />
        <Flecha x1={120} y1={122} x2={380} y2={122} color={TPAL.accent} width={5} head={10} />
        <Flecha x1={380} y1={168} x2={120} y2={168} color={TPAL.warn} width={5} head={10} />
        <T x={250} y={104} size={22} bold color={TPAL.accent}>impulso</T>
        <T x={250} y={202} size={22} bold color={TPAL.warn}>eco</T>
      </>],
      ["Sistema según la distancia", <Tabla key="t" x={50} y={64} cols={["sistema", "distancia"]} widths={[180, 200]} rowH={50} size={22} rows={[["ultrasonidos", "menos de 100 m"], ["láser", "medias"], ["radar", "más de 100 m"]]} />],
    ]),
    hoja("De cerca", "Metros y milímetros", "Un cursor que se desliza o una regla que se lee con luz.", [
      ["Hasta unos metros se usa un **potenciómetro** unido a la pieza: la tensión es proporcional a la posición. Su punto débil es el **desgaste** del cursor."],
      ["Una **regla graduada** se lee con luz, sin roce. La **incremental** cuenta rayas desde que se enciende. La **absoluta** lleva un código en cada punto y **sabe dónde está** al conectarla."],
    ], [
      ["Potenciómetro lineal", <>
        <R x={70} y={150} w={340} h={26} f={TPAL.copperLight} s={TPAL.copperDark} sw={3} />
        <Flecha x1={325} y1={80} x2={325} y2={144} color={TPAL.ink} width={5} head={10} />
        <T x={325} y={66} size={22} bold>9 V</T>
        <T x={70} y={206} size={21} color={TPAL.muted}>0 V</T><T x={410} y={206} size={21} color={TPAL.muted}>12 V</T>
        <T x={240} y={250} size={21}>a tres cuartos del recorrido</T>
      </>],
      ["Regla incremental y regla absoluta", <>
        <R x={60} y={70} w={360} h={34} sw={2.6} />
        {Array.from({ length: 18 }, (_, k) => <R key={k} x={62 + k * 20} y={72} w={10} h={30} f={TPAL.accent} s="none" />)}
        <R x={60} y={186} w={360} h={54} sw={2.6} />
        {[0, 1, 2].map((b) => Array.from({ length: 8 }, (_, k) => ((k ^ (k >> 1)) >> (2 - b)) & 1 ? <R key={`${b}${k}`} x={60 + k * 45} y={187 + b * 18} w={45} h={17} f={TPAL.blueprint} s="none" /> : null))}
        <T x={240} y={56} size={22} bold color={TPAL.accent}>incremental</T>
        <T x={240} y={172} size={22} bold color={TPAL.blueprint}>absoluta</T>
      </>],
    ]),
    hoja("Ángulos", "Discos codificados", "Una regla enrollada en círculo.", [
      ["Un **disco codificado** o **encoder** da el ángulo de un eje. En el absoluto cada posición tiene su código: con n pistas hay 2ⁿ posiciones."],
      ["Se usa el **código Gray** porque entre dos posiciones vecinas **solo cambia un bit**: no hay lecturas falsas al pasar de una a otra.", "También miden ángulos el potenciómetro circular, el syncro y el resolver."],
    ], [
      ["Disco absoluto de cinco pistas", <Disco key="d" x={240} y={155} r={125} pistas={5} />],
      ["Binario natural y código Gray", <Tabla key="t" x={60} y={50} cols={["posición", "binario", "Gray"]} widths={[120, 120, 120]} rowH={44} size={22} hot={2} rows={[["2", "010", "011"], ["3", "011", "010"], ["4", "100", "110"], ["5", "101", "111"]]} />],
    ]),
  ],
  eyebrow: "Elige el disco",
  reto: "La antena que se quedó sin luz",
  say: "Piensa qué pasa al volver la corriente. Luego calcula cuántas posiciones necesitas.",
  pista: "360° entre 2 elevado al número de pistas da los grados entre posiciones.",
  lead: "La antena debe saber su ángulo nada más volver la luz, sin lecturas falsas y con saltos de 3° como mucho.",
  hint: "Elige el tipo de disco, su código y el número de pistas.",
  action: "Volver a encender",
  inicial: { tipo: 0, cod: 0, p: 0 },
  filas: [["tipo", "Disco", "disco", ["Incremental", "Absoluto"]], ["cod", "Código", "código", ["Binario", "Gray"]], ["p", "Pistas", "pistas", ["5", "7", "10"]]],
  caption: "Disco del eje de la antena",
  panel: "Al volver la luz",
  pruebas: ({ tipo, cod, p }) => [["Sabe su ángulo", tipo ? "sí" : "no", tipo === 1], ["Sin lecturas falsas", tipo && cod ? "sí" : "no", tipo === 1 && cod === 1], ["Salto ≤ 3°", tipo ? `${n(360 / 2 ** PISTAS[p], 1)}°` : "sin origen", tipo === 1 && p > 0], ["Se puede leer", p === 2 ? "no" : "sí", p < 2]],
  parado: "Sin corriente",
  estado: (_, ok) => (ok ? "Sabe dónde apunta" : "Antena perdida"),
  check: checkEncoder,
  dibujo: ({ tipo, cod, p }) => <><Disco x={122} y={146} r={96} pistas={PISTAS[p]} gray={cod === 1} inc={tipo === 0} /><T x={122} y={272} size={17} color={TPAL.muted}>{p && tipo ? "se ven solo 6 pistas" : ""}</T></>,
});
