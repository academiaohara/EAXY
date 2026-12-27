"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { T, Turn } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Lazo, Curvas } from "./lazo";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";
import { Cota } from "./principios";

/** Tecnología Industrial II · 10 Sistemas automáticos · 10. El controlador y la acción proporcional. */

const BP = [50, 10, 2] as const;
const PC = [50, 52, 60] as const;
type K = "bp" | "pc";
/** Nivel en cm con un grifo o con los dos: al abrir el segundo, la válvula debe abrirse un 20 % más. */
export const levels = (bp: number, pc: number) => [pc, pc - 0.2 * bp] as const;
export function checkTank({ bp, pc }: Sel<K>) {
  if (BP[bp] === 2) return mal("Con una banda del 2 % la ganancia es 50: la válvula se abre y se cierra del todo sin parar y el nivel oscila.");
  const [alto, bajo] = levels(BP[bp], PC[pc]);
  if (alto > 53) return mal(`Con un solo grifo el nivel sube a ${n(alto, 0)} cm: rebosa. Subir mucho la consigna solo arregla un caso.`);
  if (bajo < 49) return mal(`Al abrir el segundo grifo el nivel baja a ${n(bajo, 0)} cm. Esa diferencia que no se corrige es el offset.`);
  return bien(`Con banda del 10 % el offset es de solo ${n(alto - bajo, 0)} cm. Con la consigna en 52, el nivel va de ${n(alto, 0)} a ${n(bajo, 0)} cm.`);
}

export default crear<K>({
  id: "tec2b-108",
  title: "El controlador y la acción proporcional",
  hojas: [
    hoja("El controlador", "El cerebro del lazo", "Recibe el error y decide cuánto actuar.", [
      ["El **controlador** o regulador recibe el **error** y elabora la orden para el actuador. Puede **amplificarlo** (P), **integrarlo** (I) o **derivarlo** (D), y combinar las tres acciones."],
      ["El primero famoso fue el de **Watt**: unas bolas que, al girar deprisa, subían y cerraban el paso del vapor. Luego llegaron los neumáticos, los electrónicos y, desde los años 70, los **digitales**."],
    ], [
      ["El regulador en el lazo", <Lazo key="l" y={40} hot="reg" />],
      ["Regulador de bolas de Watt", <>
        <P d="M240,270 V50" s={TPAL.steelStroke} w={10} />
        <P d="M240,64 L160,150 M240,64 L320,150 M196,111 L226,176 M284,111 L254,176" s={TPAL.steelStroke} w={6} />
        <circle cx={154} cy={158} r={24} fill={TPAL.copperMid} stroke={TPAL.ink} strokeWidth={3} />
        <circle cx={326} cy={158} r={24} fill={TPAL.copperMid} stroke={TPAL.ink} strokeWidth={3} />
        <R x={218} y={172} w={44} h={24} f={TPAL.steelMid} s={TPAL.ink} />
        <Turn cx={240} cy={34} r={26} from={-200} to={20} width={4} />
        <P d="M262,184 H380 V230" s={TPAL.accent} w={5} />
        <T x={394} y={258} size={21} bold color={TPAL.accent}>vapor</T>
      </>],
    ]),
    hoja("Acción proporcional", "A más error, más acción", "Como quien conduce: si te sales mucho, giras más el volante.", [
      ["En la **acción proporcional** la salida cambia en proporción al error:", "=S = K_p\\,E + 50\\ \\%", "El 50 % es la salida con error cero: la válvula a medio abrir."],
      ["La ganancia suele darse como **banda proporcional**: el tanto por ciento que debe variar la entrada para recorrer toda la salida.", "=K_p = \\dfrac{100}{BP}", "Con BP = 25 %, la ganancia es 4. **Banda ancha, poca acción**."],
    ], [
      ["Salida según el error", <>
        <P d="M240,40 V250 M50,145 H430" w={2.6} />
        <P d="M90,230 L390,60" s={TPAL.accent} w={4.6} />
        <T x={424} y={172} size={21} color={TPAL.muted}>error</T>
        <T x={196} y={60} size={21} color={TPAL.muted}>salida</T>
        <T x={204} y={134} size={21} bold color={TPAL.accent}>50 %</T>
      </>],
      ["Banda estrecha y banda ancha", <>
        <P d="M60,240 H330 M60,240 V50" w={2.6} />
        <P d="M60,230 H160 L200,60 H330" s={TPAL.warn} w={4.4} />
        <P d="M60,216 L320,74" s={TPAL.blueprint} w={4.4} />
        <T x={400} y={70} size={21} bold color={TPAL.warn}>estrecha</T>
        <T x={400} y={112} size={21} bold color={TPAL.blueprint}>ancha</T>
        <T x={300} y={268} size={20} color={TPAL.muted}>error</T>
      </>],
    ]),
    hoja("El defecto", "El offset", "Para que la válvula siga más abierta, hace falta que siga habiendo error.", [
      ["En un depósito con flotador, si aumenta el consumo el nivel baja y la válvula se abre más. Se equilibra, pero **más abajo** que antes."],
      ["Esa desviación permanente es el **offset**. Baja al subir la ganancia, aunque nunca desaparece, y si la ganancia es excesiva, **oscila**.", "Se puede compensar a mano moviendo la consigna, pero cambia con cada consumo. Para eliminarlo hace falta la acción **integral**."],
    ], [
      ["Depósito con flotador", <>
        <P d="M120,70 V250 H340 V70" s={TPAL.steelStroke} w={5} />
        <R x={123} y={150} w={214} h={97} f={TPAL.waterSoft} s="none" />
        <P d="M123,150 H337" s={TPAL.water} w={3} />
        <P d="M30,60 H92" s={TPAL.water} w={12} /><P d="M150,60 V96 M118,60 H150" s={TPAL.water} w={12} />
        <P d="M92,46 V74 L118,46 V74 Z" f="#ffffff" w={3} />
        <P d="M105,60 L250,142" s={TPAL.steelStroke} w={4} />
        <circle cx={256} cy={147} r={17} fill={TPAL.copperMid} stroke={TPAL.ink} strokeWidth={3} />
        <P d="M340,234 H420" s={TPAL.water} w={12} />
        <T x={398} y={270} size={21} bold color={TPAL.water}>consumo</T>
        <T x={80} y={30} size={21} bold>válvula</T>
      </>],
      ["El nivel se queda por debajo de la consigna", <>
        <Curvas p={{ x: 60, y: 240, w: 290, h: 180, x0: 0, x1: 10, y0: 0, y1: 10 }} xn="tiempo" yn="nivel" target={8} curvas={[[(t) => (t < 3 ? 8 : 8 - 2.6 * (1 - Math.exp(-1.6 * (t - 3)))), TPAL.water]]} />
        <Cota x1={370} y1={96} x2={370} y2={143} text="offset" tx={384} ty={127} anchor="start" size={22} color={TPAL.accent} />
      </>],
    ]),
  ],
  eyebrow: "Ajusta el regulador",
  reto: "Un segundo grifo abierto",
  say: "La banda decide cuánto baja el nivel. La consigna, desde dónde baja.",
  pista: "Al abrir el segundo grifo el nivel baja un 20 % de la banda: con BP 50, 10 cm.",
  lead: "El nivel debe quedar entre 49 y 53 cm, tanto con un grifo abierto como con los dos.",
  hint: "Elige la banda proporcional y el nivel de consigna.",
  action: "Abrir el segundo grifo",
  inicial: { bp: 0, pc: 0 },
  filas: [["bp", "Banda proporcional, en %", "banda", ["50", "10", "2"]], ["pc", "Consigna, en cm", "consigna", ["50", "52", "60"]]],
  caption: "Nivel del depósito",
  panel: "Nivel; de 49 a 53",
  pruebas: ({ bp, pc }) => {
    const [a, b] = levels(BP[bp], PC[pc]);
    const osc = bp === 2;
    return [["Con un grifo", osc ? "oscila" : `${n(a, 0)} cm`, !osc && a <= 53], ["Con los dos", osc ? "oscila" : `${n(b, 0)} cm`, !osc && b >= 49]];
  },
  parado: "Un grifo abierto",
  estado: (_, ok) => (ok ? "Nivel dentro del margen" : "Nivel fuera del margen"),
  placa: ["Bien ajustado", "Reajusta"],
  check: checkTank,
  dibujo: ({ bp, pc }, { tested }) => {
    const [a, b] = levels(BP[bp], PC[pc]);
    return <Curvas p={{ x: 36, y: 250, w: 190, h: 180, x0: 0, x1: 10, y0: 36, y1: 64 }} xn="tiempo" yn="cm" size={16} banda={[49, 53]} curvas={[[(t) => (!tested || t < 3 ? a : bp === 2 ? a - 1 + 5 * Math.sin((t - 3) * 5) : a - (a - b) * (1 - Math.exp(-1.6 * (t - 3)))), TPAL.water]]} />;
  },
});
