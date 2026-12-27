"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Caja } from "../tec4/control";
import { ACEITE, Fuente, Manometro } from "./fluidos";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";
import { Cota } from "./principios";

/** Tecnología Industrial II · 09 Automatismos oleohidráulicos · 6. Potencia hidráulica y pérdida de carga. */

const TUBO = [16, 25, 40] as const;
const MOTOR = [11, 15, 18.5, 30] as const;
/** Pérdida, en bar, de 100 l/min de aceite en 20 m de tubo, con coeficiente de fricción 0,04. */
export function loss(mm: number) {
  const v = 1e-1 / 60 / (Math.PI * (mm / 2000) ** 2);
  return (0.04 * (20 / (mm / 1000)) * 450 * v * v) / 1e5;
}
/** Potencia del motor, en kW, para dar 80 bar al final del tubo con un rendimiento del 80 %. */
export const need = (mm: number) => ((80 + loss(mm)) * 100) / 600 / 0.8;
type K = "d" | "m";
export function checkSupply({ d, m }: Sel<K>) {
  const [dp, p] = [loss(TUBO[d]), need(TUBO[d])];
  if (dp > 3) return mal(`En 20 m de tubo de 16 mm se pierden ${n(dp, 0)} bar y el límite son 3. El aceite va demasiado deprisa.`);
  if (TUBO[d] === 40) return mal("El tubo de 40 mm casi no pierde presión, pero cuesta el doble. Con el de 25 ya se cumple el límite.");
  if (MOTOR[m] < p) return mal(`Hacen falta ${n(p, 1)} kW y el motor da ${n(MOTOR[m], 1)}: se sobrecarga. ¿Has contado el rendimiento?`);
  if (MOTOR[m] === 30) return mal(`Hacen falta ${n(p, 1)} kW. Un motor de 30 kW trabajaría a poco más de la mitad: es caro y rinde peor.`);
  return bien(`El tubo pierde ${n(dp, 1)} bar. El motor necesita ${n(p, 1)} kW y el de 18,5 los da con un poco de margen.`);
}

export default crear<K>({
  id: "tec2b-94",
  title: "Potencia hidráulica y pérdida de carga",
  hojas: [
    hoja("Potencia", "Presión por caudal", "La presión da la fuerza. El caudal, la velocidad. Juntas, la potencia.", [
      ["La potencia que entrega una bomba es la presión por el caudal. El motor debe dar más, porque el rendimiento total está entre 0,75 y 0,95:", "=P = \\dfrac{p\\,Q}{\\eta}", "En pascales y m³/s, el resultado sale en vatios."],
      ["Con **bar** y **l/min**, la fórmula directa en kW es:", "=P = \\dfrac{p\\,Q}{600\\,\\eta} = \\dfrac{80\\cdot 100}{600\\cdot 0{,}8} \\approx 16{,}7\\ \\text{kW}", "Algunos libros usan 612 en lugar de 600 porque miden en kp/cm², que es casi lo mismo que un bar."],
    ], [
      ["Del motor al aceite", <>
        <Caja x={90} y={150} w={110} h={64} text="motor" size={22} />
        <Fuente x={240} y={150} r={38} aceite />
        <P d="M146,150 H200" s={TPAL.steelStroke} w={7} />
        <P d="M280,150 H330" s={TPAL.copperMid} w={9} />
        <Caja x={394} y={150} w={122} h={64} text="aceite" color={TPAL.copperDark} fill={TPAL.copperLight} size={22} />
        <T x={90} y={216} size={21} bold color={TPAL.blueprint}>P</T>
        <T x={394} y={216} size={21} bold color={TPAL.copperDark}>p · Q</T>
        <T x={240} y={86} size={21}>bomba</T>
      </>],
      ["Potencia útil y potencia del motor", <>
        <Barras x={130} y={76} w={210} max={16.7} h={36} gap={76} size={20} rows={[["aceite", 13.3, "13,3 kW", TPAL.copperMid], ["motor", 16.7, "16,7 kW", TPAL.blueprint]]} />
        <T x={240} y={258} size={21}>80 bar; 100 l/min; rendimiento 0,8</T>
      </>],
    ]),
    hoja("Altura equivalente", "Hasta dónde sube el aceite", "Cuarenta bar parecen pocos hasta que los pasas a metros.", [
      ["La presión puede expresarse como la **altura de una columna** del mismo líquido:", "=h = \\dfrac{p}{d\\,g}"],
      ["Con **40 bar** y aceite de 900 kg/m³:", "=h = \\dfrac{40\\cdot 10^5}{900\\cdot 9{,}8} \\approx 454\\ \\text{m}", "Son unos 151 pisos. Con agua, que pesa más, serían 408 m."],
    ], [
      ["Columna de aceite que equilibra la bomba", <>
        <P d="M100,240 H240 V40" s={TPAL.copperMid} w={12} />
        <Fuente x={100} y={240} r={30} aceite />
        <Cota x1={280} y1={40} x2={280} y2={240} text="h" tx={296} ty={146} anchor="start" size={24} />
        <T x={100} y={296} size={21} bold>bomba; p</T>
      </>],
      ["Alturas con 40 bar", <Barras key="b" x={120} y={90} w={230} max={454} h={36} gap={76} size={20} rows={[["aceite", 454, "454 m", TPAL.copperMid], ["agua", 408, "408 m", TPAL.blueprint]]} />],
    ]),
    hoja("Pérdida de carga", "La presión que se queda en el tubo", "Al doblar la velocidad, la pérdida no se dobla: se cuadruplica.", [
      ["Al circular, el aceite roza y pierde presión. Esa **pérdida de carga** crece con la longitud y, sobre todo, con el **cuadrado de la velocidad**:", "=h_f = \\psi\\,\\dfrac{l}{D}\\,\\dfrac{v^2}{2g}"],
      ["Si se **dobla** la velocidad, la pérdida es **cuatro veces** mayor. Un tubo algo más ancho la reduce muchísimo.", "Los codos y racores se cuentan como una **longitud equivalente** de tubo recto."],
    ], [
      ["La presión baja a lo largo del tubo", <>
        <P d="M30,210 H450" s={TPAL.copperMid} w={16} />
        {[90, 80, 70].map((v, k) => <g key={v}><P d={`M${90 + k * 150},202 V146`} s={TPAL.steelStroke} w={4} /><Manometro x={90 + k * 150} y={112} r={34} v={v} max={100} /><T x={90 + k * 150} y={60} size={21} bold color={TPAL.blueprint}>{`${v} bar`}</T></g>)}
        <Flecha x1={180} y1={246} x2={300} y2={246} color={TPAL.accent} width={5} head={10} />
      </>],
      ["Pérdida al doblar la velocidad", <Barras key="b" x={130} y={90} w={220} max={4} h={36} gap={76} size={20} rows={[["v", 1, "1 bar", TPAL.blueprint], ["2 v", 4, "4 bar", TPAL.warn]]} />],
    ]),
  ],
  eyebrow: "Elige motor y tubo",
  reto: "Una prensa a 20 metros de la bomba",
  say: "Primero el tubo, porque su pérdida se suma a la presión que da la bomba.",
  pista: "Potencia: suma la pérdida a los 80 bar, multiplica por 100, divide entre 600 y entre 0,8.",
  lead: "La prensa necesita 80 bar y 100 l/min. En los 20 m de tubo se pueden perder 3 bar como mucho. El rendimiento es de 0,8.",
  hint: "Elige el diámetro del tubo y el motor, sin gastar de más.",
  action: "Poner en marcha",
  inicial: { d: 0, m: 0 },
  filas: [["d", "Diámetro del tubo, en mm", "tubo", ["16", "25", "40"]], ["m", "Motor, en kW", "motor", ["11", "15", "18,5", "30"]]],
  caption: "Bomba, tubo y prensa",
  panel: "Condiciones",
  pruebas: ({ d, m }) => {
    const [dp, p] = [loss(TUBO[d]), need(TUBO[d])];
    return [["Pérdida ≤ 3", `${n(dp, 1)} bar`, dp <= 3], ["Precio del tubo", d === 2 ? "el doble" : "bueno", d < 2], ["Necesita", `${n(p, 1)} kW`, MOTOR[m] >= p], ["Motor", MOTOR[m] < p ? "corto" : MOTOR[m] === 30 ? "enorme" : "justo", m === 2]];
  },
  parado: "Motor parado",
  estado: (_, ok) => (ok ? "Llegan 80 bar" : "La instalación no vale"),
  placa: ["Bien elegido", "No vale"],
  check: checkSupply,
  dibujo: ({ d, m }) => (
    <>
      <P d="M66,180 V90 H178 V130" s={TPAL.steelStroke} w={[8, 13, 20][d] + 4} />
      <P d="M66,180 V90 H178 V130" s={ACEITE} w={[8, 13, 20][d]} />
      <T x={122} y={66} size={18} bold>{`20 m; Ø ${TUBO[d]}`}</T>
      <Fuente x={66} y={196} r={20} aceite />
      <R x={30} y={226} w={72} h={36} f={TPAL.blueprintSoft} s={TPAL.blueprint} rx={6} />
      <T x={66} y={250} size={17} bold color={TPAL.blueprint}>{`${n(MOTOR[m], 1)} kW`}</T>
      <R x={150} y={136} w={56} h={50} f={ACEITE} s={TPAL.ink} sw={3} />
      <R x={170} y={186} w={16} h={32} f={TPAL.steelMid} />
      <R x={150} y={218} w={56} h={12} f={TPAL.steelDark} />
      <P d="M136,262 H222" s={TPAL.stoneStroke} w={5} />
    </>
  ),
});
