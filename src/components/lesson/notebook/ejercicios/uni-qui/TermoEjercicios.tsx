"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { StatementTable } from "../statement-table";
import { CoFigure, EvaporarFigure, HierroFigure, OxalicoFigure, SacarosaFigure, lineaG } from "./TermoFiguras";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
const f = (e: ExerciseStep): ExerciseStep => ({ ...e, fig: { from: 0 } });

const tabla = (texto: string, head: string[], rows: [string, string, string][], fin: string) => (
  <div>
    <p>{texto}</p>
    <StatementTable head={head} rows={rows.map(([label, a, b]) => ({ label, cells: [a, b] }))} />
    <p>{fin}</p>
  </div>
);

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Un mol de agua que hierve", level: "basico", lesson: 1, kind: "Primer principio",
    statement: "Un mol de agua líquida se convierte en vapor a 100 °C y 1 atm absorbiendo 40,7 kJ. Calcula el trabajo y la variación de energía interna. El volumen del líquido se desprecia; R = 8,314 J/(mol·K).",
    datos: true,
    steps: [
      f(s(r`q = +40{,}7 \ \text{kJ}`, "El sistema absorbe calor: es positivo.")),
      f(s(r`W = -\Delta n RT = -1 \cdot 8{,}314 \cdot 373 \approx -3101 \ \text{J}`, "Aparece un mol de gas que empuja el émbolo.")),
      f(s(r`\Delta U = q + W = 40{,}7 - 3{,}10 = 37{,}6 \ \text{kJ}`, "Sumamos con su signo y en la misma unidad.")),
    ],
    answer: "W = −3,10 kJ; ΔU = 37,6 kJ", answerTex: r`W = -3{,}10 \ \text{kJ} ; \quad \Delta U = 37{,}6 \ \text{kJ}`,
  },
  {
    title: "Ácido oxálico en la bomba", level: "basico", lesson: 2, kind: "Calorimetría", source: "Examen final",
    statement: "Al quemar 60,0 g de ácido oxálico, C₂H₂O₄, en una bomba calorimétrica de capacidad 4,60 kJ/°C, la temperatura sube de 25,0 a 79,6 °C. Calcula el calor de combustión molar. M = 90,0 g/mol.",
    datos: true,
    steps: [
      f(s(r`q_{cal} = C \Delta T = 4{,}60 \cdot (79{,}6 - 25{,}0) = 251{,}16 \ \text{kJ}`, "Es el calor que gana el calorímetro.")),
      f(s(r`n = \dfrac{m}{M} = \dfrac{60{,}0}{90{,}0} = \dfrac{2}{3} \ \text{mol}`, "Pasamos la muestra a moles.")),
      f(s(r`Q_{molar} = -\dfrac{q_{cal}}{n} = -\dfrac{251{,}16}{2/3} = -376{,}74 \ \text{kJ/mol}`, "Lo desprende la reacción: signo negativo.")),
    ],
    answer: "−376,74 kJ/mol", answerTex: r`-376{,}74 \ \text{kJ/mol}`,
  },
  {
    title: "El hierro que sale del horno", level: "medio", lesson: 2, kind: "Calorimetría", source: "Examen final",
    statement: "Un trozo de hierro de 465 g sale de un horno y se sumerge en 375 g de agua en un recipiente aislado. El agua pasa de 26 a 87 °C y, al evaporarse en parte, realiza 19,3 kJ de trabajo. Cuenta como calor recibido por el agua solo el de calentarla. Calores específicos en J/(g·°C): hierro 0,449; agua 4,18. a) ¿A qué temperatura estaba el horno? b) ¿Cuánto varía la energía interna del agua?",
    datos: true,
    steps: [
      f(s(r`q_{agua} = m c \Delta T = 375 \cdot 4{,}18 \cdot (87 - 26) \approx 95\,618 \ \text{J}`, "Calor que gana el agua.", "a) Temperatura del horno")),
      f(s(r`465 \cdot 0{,}449 \cdot (87 - T) = -95\,618`, "El hierro cede justo lo que gana el agua.")),
      f(s(r`T = 87 + \dfrac{95\,618}{208{,}8} \approx 545 \ \text{°C}`, "Despejamos la temperatura inicial del hierro.")),
      f(s(r`W = -19{,}3 \ \text{kJ}`, "El agua hace el trabajo, así que pierde esa energía.", "b) Energía interna")),
      f(s(r`\Delta U = q + W = 95{,}6 - 19{,}3 = 76{,}3 \ \text{kJ}`, "Primer principio aplicado al agua.")),
    ],
    answer: "a) 545 °C; b) 76,3 kJ", answerTex: r`T \approx 545 \ \text{°C} ; \quad \Delta U = 76{,}3 \ \text{kJ}`,
  },
  {
    title: "La cucharadita de azúcar", level: "reto", kind: "Calorimetría", source: "Examen final",
    statement: "Al quemar 1,010 g de sacarosa, C₁₂H₂₂O₁₁(s), en una bomba calorimétrica (C = 4,90 kJ/K), la temperatura sube de 24,92 a 28,33 °C y se forman CO₂(g) y H₂O(g). M = 342 g/mol. S° en J/(mol·K): sacarosa 392,4; O₂ 205; CO₂ 213,6; H₂O(g) 188,8. a) Ajusta la reacción. b) Calor de combustión por mol; tómalo como ΔH. c) ¿A qué temperaturas es espontánea? d) ¿Es cierto que una cucharadita de 4,8 g tiene solo 19 kcal? (1 cal = 4,18 J)",
    datos: true,
    steps: [
      s(r`\text{C}_{12}\text{H}_{22}\text{O}_{11} + 12 \text{O}_2 \to 12 \text{CO}_2 + 11 \text{H}_2\text{O}`, "Ajustamos C, después H y al final O.", "a) Reacción"),
      f(s(r`q_{cal} = C \Delta T = 4{,}90 \cdot (28{,}33 - 24{,}92) \approx 16{,}71 \ \text{kJ}`, "Calor que recibe el calorímetro.", "b) Calor molar")),
      s(r`n = \dfrac{1{,}010}{342} \approx 2{,}953 \cdot 10^{-3} \ \text{mol}`, "Moles de sacarosa quemados."),
      f(s(r`\Delta H \approx -\dfrac{16{,}71}{2{,}953 \cdot 10^{-3}} \approx -5658 \ \text{kJ/mol}`, "Calor por mol; tomamos el de la bomba como ΔH.")),
      s(r`\Delta S^\circ = 12 \cdot 213{,}6 + 11 \cdot 188{,}8 - 392{,}4 - 12 \cdot 205 = 1787{,}6 \ \text{J/K}`, "Productos menos reactivos.", "c) Espontaneidad"),
      f(s(r`\Delta H < 0 ; \quad \Delta S > 0 \Rightarrow \Delta G = \Delta H - T \Delta S < 0`, "Los dos términos empujan igual: a cualquier temperatura.")),
      s(r`Q = \dfrac{4{,}8}{342} \cdot 5658 \approx 79{,}4 \ \text{kJ}`, "Calor de la cucharadita.", "d) La cucharadita"),
      s(r`\dfrac{79{,}4}{4{,}18} \approx 19{,}0 \ \text{kcal}`, "Pasamos a kilocalorías: la frase es cierta."),
    ],
    answer: "−5658 kJ/mol; espontánea a toda T; 19 kcal, cierto", answerTex: r`-5658 \ \text{kJ/mol} ; \quad \Delta G < 0 ; \quad 19{,}0 \ \text{kcal}`,
  },
  {
    title: "La entalpía del monóxido de carbono", level: "basico", lesson: 3, kind: "Entalpías y Hess",
    statement: "La combustión del carbono a CO₂ tiene ΔH = −393,5 kJ y la del CO a CO₂, ΔH = −283,0 kJ. Halla la entalpía de formación del CO, que no se puede medir quemando carbono sin que salga algo de CO₂.",
    datos: true,
    steps: [
      f(s(r`\text{C} + \tfrac{1}{2} \text{O}_2 \to \text{CO}`, "Escribimos la reacción buscada: un mol formado desde los elementos.")),
      f(s(r`\Delta H = \Delta H_1 - \Delta H_2 = -393{,}5 - (-283{,}0) = -110{,}5 \ \text{kJ/mol}`, "Sumamos la primera y la segunda invertida.")),
    ],
    answer: "−110,5 kJ/mol", answerTex: r`-110{,}5 \ \text{kJ/mol}`,
  },
  {
    title: "Quemar propano", level: "medio", lesson: 3, kind: "Entalpías y Hess",
    statement: "Calcula la entalpía de combustión del propano, C₃H₈(g), que da CO₂(g) y H₂O(g), y el calor que desprenden 2,5 g. ΔHf en kJ/mol: propano −103,85; CO₂ −393,5; H₂O(g) −241,8. M = 44 g/mol.",
    steps: [
      s(r`\text{C}_3\text{H}_8 + 5 \text{O}_2 \to 3 \text{CO}_2 + 4 \text{H}_2\text{O}`, "Ajustamos la combustión."),
      s(r`\Delta H = 3 \cdot (-393{,}5) + 4 \cdot (-241{,}8) - (-103{,}85) = -2043{,}85 \ \text{kJ/mol}`, "Productos menos reactivos; el O₂ vale cero."),
      s(r`n = \dfrac{2{,}5}{44} \approx 0{,}0568 \ \text{mol}`, "Pasamos los gramos a moles."),
      s(r`Q = n \Delta H \approx -0{,}0568 \cdot 2043{,}85 \approx -116 \ \text{kJ}`, "Es un calor, en kJ; no en kJ/mol."),
    ],
    answer: "ΔH = −2043,85 kJ/mol; se desprenden 116 kJ", answerTex: r`\Delta H = -2043{,}85 \ \text{kJ/mol} ; \quad |Q| \approx 116 \ \text{kJ}`,
  },
  {
    title: "Entropía al fabricar amoniaco", level: "basico", lesson: 4, kind: "Entropía",
    statement: "Para N₂(g) + 3 H₂(g) → 2 NH₃(g), predice el signo de ΔS° y calcúlalo. S° en J/(mol·K): N₂ 191,6; H₂ 130,7; NH₃ 192,5.",
    steps: [
      s(r`\Delta n_{gas} = 2 - 4 = -2`, "Hay menos moles de gas: esperamos ΔS negativa."),
      s(r`\Delta S^\circ = 2 \cdot 192{,}5 - 191{,}6 - 3 \cdot 130{,}7`, "Cada entropía por su coeficiente."),
      s(r`\Delta S^\circ = 385{,}0 - 583{,}7 = -198{,}7 \ \text{J/K}`, "El signo coincide con lo previsto."),
    ],
    answer: "−198,7 J/K", answerTex: r`-198{,}7 \ \text{J/K}`,
  },
  {
    title: "Hasta qué temperatura se forma SO₃", level: "medio", lesson: 5, kind: "Gibbs y temperatura",
    statement: tabla("Para 2 SO₂(g) + O₂(g) → 2 SO₃(g), con los datos de la tabla,", ["ΔHf (kJ/mol)", "S° (J/mol·K)"], [["SO₂(g)", "−296,8", "248,2"], ["O₂(g)", "0", "205,1"], ["SO₃(g)", "−395,7", "256,8"]], "di en qué intervalo de temperatura es espontánea en condiciones estándar."),
    steps: [
      s(r`\Delta H^\circ = 2 \cdot (-395{,}7) - 2 \cdot (-296{,}8) = -197{,}8 \ \text{kJ}`, "El O₂ es un elemento y no aporta."),
      s(r`\Delta S^\circ = 2 \cdot 256{,}8 - 2 \cdot 248{,}2 - 205{,}1 = -187{,}9 \ \text{J/K}`, "Aquí el O₂ sí cuenta."),
      f(s(r`T = \dfrac{\Delta H^\circ}{\Delta S^\circ} = \dfrac{-197\,800}{-187{,}9} \approx 1053 \ \text{K}`, "Temperatura a la que ΔG° es cero.")),
      s(r`T < 1053 \ \text{K} \Rightarrow \Delta G^\circ < 0`, "Las dos son negativas: es espontánea a temperatura baja."),
    ],
    answer: "Espontánea por debajo de 1053 K",
  },
  {
    title: "Calcinar caliza", level: "medio", lesson: 5, kind: "Gibbs y temperatura",
    statement: tabla("Para CaCO₃(s) → CaO(s) + CO₂(g),", ["ΔHf (kJ/mol)", "S° (J/mol·K)"], [["CaCO₃(s)", "−1206,9", "92,9"], ["CaO(s)", "−635,1", "39,8"], ["CO₂(g)", "−393,5", "213,6"]], "a) calcula ΔG° a 298 K; b) di a partir de qué temperatura es espontánea."),
    steps: [
      s(r`\Delta H^\circ = -635{,}1 - 393{,}5 + 1206{,}9 = 178{,}3 \ \text{kJ}`, "Endotérmica.", "a) A 298 K"),
      s(r`\Delta S^\circ = 39{,}8 + 213{,}6 - 92{,}9 = 160{,}5 \ \text{J/K}`, "Aparece un gas: positiva."),
      s(r`\Delta G^\circ = 178{,}3 - 298 \cdot 0{,}1605 \approx 130{,}5 \ \text{kJ}`, "Con ΔS en kJ/K. No es espontánea."),
      f(s(r`T = \dfrac{178\,300}{160{,}5} \approx 1111 \ \text{K}`, "Por encima de esta temperatura sí lo es.", "b) Cambio")),
    ],
    answer: "ΔG° = 130,5 kJ; espontánea por encima de 1111 K", answerTex: r`\Delta G^\circ \approx 130{,}5 \ \text{kJ} ; \quad T > 1111 \ \text{K}`,
  },
  {
    title: "Descomponer el bicarbonato", level: "reto", lesson: 6, kind: "Problema completo", source: "Examen final",
    statement: tabla("Para 2 NaHCO₃(s) → Na₂CO₃(s) + CO₂(g) + H₂O(g),", ["ΔHf (kJ/mol)", "S° (J/mol·K)"], [["NaHCO₃(s)", "−947,7", "102,1"], ["Na₂CO₃(s)", "−1131,0", "136,0"], ["CO₂(g)", "−393,5", "213,6"], ["H₂O(g)", "−241,8", "188,7"]], "a) calcula el calor de reacción estándar y el intervalo de temperatura en que es espontánea; b) calcula Kp y Kc a 25 °C."),
    steps: [
      s(r`\Delta H^\circ = -1131{,}0 - 393{,}5 - 241{,}8 - 2 \cdot (-947{,}7) = 129{,}1 \ \text{kJ}`, "Productos menos reactivos.", "a) Calor e intervalo"),
      s(r`\Delta S^\circ = 136{,}0 + 213{,}6 + 188{,}7 - 2 \cdot 102{,}1 = 334{,}1 \ \text{J/K}`, "Aparecen dos moles de gas."),
      f(s(r`T = \dfrac{129\,100}{334{,}1} \approx 386{,}4 \ \text{K}`, "Espontánea por encima de esta temperatura.")),
      s(r`\Delta G^\circ = 129{,}1 - 298 \cdot 0{,}3341 \approx 29{,}54 \ \text{kJ}`, "A 25 °C todavía no es espontánea.", "b) Constantes"),
      s(r`K_p = e^{-\Delta G^\circ / RT} = e^{-29\,540 / (8{,}314 \cdot 298)} \approx 6{,}6 \cdot 10^{-6}`, "Con ΔG° en julios."),
      s(r`K_c = \dfrac{K_p}{(RT)^2} = \dfrac{6{,}6 \cdot 10^{-6}}{(0{,}082 \cdot 298)^2} \approx 1{,}1 \cdot 10^{-8}`, "Dos moles de gas en los productos."),
    ],
    answer: "ΔH° = 129,1 kJ; T > 386,4 K; Kp ≈ 6,6·10⁻⁶; Kc ≈ 1,1·10⁻⁸", answerTex: r`T > 386{,}4 \ \text{K} ; \quad K_p \approx 6{,}6 \cdot 10^{-6} ; \quad K_c \approx 1{,}1 \cdot 10^{-8}`,
  },
  {
    title: "Reducir el óxido de estaño", level: "reto", lesson: 6, kind: "Problema completo", source: "Examen final",
    statement: tabla("SnO₂(s) + 2 CO(g) → 2 CO₂(g) + Sn(s) tiene ΔH° = 14,74 kJ a 25 °C. ΔHf de CO₂: −393,51 kJ/mol.", ["ΔHf (kJ/mol)", "S° (J/mol·K)"], [["SnO₂(s)", "¿?", "52,3"], ["CO(g)", "−110,53", "197,67"], ["CO₂(g)", "−393,51", "213,74"], ["Sn(s)", "0", "51,55"]], "a) Halla la ΔHf del SnO₂; b) ΔS°; c) ¿es espontánea en condiciones estándar?; d) ¿a qué temperatura cambia?; e) K a 25 °C y a 100 °C."),
    steps: [
      s(r`14{,}74 = 2 \cdot (-393{,}51) - \Delta H_f - 2 \cdot (-110{,}53)`, "La incógnita es la formación del SnO₂.", "a) Formación"),
      s(r`\Delta H_f = -787{,}02 + 221{,}06 - 14{,}74 = -580{,}7 \ \text{kJ/mol}`, "Despejamos."),
      s(r`\Delta S^\circ = 2 \cdot 213{,}74 + 51{,}55 - 52{,}3 - 2 \cdot 197{,}67 = 31{,}39 \ \text{J/K}`, "Productos menos reactivos.", "b) Entropía"),
      s(r`\Delta G^\circ = 14{,}74 - 298 \cdot 0{,}03139 \approx 5{,}39 \ \text{kJ} > 0`, "No es espontánea en condiciones estándar.", "c) A 25 °C"),
      f(s(r`T = \dfrac{14\,740}{31{,}39} \approx 469{,}6 \ \text{K}`, "Por encima es espontánea.", "d) Cambio")),
      s(r`K_1 = e^{-5386 / (8{,}314 \cdot 298)} \approx 0{,}114`, "Constante a 298 K.", "e) Constantes"),
      s(r`\ln \dfrac{K_2}{K_1} = -\dfrac{14\,740}{8{,}314} \left( \dfrac{1}{373} - \dfrac{1}{298} \right) \approx 1{,}196`, "Van 't Hoff para llegar a 373 K."),
      s(r`K_2 = 0{,}114 \cdot e^{1{,}196} \approx 0{,}376`, "Endotérmica: al calentar, K crece."),
    ],
    answer: "−580,7 kJ/mol; 31,39 J/K; no; 469,6 K; K = 0,114 y 0,376", answerTex: r`\Delta H_f = -580{,}7 ; \quad T \approx 469{,}6 \ \text{K} ; \quad K \approx 0{,}114 \ \text{y} \ 0{,}376`,
  },
];

const DIBUJOS: Record<string, ExerciseFigure> = {
  "Un mol de agua que hierve": EvaporarFigure,
  "Ácido oxálico en la bomba": OxalicoFigure,
  "El hierro que sale del horno": HierroFigure,
  "La cucharadita de azúcar": SacarosaFigure,
  "La entalpía del monóxido de carbono": CoFigure,
  "Hasta qué temperatura se forma SO₃": lineaG(-197.8, -187.9, "ΔG frente a T para formar trióxido de azufre"),
  "Calcinar caliza": lineaG(178.3, 160.5, "ΔG frente a T al calcinar caliza"),
  "Descomponer el bicarbonato": lineaG(129.1, 334.1, "ΔG frente a T al descomponer bicarbonato"),
  "Reducir el óxido de estaño": lineaG(14.74, 31.39, "ΔG frente a T al reducir óxido de estaño"),
};
export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function TermoEjercicios() {
  return <ExerciseNotebook id="qca5-ejercicios" title="Termoquímica" level="Química; Tema 5" exercises={EXERCISES} figures={FIGURES} />;
}
