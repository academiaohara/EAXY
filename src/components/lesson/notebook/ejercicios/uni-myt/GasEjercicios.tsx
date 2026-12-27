"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { EXERCISES_EXAMEN, FIGURES_EXAMEN } from "./GasExamen";
import { BurbujaFig, CompararFig, RectanguloFig, TrianguloFig } from "./GasFiguras";

/**
 * University; Mecánica y Termodinámica; Tema 6 Gases ideales y primer principio: ejercicios resueltos en pizarra, con enunciado
 * y datos propios, ordenados por tipo (`kind`). Cada paso escribe primero la expresión general y después con los datos.
 * Detrás van las cuestiones de examen (`GasExamen.tsx`).
 */

const r = String.raw;

const ESTADO = "Ecuación de estado";
const TRABAJO = "Trabajo en el diagrama p-V";
const PRINCIPIO = "Primer principio";
const CALORES = "Calor a volumen o a presión constante";
const ISO_ADIAB = "Isotermo y adiabático";
const CICLOS = "Ciclos";

const PROPIOS: ExerciseSpec[] = [
  // ── Ecuación de estado ──────────────────────────────────────────────────
  {
    title: "Una botella de nitrógeno",
    level: "basico",
    lesson: 1,
    kind: ESTADO,
    statement: r`Una botella de $10$ L contiene nitrógeno a $150$ bar y $20$ °C. a) ¿Qué masa de gas hay? b) ¿Qué presión alcanza si se calienta al sol hasta $60$ °C? $M = 28$ g/mol.`,
    steps: [
      { tex: r`n = \frac{p\,V}{R\,T}`, say: "Se despejan los moles de la ecuación de estado.", part: "a) Masa" },
      { tex: r`n = \frac{1{,}5\cdot 10^{7}\cdot 0{,}01}{8{,}314\cdot 293} \approx 61{,}6\ \mathrm{mol}`, say: "Sustituimos con la temperatura en kelvin." },
      { tex: r`m = n\,M = 61{,}6\cdot 0{,}028 \approx 1{,}72\ \mathrm{kg}`, say: "Cada mol pesa 28 g." },
      { tex: r`\frac{p_1}{T_1} = \frac{p_2}{T_2}`, say: "La botella es rígida y está cerrada: V y n no cambian.", part: "b) Presión al sol" },
      { tex: r`p_2 = 150\cdot\frac{333}{293} \approx 170\ \mathrm{bar}`, say: "La presión crece igual que la temperatura absoluta." },
    ],
    answer: "1,72 kg; 170 bar",
    answerTex: r`m \approx 1{,}72\ \mathrm{kg};\ p_2 \approx 170\ \mathrm{bar}`,
  },
  {
    title: "Una burbuja que sube",
    level: "medio",
    lesson: 1,
    kind: ESTADO,
    statement: r`Una burbuja se forma en el fondo de un lago, a $2$ atm y $5$ °C, y sube hasta la superficie, a $1$ atm y $20$ °C. ¿Por cuánto se multiplica su volumen?`,
    steps: [
      { tex: r`\frac{p_1\,V_1}{T_1} = \frac{p_2\,V_2}{T_2}`, say: "El aire de la burbuja es el mismo abajo y arriba.", fig: { from: 0 } },
      { tex: r`\frac{V_2}{V_1} = \frac{p_1}{p_2}\cdot\frac{T_2}{T_1}`, say: "Se despeja el cociente de volúmenes." },
      { tex: r`\frac{V_2}{V_1} = \frac{2}{1}\cdot\frac{293}{278} \approx 2{,}11`, say: "La temperatura, en kelvin. Las atmósferas se simplifican." },
    ],
    answer: "Se multiplica por 2,11",
    answerTex: r`\frac{V_2}{V_1} \approx 2{,}11`,
  },
  // ── Trabajo en el diagrama p-V ──────────────────────────────────────────
  {
    title: "Un ciclo triangular",
    level: "medio",
    lesson: 2,
    kind: TRABAJO,
    statement: r`Un gas pasa de A ($1$ L, $4$ bar) a B ($3$ L, $4$ bar) a presión constante, baja a volumen constante hasta C ($3$ L, $1$ bar) y vuelve a A en línea recta. Halla el trabajo de cada proceso y el del ciclo.`,
    steps: [
      { tex: r`W_{AB} = p\,\Delta V = 4\cdot(3 - 1) = 8\ \mathrm{bar\cdot L} = 800\ \mathrm{J}`, say: "Tramo horizontal: el área es un rectángulo.", fig: { from: 0 } },
      { tex: r`W_{BC} = 0`, say: "Tramo vertical: el volumen no cambia." },
      { tex: r`W_{CA} = \frac{1 + 4}{2}\,(1 - 3) = -5\ \mathrm{bar\cdot L} = -500\ \mathrm{J}`, say: "Tramo inclinado: la presión media por la variación de volumen." },
      { tex: r`W = 800 + 0 - 500 = 300\ \mathrm{J}`, say: "Se suman los tres." },
    ],
    answer: "800, 0 y −500 J; 300 J en el ciclo",
    answerTex: r`W = 300\ \mathrm{J}`,
  },
  // ── Primer principio ────────────────────────────────────────────────────
  {
    title: "Los signos del primer principio",
    level: "basico",
    lesson: 3,
    kind: PRINCIPIO,
    statement: r`Calcula la variación de energía interna de un gas que: a) recibe $800$ J de calor mientras se le comprime con un trabajo de $300$ J; b) cede $500$ J de calor y realiza $200$ J de trabajo.`,
    steps: [
      { tex: r`\Delta U = Q - W`, say: "Q es el calor que recibe el gas y W, el trabajo que realiza." },
      { tex: r`Q = +800\ \mathrm{J};\quad W = -300\ \mathrm{J}`, say: "El calor entra. El gas se comprime: su trabajo es negativo.", part: "a) Recibe calor y se comprime" },
      { tex: r`\Delta U = 800 - (-300) = 1100\ \mathrm{J}`, say: "Las dos cosas le dan energía." },
      { tex: r`\Delta U = -500 - 200 = -700\ \mathrm{J}`, say: "El calor sale y el trabajo también: el gas pierde energía.", part: "b) Cede calor y se expande" },
    ],
    answer: "1100 J; −700 J",
    answerTex: r`\Delta U_a = 1100\ \mathrm{J};\ \Delta U_b = -700\ \mathrm{J}`,
  },
  {
    title: "Dos caminos y una vuelta",
    level: "medio",
    lesson: 3,
    kind: PRINCIPIO,
    statement: r`Al pasar de A a B por un camino, un gas recibe $90$ J de calor y realiza $40$ J de trabajo. a) Por otro camino realiza solo $15$ J: ¿cuánto calor recibe? b) Vuelve de B a A recibiendo $25$ J de trabajo: ¿cuánto calor intercambia?`,
    steps: [
      { tex: r`\Delta U_{AB} = 90 - 40 = 50\ \mathrm{J}`, say: "Con el primer camino se halla la variación de energía interna.", part: "a) El otro camino" },
      { tex: r`Q = \Delta U + W = 50 + 15 = 65\ \mathrm{J}`, say: "Los extremos son los mismos, así que ΔU también." },
      { tex: r`\Delta U_{BA} = -50\ \mathrm{J}`, say: "De B a A la variación cambia de signo.", part: "b) La vuelta" },
      { tex: r`Q = -50 + (-25) = -75\ \mathrm{J}`, say: "El gas recibe trabajo, así que W = −25 J. Cede 75 J de calor." },
    ],
    answer: "65 J; cede 75 J",
    answerTex: r`Q = 65\ \mathrm{J};\ Q_{BA} = -75\ \mathrm{J}`,
  },
  // ── Calor a volumen o a presión constante ───────────────────────────────
  {
    title: "Qué gas es",
    level: "medio",
    lesson: 4,
    kind: CALORES,
    statement: r`Para calentar $25$ K dos moles de un gas ideal a presión constante hacen falta $1455$ J. a) ¿Es monoatómico o diatómico? b) ¿Cuánto calor haría falta a volumen constante?`,
    steps: [
      { tex: r`c_p = \frac{Q}{n\,\Delta T} = \frac{1455}{2\cdot 25} = 29{,}1\ \mathrm{\frac{J}{mol\cdot K}}`, say: "Se despeja de Q = n c_p ΔT.", part: "a) Tipo de gas" },
      { tex: r`\frac{c_p}{R} = \frac{29{,}1}{8{,}314} \approx 3{,}5 = \frac{7}{2}`, say: "Se compara con R." },
      { tex: r`c_V = c_p - R = 29{,}1 - 8{,}314 \approx 20{,}8\ \mathrm{\frac{J}{mol\cdot K}}`, say: "Relación de Mayer.", part: "b) A volumen constante" },
      { tex: r`Q_V = 2\cdot 20{,}8\cdot 25 \approx 1040\ \mathrm{J}`, say: "El mismo salto de temperatura con menos calor." },
    ],
    answer: "Diatómico; 1040 J",
    answerTex: r`c_p = \tfrac72 R;\ Q_V \approx 1040\ \mathrm{J}`,
  },
  {
    title: "El mismo calor de dos maneras",
    level: "medio",
    lesson: 5,
    kind: CALORES,
    statement: r`Dos moles de un gas monoatómico están a $300$ K. Halla la temperatura final si reciben $3000$ J: a) a volumen constante; b) a presión constante. c) ¿Cuánto trabajo realizan en cada caso?`,
    steps: [
      { tex: r`\Delta T_V = \frac{Q}{n\,c_V} = \frac{3000}{2\cdot 12{,}47} \approx 120\ \mathrm{K}`, say: "Monoatómico: c_V = 3R/2 = 12,47 J/(mol K).", part: "a) Volumen constante" },
      { tex: r`T_V = 300 + 120 = 420\ \mathrm{K}`, say: "Se suma a la inicial." },
      { tex: r`\Delta T_p = \frac{3000}{2\cdot 20{,}79} \approx 72\ \mathrm{K} \Rightarrow T_p = 372\ \mathrm{K}`, say: "A presión constante, c_p = 5R/2 = 20,79 J/(mol K).", part: "b) Presión constante" },
      { tex: r`W_V = 0;\quad W_p = n\,R\,\Delta T = 2\cdot 8{,}314\cdot 72{,}2 \approx 1200\ \mathrm{J}`, say: "Solo trabaja el gas que se expande.", part: "c) Trabajo" },
    ],
    answer: "420 K; 372 K; 0 y 1200 J",
    answerTex: r`T_V = 420\ \mathrm{K};\ T_p = 372\ \mathrm{K};\ W_p \approx 1200\ \mathrm{J}`,
  },
  // ── Isotermo y adiabático ───────────────────────────────────────────────
  {
    title: "Comprimir sin que se caliente",
    level: "basico",
    lesson: 6,
    kind: ISO_ADIAB,
    statement: r`Dos moles de gas ideal a $300$ K y $1$ bar se comprimen a temperatura constante hasta la quinta parte de su volumen. Halla la presión final, el trabajo y el calor.`,
    steps: [
      { tex: r`p_2 = p_1\,\frac{V_1}{V_2} = 1\cdot 5 = 5\ \mathrm{bar}`, say: "A temperatura constante, p·V no cambia." },
      { tex: r`W = n\,R\,T\,\ln\frac{V_2}{V_1}`, say: "El área bajo la isoterma." },
      { tex: r`W = 2\cdot 8{,}314\cdot 300\cdot\ln\frac15 \approx -8030\ \mathrm{J}`, say: "El logaritmo de un número menor que 1 es negativo." },
      { tex: r`\Delta U = 0 \Rightarrow Q = W \approx -8030\ \mathrm{J}`, say: "El gas cede como calor todo el trabajo que recibe." },
    ],
    answer: "5 bar; W = Q = −8030 J",
    answerTex: r`p_2 = 5\ \mathrm{bar};\ Q = W \approx -8030\ \mathrm{J}`,
  },
  {
    title: "Una bomba de bicicleta",
    level: "basico",
    lesson: 7,
    kind: ISO_ADIAB,
    statement: r`El aire de una bomba, a $20$ °C y $1$ bar, se comprime muy deprisa hasta la quinta parte de su volumen. Halla la temperatura y la presión finales. $\gamma = 1{,}4$.`,
    steps: [
      { tex: r`Q = 0 \Rightarrow T_1\,V_1^{\gamma - 1} = T_2\,V_2^{\gamma - 1}`, say: "Muy deprisa: no da tiempo a que salga calor." },
      { tex: r`T_2 = 293\cdot 5^{0{,}4} \approx 558\ \mathrm{K} \approx 285\ °\mathrm{C}`, say: "El cociente V₁/V₂ es 5." },
      { tex: r`p_2 = p_1\left(\frac{V_1}{V_2}\right)^{\gamma} = 5^{1{,}4} \approx 9{,}5\ \mathrm{bar}`, say: "Para la presión, el exponente es γ." },
    ],
    answer: "285 °C; 9,5 bar",
    answerTex: r`T_2 \approx 285\ °\mathrm{C};\ p_2 \approx 9{,}5\ \mathrm{bar}`,
  },
  {
    title: "Isoterma contra adiabática",
    level: "medio",
    lesson: 7,
    kind: ISO_ADIAB,
    statement: r`Un mol de gas diatómico a $300$ K duplica su volumen. Halla el trabajo que realiza si la expansión es: a) isoterma; b) adiabática. c) ¿De dónde sale la energía en cada caso?`,
    steps: [
      { tex: r`W_T = n\,R\,T\,\ln 2 = 8{,}314\cdot 300\cdot\ln 2 \approx 1730\ \mathrm{J}`, say: "Área bajo la isoterma.", part: "a) Isoterma", fig: { from: 0 } },
      { tex: r`T_2 = \frac{300}{2^{0{,}4}} \approx 227\ \mathrm{K}`, say: "Diatómico: γ − 1 = 0,4.", part: "b) Adiabática" },
      { tex: r`W_S = -n\,c_V\,\Delta T = \tfrac52\cdot 8{,}314\cdot(300 - 227{,}4) \approx 1510\ \mathrm{J}`, say: "El trabajo es lo que pierde de energía interna." },
      { tex: r`Q_T = 1730\ \mathrm{J};\quad Q_S = 0`, say: "En la isoterma la pone el foco, como calor. En la adiabática, el propio gas.", part: "c) Origen de la energía" },
    ],
    answer: "1730 J y 1510 J; del foco y del propio gas",
    answerTex: r`W_T \approx 1730\ \mathrm{J};\ W_S \approx 1510\ \mathrm{J}`,
  },
  // ── Ciclos ──────────────────────────────────────────────────────────────
  {
    title: "Un ciclo rectangular",
    level: "medio",
    lesson: 8,
    kind: CICLOS,
    statement: r`Un gas monoatómico recorre un ciclo rectangular entre $2$ y $5$ L y entre $1$ y $3$ bar, en sentido horario desde A ($2$ L, $1$ bar). Halla el calor de cada proceso, el trabajo del ciclo y el rendimiento.`,
    steps: [
      { tex: r`Q_{AB} = \tfrac32\,\Delta(p\,V) = \tfrac32\,(6 - 2) = 6\ \mathrm{bar\cdot L} = 600\ \mathrm{J}`, say: "Isócoro. Sin conocer los moles, n R ΔT = Δ(p·V).", fig: { from: 0 } },
      { tex: r`Q_{BC} = \tfrac52\cdot 3\cdot(5 - 2) = 22{,}5\ \mathrm{bar\cdot L} = 2250\ \mathrm{J}`, say: "Isobárico: se usa c_p = 5R/2." },
      { tex: r`Q_{CD} = \tfrac32\,(5 - 15) = -15\ \mathrm{bar\cdot L} = -1500\ \mathrm{J}`, say: "Isócoro: el gas se enfría." },
      { tex: r`Q_{DA} = \tfrac52\cdot 1\cdot(2 - 5) = -7{,}5\ \mathrm{bar\cdot L} = -750\ \mathrm{J}`, say: "Isobárico, a 1 bar." },
      { tex: r`W = 600 + 2250 - 1500 - 750 = 600\ \mathrm{J}`, say: "En un ciclo el trabajo es la suma de los calores." },
      { tex: r`\eta = \frac{W}{Q_{AB} + Q_{BC}} = \frac{600}{2850} \approx 0{,}21`, say: "Solo cuentan los calores que entran." },
    ],
    answer: "600, 2250, −1500 y −750 J; W = 600 J; 21 %",
    answerTex: r`W = 600\ \mathrm{J};\ \eta \approx 0{,}21`,
  },
];

export const EXERCISES: ExerciseSpec[] = [...PROPIOS, ...EXERCISES_EXAMEN];

const FIGURES_PROPIOS: Record<number, ExerciseFigure> = { 1: BurbujaFig, 2: TrianguloFig, 9: CompararFig, 10: RectanguloFig };
const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((_, k) => FIGURES_PROPIOS[k] ?? FIGURES_EXAMEN[k - PROPIOS.length] ?? null);

export default function GasEjercicios() {
  return <ExerciseNotebook id="myt6-ejercicios" title="Gases ideales y primer principio" level="Mecánica y Termodinámica; Tema 6" exercises={EXERCISES} figures={FIGURES} />;
}
