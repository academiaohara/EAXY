"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { EXERCISES_EXAMEN, FIGURES_EXAMEN } from "./MaquinaExamen";
import { CarnotEstadosFig, MotorBasicoFig, NeveraBasicaFig, OttoRelacionFig, StirlingFig } from "./MaquinaFiguras";

/**
 * University; Mecánica y Termodinámica; Tema 7 Segundo principio y máquinas térmicas: ejercicios resueltos en pizarra, con enunciado
 * y datos propios, ordenados por tipo (`kind`). Cada paso escribe primero la expresión general y después con los datos.
 * Detrás van las cuestiones de examen (`MaquinaExamen.tsx`).
 */

const r = String.raw;

const MOTORES = "Motores y rendimiento";
const FRIGORIFICOS = "Frigoríficos y bombas de calor";
const CARNOT = "Ciclo y teorema de Carnot";
const POTENCIA = "Potencia";
const CICLOS = "Ciclos de motor";

const PROPIOS: ExerciseSpec[] = [
  // ── Motores y rendimiento ───────────────────────────────────────────────
  {
    title: "Un motor y sus dos calores",
    level: "basico",
    lesson: 1,
    kind: MOTORES,
    statement: r`En cada ciclo, un motor absorbe $2000$ J del foco caliente y cede $1400$ J al foco frío. a) ¿Qué trabajo realiza? b) ¿Cuál es su rendimiento? c) ¿Cuánto calor necesita para dar $1500$ J de trabajo?`,
    steps: [
      { tex: r`W = Q_C - |Q_F| = 2000 - 1400 = 600\ \mathrm{J}`, say: "Lo que no se cede es trabajo.", part: "a) Trabajo", fig: { from: 0 } },
      { tex: r`\eta = \frac{W}{Q_C} = \frac{600}{2000} = 0{,}30`, say: "Trabajo entre calor absorbido.", part: "b) Rendimiento" },
      { tex: r`Q_C = \frac{W}{\eta} = \frac{1500}{0{,}30} = 5000\ \mathrm{J}`, say: "Con el mismo rendimiento se despeja el calor.", part: "c) Para 1500 J" },
    ],
    answer: "600 J; 30 %; 5000 J",
    answerTex: r`W = 600\ \mathrm{J};\ \eta = 0{,}30;\ Q_C = 5000\ \mathrm{J}`,
  },
  // ── Frigoríficos y bombas de calor ──────────────────────────────────────
  {
    title: "La misma máquina, dos usos",
    level: "basico",
    lesson: 2,
    kind: FRIGORIFICOS,
    statement: r`Una máquina de ciclo inverso extrae $500$ J del foco frío con un trabajo de $200$ J. a) ¿Cuánto calor cede al foco caliente? b) ¿Cuál es su eficiencia como frigorífico? c) ¿Y como bomba de calor?`,
    steps: [
      { tex: r`|Q_C| = Q_F + |W| = 500 + 200 = 700\ \mathrm{J}`, say: "Al foco caliente llega todo lo que entra en la máquina.", part: "a) Calor cedido", fig: { from: 0 } },
      { tex: r`\varepsilon = \frac{Q_F}{|W|} = \frac{500}{200} = 2{,}5`, say: "En un frigorífico lo útil es el calor extraído.", part: "b) Frigorífico" },
      { tex: r`COP = \frac{|Q_C|}{|W|} = \frac{700}{200} = 3{,}5`, say: "En una bomba de calor lo útil es el calor cedido.", part: "c) Bomba de calor" },
    ],
    answer: "700 J; 2,5; 3,5",
    answerTex: r`|Q_C| = 700\ \mathrm{J};\ \varepsilon = 2{,}5;\ COP = 3{,}5`,
  },
  {
    title: "Estufa eléctrica o bomba de calor",
    level: "basico",
    lesson: 2,
    kind: FRIGORIFICOS,
    statement: r`Para mantener caliente una casa hacen falta $24$ kWh de calor al día. a) ¿Cuánta electricidad gasta una estufa eléctrica? b) ¿Y una bomba de calor con $COP = 4$? c) ¿Cuánto calor toma la bomba de la calle?`,
    steps: [
      { tex: r`W_{\text{estufa}} = 24\ \mathrm{kWh}`, say: "Una resistencia convierte en calor toda la electricidad.", part: "a) Estufa" },
      { tex: r`|W| = \frac{|Q_C|}{COP} = \frac{24}{4} = 6\ \mathrm{kWh}`, say: "Se despeja el trabajo del COP.", part: "b) Bomba de calor" },
      { tex: r`Q_F = |Q_C| - |W| = 24 - 6 = 18\ \mathrm{kWh}`, say: "El resto viene del exterior.", part: "c) Calor de la calle" },
    ],
    answer: "24 kWh; 6 kWh; 18 kWh",
    answerTex: r`W_{\text{estufa}} = 24;\ |W| = 6;\ Q_F = 18\ \mathrm{kWh}`,
  },
  // ── Ciclo y teorema de Carnot ───────────────────────────────────────────
  {
    title: "Tres motores a examen",
    level: "medio",
    lesson: 5,
    kind: CARNOT,
    statement: r`Tres motores trabajan entre focos a $500$ K y $300$ K y absorben $1000$ J en cada ciclo. Se dice que dan $450$ J, $400$ J y $320$ J de trabajo. ¿Es posible? ¿Son reversibles?`,
    steps: [
      { tex: r`\eta_{\text{máx}} = 1 - \frac{T_F}{T_C} = 1 - \frac{300}{500} = 0{,}40`, say: "Teorema de Carnot: es el límite para los tres." },
      { tex: r`\eta_1 = \frac{450}{1000} = 0{,}45 > 0{,}40`, say: "El primero supera el límite: es imposible." },
      { tex: r`\eta_2 = \frac{400}{1000} = 0{,}40`, say: "El segundo está justo en el límite: es reversible." },
      { tex: r`\eta_3 = \frac{320}{1000} = 0{,}32 < 0{,}40`, say: "El tercero es posible e irreversible, como los reales." },
    ],
    answer: "Imposible; reversible; posible e irreversible",
    answerTex: r`\eta_{\text{máx}} = 0{,}40`,
  },
  {
    title: "Un ciclo de Carnot completo",
    level: "reto",
    lesson: 4,
    kind: CARNOT,
    statement: r`Un mol de gas ideal diatómico recorre un ciclo de Carnot entre $500$ K y $300$ K. En la isoterma caliente pasa de $2$ L (A) a $4$ L (B). Halla: a) los volúmenes en C y D; b) los calores; c) el trabajo y el rendimiento.`,
    steps: [
      { tex: r`\left(\frac{V_C}{V_B}\right)^{\gamma-1} = \frac{T_C}{T_F} = \frac{500}{300}`, say: "Adiabática BC, con γ = 1,4. La T_C del cociente es la del foco caliente.", part: "a) Volúmenes", fig: { from: 0 } },
      { tex: r`V_C = 4\cdot\left(\frac{500}{300}\right)^{2{,}5} \approx 14{,}3\ \mathrm{L}`, say: "El exponente pasa como 1/0,4 = 2,5." },
      { tex: r`V_D = V_C\,\frac{V_A}{V_B} = 14{,}34\cdot\frac{2}{4} \approx 7{,}17\ \mathrm{L}`, say: "Los volúmenes guardan la misma proporción en las dos isotermas." },
      { tex: r`Q_C = n\,R\,T_C\,\ln\frac{V_B}{V_A} = 8{,}314\cdot 500\cdot\ln 2 \approx 2881\ \mathrm{J}`, say: "Isoterma caliente: ΔU = 0, así que Q = W.", part: "b) Calores" },
      { tex: r`|Q_F| = Q_C\,\frac{T_F}{T_C} = 2881\cdot\frac{300}{500} \approx 1729\ \mathrm{J}`, say: "En Carnot los calores van con las temperaturas." },
      { tex: r`W = 2881 - 1729 = 1152\ \mathrm{J};\quad \eta = \frac{1152}{2881} \approx 0{,}40`, say: "Trabajo y rendimiento.", part: "c) Trabajo y rendimiento" },
    ],
    answer: "14,3 y 7,17 L; 2881 y 1729 J; 1152 J; 40 %",
    answerTex: r`V_C \approx 14{,}3\ \mathrm{L};\ V_D \approx 7{,}17\ \mathrm{L};\ W \approx 1152\ \mathrm{J}`,
  },
  // ── Potencia ────────────────────────────────────────────────────────────
  {
    title: "Un motor de cuatro cilindros",
    level: "medio",
    lesson: 7,
    kind: POTENCIA,
    statement: r`Un motor de cuatro tiempos y cuatro cilindros gira a $3000$ vueltas por minuto. En cada ciclo, cada cilindro realiza $400$ J de trabajo. Su rendimiento es $0{,}32$. Halla: a) la potencia; b) la potencia calorífica que consume; c) la que cede.`,
    steps: [
      { tex: r`f = \frac{3000}{60\cdot 2} = 25\ \text{ciclos/s}`, say: "Son 50 vueltas por segundo, y cada ciclo necesita dos.", part: "a) Potencia" },
      { tex: r`P = 4\cdot 400\cdot 25 = 40\,000\ \mathrm{W} = 40\ \mathrm{kW}`, say: "Cuatro cilindros, con 25 ciclos por segundo cada uno." },
      { tex: r`\dot{Q}_C = \frac{P}{\eta} = \frac{40}{0{,}32} = 125\ \mathrm{kW}`, say: "Es el calor que da el combustible en cada segundo.", part: "b) Calor consumido" },
      { tex: r`\dot{Q}_F = 125 - 40 = 85\ \mathrm{kW}`, say: "El resto se va por el escape y el radiador.", part: "c) Calor cedido" },
    ],
    answer: "40 kW; 125 kW; 85 kW",
    answerTex: r`P = 40\ \mathrm{kW};\ \dot{Q}_C = 125\ \mathrm{kW};\ \dot{Q}_F = 85\ \mathrm{kW}`,
  },
  // ── Ciclos de motor ─────────────────────────────────────────────────────
  {
    title: "La relación de compresión",
    level: "medio",
    lesson: 8,
    kind: CICLOS,
    statement: r`Un motor de Otto trabaja con aire, $\gamma = 1{,}4$, y relación de compresión $9$. a) ¿Cuál es su rendimiento ideal? b) Si el aire entra a $300$ K, ¿a qué temperatura llega al final de la compresión? c) ¿Qué relación de compresión daría un rendimiento de $0{,}60$?`,
    steps: [
      { tex: r`\eta = 1 - \frac{1}{r^{\gamma-1}} = 1 - \frac{1}{9^{0{,}4}} \approx 0{,}585`, say: "Rendimiento del ciclo de Otto.", part: "a) Rendimiento", fig: { from: 0 } },
      { tex: r`T_B = T_A\,r^{\gamma-1} = 300\cdot 9^{0{,}4} \approx 722\ \mathrm{K}`, say: "Compresión adiabática AB.", part: "b) Fin de la compresión" },
      { tex: r`r^{0{,}4} = \frac{1}{1 - 0{,}60} = 2{,}5`, say: "Se despeja la potencia de r.", part: "c) Para rendir 0,60" },
      { tex: r`r = 2{,}5^{2{,}5} \approx 9{,}88`, say: "Se eleva a 1/0,4 = 2,5." },
    ],
    answer: "58,5 %; 722 K; 9,88",
    answerTex: r`\eta \approx 0{,}585;\ T_B \approx 722\ \mathrm{K};\ r \approx 9{,}88`,
  },
  {
    title: "Stirling con y sin regenerador",
    level: "reto",
    lesson: 8,
    kind: CICLOS,
    statement: r`Un motor de Stirling usa $0{,}1$ mol de helio entre $300$ K y $600$ K. El volumen se duplica en la expansión. Halla: a) el trabajo por ciclo; b) el rendimiento con un regenerador perfecto; c) el rendimiento sin regenerador.`,
    steps: [
      { tex: r`W_{CD} = n\,R\,T_C\,\ln 2 = 0{,}1\cdot 8{,}314\cdot 600\cdot\ln 2 \approx 346\ \mathrm{J}`, say: "Expansión isoterma a 600 K. T_C es la del foco caliente.", part: "a) Trabajo", fig: { from: 0 } },
      { tex: r`W_{AB} = 0{,}1\cdot 8{,}314\cdot 300\cdot\ln\frac12 \approx -173\ \mathrm{J}`, say: "Compresión isoterma a 300 K." },
      { tex: r`W = 346 - 173 = 173\ \mathrm{J}`, say: "Las isócoras no dan trabajo." },
      { tex: r`\eta = \frac{173}{346} = 0{,}50`, say: "Con regenerador, solo se toma del foco el calor de la isoterma.", part: "b) Con regenerador" },
      { tex: r`Q_{BC} = n\,c_V\,\Delta T = 0{,}1\cdot\tfrac32\cdot 8{,}314\cdot 300 \approx 374\ \mathrm{J}`, say: "Sin regenerador, este calor también lo da el foco.", part: "c) Sin regenerador" },
      { tex: r`\eta = \frac{173}{346 + 374} \approx 0{,}24`, say: "El trabajo es el mismo con más calor absorbido." },
    ],
    answer: "173 J; 50 %; 24 %",
    answerTex: r`W \approx 173\ \mathrm{J};\ \eta_{\text{con}} = 0{,}50;\ \eta_{\text{sin}} \approx 0{,}24`,
  },
];

export const EXERCISES: ExerciseSpec[] = [...PROPIOS, ...EXERCISES_EXAMEN];

const FIGURES_PROPIOS: Record<number, ExerciseFigure> = { 0: MotorBasicoFig, 1: NeveraBasicaFig, 4: CarnotEstadosFig, 6: OttoRelacionFig, 7: StirlingFig };
const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((_, k) => FIGURES_PROPIOS[k] ?? FIGURES_EXAMEN[k - PROPIOS.length] ?? null);

export default function MaquinaEjercicios() {
  return <ExerciseNotebook id="myt7-ejercicios" title="Segundo principio y máquinas térmicas" level="Mecánica y Termodinámica; Tema 7" exercises={EXERCISES} figures={FIGURES} />;
}
