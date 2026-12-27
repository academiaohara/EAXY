"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { EXERCISES_EXAMEN, FIGURES_EXAMEN } from "./EnergiaExamen";
import { CajaFig, PenduloFig, RizoAlturaFig, SubidaFig } from "./EnergiaFiguras";

/**
 * University; Mecánica y Termodinámica; Tema 3 Trabajo y energía: ejercicios resueltos en pizarra, con enunciado
 * y datos propios, ordenados por tipo (`kind`). Cada paso escribe primero la expresión general y después con los datos.
 * Detrás van las cuestiones de examen (`EnergiaExamen.tsx`).
 */

const r = String.raw;

const TRABAJO = "Trabajo y potencia";
const CONSERVACION = "Energía potencial y conservación";
const ROZAMIENTO = "Energía con rozamiento";
const MUELLES = "Muelles";
const PISTAS = "Pistas circulares";

const PROPIOS: ExerciseSpec[] = [
  // ── Trabajo y potencia ──────────────────────────────────────────────────
  {
    title: "El trabajo de cada fuerza",
    level: "basico",
    lesson: 1,
    kind: TRABAJO,
    statement: r`Se tira de una caja de $10$ kg con $60$ N mediante una cuerda que forma $30°$ con la horizontal. La caja, que parte del reposo, recorre $5$ m por un suelo con $\mu_d = 0{,}2$. Halla el trabajo de cada fuerza y la velocidad final.`,
    steps: [
      { tex: r`W_F = F\,d\cos\theta = 60 \cdot 5 \cdot \cos 30° \approx 259{,}8\ \mathrm{J}`, say: "La cuerda forma 30° con el desplazamiento.", part: "a) Trabajos", fig: { from: 0 } },
      { tex: r`W_P = 0,\quad W_N = 0`, say: "El peso y la normal son verticales; el desplazamiento, horizontal." },
      { tex: r`N = 98 - 60\operatorname{sen} 30° = 68\ \mathrm{N}`, say: "La cuerda levanta una parte de la caja." },
      { tex: r`W_r = -\mu_d N\,d = -0{,}2 \cdot 68 \cdot 5 = -68\ \mathrm{J}`, say: "El rozamiento se opone al movimiento." },
      { tex: r`\sum W = \tfrac12 mv^2 \Rightarrow 191{,}8 = 5v^2 \Rightarrow v \approx 6{,}19\ \mathrm{m/s}`, say: "El trabajo total es la energía cinética que gana.", part: "b) Velocidad" },
    ],
    answer: "259,8 J; –68 J; 0 y 0; 6,19 m/s",
    answerTex: r`W_F \approx 259{,}8\ \mathrm{J};\ W_r = -68\ \mathrm{J};\ v \approx 6{,}19\ \mathrm{m/s}`,
  },
  {
    title: "Una grúa que sube una carga",
    level: "basico",
    lesson: 2,
    kind: TRABAJO,
    statement: r`Una grúa sube $500$ kg a velocidad constante hasta $12$ m de altura en $20$ s. Halla el trabajo que hace el cable, la potencia útil y la que consume el motor si su rendimiento es del $80$ %.`,
    steps: [
      { tex: r`F = mg = 500 \cdot 9{,}8 = 4900\ \mathrm{N}`, say: "A velocidad constante, el cable compensa el peso." },
      { tex: r`W = F\,h = 4900 \cdot 12 = 58\,800\ \mathrm{J}`, say: "La fuerza y el desplazamiento van los dos hacia arriba." },
      { tex: r`P_{\text{útil}} = \frac{W}{t} = \frac{58\,800}{20} = 2940\ \mathrm{W}`, say: "Trabajo entre tiempo." },
      { tex: r`P = \frac{2940}{0{,}8} = 3675\ \mathrm{W}`, say: "El motor consume más de lo que entrega." },
    ],
    answer: "58 800 J; 2940 W; 3675 W",
    answerTex: r`W = 58\,800\ \mathrm{J};\ P_{\text{útil}} = 2940\ \mathrm{W};\ P = 3675\ \mathrm{W}`,
  },
  {
    title: "Un coche en llano y en cuesta",
    level: "medio",
    lesson: 2,
    kind: TRABAJO,
    statement: r`Un coche de $1200$ kg va a $90$ km/h. A esa velocidad, las fuerzas que lo frenan suman $600$ N. ¿Qué potencia entrega el motor en llano? ¿Y al subir a la misma velocidad una cuesta con $\operatorname{sen}\alpha = 0{,}05$?`,
    steps: [
      { tex: r`v = \frac{90}{3{,}6} = 25\ \mathrm{m/s}`, say: "Pasamos la velocidad al SI." },
      { tex: r`P = F\,v = 600 \cdot 25 = 15\,000\ \mathrm{W}`, say: "En llano, el motor solo compensa las fuerzas que frenan.", part: "a) En llano" },
      { tex: r`F = 600 + mg\operatorname{sen}\alpha = 600 + 588 = 1188\ \mathrm{N}`, say: "En la cuesta, también compensa la componente del peso.", part: "b) En cuesta" },
      { tex: r`P = 1188 \cdot 25 = 29\,700\ \mathrm{W}`, say: "Casi el doble que en llano." },
    ],
    answer: "15 kW; 29,7 kW",
    answerTex: r`\text{a) }P = 15\ \mathrm{kW};\ \text{b) }P = 29{,}7\ \mathrm{kW}`,
  },
  // ── Energía potencial y conservación ────────────────────────────────────
  {
    title: "Una fuerza y dos caminos",
    level: "medio",
    lesson: 3,
    kind: CONSERVACION,
    statement: r`Sobre una partícula actúa $\vec{F} = 2xy\,\vec{i} + x^2\,\vec{j}$ (SI). Halla su trabajo de $(0;\ 0)$ a $(2;\ 3)$ por el eje $x$ y después en vertical, y por la recta que une los puntos. ¿Es conservativa? Halla su energía potencial.`,
    steps: [
      { tex: r`W_1 = \int_0^2 0\,dx + \int_0^3 2^2\,dy = 12\ \mathrm{J}`, say: "En el eje x, y = 0. En el tramo vertical, x = 2.", part: "a) Trabajo" },
      { tex: r`y = \tfrac32 x,\quad dy = \tfrac32\,dx`, say: "En la recta, escribimos todo con x." },
      { tex: r`W_2 = \int_0^2 \left(3x^2 + \tfrac32 x^2\right)dx = \tfrac92 \cdot \tfrac83 = 12\ \mathrm{J}`, say: "Sale el mismo trabajo." },
      { tex: r`\frac{d}{dy}(2xy) = 2x = \frac{d}{dx}(x^2)`, say: "Dos caminos iguales no lo demuestran. Las derivadas cruzadas, sí.", part: "b) Energía potencial" },
      { tex: r`E_p = -\int 2xy\,dx = -x^2y + g(y)`, say: "Integramos la primera componente. Falta una función de y." },
      { tex: r`W = E_{pA} - E_{pB} = 0 - (-12) = 12\ \mathrm{J}`, say: "Con la energía potencial sale directamente." },
    ],
    answer: "12 J por los dos; sí; Ep = –x²y",
    answerTex: r`W_1 = W_2 = 12\ \mathrm{J};\ E_p = -x^2y`,
  },
  {
    title: "Equilibrio a partir de la energía potencial",
    level: "medio",
    lesson: 3,
    kind: CONSERVACION,
    statement: r`La energía potencial de una partícula de $2$ kg es $E_p = x^3 - 12x$ (SI). Halla la fuerza y los puntos de equilibrio, y di de qué tipo son. Si se suelta en $x = 0$, ¿con qué velocidad pasa por $x = 2$ m?`,
    steps: [
      { tex: r`F = -\frac{dE_p}{dx} = -3x^2 + 12`, say: "La fuerza es la derivada con el signo cambiado.", part: "a) Equilibrio" },
      { tex: r`-3x^2 + 12 = 0 \Rightarrow x = \pm 2\ \mathrm{m}`, say: "Hay equilibrio donde la fuerza es nula." },
      { tex: r`\frac{d^2E_p}{dx^2} = 6x`, say: "En x = 2 es positiva: mínimo, estable. En x = –2 es negativa: máximo, inestable." },
      { tex: r`E_p(0) = 0,\quad E_p(2) = 8 - 24 = -16\ \mathrm{J}`, say: "Solo actúa esa fuerza: la energía mecánica se conserva.", part: "b) Velocidad" },
      { tex: r`0 = \tfrac12 \cdot 2v^2 - 16 \Rightarrow v = 4\ \mathrm{m/s}`, say: "Lo que baja la potencial es lo que sube la cinética." },
    ],
    answer: "F = –3x² + 12; x = 2 estable y x = –2 inestable; 4 m/s",
    answerTex: r`F = -3x^2 + 12;\ x = \pm 2\ \mathrm{m};\ v = 4\ \mathrm{m/s}`,
  },
  {
    title: "Un péndulo desde 60°",
    level: "basico",
    lesson: 5,
    kind: CONSERVACION,
    statement: r`Una bola de $0{,}5$ kg cuelga de una cuerda de $1$ m. Se aparta hasta que la cuerda forma $60°$ con la vertical y se suelta. Halla la velocidad en el punto más bajo y la tensión en ese punto.`,
    steps: [
      { tex: r`h = L - L\cos 60° = 0{,}5\ \mathrm{m}`, say: "Altura de la bola respecto al punto más bajo.", fig: { from: 0 } },
      { tex: r`mgh = \tfrac12 mv^2 \Rightarrow v = \sqrt{2 \cdot 9{,}8 \cdot 0{,}5} \approx 3{,}13\ \mathrm{m/s}`, say: "La tensión no trabaja: la energía mecánica se conserva.", part: "a) Velocidad" },
      { tex: r`T - mg = m\frac{v^2}{L}`, say: "La energía no da la tensión. Usamos la segunda ley hacia el centro.", part: "b) Tensión" },
      { tex: r`T = 0{,}5\,(9{,}8 + 9{,}8) = 9{,}8\ \mathrm{N}`, say: "Con v² = 9,8 y L = 1, los dos sumandos son iguales." },
    ],
    answer: "3,13 m/s; 9,8 N",
    answerTex: r`v \approx 3{,}13\ \mathrm{m/s};\ T = 9{,}8\ \mathrm{N}`,
  },
  // ── Energía con rozamiento ──────────────────────────────────────────────
  {
    title: "La distancia de frenado",
    level: "basico",
    lesson: 4,
    kind: ROZAMIENTO,
    statement: r`Un coche va a $90$ km/h y frena con las ruedas bloqueadas en un suelo horizontal con $\mu_d = 0{,}7$. ¿Qué distancia recorre hasta pararse? ¿Y si fuera a $45$ km/h?`,
    steps: [
      { tex: r`-\mu_d mg\,d = 0 - \tfrac12 mv^2`, say: "El trabajo del rozamiento le quita toda la energía cinética." },
      { tex: r`d = \frac{v^2}{2\mu_d g} = \frac{25^2}{2 \cdot 0{,}7 \cdot 9{,}8} \approx 45{,}6\ \mathrm{m}`, say: "90 km/h son 25 m/s.", part: "a) 90 km/h" },
      { tex: r`d = \frac{12{,}5^2}{13{,}72} \approx 11{,}4\ \mathrm{m}`, say: "A la mitad de velocidad, la cuarta parte de distancia.", part: "b) 45 km/h" },
    ],
    answer: "45,6 m; 11,4 m",
    answerTex: r`\text{a) }d \approx 45{,}6\ \mathrm{m};\ \text{b) }d \approx 11{,}4\ \mathrm{m}`,
  },
  {
    title: "Sube, se para y vuelve",
    level: "medio",
    lesson: 6,
    kind: ROZAMIENTO,
    statement: r`Se lanza un bloque hacia arriba por un plano de $30°$ a $6$ m/s. El coeficiente dinámico es $0{,}2$ y el bloque vuelve a bajar. Halla la distancia que sube y la velocidad con la que regresa al punto de partida.`,
    steps: [
      { tex: r`N = mg\cos 30° \Rightarrow F_r = 0{,}2\,mg\cos 30° \approx 1{,}697m`, say: "La masa no se conoce: la dejamos indicada.", fig: { from: 0 } },
      { tex: r`mgd\operatorname{sen} 30° - \tfrac12 m \cdot 6^2 = -1{,}697md`, say: "Final menos inicial, igual al trabajo del rozamiento.", part: "a) Subida" },
      { tex: r`d = \frac{18}{4{,}9 + 1{,}697} \approx 2{,}73\ \mathrm{m}`, say: "Quitamos la masa y despejamos." },
      { tex: r`\tfrac12 v^2 = (4{,}9 - 1{,}697) \cdot 2{,}73 \Rightarrow v \approx 4{,}18\ \mathrm{m/s}`, say: "Al bajar, el peso ayuda y el rozamiento sigue frenando.", part: "b) Regreso" },
    ],
    answer: "2,73 m; 4,18 m/s",
    answerTex: r`d \approx 2{,}73\ \mathrm{m};\ v \approx 4{,}18\ \mathrm{m/s}`,
  },
  // ── Muelles ─────────────────────────────────────────────────────────────
  {
    title: "Un bloque que llega a un muelle",
    level: "basico",
    lesson: 5,
    kind: MUELLES,
    statement: r`Un bloque de $2$ kg desliza a $3$ m/s por un suelo liso y choca con un muelle de $k = 800$ N/m. Halla la compresión máxima y la velocidad cuando el muelle está comprimido la mitad.`,
    steps: [
      { tex: r`\tfrac12 mv^2 = \tfrac12 kx^2`, say: "En la compresión máxima el bloque se para: toda la energía es elástica.", part: "a) Compresión" },
      { tex: r`x = v\sqrt{\frac{m}{k}} = 3\sqrt{\frac{2}{800}} = 0{,}15\ \mathrm{m}`, say: "Despejamos." },
      { tex: r`9 = \tfrac12 \cdot 2v^2 + \tfrac12 \cdot 800 \cdot 0{,}075^2`, say: "La energía total sigue siendo 9 J, repartida entre las dos.", part: "b) A mitad de compresión" },
      { tex: r`v = \sqrt{9 - 2{,}25} \approx 2{,}6\ \mathrm{m/s}`, say: "Con la mitad de compresión, el muelle solo tiene la cuarta parte." },
    ],
    answer: "15 cm; 2,6 m/s",
    answerTex: r`x = 0{,}15\ \mathrm{m};\ v \approx 2{,}6\ \mathrm{m/s}`,
  },
  // ── Pistas circulares ───────────────────────────────────────────────────
  {
    title: "La normal en lo alto de un rizo",
    level: "basico",
    lesson: 7,
    kind: PISTAS,
    statement: r`Una bola de $0{,}2$ kg se suelta desde $1{,}5$ m de altura en una pista lisa que acaba en un rizo de $0{,}5$ m de radio. ¿Qué fuerza hace la pista sobre ella en el punto más alto?`,
    steps: [
      { tex: r`mgh = mg \cdot 2R + \tfrac12 mv^2`, say: "Energía entre la salida y el punto más alto, que está a 2R.", fig: { from: 0 } },
      { tex: r`v^2 = 2g\,(h - 2R) = 19{,}6 \cdot 0{,}5 = 9{,}8\ \mathrm{m^2/s^2}`, say: "Nos quedamos con v²: es lo que entra en la segunda ley." },
      { tex: r`N + mg = m\frac{v^2}{R}`, say: "Arriba, el peso y la normal apuntan al centro." },
      { tex: r`N = 0{,}2\left(\frac{9{,}8}{0{,}5} - 9{,}8\right) = 1{,}96\ \mathrm{N}`, say: "Es positiva: la bola sigue en contacto." },
    ],
    answer: "1,96 N",
    answerTex: r`N = 1{,}96\ \mathrm{N}`,
  },
];

export const EXERCISES: ExerciseSpec[] = [...PROPIOS, ...EXERCISES_EXAMEN];

const FIGURES_PROPIOS: Record<number, ExerciseFigure> = { 0: CajaFig, 5: PenduloFig, 7: SubidaFig, 9: RizoAlturaFig };
const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((_, k) => FIGURES_PROPIOS[k] ?? FIGURES_EXAMEN[k - PROPIOS.length] ?? null);

export default function EnergiaEjercicios() {
  return <ExerciseNotebook id="myt3-ejercicios" title="Trabajo y energía" level="Mecánica y Termodinámica; Tema 3" exercises={EXERCISES} figures={FIGURES} />;
}
