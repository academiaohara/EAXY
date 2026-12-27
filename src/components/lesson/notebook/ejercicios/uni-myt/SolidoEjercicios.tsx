"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { EXERCISES_EXAMEN, FIGURES_EXAMEN } from "./SolidoExamen";
import { ArmarioFig, BarcaFig, CarreraFig, CruceFig, DiscoHuecoFig, PenduloRelojFig, PlacaEleFig, SemicirculoFig, VigaApoyosFig } from "./SolidoFiguras";

/**
 * University; Mecánica y Termodinámica; Tema 4 Sólido rígido: ejercicios resueltos en pizarra, con enunciado
 * y datos propios, ordenados por tipo (`kind`). Cada paso escribe primero la expresión general y después con los datos.
 * Detrás van las cuestiones de examen (`SolidoExamen.tsx`).
 */

const r = String.raw;

const CENTRO = "Centro de masas y Guldin";
const CANTIDAD = "Cantidad de movimiento";
const EQUILIBRIO = "Equilibrio";
const VUELCO = "Vuelco y posición de la normal";
const ROTACION = "Momento de inercia y rotación";
const ENERGIA = "Energía de rotación";

const PROPIOS: ExerciseSpec[] = [
  // ── Centro de masas y Guldin ────────────────────────────────────────────
  {
    title: "Placa en forma de L",
    level: "basico",
    lesson: 1,
    kind: CENTRO,
    statement: r`Una placa homogénea en forma de L está formada por un rectángulo de $6 \times 2$ cm y, encima de su extremo izquierdo, otro de $2 \times 4$ cm. Halla su centro de masas.`,
    steps: [
      { tex: r`A_1 = 12,\quad A_2 = 8\ \mathrm{cm^2}`, say: "Dividimos la placa en los dos rectángulos. Al ser homogénea, usamos áreas en vez de masas.", part: "a) Piezas", fig: { from: 0 } },
      { tex: r`C_1 = (3;\ 1),\quad C_2 = (1;\ 4)`, say: "El centro de cada rectángulo, con el origen en la esquina inferior izquierda." },
      { tex: r`x_C = \frac{12 \cdot 3 + 8 \cdot 1}{20} = 2{,}2\ \mathrm{cm}`, say: "Media de las x, contando cada una según su área.", part: "b) Centro de masas" },
      { tex: r`y_C = \frac{12 \cdot 1 + 8 \cdot 4}{20} = 2{,}2\ \mathrm{cm}`, say: "Lo mismo con la altura." },
    ],
    answer: "(2,2; 2,2) cm",
    answerTex: r`C = (2{,}2;\ 2{,}2)\ \mathrm{cm}`,
  },
  {
    title: "Disco con un agujero",
    level: "medio",
    lesson: 1,
    kind: CENTRO,
    statement: r`A un disco homogéneo de radio $R$ se le hace un agujero circular de radio $R/2$, con su centro a $R/2$ del centro del disco. ¿Dónde queda el centro de masas?`,
    steps: [
      { tex: r`A_1 = \pi R^2,\quad A_2 = \frac{\pi R^2}{4}`, say: "Área del disco entero y del agujero.", fig: { from: 0 } },
      { tex: r`x_1 = 0,\quad x_2 = \frac{R}{2}`, say: "Ponemos el origen en el centro del disco y el eje x hacia el agujero." },
      { tex: r`x_C = \frac{A_1 x_1 - A_2 x_2}{A_1 - A_2}`, say: "El agujero resta, arriba y abajo." },
      { tex: r`x_C = \frac{-R/8}{3/4} = -\frac{R}{6}`, say: "Simplificamos el área πR²." },
    ],
    answer: "A R/6 del centro, en el lado opuesto al agujero",
    answerTex: r`x_C = -\frac{R}{6}`,
  },
  {
    title: "Barra de densidad variable",
    level: "medio",
    lesson: 1,
    kind: CENTRO,
    statement: r`Una barra de $1$ m tiene densidad lineal $\lambda = 2 + 6x$ kg/m, con $x$ en metros desde un extremo. Halla su masa y su centro de masas.`,
    steps: [
      { tex: r`M = \int_0^1 (2 + 6x)\,dx`, say: "La masa de cada trozo es λ dx.", part: "a) Masa" },
      { tex: r`M = 2 + 3 = 5\ \mathrm{kg}`, say: "Integramos entre 0 y 1." },
      { tex: r`\int_0^1 x\,(2 + 6x)\,dx = 1 + 2 = 3`, say: "Cada trozo se multiplica por su posición.", part: "b) Centro de masas" },
      { tex: r`x_C = \frac{3}{5} = 0{,}6\ \mathrm{m}`, say: "Dividimos entre la masa." },
    ],
    answer: "5 kg; a 0,6 m del extremo ligero",
    answerTex: r`M = 5\ \mathrm{kg};\ x_C = 0{,}6\ \mathrm{m}`,
  },
  {
    title: "El centro de un semicírculo",
    level: "medio",
    lesson: 2,
    kind: CENTRO,
    statement: r`Con el teorema de Guldin, halla a qué distancia del diámetro está el centro de masas de una placa semicircular homogénea de radio $30$ cm.`,
    steps: [
      { tex: r`V = \frac{4}{3}\pi R^3`, say: "Al girar alrededor de su diámetro, el semicírculo genera una esfera.", fig: { from: 0 } },
      { tex: r`S = \frac{\pi R^2}{2}`, say: "Área que gira." },
      { tex: r`\frac{4}{3}\pi R^3 = 2\pi\,y_C\,\frac{\pi R^2}{2}`, say: "El volumen es el área por el camino del centro de masas." },
      { tex: r`y_C = \frac{4R}{3\pi} \approx 0{,}127\ \mathrm{m}`, say: "Despejamos y ponemos R = 0,3 m." },
    ],
    answer: "12,7 cm",
    answerTex: r`y_C = \frac{4R}{3\pi} \approx 12{,}7\ \mathrm{cm}`,
  },
  // ── Cantidad de movimiento ──────────────────────────────────────────────
  {
    title: "Andar por una barca",
    level: "medio",
    lesson: 3,
    kind: CANTIDAD,
    statement: r`Una persona de $60$ kg está en un extremo de una barca de $120$ kg, en reposo en agua tranquila. Anda $3$ m hacia el otro extremo, medidos en la barca. ¿Cuánto se desplaza la barca? Desprecia el rozamiento con el agua.`,
    steps: [
      { tex: r`\sum F_x = 0 \Rightarrow x_C\ \text{no cambia}`, say: "No hay fuerzas exteriores horizontales y el conjunto estaba en reposo.", fig: { from: 0 } },
      { tex: r`60\,\Delta x_p + 120\,\Delta x_b = 0`, say: "El centro de masas no se mueve: lo que avanza uno lo compensa el otro." },
      { tex: r`\Delta x_p = 3 + \Delta x_b`, say: "Los 3 m son respecto de la barca, que también se mueve." },
      { tex: r`180 + 180\,\Delta x_b = 0 \Rightarrow \Delta x_b = -1\ \mathrm{m}`, say: "Sustituimos y despejamos." },
    ],
    answer: "Retrocede 1 m",
    answerTex: r`\Delta x_b = -1\ \mathrm{m}`,
  },
  {
    title: "Choque en un cruce",
    level: "medio",
    lesson: 3,
    kind: CANTIDAD,
    statement: r`Un coche de $1200$ kg va hacia el este a $15$ m/s y choca en un cruce con otro de $800$ kg que va hacia el norte a $20$ m/s. Quedan enganchados. Halla su velocidad justo después y la energía cinética perdida.`,
    steps: [
      { tex: r`\vec{p} = 1200 \cdot 15\,\vec{i} + 800 \cdot 20\,\vec{j}`, say: "Cantidad de movimiento antes del choque: cada coche va en un eje.", part: "a) Velocidad", fig: { from: 0 } },
      { tex: r`\vec{v} = \frac{18000\,\vec{i} + 16000\,\vec{j}}{2000} = 9\,\vec{i} + 8\,\vec{j}\ \mathrm{m/s}`, say: "Después se mueven juntos los 2000 kg." },
      { tex: r`v = \sqrt{9^2 + 8^2} \approx 12{,}0\ \mathrm{m/s},\quad \alpha \approx 41{,}6°`, say: "Módulo y ángulo con la dirección este." },
      { tex: r`E_{c1} = 135 + 160 = 295\ \mathrm{kJ}`, say: "Energía cinética de los dos antes de chocar.", part: "b) Energía perdida" },
      { tex: r`E_{c2} = \tfrac12 \cdot 2000 \cdot 145 = 145\ \mathrm{kJ}`, say: "Después del choque, con v² = 145." },
    ],
    answer: "9i + 8j m/s (12,0 m/s); 150 kJ",
    answerTex: r`\vec{v} = 9\,\vec{i} + 8\,\vec{j}\ \mathrm{m/s};\ 150\ \mathrm{kJ}`,
  },
  // ── Equilibrio ──────────────────────────────────────────────────────────
  {
    title: "Viga en dos apoyos",
    level: "basico",
    lesson: 4,
    kind: EQUILIBRIO,
    statement: r`Una viga homogénea de $4$ m y $20$ kg se apoya en sus extremos, A y B. Una persona de $60$ kg está a $1$ m de A. ¿Qué fuerza hace cada apoyo?`,
    steps: [
      { tex: r`P_v = 196\ \mathrm{N},\quad P_p = 588\ \mathrm{N}`, say: "Pesos de la viga, en su centro, y de la persona.", fig: { from: 0 } },
      { tex: r`\sum M_A = 0:\ 4N_B = 196 \cdot 2 + 588 \cdot 1`, say: "Tomamos momentos en A: así desaparece la fuerza de ese apoyo." },
      { tex: r`N_B = \frac{980}{4} = 245\ \mathrm{N}`, say: "Despejamos." },
      { tex: r`N_A = 196 + 588 - 245 = 539\ \mathrm{N}`, say: "Las fuerzas verticales suman cero." },
    ],
    answer: "A: 539 N; B: 245 N",
    answerTex: r`N_A = 539\ \mathrm{N};\ N_B = 245\ \mathrm{N}`,
  },
  // ── Vuelco y posición de la normal ──────────────────────────────────────
  {
    title: "¿Vuelca el armario?",
    level: "medio",
    lesson: 5,
    kind: VUELCO,
    statement: r`Un armario homogéneo de $80$ kg mide $0{,}6$ m de fondo. Se empuja en horizontal a $1{,}5$ m de altura; el coeficiente estático con el suelo es $0{,}3$. ¿Desliza o vuelca? ¿A qué altura máxima se puede empujar para que no vuelque?`,
    steps: [
      { tex: r`F_d = \mu_e mg = 0{,}3 \cdot 784 = 235{,}2\ \mathrm{N}`, say: "Fuerza para que empiece a deslizar.", part: "a) ¿Qué ocurre antes?", fig: { from: 0 } },
      { tex: r`F_v \cdot 1{,}5 = 784 \cdot 0{,}3`, say: "Vuelco inminente: momentos en la arista delantera. El brazo del peso es medio fondo." },
      { tex: r`F_v = 156{,}8\ \mathrm{N} < F_d`, say: "Necesita menos fuerza: vuelca antes de deslizar." },
      { tex: r`\mu_e mg\,h = mg \cdot 0{,}3 \Rightarrow h = \frac{0{,}3}{0{,}3} = 1\ \mathrm{m}`, say: "En el límite, deslizar y volcar piden la misma fuerza.", part: "b) Altura máxima" },
    ],
    answer: "Vuelca (156,8 N frente a 235,2 N); 1 m",
    answerTex: r`F_v = 156{,}8\ \mathrm{N} < F_d = 235{,}2\ \mathrm{N};\ h = 1\ \mathrm{m}`,
  },
  // ── Momento de inercia y rotación ───────────────────────────────────────
  {
    title: "Péndulo de reloj",
    level: "medio",
    lesson: 6,
    kind: ROTACION,
    statement: r`Un péndulo se forma con una barra homogénea de $3$ kg y $1$ m, que gira alrededor de un extremo, y un disco de $2$ kg y $10$ cm de radio unido por su borde al otro extremo. Halla el momento de inercia respecto del eje, perpendicular al plano del disco.`,
    steps: [
      { tex: r`I_b = \tfrac13 mL^2 = \tfrac13 \cdot 3 \cdot 1^2 = 1\ \mathrm{kg\,m^2}`, say: "Barra que gira alrededor de su extremo.", fig: { from: 0 } },
      { tex: r`I_{C} = \tfrac12 \cdot 2 \cdot 0{,}1^2 = 0{,}01\ \mathrm{kg\,m^2}`, say: "Disco, respecto de su propio centro." },
      { tex: r`d = 1 + 0{,}1 = 1{,}1\ \mathrm{m}`, say: "Distancia del eje al centro del disco." },
      { tex: r`I_d = 0{,}01 + 2 \cdot 1{,}1^2 = 2{,}43\ \mathrm{kg\,m^2}`, say: "Steiner lleva el disco al eje del péndulo." },
      { tex: r`I = 1 + 2{,}43 = 3{,}43\ \mathrm{kg\,m^2}`, say: "Los dos respecto del mismo eje: se suman." },
    ],
    answer: "3,43 kg m²",
    answerTex: r`I = 3{,}43\ \mathrm{kg\,m^2}`,
  },
  {
    title: "Frenar un volante",
    level: "basico",
    lesson: 7,
    kind: ROTACION,
    statement: r`Un volante es un disco macizo de $20$ kg y $25$ cm de radio que gira a $600$ rpm. Se frena con un momento constante y para en $20$ s. Halla ese momento, las vueltas que da y la energía que se disipa.`,
    steps: [
      { tex: r`\omega_0 = 600 \cdot \frac{2\pi}{60} \approx 62{,}8\ \mathrm{rad/s}`, say: "Pasamos la velocidad a radianes por segundo.", part: "a) Momento" },
      { tex: r`I = \tfrac12 mR^2 = \tfrac12 \cdot 20 \cdot 0{,}25^2 = 0{,}625\ \mathrm{kg\,m^2}`, say: "Disco que gira alrededor de su eje." },
      { tex: r`\alpha = \frac{0 - 62{,}8}{20} \approx -3{,}14\ \mathrm{rad/s^2}`, say: "Aceleración angular constante." },
      { tex: r`M = I\,\alpha = 0{,}625 \cdot 3{,}14 \approx 1{,}96\ \mathrm{N\,m}`, say: "Segunda ley de la rotación, en módulo." },
      { tex: r`\varphi = \frac{62{,}8}{2} \cdot 20 \approx 628\ \mathrm{rad} = 100\ \text{vueltas}`, say: "Velocidad media por el tiempo.", part: "b) Vueltas" },
      { tex: r`E = \tfrac12 I\,\omega_0^2 \approx 1234\ \mathrm{J}`, say: "Se disipa toda la energía de rotación.", part: "c) Energía" },
    ],
    answer: "1,96 N m; 100 vueltas; 1234 J",
    answerTex: r`M \approx 1{,}96\ \mathrm{N\,m};\ 100\ \text{vueltas};\ E \approx 1234\ \mathrm{J}`,
  },
  {
    title: "La patinadora que cierra los brazos",
    level: "basico",
    lesson: 7,
    kind: ROTACION,
    statement: r`Una patinadora gira a $2$ rev/s con los brazos abiertos, con un momento de inercia de $4$ kg m². Al cerrarlos baja a $1{,}6$ kg m². Halla su nueva velocidad y por cuánto se multiplica su energía cinética.`,
    steps: [
      { tex: r`I_1\,\omega_1 = I_2\,\omega_2`, say: "No hay momento exterior respecto del eje: el momento angular se conserva.", part: "a) Velocidad" },
      { tex: r`\omega_2 = \frac{4 \cdot 2}{1{,}6} = 5\ \mathrm{rev/s}`, say: "Despejamos." },
      { tex: r`\frac{E_2}{E_1} = \frac{I_2\,\omega_2^2}{I_1\,\omega_1^2} = \frac{1{,}6 \cdot 25}{4 \cdot 4} = 2{,}5`, say: "Dividimos las dos energías.", part: "b) Energía" },
    ],
    answer: "5 rev/s; se multiplica por 2,5",
    answerTex: r`\omega_2 = 5\ \mathrm{rev/s};\ E_2 = 2{,}5\,E_1`,
  },
  // ── Energía de rotación ─────────────────────────────────────────────────
  {
    title: "Cilindro contra esfera",
    level: "medio",
    lesson: 8,
    kind: ENERGIA,
    statement: r`Un cilindro macizo y una esfera maciza salen del reposo y ruedan sin deslizar por una rampa de $1$ m de altura. ¿Con qué velocidad llega cada uno?`,
    steps: [
      { tex: r`mgh = \tfrac12 mv^2 + \tfrac12 I\,\omega^2`, say: "La energía potencial se reparte entre avanzar y girar.", fig: { from: 0 } },
      { tex: r`\omega = \frac{v}{R},\quad I = c\,mR^2`, say: "Rueda sin deslizar. En el cilindro c = 1/2 y en la esfera c = 2/5." },
      { tex: r`gh = \tfrac12 v^2\,(1 + c) \Rightarrow v = \sqrt{\frac{2gh}{1 + c}}`, say: "La masa y el radio se simplifican." },
      { tex: r`v_{\text{cil}} = \sqrt{\frac{19{,}6}{1{,}5}} \approx 3{,}61\ \mathrm{m/s}`, say: "Cilindro, c = 0,5." },
      { tex: r`v_{\text{esf}} = \sqrt{\frac{19{,}6}{1{,}4}} \approx 3{,}74\ \mathrm{m/s}`, say: "Esfera, c = 0,4. Llega más deprisa." },
    ],
    answer: "Cilindro: 3,61 m/s; esfera: 3,74 m/s",
    answerTex: r`v_{\text{cil}} \approx 3{,}61\ \mathrm{m/s};\ v_{\text{esf}} \approx 3{,}74\ \mathrm{m/s}`,
  },
];

export const EXERCISES: ExerciseSpec[] = [...PROPIOS, ...EXERCISES_EXAMEN];

const FIGURES_PROPIOS: Record<number, ExerciseFigure> = { 0: PlacaEleFig, 1: DiscoHuecoFig, 3: SemicirculoFig, 4: BarcaFig, 5: CruceFig, 6: VigaApoyosFig, 7: ArmarioFig, 8: PenduloRelojFig, 11: CarreraFig };
const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((_, k) => FIGURES_PROPIOS[k] ?? FIGURES_EXAMEN[k - PROPIOS.length] ?? null);

export default function SolidoEjercicios() {
  return <ExerciseNotebook id="myt4-ejercicios" title="Sólido rígido" level="Mecánica y Termodinámica; Tema 4" exercises={EXERCISES} figures={FIGURES} />;
}
