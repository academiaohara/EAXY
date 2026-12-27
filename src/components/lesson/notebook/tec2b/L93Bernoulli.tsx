"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras, Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { ACEITE, Manometro } from "./fluidos";
import { P, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 09 Automatismos oleohidráulicos · 5. Continuidad y teorema de Bernoulli. */

const CUELLO = [4, 6, 8, 12] as const;
const speed = (mm: number) => 1e-3 / (Math.PI * (mm / 2000) ** 2);
/** Caída de presión, en bar, entre el tubo de 20 mm y el cuello, con 60 l/min de aceite. */
export const drop = (mm: number) => (450 * (speed(mm) ** 2 - speed(20) ** 2)) / 1e5;
type K = "d" | "sitio";
export function checkMeter({ d, sitio }: Sel<K>) {
  const dp = drop(CUELLO[d]);
  if (sitio !== 1) return mal(`Con el segundo manómetro ${sitio ? "después del cuello" : "también antes del cuello"}, el tubo mide lo mismo en los dos puntos: la velocidad es igual y no hay diferencia que medir.`);
  if (dp > 10) return mal(`Con 4 mm el aceite tendría que ir a ${n(speed(4), 0)} m/s y le faltan ${n(dp, 0)} bar: la presión se hunde y cavita.`);
  if (10 - dp < 6) return mal(`En el cuello quedan ${n(10 - dp, 1)} bar, por debajo de los 6 que pide el fabricante: cerca de la cavitación.`);
  if (dp < 1) return mal(`La diferencia es de ${n(dp)} bar. Los manómetros solo distinguen a partir de 1 bar.`);
  return bien(`En el cuello el aceite va a ${n(speed(8), 0)} m/s y la presión baja ${n(dp, 1)} bar. Esa diferencia mide el caudal.`);
}
const Venturi = ({ x, y, w, r1, r2, fill = ACEITE }: { x: number; y: number; w: number; r1: number; r2: number; fill?: string }) => {
  const [a, b, c, d] = [x + w * 0.34, x + w * 0.44, x + w * 0.62, x + w * 0.76];
  return <P d={`M${x},${y - r1} H${a} L${b},${y - r2} H${c} L${d},${y - r1} H${x + w} V${y + r1} H${d} L${c},${y + r2} H${b} L${a},${y + r1} H${x} Z`} f={fill} s={TPAL.steelStroke} w={3} />;
};

export default crear<K>({
  id: "tec2b-93",
  title: "Continuidad y teorema de Bernoulli",
  hojas: [
    hoja("Continuidad", "Lo que entra, sale", "Tapa con el dedo media manguera: el agua sale más deprisa.", [
      ["El aceite no se comprime, así que por todas las secciones pasa el **mismo caudal**. Donde el tubo se estrecha, corre más:", "=S_1\\,v_1 = S_2\\,v_2", "Con diámetros: la velocidad cambia con el **cuadrado** del diámetro."],
      ["Por un tubo de **30 mm** pasan 30 l/min a **0,7 m/s**. Si se estrecha a **10 mm**, tres veces menos:", "=v_2 = 0{,}7\\cdot 3^2 \\approx 6{,}4\\ \\text{m/s}"],
    ], [
      ["Mismo caudal en todo el tubo", <>
        <Venturi x={30} y={140} w={420} r1={56} r2={20} />
        <Flecha x1={60} y1={140} x2={104} y2={140} color={TPAL.accent} width={5} head={10} />
        <Flecha x1={200} y1={140} x2={300} y2={140} color={TPAL.accent} width={5} head={10} />
        <T x={86} y={226} size={21} bold color={TPAL.accent}>despacio</T>
        <T x={250} y={226} size={21} bold color={TPAL.accent}>deprisa</T>
      </>],
      ["De 30 a 10 milímetros", <>
        <Barras x={130} y={76} w={220} max={6.4} h={36} gap={76} size={20} rows={[["30 mm", 0.707, "0,7 m/s", TPAL.blueprint], ["10 mm", 6.36, "6,4 m/s", TPAL.accent]]} />
        <T x={240} y={258} size={21}>la tercera parte de diámetro; 9 veces más rápido</T>
      </>],
    ]),
    hoja("Bernoulli", "Si corre más, aprieta menos", "La energía no aparece: lo que gana la velocidad lo pierde la presión.", [
      ["Sin rozamiento, la suma de tres energías se mantiene: la de **altura**, la de **presión** y la de **velocidad**.", "=d\\,g\\,h + p + \\tfrac12\\,d\\,v^2 = \\text{constante}"],
      ["En un tubo **horizontal** la altura no cambia. Si la velocidad **sube**, la presión **baja**:", "=p_1 - p_2 = \\tfrac12\\,d\\,(v_2^2 - v_1^2)", "Por eso la cavitación aparece en los estrechamientos."],
    ], [
      ["Tres energías que se reparten", <Tabla key="t" x={40} y={60} cols={["energía", "por volumen"]} widths={[190, 200]} rowH={50} size={22} rows={[["altura", "d g h"], ["presión", "p"], ["velocidad", "½ d v²"]]} />],
      ["Menos presión en el cuello", <>
        <Venturi x={30} y={210} w={420} r1={44} r2={16} />
        <P d="M90,166 V126 M252,194 V126" s={TPAL.steelStroke} w={5} />
        <Manometro x={90} y={88} r={38} v={30} max={40} />
        <Manometro x={252} y={88} r={38} v={5} max={40} color={TPAL.warn} />
        <T x={90} y={36} size={21} bold color={TPAL.blueprint}>30 bar</T>
        <T x={252} y={36} size={21} bold color={TPAL.warn}>5 bar</T>
      </>],
    ]),
    hoja("Medir el caudal", "El tubo de Venturi", "Dos manómetros y un estrechamiento bastan para saber cuánto aceite pasa.", [
      ["Con la diferencia de presión y los dos diámetros se despeja la velocidad:", "=v_1 = D_2^2\\,\\sqrt{\\dfrac{2\\,(p_1 - p_2)}{d\\,(D_1^4 - D_2^4)}}"],
      ["De **10 a 2 mm**, con 30 y 5 bar y aceite de 900 kg/m³, sale **v₁ ≈ 3 m/s** en el tubo ancho:", "=Q = v_1\\,S_1 \\approx 14\\ \\text{l/min}", "En oleohidráulica casi toda la energía del aceite es de presión: el 99,8 % en un circuito a 80 bar."],
    ], [
      ["Venturi con dos manómetros", <>
        <Venturi x={30} y={210} w={420} r1={44} r2={16} />
        <P d="M90,166 V126 M252,194 V126" s={TPAL.steelStroke} w={5} />
        <Manometro x={90} y={88} r={38} v={3} max={4} />
        <Manometro x={252} y={88} r={38} v={1.6} max={4} />
        <T x={170} y={95} size={23} bold color={TPAL.accent}>p₁ − p₂</T>
        <T x={90} y={218} size={20} bold>D₁</T>
        <T x={256} y={256} size={20} bold>D₂</T>
      </>],
      ["Resultado de la medida", <>
        <Venturi x={30} y={120} w={420} r1={44} r2={14} />
        <Flecha x1={60} y1={120} x2={120} y2={120} color={TPAL.accent} width={5} head={10} />
        <T x={96} y={196} size={22} bold color={TPAL.accent}>3 m/s</T>
        <T x={252} y={196} size={22} bold color={TPAL.warn}>75 m/s</T>
        <T x={240} y={262} size={23} bold>14 l/min</T>
      </>],
    ]),
  ],
  eyebrow: "Monta el caudalímetro",
  reto: "Medir sin cavitar",
  say: "Hace falta una diferencia que se vea, pero sin hundir la presión.",
  pista: "El segundo manómetro va donde el aceite corre más. Prueba los cuellos del más ancho al más estrecho.",
  lead: "Por un tubo de 20 mm pasan 60 l/min a 10 bar. Los manómetros distinguen diferencias de 1 bar o más, y en el cuello deben quedar al menos 6 bar.",
  hint: "Elige el diámetro del cuello y el lugar del segundo manómetro.",
  action: "Medir el caudal",
  inicial: { d: 0, sitio: 0 },
  filas: [["d", "Diámetro del cuello, en mm", "cuello", ["4", "6", "8", "12"]], ["sitio", "Segundo manómetro", "manómetro", ["Antes", "En el cuello", "Después"]]],
  caption: "Tubo de Venturi",
  panel: "Medida",
  pruebas: ({ d, sitio }) => {
    const dp = drop(CUELLO[d]);
    const seen = sitio === 1 ? dp : 0;
    return [["Diferencia ≥ 1", sitio === 1 && dp > 10 ? "cavita" : `${n(seen, 1)} bar`, seen >= 1 && dp <= 10], ["Cuello ≥ 6 bar", dp > 10 ? "cavita" : `${n(10 - dp, 1)} bar`, 10 - dp >= 6]];
  },
  parado: "Sin aceite",
  estado: (_, ok) => (ok ? "Caudal medido" : "La medida no vale"),
  placa: ["Caudalímetro listo", "No mide bien"],
  check: checkMeter,
  dibujo: ({ d, sitio }, { tested }) => {
    const x2 = [84, 128, 214][sitio];
    const dp = drop(CUELLO[d]);
    const [r1, r2] = [26, CUELLO[d] * 1.3];
    return (
      <>
        <Venturi x={14} y={220} w={222} r1={r1} r2={r2} />
        <P d={`M36,${220 - r1} V126 M${x2},${220 - (sitio === 1 ? r2 : r1)} V126`} s={TPAL.steelStroke} w={4} />
        <Manometro x={36} y={100} r={22} v={tested ? 10 : 0} max={14} />
        <Manometro x={x2} y={100} r={22} v={!tested ? 0 : sitio === 1 ? Math.max(0, 10 - dp) : 10} max={14} color={TPAL.accent} />
        {tested && dp > 4 && [118, 130, 142].map((x) => <circle key={x} cx={x} cy={220} r={3.4} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.8} />)}
      </>
    );
  },
});
