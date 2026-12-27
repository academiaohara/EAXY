"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { T, Turn } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Caja } from "../tec4/control";
import { ACEITE, AIRE, Embolo, Deposito } from "./fluidos";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 09 Automatismos oleohidráulicos · 9. Cilindros, motores hidráulicos y simbología. */

const DIAM = [25, 32, 40] as const;
const CAUDAL = [10, 20, 50] as const;
const area = (mm: number) => (Math.PI * (mm / 10) ** 2) / 4;
/** Fuerza real a 150 bar con un 10 % de fricción, y velocidades de salida y de entrada con vástago de 22 mm. */
export const load = (mm: number) => 0.9 * 1500 * area(mm);
export const out = (mm: number, lmin: number) => (lmin * 1000) / area(mm) / 6000;
export const back = (mm: number, lmin: number) => (lmin * 1000) / (area(mm) - area(22)) / 6000;
type K = "d" | "c";
export function checkLift({ d, c }: Sel<K>) {
  const [f, v] = [load(DIAM[d]), out(DIAM[d], CAUDAL[c])];
  if (f < 9800) return mal(`Con ${DIAM[d]} mm empuja ${n(f, 0)} N. Para una tonelada hacen falta 9 800 N.`);
  if (v < 0.35) return mal(`Sale a ${n(v)} m/s: demasiado despacio. Hacen falta entre 0,35 y 0,6 m/s.`);
  if (v > 0.6) return mal(`Sale a ${n(v)} m/s: la carga llegaría de golpe. El máximo es 0,6 m/s.`);
  return bien(`Empuja ${n(f, 0)} N y sale a ${n(v)} m/s. Vuelve a ${n(back(32, 20))} m/s: más rápido, porque el vástago quita volumen.`);
}

export default crear<K>({
  id: "tec2b-97",
  title: "Cilindros, motores hidráulicos y simbología",
  hojas: [
    hoja("Fuerza y diámetro", "Una tonelada con 32 mm", "La misma cuenta que en neumática, con 25 veces más presión.", [
      ["Los cilindros hidráulicos son como los neumáticos: de **simple** o **doble efecto**, a veces con amortiguación. Cambia la presión: aquí, **150 bar** o más."],
      ["Para empujar **9 800 N** a 150 bar con un 10 % de fricción:", "=S = \\dfrac{9\\,800}{0{,}9\\cdot 150\\cdot 10^5} = 7{,}26\\ \\text{cm}^2", "Son 30,4 mm de diámetro. Se elige el tamaño normalizado siguiente: **32 mm**."],
    ], [
      ["Cilindro hidráulico de doble efecto", <>
        <Embolo x={70} y={100} w={210} h={90} pos={0.5} tras={ACEITE} del="#fdebc8" rod={34} />
        <P d="M88,190 V240 M262,190 V240" s={TPAL.copperMid} w={8} />
        <T x={176} y={230} size={21} bold color={TPAL.copperDark}>aceite</T>
        <T x={400} y={118} size={20} bold>vástago</T>
      </>],
      ["El mismo empuje con aire y con aceite", <>
        <circle cx={140} cy={140} r={95} fill={AIRE} stroke={TPAL.ink} strokeWidth={3} />
        <circle cx={360} cy={140} r={19} fill={ACEITE} stroke={TPAL.ink} strokeWidth={3} />
        <T x={140} y={147} size={22} bold color={TPAL.blueprintDark}>152 mm</T>
        <T x={360} y={190} size={22} bold color={TPAL.copperDark}>30 mm</T>
        <T x={140} y={268} size={21}>aire a 6 bar</T>
        <T x={360} y={268} size={21}>aceite a 150 bar</T>
      </>],
    ]),
    hoja("Velocidad", "El caudal manda", "El caudal llena la cámara. Cuanto más pequeña, antes se llena.", [
      ["La velocidad es el caudal entre la superficie. Con 32 mm (8,04 cm²) y **50 l/min**:", "=v = \\dfrac{Q}{S} \\approx 1{,}04\\ \\text{m/s}"],
      ["En el retroceso se llena la corona. Con un vástago de 22 mm quedan 4,24 cm²:", "=v' \\approx 1{,}96\\ \\text{m/s}", "Vuelve **más rápido** y con **menos fuerza**, según lo grueso que sea el vástago."],
    ], [
      ["Salida del vástago", <>
        <Embolo x={50} y={100} w={210} h={90} pos={0.5} tras={ACEITE} rod={44} />
        <P d="M68,190 V250" s={TPAL.copperMid} w={8} />
        <T x={88} y={246} size={21} bold color={TPAL.copperDark} anchor="start">50 l/min</T>
        <Flecha x1={300} y1={84} x2={390} y2={84} color={TPAL.accent} width={6} head={11} />
        <T x={350} y={62} size={22} bold color={TPAL.accent}>1,04 m/s</T>
      </>],
      ["Entrada del vástago", <>
        <Embolo x={50} y={100} w={210} h={90} pos={0.5} del={ACEITE} rod={44} />
        <P d="M242,190 V250" s={TPAL.copperMid} w={8} />
        <T x={262} y={246} size={21} bold color={TPAL.copperDark} anchor="start">50 l/min</T>
        <Flecha x1={430} y1={84} x2={290} y2={84} color={TPAL.warn} width={6} head={11} />
        <T x={360} y={62} size={22} bold color={TPAL.warn}>1,96 m/s</T>
      </>],
    ]),
    hoja("Motores y símbolos", "Una bomba al revés", "La bomba recibe giro y da presión. El motor, lo contrario.", [
      ["Un **motor hidráulico** recibe aceite a presión y da **par** en un eje. Los hay de engranajes, de paletas y de **pistones**, los más usados. A igual potencia, gira más despacio que uno eléctrico, con mucho más par y menos peso."],
      ["Los símbolos son los de la **ISO 1219**. El triángulo va **negro** porque es líquido: hacia fuera en la bomba, hacia dentro en el motor. Línea continua: trabajo o retorno. A trazos: pilotaje."],
    ], [
      ["La bomba da presión y el motor da giro", <>
        <Caja x={120} y={90} w={130} h={56} text="bomba" size={22} />
        <Caja x={360} y={90} w={130} h={56} text="motor" color={TPAL.accent} fill={TPAL.accentSoft} size={22} />
        <P d="M186,90 H294" s={TPAL.copperMid} w={8} />
        <T x={240} y={74} size={20} bold color={TPAL.copperDark}>presión</T>
        <Turn cx={120} cy={180} r={30} from={-200} to={60} color={TPAL.blueprint} width={4} />
        <Turn cx={360} cy={180} r={30} from={-200} to={60} color={TPAL.accent} width={4} />
        <T x={120} y={246} size={21} bold color={TPAL.blueprint}>recibe giro</T>
        <T x={360} y={246} size={21} bold color={TPAL.accent}>da par</T>
      </>],
      ["Símbolos de bomba, motor, depósito y filtro", <>
        <circle cx={120} cy={90} r={34} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} />
        <P d="M120,58 L136,82 H104 Z" f={TPAL.ink} w={1.6} />
        <circle cx={360} cy={90} r={34} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} />
        <P d="M360,82 L376,58 H344 Z" f={TPAL.ink} w={1.6} />
        <Deposito x={120} y={240} w={64} />
        <P d="M120,196 V232" w={3} />
        <P d="M360,186 L392,216 L360,246 L328,216 Z" w={3} />
        <P d="M332,216 H388" dash="7 5" w={3} />
        <T x={120} y={154} size={21} bold>bomba</T>
        <T x={360} y={154} size={21} bold>motor</T>
        <T x={120} y={276} size={21} bold>depósito</T>
        <T x={360} y={276} size={21} bold>filtro</T>
      </>],
    ]),
  ],
  eyebrow: "Dimensiona",
  reto: "Un elevador de una tonelada",
  say: "El diámetro da la fuerza. El caudal, la velocidad. Pero el diámetro también cambia la velocidad.",
  pista: "Con 25 mm no hay fuerza. Con los otros, divide el caudal entre la superficie.",
  lead: "El grupo da 150 bar. El cilindro, con vástago de 22 mm, debe empujar 9 800 N y salir entre 0,35 y 0,6 m/s.",
  hint: "Elige el diámetro del émbolo y el caudal de la bomba.",
  action: "Subir la tonelada",
  inicial: { d: 0, c: 0 },
  filas: [["d", "Diámetro del émbolo, en mm", "diámetro", ["25", "32", "40"]], ["c", "Caudal, en l/min", "caudal", ["10", "20", "50"]]],
  caption: "Elevador a 150 bar",
  panel: "Resultado",
  pruebas: ({ d, c }) => {
    const [f, v] = [load(DIAM[d]), out(DIAM[d], CAUDAL[c])];
    return [["Empuje ≥ 9 800", `${n(f, 0)} N`, f >= 9800], ["Sale; 0,35–0,6", `${n(v)} m/s`, v >= 0.35 && v <= 0.6]];
  },
  parado: "Carga en el suelo",
  estado: (_, ok) => (ok ? "Sube a buen ritmo" : "El elevador no cumple"),
  placa: ["Bien dimensionado", "No vale"],
  check: checkLift,
  dibujo: ({ d, c }, { tested, ok }) => {
    const h = [34, 46, 58][d];
    const up = tested && ok ? 40 : 0;
    return (
      <>
        <R x={124 - h / 2} y={160} w={h} h={100} s={TPAL.ink} sw={3} />
        <R x={124 - h / 2} y={240 - up} w={h} h={20 + up} f={ACEITE} s={TPAL.ink} sw={3} />
        <R x={112} y={126 - up} w={24} h={106} f={TPAL.steelMid} />
        <R x={126 - h / 2} y={228 - up} w={h - 4} h={13} f={TPAL.steelDark} />
        <R x={74} y={84 - up} w={100} h={44} f={TPAL.steelMid} rx={4} />
        <T x={124} y={113 - up} size={20} bold>1 000 kg</T>
        <P d={`M${124 - h / 2},250 H40`} s={TPAL.copperMid} w={[4, 7, 11][c]} />
        <T x={50} y={234} size={16} bold color={TPAL.copperDark}>{`${CAUDAL[c]} l/min`}</T>
      </>
    );
  },
});
