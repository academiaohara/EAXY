"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { EXERCISES_EXAMEN, FIGURES_EXAMEN } from "./CinematicaExamen";
import { EncuentroFig, TiroFig } from "./CinematicaFiguras";

/**
 * University; Mecánica y Termodinámica; Tema 1 Magnitudes y cinemática: ejercicios resueltos en pizarra, con enunciado
 * y datos propios, ordenados por tipo (`kind`). Cada paso escribe primero la expresión general y después con los datos.
 * Detrás van las cuestiones de examen (`CinematicaExamen.tsx`).
 */

const r = String.raw;

const DIMENSIONES = "Dimensiones y unidades";
const VECTORES = "Velocidad y componentes intrínsecas";
const INTEGRAR = "Integrar el movimiento";
const RECTILINEO = "Movimientos rectilíneos";
const CIRCULAR = "Movimiento circular y armónico";
const POLARES = "Polares y tiro parabólico";

const PROPIOS: ExerciseSpec[] = [
  // ── Dimensiones y unidades ──────────────────────────────────────────────
  {
    title: "Dimensiones de la viscosidad",
    level: "basico",
    lesson: 1,
    kind: DIMENSIONES,
    statement: r`La fuerza de rozamiento sobre una esfera de radio $R$ que se mueve despacio dentro de un líquido es $$F = 6\pi\,\eta\,R\,v.$$ Halla las dimensiones de la viscosidad $\eta$ y su unidad en el SI.`,
    steps: [
      { tex: r`[F] = [\eta]\,[R]\,[v]`, say: "Escribimos la ecuación con dimensiones. El 6 y π son números: no cuentan." },
      { tex: r`L\,M\,T^{-2} = [\eta] \cdot L \cdot L\,T^{-1}`, say: "Sustituimos las dimensiones de la fuerza, del radio y de la velocidad." },
      { tex: r`[\eta] = \frac{L\,M\,T^{-2}}{L^2\,T^{-1}} = L^{-1}M\,T^{-1}`, say: "Despejamos y restamos exponentes." },
    ],
    answer: "ML⁻¹T⁻¹; en el SI, kg/(m s)",
    answerTex: r`[\eta] = L^{-1}M\,T^{-1};\ \mathrm{kg/(m\,s)}`,
  },
  {
    title: "Una ecuación en kilómetros y horas",
    level: "basico",
    lesson: 1,
    kind: DIMENSIONES,
    statement: r`La posición de un móvil es $x = 5t^2$, con $x$ en metros y $t$ en segundos. Escribe la ecuación con la posición $X$ en kilómetros y el tiempo $t'$ en horas.`,
    steps: [
      { tex: r`x = 1000\,X,\quad t = 3600\,t'`, say: "Escribimos las variables antiguas en función de las nuevas." },
      { tex: r`1000\,X = 5\,(3600\,t')^2`, say: "Las sustituimos en la ecuación." },
      { tex: r`X = \frac{5 \cdot 3600^2}{1000}\,t'^2 = 64\,800\,t'^2`, say: "Despejamos X y hacemos la cuenta." },
    ],
    answer: "X = 64 800 t′² (km, h)",
    answerTex: r`X = 64\,800\,t'^2`,
  },
  // ── Velocidad y componentes intrínsecas ─────────────────────────────────
  {
    title: "De la posición al radio de curvatura",
    level: "basico",
    lesson: 3,
    kind: VECTORES,
    statement: r`Una partícula se mueve con $x = 4t$, $y = t^3$ (SI). Halla en $t = 1$ s la velocidad, las componentes intrínsecas de la aceleración y el radio de curvatura.`,
    steps: [
      { tex: r`\vec{v} = (4;\ 3t^2),\quad \vec{a} = (0;\ 6t)`, say: "Derivamos dos veces cada coordenada." },
      { tex: r`\vec{v} = (4;\ 3),\ v = 5\ \mathrm{m/s};\quad \vec{a} = (0;\ 6)`, say: "Sustituimos t = 1 s y calculamos el módulo de la velocidad." },
      { tex: r`a_t = \frac{\vec{v} \cdot \vec{a}}{v} = \frac{4 \cdot 0 + 3 \cdot 6}{5} = 3{,}6\ \mathrm{m/s^2}`, say: "Proyectamos la aceleración sobre la velocidad." },
      { tex: r`a_n = \sqrt{a^2 - a_t^2} = \sqrt{36 - 12{,}96} = 4{,}8\ \mathrm{m/s^2}`, say: "Usamos Pitágoras para la componente normal." },
      { tex: r`\rho = \frac{v^2}{a_n} = \frac{25}{4{,}8} \approx 5{,}21\ \mathrm{m}`, say: "Despejamos el radio de curvatura." },
    ],
    answer: "v = (4; 3) m/s; 3,6 y 4,8 m/s²; radio 5,21 m",
    answerTex: r`a_t = 3{,}6;\ a_n = 4{,}8\ \mathrm{m/s^2};\ \rho \approx 5{,}21\ \mathrm{m}`,
  },
  // ── Integrar el movimiento ──────────────────────────────────────────────
  {
    title: "Frenado con el cuadrado de la velocidad",
    level: "medio",
    lesson: 4,
    kind: INTEGRAR,
    statement: r`Una lancha apaga el motor a $20$ m/s y desde ese momento $a = -kv^2$, con $k = 0{,}05\ \mathrm{m^{-1}}$. Halla $v(t)$, el tiempo que tarda en ir a $10$ m/s y la distancia que recorre mientras tanto.`,
    steps: [
      { tex: r`\frac{dv}{dt} = -kv^2 \Rightarrow \int_{v_0}^{v} \frac{dv}{v^2} = -k\int_0^t dt`, say: "La aceleración depende de v: separamos las variables." },
      { tex: r`\frac{1}{v} - \frac{1}{v_0} = kt \Rightarrow v = \frac{v_0}{1 + kv_0t} = \frac{20}{1 + t}`, say: "Integramos y despejamos v." },
      { tex: r`\frac{20}{1 + t} = 10 \Rightarrow t = 1\ \mathrm{s}`, say: "Igualamos la velocidad a 10 m/s." },
      { tex: r`x = \int_0^1 \frac{20}{1 + t}\,dt = 20 \ln 2 \approx 13{,}9\ \mathrm{m}`, say: "Integramos la velocidad entre 0 y 1 s." },
    ],
    answer: "v = 20/(1 + t); 1 s; 13,9 m",
    answerTex: r`v = \frac{20}{1 + t};\ t = 1\ \mathrm{s};\ x \approx 13{,}9\ \mathrm{m}`,
  },
  {
    title: "Aceleración que depende de la posición",
    level: "medio",
    lesson: 4,
    kind: INTEGRAR,
    statement: r`Un cuerpo se mueve sobre el eje $x$ con $a = -9x$ (SI). Pasa por el origen a $6$ m/s. Halla $v(x)$ y hasta dónde llega.`,
    steps: [
      { tex: r`a = v\,\frac{dv}{dx} \Rightarrow v\,dv = -9x\,dx`, say: "La aceleración depende de x: usamos la regla de la cadena para quitar el tiempo." },
      { tex: r`\int_6^v v\,dv = -9\int_0^x x\,dx \Rightarrow \frac{v^2 - 36}{2} = -\frac{9x^2}{2}`, say: "Integramos desde el origen, donde v = 6." },
      { tex: r`v = \sqrt{36 - 9x^2}`, say: "Despejamos la velocidad." },
      { tex: r`v = 0 \Rightarrow x^2 = 4 \Rightarrow x = 2\ \mathrm{m}`, say: "En el punto más alejado se para un instante." },
    ],
    answer: "v = √(36 – 9x²); llega a x = 2 m",
    answerTex: r`v = \sqrt{36 - 9x^2};\ x = 2\ \mathrm{m}`,
  },
  // ── Movimientos rectilíneos ─────────────────────────────────────────────
  {
    title: "Una moto que alcanza a un ciclista",
    level: "basico",
    lesson: 5,
    kind: RECTILINEO,
    statement: r`Un ciclista pasa a $9$ m/s, constantes, junto a una moto parada. A los $2$ s la moto arranca con $a = 4\ \mathrm{m/s^2}$ en el mismo sentido. ¿Cuándo y dónde lo alcanza, y a qué velocidad va entonces la moto?`,
    steps: [
      { tex: r`x_C = 9t,\quad x_M = \tfrac{1}{2} \cdot 4\,(t - 2)^2`, say: "Escribimos las dos posiciones con el mismo reloj, desde que pasa el ciclista." },
      { tex: r`9t = 2(t - 2)^2 \Rightarrow 2t^2 - 17t + 8 = 0`, say: "Igualamos las posiciones." },
      { tex: r`t = \frac{17 \pm 15}{4} \Rightarrow t = 8\ \mathrm{s}`, say: "Resolvemos. La otra solución, 0,5 s, es anterior al arranque de la moto.", fig: { from: 0 } },
      { tex: r`x = 9 \cdot 8 = 72\ \mathrm{m},\quad v_M = 4 \cdot (8 - 2) = 24\ \mathrm{m/s}`, say: "Sustituimos en la posición y en la velocidad." },
    ],
    answer: "A los 8 s, a 72 m; la moto va a 24 m/s",
    answerTex: r`t = 8\ \mathrm{s};\ x = 72\ \mathrm{m};\ v_M = 24\ \mathrm{m/s}`,
  },
  {
    title: "Lanzamiento vertical desde una azotea",
    level: "basico",
    lesson: 5,
    kind: RECTILINEO,
    statement: r`Desde una azotea a $20$ m del suelo se lanza una pelota hacia arriba a $15$ m/s. Halla la altura máxima, el tiempo que tarda en llegar al suelo y la velocidad con la que llega. Toma $g = 10\ \mathrm{m/s^2}$.`,
    steps: [
      { tex: r`v = v_0 - gt = 15 - 10t,\quad y = h + v_0t - \tfrac{1}{2}gt^2 = 20 + 15t - 5t^2`, say: "Ponemos el origen en el suelo y el eje hacia arriba." },
      { tex: r`v = 0 \Rightarrow t = 1{,}5\ \mathrm{s};\quad y = 20 + 22{,}5 - 11{,}25 = 31{,}25\ \mathrm{m}`, say: "En el punto más alto la velocidad es nula." },
      { tex: r`y = 0 \Rightarrow t^2 - 3t - 4 = 0 \Rightarrow t = 4\ \mathrm{s}`, say: "En el suelo la altura es 0. Descartamos t = −1 s." },
      { tex: r`v = 15 - 10 \cdot 4 = -25\ \mathrm{m/s}`, say: "Sustituimos en la velocidad." },
    ],
    answer: "31,25 m; 4 s; 25 m/s hacia abajo",
    answerTex: r`y = 31{,}25\ \mathrm{m};\ t = 4\ \mathrm{s};\ v = -25\ \mathrm{m/s}`,
  },
  // ── Movimiento circular y armónico ──────────────────────────────────────
  {
    title: "Un disco que arranca",
    level: "basico",
    lesson: 6,
    kind: CIRCULAR,
    statement: r`Un disco de $0{,}3$ m de radio parte del reposo con $\alpha = 2\ \mathrm{rad/s^2}$ constante. Halla, a los $3$ s, la velocidad angular, las vueltas que ha dado y la aceleración de un punto del borde.`,
    steps: [
      { tex: r`\omega = \alpha t = 2 \cdot 3 = 6\ \mathrm{rad/s}`, say: "Con aceleración angular constante, la velocidad angular crece de forma lineal." },
      { tex: r`\varphi = \tfrac{1}{2}\alpha t^2 = 9\ \mathrm{rad} = \frac{9}{2\pi} \approx 1{,}43\ \mathrm{vueltas}`, say: "Calculamos el ángulo y lo pasamos a vueltas." },
      { tex: r`a_t = \alpha R = 0{,}6\ \mathrm{m/s^2},\quad a_n = \omega^2R = 36 \cdot 0{,}3 = 10{,}8\ \mathrm{m/s^2}`, say: "Calculamos las dos componentes en el borde." },
      { tex: r`a = \sqrt{a_t^2 + a_n^2} = \sqrt{0{,}36 + 116{,}64} \approx 10{,}8\ \mathrm{m/s^2}`, say: "Juntamos las dos con Pitágoras." },
    ],
    answer: "6 rad/s; 1,43 vueltas; 10,8 m/s²",
    answerTex: r`\omega = 6\ \mathrm{rad/s};\ 1{,}43\ \mathrm{vueltas};\ a \approx 10{,}8\ \mathrm{m/s^2}`,
  },
  {
    title: "Velocidad y aceleración máximas en un armónico",
    level: "medio",
    lesson: 6,
    kind: CIRCULAR,
    statement: r`Un cuerpo oscila con movimiento armónico simple de amplitud $A = 0{,}1$ m y periodo $T = 0{,}5$ s. En $t = 0$ está en $x = A$. Halla $x(t)$, la velocidad máxima y la aceleración máxima.`,
    steps: [
      { tex: r`\omega = \frac{2\pi}{T} = \frac{2\pi}{0{,}5} = 4\pi\ \mathrm{rad/s}`, say: "Sacamos ω del periodo." },
      { tex: r`x = A\cos(\omega t) = 0{,}1\cos(4\pi t)`, say: "En t = 0 está en el extremo: usamos el coseno sin desfase." },
      { tex: r`v = -A\omega\operatorname{sen}(\omega t) \Rightarrow v_{max} = A\omega = 0{,}4\pi \approx 1{,}26\ \mathrm{m/s}`, say: "Derivamos. El seno vale como mucho 1." },
      { tex: r`a = -\omega^2x \Rightarrow a_{max} = \omega^2A = 16\pi^2 \cdot 0{,}1 \approx 15{,}8\ \mathrm{m/s^2}`, say: "Derivamos otra vez: la aceleración es proporcional a la posición." },
    ],
    answer: "x = 0,1 cos(4πt); 1,26 m/s; 15,8 m/s²",
    answerTex: r`x = 0{,}1\cos(4\pi t);\ v_{max} \approx 1{,}26\ \mathrm{m/s};\ a_{max} \approx 15{,}8\ \mathrm{m/s^2}`,
  },
  // ── Polares y tiro parabólico ───────────────────────────────────────────
  {
    title: "Una espiral en polares",
    level: "medio",
    lesson: 7,
    kind: POLARES,
    statement: r`Una partícula se mueve con $\rho = 2t$, $\theta = t$ (metros, radianes y segundos). Halla los módulos de la velocidad y de la aceleración en $t = 1$ s.`,
    steps: [
      { tex: r`\rho' = 2,\quad \rho'' = 0,\quad \theta' = 1,\quad \theta'' = 0`, say: "Calculamos las cuatro derivadas." },
      { tex: r`v_\rho = \rho' = 2,\quad v_\theta = \rho\,\theta' = 2t = 2`, say: "Componentes de la velocidad, con t = 1 s." },
      { tex: r`a_\rho = \rho'' - \rho\,\theta'^2 = -2,\quad a_\theta = 2\rho'\theta' + \rho\,\theta'' = 4`, say: "Componentes de la aceleración, en m/s²." },
      { tex: r`v = \sqrt{4 + 4} \approx 2{,}83\ \mathrm{m/s},\quad a = \sqrt{4 + 16} \approx 4{,}47\ \mathrm{m/s^2}`, say: "Los dos vectores unitarios son perpendiculares: usamos Pitágoras." },
    ],
    answer: "2,83 m/s; 4,47 m/s²",
    answerTex: r`v \approx 2{,}83\ \mathrm{m/s};\ a \approx 4{,}47\ \mathrm{m/s^2}`,
  },
  {
    title: "Tiro oblicuo desde una altura",
    level: "medio",
    lesson: 8,
    kind: POLARES,
    statement: r`Desde un punto a $15$ m de altura se lanza un cuerpo a $20$ m/s con un ángulo de $30°$ sobre la horizontal. Halla la altura máxima, a qué distancia cae y con qué velocidad llega al suelo. Toma $g = 10\ \mathrm{m/s^2}$.`,
    steps: [
      { tex: r`v_{0x} = v_0\cos\alpha = 17{,}3\ \mathrm{m/s},\quad v_{0y} = v_0\operatorname{sen}\alpha = 10\ \mathrm{m/s}`, say: "Descomponemos la velocidad inicial." },
      { tex: r`x = 17{,}3\,t,\quad y = 15 + 10t - 5t^2`, say: "Escribimos las ecuaciones de cada eje, con el origen en el suelo.", fig: { from: 0 } },
      { tex: r`v_y = 10 - 10t = 0 \Rightarrow t = 1\ \mathrm{s},\quad y = 20\ \mathrm{m}`, say: "En el punto más alto la velocidad vertical es nula." },
      { tex: r`y = 0 \Rightarrow t^2 - 2t - 3 = 0 \Rightarrow t = 3\ \mathrm{s},\quad x \approx 52\ \mathrm{m}`, say: "En el suelo y = 0; con ese tiempo calculamos la x." },
      { tex: r`v_y = 10 - 30 = -20 \Rightarrow v = \sqrt{300 + 400} \approx 26{,}5\ \mathrm{m/s}`, say: "Juntamos las dos componentes en ese instante." },
    ],
    answer: "20 m; 52 m; 26,5 m/s",
    answerTex: r`y = 20\ \mathrm{m};\ x \approx 52\ \mathrm{m};\ v \approx 26{,}5\ \mathrm{m/s}`,
  },
];

export const EXERCISES: ExerciseSpec[] = [...PROPIOS, ...EXERCISES_EXAMEN];

const FIGURES_PROPIOS: Record<number, ExerciseFigure> = { 5: EncuentroFig, 10: TiroFig };
const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((_, k) => FIGURES_PROPIOS[k] ?? FIGURES_EXAMEN[k - PROPIOS.length] ?? null);

export default function CinematicaEjercicios() {
  return <ExerciseNotebook id="myt1-ejercicios" title="Magnitudes y cinemática" level="Mecánica y Termodinámica; Tema 1" exercises={EXERCISES} figures={FIGURES} />;
}
