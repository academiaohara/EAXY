"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { EXERCISES_EXAMEN, FIGURES_EXAMEN } from "./CalorExamen";
import { AnilloFig, CapilarFig, CurvaVaporFig, DepositoFig, EquivalenteFig, HieloTodoFig, LeerGraficaFig, MetalCalorimetroFig, PlacaFig, TresCuerposFig, VaporHieloFig } from "./CalorFiguras";

/**
 * University; Mecánica y Termodinámica; Tema 5 Termometría y calorimetría: ejercicios resueltos en pizarra, con enunciado
 * y datos propios, ordenados por tipo (`kind`). Cada paso escribe primero la expresión general y después con los datos.
 * Detrás van las cuestiones de examen (`CalorExamen.tsx`).
 */

const r = String.raw;

const ESCALAS = "Escalas de temperatura";
const DILATACION = "Dilatación";
const CALOR = "Calor y potencia";
const MEZCLAS = "Mezclas y calorímetro";
const FASES = "Cambios de fase";
const HIELO = "Mezclas con hielo";
const VAPOR = "Mezclas con vapor";

const PROPIOS: ExerciseSpec[] = [
  // ── Escalas de temperatura ──────────────────────────────────────────────
  {
    title: "De Fahrenheit a Celsius y kelvin",
    level: "basico",
    lesson: 1,
    kind: ESCALAS,
    statement: r`a) Expresa $98{,}6$ °F en grados Celsius y en kelvin. b) ¿A qué temperatura marcan lo mismo las escalas Celsius y Fahrenheit?`,
    steps: [
      { tex: r`\frac{t_C}{5} = \frac{t_F - 32}{9}`, say: "Relación entre las dos escalas.", part: "a) Conversión" },
      { tex: r`t_C = \frac{5}{9}\,(98{,}6 - 32) = 37\ °\mathrm{C}`, say: "Sustituimos y despejamos." },
      { tex: r`T = 37 + 273 = 310\ \mathrm{K}`, say: "A kelvin se pasa sumando 273." },
      { tex: r`\frac{t}{5} = \frac{t - 32}{9}`, say: "Llamamos t a la lectura común.", part: "b) Lectura común" },
      { tex: r`9t = 5t - 160 \Rightarrow t = -40`, say: "Quitamos denominadores y despejamos." },
    ],
    answer: "37 °C y 310 K; −40",
    answerTex: r`37\ °\mathrm{C} = 310\ \mathrm{K};\ t = -40`,
  },
  {
    title: "Un termómetro mal graduado",
    level: "medio",
    lesson: 1,
    kind: ESCALAS,
    statement: r`Un termómetro marca $2$ °C en hielo fundente y $97$ °C en agua hirviendo a $1$ atm. a) ¿Qué temperatura hay cuando marca $21$ °C? b) ¿En qué punto marca bien?`,
    steps: [
      { tex: r`\frac{x - 2}{97 - 2} = \frac{t - 0}{100 - 0}`, say: "La fracción recorrida entre los puntos fijos es la misma en las dos escalas.", part: "a) Temperatura real" },
      { tex: r`t = \frac{100}{95}\,(21 - 2) = 20\ °\mathrm{C}`, say: "Despejamos t y ponemos la lectura." },
      { tex: r`x = \frac{100}{95}\,(x - 2)`, say: "Marca bien cuando la lectura es la temperatura real.", part: "b) Lectura correcta" },
      { tex: r`95x = 100x - 200 \Rightarrow x = 40\ °\mathrm{C}`, say: "Despejamos." },
    ],
    answer: "20 °C; a 40 °C",
    answerTex: r`t = 20\ °\mathrm{C};\ x = 40\ °\mathrm{C}`,
  },
  // ── Dilatación ──────────────────────────────────────────────────────────
  {
    title: "Montar un anillo en caliente",
    level: "basico",
    lesson: 2,
    kind: DILATACION,
    statement: r`Un anillo de acero tiene $59{,}94$ mm de diámetro interior a $20$ °C. ¿A qué temperatura entra en un eje de $60{,}00$ mm? $\alpha = 1{,}2\cdot 10^{-5}$ °C⁻¹.`,
    steps: [
      { tex: r`d_0\,(1 + \alpha\,\Delta T) = D`, say: "El hueco del anillo crece como si fuera acero. Entra cuando su diámetro iguala al del eje.", fig: { from: 0 } },
      { tex: r`\Delta T = \frac{D - d_0}{\alpha\,d_0}`, say: "Despejamos el salto de temperatura." },
      { tex: r`\Delta T = \frac{0{,}06}{1{,}2\cdot 10^{-5}\cdot 59{,}94} \approx 83{,}4\ °\mathrm{C}`, say: "Arriba y abajo en milímetros." },
      { tex: r`T = 20 + 83{,}4 \approx 103{,}4\ °\mathrm{C}`, say: "Se suma a la inicial." },
    ],
    answer: "103,4 °C",
    answerTex: r`T \approx 103{,}4\ °\mathrm{C}`,
  },
  {
    title: "Placa con un agujero",
    level: "medio",
    lesson: 2,
    kind: DILATACION,
    statement: r`Una placa de aluminio de $50 \times 40$ cm tiene un agujero circular de $5$ cm de radio. Se calienta $100$ °C. Halla: a) cuánto aumenta el área del rectángulo exterior; b) el nuevo radio del agujero. $\alpha = 2{,}4\cdot 10^{-5}$ °C⁻¹.`,
    steps: [
      { tex: r`\beta = 2\alpha = 4{,}8\cdot 10^{-5}\ °\mathrm{C}^{-1}`, say: "En superficies se usa el doble del coeficiente lineal.", part: "a) Área exterior", fig: { from: 0 } },
      { tex: r`\Delta S = \beta\,S_0\,\Delta T`, say: "Lo que crece el rectángulo." },
      { tex: r`\Delta S = 4{,}8\cdot 10^{-5}\cdot 2000\cdot 100 = 9{,}6\ \mathrm{cm^2}`, say: "S₀ = 50 · 40 = 2000 cm²." },
      { tex: r`r = 5\,(1 + 2{,}4\cdot 10^{-5}\cdot 100) = 5{,}012\ \mathrm{cm}`, say: "El radio es una longitud y crece con α.", part: "b) Radio del agujero" },
    ],
    answer: "9,6 cm²; 5,012 cm",
    answerTex: r`\Delta S = 9{,}6\ \mathrm{cm^2};\ r = 5{,}012\ \mathrm{cm}`,
  },
  {
    title: "Depósito que rebosa",
    level: "medio",
    lesson: 3,
    kind: DILATACION,
    statement: r`Un depósito de acero de $50$ L se llena hasta el borde con gasolina a $10$ °C. ¿Cuánta se derrama si todo se calienta hasta $35$ °C? Gasolina: $\gamma = 9{,}5\cdot 10^{-4}$ °C⁻¹; acero: $\alpha = 1{,}2\cdot 10^{-5}$ °C⁻¹.`,
    steps: [
      { tex: r`\gamma_r = 3\alpha = 3{,}6\cdot 10^{-5}\ °\mathrm{C}^{-1}`, say: "Dilatación cúbica del depósito.", fig: { from: 0 } },
      { tex: r`\gamma_a = 9{,}5\cdot 10^{-4} - 3{,}6\cdot 10^{-5} = 9{,}14\cdot 10^{-4}\ °\mathrm{C}^{-1}`, say: "La dilatación aparente es la diferencia." },
      { tex: r`\Delta V = \gamma_a\,V_0\,\Delta T`, say: "Lo que sobresale es lo que se derrama." },
      { tex: r`\Delta V = 9{,}14\cdot 10^{-4}\cdot 50\cdot 25 \approx 1{,}14\ \mathrm{L}`, say: "Con ΔT = 25 °C." },
    ],
    answer: "1,14 L",
    answerTex: r`\Delta V \approx 1{,}14\ \mathrm{L}`,
  },
  {
    title: "Sensibilidad de un termómetro",
    level: "medio",
    lesson: 3,
    kind: DILATACION,
    statement: r`El depósito de un termómetro contiene $200$ mm³ de mercurio ($\gamma = 1{,}82\cdot 10^{-4}$ °C⁻¹). El vidrio tiene $\alpha = 9\cdot 10^{-6}$ °C⁻¹ y el tubo, $0{,}05$ mm de radio. ¿Cuánto sube la columna por cada grado?`,
    steps: [
      { tex: r`\gamma_a = 1{,}82\cdot 10^{-4} - 3\cdot 9\cdot 10^{-6} = 1{,}55\cdot 10^{-4}\ °\mathrm{C}^{-1}`, say: "Restamos lo que se dilata el vidrio.", fig: { from: 0 } },
      { tex: r`\Delta V = \gamma_a\,V = 0{,}031\ \mathrm{mm^3}\ \text{por grado}`, say: "Volumen que entra en el tubo cada grado." },
      { tex: r`A = \pi r^2 = \pi\cdot 0{,}05^2 \approx 7{,}85\cdot 10^{-3}\ \mathrm{mm^2}`, say: "Sección del tubo." },
      { tex: r`S = \frac{\Delta V}{A} = \frac{0{,}031}{7{,}85\cdot 10^{-3}} \approx 3{,}9\ \mathrm{mm/}°\mathrm{C}`, say: "El volumen es la sección por la altura." },
    ],
    answer: "3,9 mm por grado",
    answerTex: r`S \approx 3{,}9\ \mathrm{mm/}°\mathrm{C}`,
  },
  // ── Calor y potencia ────────────────────────────────────────────────────
  {
    title: "Frenos calientes",
    level: "medio",
    lesson: 4,
    kind: CALOR,
    statement: r`Un coche de $1200$ kg frena desde $25$ m/s hasta pararse. Toda la energía la absorben sus cuatro discos de hierro, de $6$ kg cada uno ($c = 470$ J/(kg °C)). ¿Cuánto sube su temperatura?`,
    steps: [
      { tex: r`E = \tfrac12\,M\,v^2`, say: "La energía cinética se transforma en calor." },
      { tex: r`E = \tfrac12\cdot 1200\cdot 25^2 = 375\,000\ \mathrm{J}`, say: "Sustituimos." },
      { tex: r`C = 4\cdot 6\cdot 470 = 11\,280\ \mathrm{J/}°\mathrm{C}`, say: "Capacidad calorífica de los cuatro discos." },
      { tex: r`\Delta T = \frac{E}{C} \approx 33{,}2\ °\mathrm{C}`, say: "Despejamos de Q = C ΔT." },
    ],
    answer: "33,2 °C",
    answerTex: r`\Delta T \approx 33{,}2\ °\mathrm{C}`,
  },
  {
    title: "Un termo eléctrico",
    level: "basico",
    lesson: 4,
    kind: CALOR,
    statement: r`Un termo de $2$ kW con un rendimiento del $80$ % calienta $30$ L de agua de $15$ a $55$ °C. ¿Cuánto tarda? $c = 4186$ J/(kg °C).`,
    steps: [
      { tex: r`Q = m\,c\,\Delta T = 30\cdot 4186\cdot 40`, say: "Un litro de agua es un kilo." },
      { tex: r`Q \approx 5{,}02\cdot 10^6\ \mathrm{J}`, say: "Calor que tiene que recibir el agua." },
      { tex: r`P_{\text{útil}} = 0{,}8\cdot 2000 = 1600\ \mathrm{W}`, say: "Solo el 80 % llega al agua." },
      { tex: r`t = \frac{Q}{P_{\text{útil}}} \approx 3140\ \mathrm{s} \approx 52\ \mathrm{min}`, say: "Energía entre potencia." },
    ],
    answer: "52 min",
    answerTex: r`t \approx 3140\ \mathrm{s} \approx 52\ \mathrm{min}`,
  },
  // ── Mezclas y calorímetro ───────────────────────────────────────────────
  {
    title: "Dos metales en agua",
    level: "medio",
    lesson: 5,
    kind: MEZCLAS,
    statement: r`En un recipiente aislado con $2$ kg de agua a $20$ °C se introducen a la vez $0{,}5$ kg de hierro a $150$ °C y $1$ kg de aluminio a $80$ °C. Halla la temperatura final. Calores específicos, en J/(kg °C): agua, $4186$; hierro, $460$; aluminio, $900$.`,
    steps: [
      { tex: r`\sum m_i\,c_i\,(T - T_i) = 0`, say: "Los calores de los tres cuerpos suman cero.", fig: { from: 0 } },
      { tex: r`C_a = 8372,\quad C_{Fe} = 230,\quad C_{Al} = 900\ \mathrm{J/}°\mathrm{C}`, say: "Capacidad calorífica de cada uno: m c." },
      { tex: r`T = \frac{8372\cdot 20 + 230\cdot 150 + 900\cdot 80}{8372 + 230 + 900}`, say: "Media de las temperaturas según la capacidad de cada cuerpo." },
      { tex: r`T = \frac{273\,940}{9502} \approx 28{,}8\ °\mathrm{C}`, say: "Operamos." },
    ],
    answer: "28,8 °C",
    answerTex: r`T \approx 28{,}8\ °\mathrm{C}`,
  },
  {
    title: "Medir el calor específico de un metal",
    level: "medio",
    lesson: 6,
    kind: MEZCLAS,
    statement: r`Un calorímetro de equivalente en agua $25$ g contiene $200$ g de agua a $18$ °C. Se introducen $300$ g de un metal a $95$ °C y la temperatura final es $26$ °C. Halla el calor específico del metal.`,
    steps: [
      { tex: r`(m_a + A)\,c_a\,(T_e - T_0) + m\,c\,(T_e - T) = 0`, say: "El calorímetro cuenta como 25 g más de agua.", fig: { from: 0 } },
      { tex: r`225\cdot 1\cdot 8 = 1800\ \mathrm{cal}`, say: "Lo que ganan el agua y el calorímetro." },
      { tex: r`300\cdot c\cdot 69 = 1800`, say: "Lo que cede el metal al bajar de 95 a 26 °C." },
      { tex: r`c = \frac{1800}{20\,700} \approx 0{,}087\ \frac{\mathrm{cal}}{\mathrm{g}\cdot °\mathrm{C}} \approx 364\ \frac{\mathrm{J}}{\mathrm{kg}\cdot °\mathrm{C}}`, say: "Para pasar a J/(kg °C) se multiplica por 4186." },
    ],
    answer: "0,087 cal/(g °C), unos 364 J/(kg °C)",
    answerTex: r`c \approx 364\ \frac{\mathrm{J}}{\mathrm{kg}\cdot °\mathrm{C}}`,
  },
  {
    title: "Hallar el equivalente en agua",
    level: "medio",
    lesson: 6,
    kind: MEZCLAS,
    statement: r`Un calorímetro contiene $200$ g de agua a $15$ °C. Se añaden $150$ g de agua a $60$ °C y la mezcla queda a $33$ °C. Halla el equivalente en agua del calorímetro.`,
    steps: [
      { tex: r`(200 + A)(33 - 15) + 150\,(33 - 60) = 0`, say: "Todo es agua: su calor específico se simplifica.", fig: { from: 0 } },
      { tex: r`150\cdot 27 = 4050`, say: "Lo que cede el agua caliente, en calorías." },
      { tex: r`200 + A = \frac{4050}{18} = 225`, say: "Despejamos." },
      { tex: r`A = 25\ \mathrm{g}`, say: "El calorímetro se comporta como 25 g de agua." },
    ],
    answer: "25 g",
    answerTex: r`A = 25\ \mathrm{g}`,
  },
  // ── Cambios de fase ─────────────────────────────────────────────────────
  {
    title: "Del hielo al vapor",
    level: "medio",
    lesson: 7,
    kind: FASES,
    statement: r`Con una resistencia de $500$ W se calientan $200$ g de hielo a $-15$ °C hasta que se han convertido en vapor a $100$ °C. ¿Cuánto tarda, sin pérdidas? $c_h = 2093$ y $c_a = 4186$ J/(kg °C); $L_F = 3{,}34\cdot 10^5$ y $L_V = 2{,}25\cdot 10^6$ J/kg.`,
    steps: [
      { tex: r`Q_1 = m\,c_h\,\Delta T = 0{,}2\cdot 2093\cdot 15 = 6279\ \mathrm{J}`, say: "El hielo sube hasta 0 °C.", fig: { from: 0 } },
      { tex: r`Q_2 = m\,L_F = 66\,800\ \mathrm{J}`, say: "Se funde sin cambiar de temperatura." },
      { tex: r`Q_3 = 0{,}2\cdot 4186\cdot 100 = 83\,720\ \mathrm{J}`, say: "El agua sube de 0 a 100 °C." },
      { tex: r`Q_4 = m\,L_V = 450\,000\ \mathrm{J}`, say: "Hierve hasta desaparecer." },
      { tex: r`t = \frac{606\,799}{500} \approx 1214\ \mathrm{s} \approx 20{,}2\ \mathrm{min}`, say: "Se suman los cuatro calores y se divide entre la potencia." },
    ],
    answer: "20,2 min",
    answerTex: r`t \approx 1214\ \mathrm{s} \approx 20{,}2\ \mathrm{min}`,
  },
  {
    title: "Leer una curva de calentamiento",
    level: "medio",
    lesson: 7,
    kind: FASES,
    statement: r`Se calientan $0{,}5$ kg de un sólido con $200$ W, sin pérdidas. Pasa de $20$ a $80$ °C en $1{,}5$ min y después se queda a $80$ °C durante $5$ min, mientras se funde. Halla su calor específico y su calor latente de fusión.`,
    steps: [
      { tex: r`Q_1 = P\,t_1 = 200\cdot 90 = 18\,000\ \mathrm{J}`, say: "Energía del tramo inclinado, con el tiempo en segundos.", part: "a) Calor específico", fig: { from: 0 } },
      { tex: r`c = \frac{Q_1}{m\,\Delta T} = \frac{18\,000}{0{,}5\cdot 60} = 600\ \frac{\mathrm{J}}{\mathrm{kg}\cdot °\mathrm{C}}`, say: "Despejamos de Q = m c ΔT." },
      { tex: r`Q_2 = 200\cdot 300 = 60\,000\ \mathrm{J}`, say: "Energía del tramo horizontal.", part: "b) Calor latente" },
      { tex: r`L_F = \frac{Q_2}{m} = 1{,}2\cdot 10^5\ \mathrm{J/kg}`, say: "Despejamos de Q = m L." },
    ],
    answer: "600 J/(kg °C) y 1,2 · 10⁵ J/kg",
    answerTex: r`c = 600\ \frac{\mathrm{J}}{\mathrm{kg}\cdot °\mathrm{C}};\ L_F = 1{,}2\cdot 10^5\ \mathrm{J/kg}`,
  },
  // ── Mezclas con hielo ───────────────────────────────────────────────────
  {
    title: "¿Se funde todo el hielo?",
    level: "medio",
    lesson: 8,
    kind: HIELO,
    statement: r`En un recipiente aislado con $0{,}5$ kg de agua a $40$ °C se echan $0{,}2$ kg de hielo a $-10$ °C. Halla el estado final. $c_a = 1$ y $c_h = 0{,}5$ kcal/(kg °C); $L_F = 80$ kcal/kg.`,
    steps: [
      { tex: r`Q_{\text{cede}} = 0{,}5\cdot 1\cdot 40 = 20\ \mathrm{kcal}`, say: "Lo que daría el agua al bajar a 0 °C.", fig: { from: 0 } },
      { tex: r`Q_{\text{pide}} = 0{,}2\cdot 0{,}5\cdot 10 + 0{,}2\cdot 80 = 17\ \mathrm{kcal}`, say: "Calentar el hielo hasta 0 °C y fundirlo." },
      { tex: r`20 > 17 \Rightarrow \text{se funde todo}`, say: "Sobran 3 kcal." },
      { tex: r`T = \frac{3}{(0{,}5 + 0{,}2)\cdot 1} \approx 4{,}3\ °\mathrm{C}`, say: "Las que sobran calientan los 0,7 kg de agua." },
    ],
    answer: "Todo agua a 4,3 °C",
    answerTex: r`T \approx 4{,}3\ °\mathrm{C}`,
  },
  // ── Mezclas con vapor ───────────────────────────────────────────────────
  {
    title: "Vapor sobre hielo",
    level: "reto",
    lesson: 8,
    kind: VAPOR,
    statement: r`En un recipiente aislado con $300$ g de hielo a $0$ °C se inyectan $50$ g de vapor a $100$ °C. Halla la temperatura final. $L_F = 80$ y $L_V = 540$ kcal/kg.`,
    steps: [
      { tex: r`Q_{\text{pide}} = 0{,}3\cdot 80 = 24\ \mathrm{kcal}`, say: "Para fundir todo el hielo, que ya está a 0 °C.", fig: { from: 0 } },
      { tex: r`Q_{\text{cede}} = 0{,}05\cdot 540 + 0{,}05\cdot 1\cdot 100 = 32\ \mathrm{kcal}`, say: "El vapor condensa y después se enfría hasta 0 °C." },
      { tex: r`32 > 24 \Rightarrow \text{todo agua}`, say: "Sobran 8 kcal." },
      { tex: r`T = \frac{8}{0{,}35\cdot 1} \approx 22{,}9\ °\mathrm{C}`, say: "Calientan los 350 g de agua." },
    ],
    answer: "22,9 °C",
    answerTex: r`T \approx 22{,}9\ °\mathrm{C}`,
  },
];

export const EXERCISES: ExerciseSpec[] = [...PROPIOS, ...EXERCISES_EXAMEN];

const FIGURES_PROPIOS: Record<number, ExerciseFigure> = { 2: AnilloFig, 3: PlacaFig, 4: DepositoFig, 5: CapilarFig, 8: TresCuerposFig, 9: MetalCalorimetroFig, 10: EquivalenteFig, 11: CurvaVaporFig, 12: LeerGraficaFig, 13: HieloTodoFig, 14: VaporHieloFig };
const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((_, k) => FIGURES_PROPIOS[k] ?? FIGURES_EXAMEN[k - PROPIOS.length] ?? null);

export default function CalorEjercicios() {
  return <ExerciseNotebook id="myt5-ejercicios" title="Termometría y calorimetría" level="Mecánica y Termodinámica; Tema 5" exercises={EXERCISES} figures={FIGURES} />;
}
