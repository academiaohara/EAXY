"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { EXERCISES_EXAMEN, FIGURES_EXAMEN } from "./DinamicaExamen";
import { LamparaFig } from "./DinamicaFiguras";

/**
 * University; Mecánica y Termodinámica; Tema 2 Dinámica de la partícula: ejercicios resueltos en pizarra, con enunciado
 * y datos propios, ordenados por tipo (`kind`). Cada paso escribe primero la expresión general y después con los datos.
 * Detrás van las cuestiones de examen (`DinamicaExamen.tsx`).
 */

const r = String.raw;

const NEWTON = "Leyes de Newton y rozamiento";
const PLANO = "Plano inclinado";
const POLEAS = "Cuerdas y poleas";
const APILADOS = "Bloques apilados y cuñas";
const CIRCULAR = "Dinámica circular";
const MUELLES = "Muelles y momento angular";

const PROPIOS: ExerciseSpec[] = [
  // ── Leyes de Newton y rozamiento ────────────────────────────────────────
  {
    title: "Una báscula en un ascensor",
    level: "basico",
    lesson: 1,
    kind: NEWTON,
    statement: r`Una persona de $70$ kg está sobre una báscula en un ascensor. ¿Qué fuerza marca si el ascensor acelera hacia arriba con $1{,}2\ \mathrm{m/s^2}$? En otro momento marca $609$ N: ¿cuál es entonces la aceleración?`,
    steps: [
      { tex: r`N - mg = ma`, say: "Sobre la persona actúan la normal y el peso. Tomamos positivo hacia arriba.", part: "a) Hacia arriba" },
      { tex: r`N = 70\,(9{,}8 + 1{,}2) = 770\ \mathrm{N}`, say: "Despejamos la normal." },
      { tex: r`a = \frac{609 - 686}{70} = -1{,}1\ \mathrm{m/s^2}`, say: "Usamos la misma ecuación con la normal conocida.", part: "b) Aceleración" },
    ],
    answer: "770 N; 1,1 m/s² hacia abajo",
    answerTex: r`N = 770\ \mathrm{N};\ a = -1{,}1\ \mathrm{m/s^2}`,
  },
  {
    title: "Una lámpara con dos cables",
    level: "basico",
    lesson: 1,
    kind: NEWTON,
    statement: r`Una lámpara de $10$ kg cuelga de dos cables que forman $30°$ y $45°$ con la horizontal. Halla la tensión de cada cable.`,
    steps: [
      { tex: r`T_1\cos 30° = T_2\cos 45°`, say: "En horizontal, las dos tensiones se compensan.", fig: { from: 0 } },
      { tex: r`T_1\operatorname{sen} 30° + T_2\operatorname{sen} 45° = 98`, say: "En vertical, entre las dos sostienen el peso." },
      { tex: r`T_1\,(0{,}5 + 0{,}866) = 98 \Rightarrow T_1 \approx 71{,}7\ \mathrm{N}`, say: "Como sen 45° = cos 45°, el segundo sumando es igual a T₁ cos 30°." },
      { tex: r`T_2 = \frac{71{,}7 \cdot 0{,}866}{0{,}707} \approx 87{,}9\ \mathrm{N}`, say: "Volvemos a la primera ecuación." },
    ],
    answer: "71,7 N y 87,9 N",
    answerTex: r`T_1 \approx 71{,}7\ \mathrm{N};\ T_2 \approx 87{,}9\ \mathrm{N}`,
  },
  {
    title: "Tirar de una caja con una cuerda inclinada",
    level: "medio",
    lesson: 3,
    kind: NEWTON,
    statement: r`Una caja de $20$ kg está en reposo en un suelo horizontal, con $\mu_e = 0{,}4$ y $\mu_d = 0{,}3$. Se tira de ella con $100$ N mediante una cuerda que forma $30°$ con la horizontal hacia arriba. ¿Se mueve? ¿Con qué aceleración?`,
    steps: [
      { tex: r`N = 196 - 100\operatorname{sen} 30° = 146\ \mathrm{N}`, say: "En vertical no hay aceleración. La cuerda ayuda a sostener la caja." },
      { tex: r`\mu_e N = 0{,}4 \cdot 146 = 58{,}4\ \mathrm{N}`, say: "Calculamos el máximo del rozamiento estático." },
      { tex: r`100\cos 30° = 86{,}6\ \mathrm{N} > 58{,}4\ \mathrm{N}`, say: "La parte horizontal de la fuerza lo supera: la caja se mueve." },
      { tex: r`a = \frac{86{,}6 - 0{,}3 \cdot 146}{20} \approx 2{,}14\ \mathrm{m/s^2}`, say: "Ya desliza: usamos el coeficiente dinámico." },
    ],
    answer: "Sí; 2,14 m/s²",
    answerTex: r`a \approx 2{,}14\ \mathrm{m/s^2}`,
  },
  // ── Plano inclinado ─────────────────────────────────────────────────────
  {
    title: "Un bloque lanzado hacia arriba en un plano liso",
    level: "basico",
    lesson: 2,
    kind: PLANO,
    statement: r`Se lanza un bloque hacia arriba por un plano liso de $30°$ con $7$ m/s. ¿Qué distancia recorre hasta pararse y cuánto tarda en volver al punto de partida?`,
    steps: [
      { tex: r`-mg\operatorname{sen} 30° = ma \Rightarrow a = -4{,}9\ \mathrm{m/s^2}`, say: "Positivo hacia arriba del plano. En esa dirección solo actúa una parte del peso." },
      { tex: r`0 = 7^2 - 2 \cdot 4{,}9\,d \Rightarrow d = 5\ \mathrm{m}`, say: "Se para cuando la velocidad es nula." },
      { tex: r`0 = 7t - \tfrac12 \cdot 4{,}9\,t^2 \Rightarrow t = \frac{14}{4{,}9} \approx 2{,}86\ \mathrm{s}`, say: "Vuelve al punto de partida cuando la posición es cero." },
    ],
    answer: "5 m; 2,86 s",
    answerTex: r`d = 5\ \mathrm{m};\ t \approx 2{,}86\ \mathrm{s}`,
  },
  // ── Cuerdas y poleas ────────────────────────────────────────────────────
  {
    title: "Dos masas en una polea fija",
    level: "basico",
    lesson: 4,
    kind: POLEAS,
    statement: r`De los extremos de una cuerda que pasa por una polea ideal cuelgan masas de $2$ y $3$ kg. Halla la aceleración y la tensión.`,
    steps: [
      { tex: r`3g - T = 3a,\quad T - 2g = 2a`, say: "Baja la de 3 kg y sube la de 2 kg. Escribimos una ecuación para cada una." },
      { tex: r`3g - 2g = 5a \Rightarrow a = \frac{9{,}8}{5} = 1{,}96\ \mathrm{m/s^2}`, say: "Sumamos y la tensión desaparece." },
      { tex: r`T = 2\,(9{,}8 + 1{,}96) = 23{,}52\ \mathrm{N}`, say: "Sustituimos en la segunda ecuación." },
    ],
    answer: "1,96 m/s²; 23,52 N",
    answerTex: r`a = 1{,}96\ \mathrm{m/s^2};\ T = 23{,}52\ \mathrm{N}`,
  },
  // ── Bloques apilados y cuñas ────────────────────────────────────────────
  {
    title: "Tirar del bloque de arriba",
    level: "medio",
    lesson: 5,
    kind: APILADOS,
    statement: r`Un bloque de $2$ kg está sobre otro de $6$ kg, que se apoya en un suelo liso. Entre los bloques $\mu_e = 0{,}3$. ¿Con qué fuerza horizontal máxima se puede tirar del de arriba para que se muevan juntos?`,
    steps: [
      { tex: r`F_r = Ma`, say: "Al bloque de abajo solo lo mueve el rozamiento con el de arriba." },
      { tex: r`F_r \le \mu_e mg = 0{,}3 \cdot 2 \cdot 9{,}8 = 5{,}88\ \mathrm{N}`, say: "La normal entre los bloques es el peso del de arriba." },
      { tex: r`a_{\max} = \frac{5{,}88}{6} = 0{,}98\ \mathrm{m/s^2}`, say: "Es la mayor aceleración que puede llevar el de abajo." },
      { tex: r`F = (6 + 2) \cdot 0{,}98 = 7{,}84\ \mathrm{N}`, say: "La fuerza acelera el conjunto." },
    ],
    answer: "7,84 N",
    answerTex: r`F = 7{,}84\ \mathrm{N}`,
  },
  // ── Dinámica circular ───────────────────────────────────────────────────
  {
    title: "Una curva sin rozamiento",
    level: "basico",
    lesson: 6,
    kind: CIRCULAR,
    statement: r`Un coche toma una curva de $50$ m de radio a $72$ km/h. ¿Qué peralte haría falta para no depender del rozamiento? Si la curva fuera plana, ¿qué coeficiente de rozamiento mínimo necesitaría?`,
    steps: [
      { tex: r`v = \frac{72}{3{,}6} = 20\ \mathrm{m/s}`, say: "Pasamos la velocidad al SI." },
      { tex: r`N\cos\alpha = mg,\quad N\operatorname{sen}\alpha = m\frac{v^2}{R}`, say: "En vertical no hay aceleración; en horizontal apunta al centro.", part: "a) Peralte" },
      { tex: r`\operatorname{tg}\alpha = \frac{v^2}{gR} = \frac{400}{490} \approx 0{,}816 \Rightarrow \alpha \approx 39{,}2°`, say: "Dividimos las dos ecuaciones." },
      { tex: r`\mu_e mg \ge m\frac{v^2}{R} \Rightarrow \mu_e \ge 0{,}816`, say: "En la curva plana, la fuerza hacia el centro la hace el rozamiento.", part: "b) Curva plana" },
    ],
    answer: "39,2°; μ mínimo 0,816",
    answerTex: r`\alpha \approx 39{,}2°;\ \mu_e \approx 0{,}816`,
  },
  // ── Muelles y momento angular ───────────────────────────────────────────
  {
    title: "Del alargamiento al período",
    level: "basico",
    lesson: 7,
    kind: MUELLES,
    statement: r`Al colgar $0{,}5$ kg de un muelle, se alarga $4{,}9$ cm. Después se baja la masa otros $3$ cm y se suelta. Halla $k$, el período y la velocidad máxima.`,
    steps: [
      { tex: r`k = \frac{mg}{x_e} = \frac{0{,}5 \cdot 9{,}8}{0{,}049} = 100\ \mathrm{N/m}`, say: "En el equilibrio, la fuerza del muelle es igual al peso." },
      { tex: r`\omega = \sqrt{\frac{100}{0{,}5}} \approx 14{,}1\ \mathrm{rad/s}`, say: "Pulsación de una masa unida a un muelle." },
      { tex: r`T = \frac{2\pi}{\omega} \approx 0{,}444\ \mathrm{s}`, say: "De la pulsación al período." },
      { tex: r`v_{\max} = A\omega = 0{,}03 \cdot 14{,}1 \approx 0{,}424\ \mathrm{m/s}`, say: "La amplitud es lo que se bajó desde el equilibrio." },
    ],
    answer: "100 N/m; 0,444 s; 0,424 m/s",
    answerTex: r`k = 100\ \mathrm{N/m};\ T \approx 0{,}444\ \mathrm{s};\ v_{\max} \approx 0{,}424\ \mathrm{m/s}`,
  },
  {
    title: "Un satélite en una órbita elíptica",
    level: "basico",
    lesson: 8,
    kind: MUELLES,
    statement: r`Un satélite pasa por el punto más cercano a la Tierra, a $7000$ km de su centro, a $8$ km/s. ¿Qué velocidad lleva en el más lejano, a $10\,000$ km del centro?`,
    steps: [
      { tex: r`\vec{M}_O = \vec{r} \times \vec{F} = \vec{0}`, say: "La gravedad apunta siempre al centro de la Tierra: su momento respecto a él es nulo." },
      { tex: r`m r_1 v_1 = m r_2 v_2`, say: "El momento angular se conserva. En esos dos puntos la velocidad es perpendicular al radio." },
      { tex: r`v_2 = 8 \cdot \frac{7000}{10\,000} = 5{,}6\ \mathrm{km/s}`, say: "Despejamos." },
    ],
    answer: "5,6 km/s",
    answerTex: r`v_2 = 5{,}6\ \mathrm{km/s}`,
  },
];

export const EXERCISES: ExerciseSpec[] = [...PROPIOS, ...EXERCISES_EXAMEN];

const FIGURES_PROPIOS: Record<number, ExerciseFigure> = { 1: LamparaFig };
const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((_, k) => FIGURES_PROPIOS[k] ?? FIGURES_EXAMEN[k - PROPIOS.length] ?? null);

export default function DinamicaEjercicios() {
  return <ExerciseNotebook id="myt2-ejercicios" title="Dinámica de la partícula" level="Mecánica y Termodinámica; Tema 2" exercises={EXERCISES} figures={FIGURES} />;
}
