"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_OYE } from "../../uni-extra/ej-oye";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { DIBUJOS } from "./CircuitosFiguras";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
/** Paso que además mueve la figura. */
const f = (tex: string, say: string, part?: string): ExerciseStep => ({ ...s(tex, say, part), fig: { from: 0 } });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Carga de un condensador de 1 µF", level: "basico", lesson: 5, kind: "Condensador en un circuito", source: "Examen final",
    statement: "El circuito de la figura está en régimen estacionario. Entre $A$ y la esquina derecha hay $10\\,\\Omega$ en paralelo con $4\\,\\Omega$ y $6\\,\\Omega$ en serie. Halla la carga del condensador de $1\\,\\text{µF}$.",
    datos: true,
    steps: [
      f(r`R_p = \dfrac{10\,(4+6)}{10+4+6} = 5\,\Omega`, "Reducimos las tres resistencias de arriba."),
      f(r`I = \dfrac{25 - 15}{5 + 15} = 0{,}5\,\text{A}`, "Sin la rama del condensador queda una malla; las pilas se oponen y manda la de 25 V."),
      f(r`V_A - V_B = 15 + 15 \cdot 0{,}5 = 22{,}5\,\text{V}`, "Vamos de B a A por abajo: a contracorriente en 15 Ω y subiendo la pila."),
      f(r`Q = C\,(V_A - V_B) = 1\,\text{µF} \cdot 22{,}5\,\text{V} = 22{,}5\,\text{µC}`, "El condensador está entre A y B."),
    ],
    answer: "22,5 µC", answerTex: r`Q = 22{,}5\,\text{µC}`,
  },
  {
    title: "Tres ramas y un condensador", level: "medio", lesson: 5, kind: "Condensador en un circuito", source: "Examen final",
    statement: "Todas las resistencias valen $R$ y todas las pilas $\\varepsilon$. En régimen estacionario, halla la carga del condensador $C$.",
    datos: true,
    steps: [
      f(r`R_p = \dfrac{R \cdot R}{R + R} = \dfrac{R}{2}`, "Las dos resistencias de arriba están en paralelo."),
      f(r`I = \dfrac{\varepsilon + \varepsilon}{R/2 + R} = \dfrac{4\varepsilon}{3R}`, "Solo circula corriente por las ramas de arriba y del centro; las dos pilas empujan igual."),
      f(r`V_M - V_L = I\,R = \dfrac{4\varepsilon}{3}`, "La corriente vuelve de M a L por la resistencia central."),
      f(r`V_C = (V_M - V_L) + \varepsilon = \dfrac{4\varepsilon}{3} + \varepsilon = \dfrac{7\varepsilon}{3}`, "En la rama de abajo no hay caídas: solo la pila, que sigue subiendo."),
      f(r`Q = C\,V_C = \dfrac{7\,C\,\varepsilon}{3}`, "La armadura del lado de la pila es la positiva."),
    ],
    answer: "7Cε/3", answerTex: r`Q = \dfrac{7\,C\,\varepsilon}{3}`,
  },
  {
    title: "Dos condensadores en serie en un circuito", level: "medio", lesson: 5, kind: "Condensador en un circuito", source: "Examen final",
    statement: "En el circuito estacionario de la figura, entre $A$ y $B$ hay dos condensadores en serie, $C$ y $2C$, y a la derecha un tercero, $C_3$. Halla la tensión de cada uno de los dos primeros.",
    datos: true,
    steps: [
      f(r`I_C = I_{2C} = I_{C_3} = 0`, "Quitamos las ramas con condensadores; la pila de abajo a la derecha se queda sin corriente."),
      f(r`I = \dfrac{2\varepsilon - \varepsilon}{4R} = \dfrac{\varepsilon}{4R}`, "Queda una malla con cuatro resistencias y dos pilas enfrentadas."),
      f(r`V_A - V_B = \varepsilon + 2 I R = \varepsilon + \dfrac{\varepsilon}{2} = \dfrac{3\varepsilon}{2}`, "Vamos de B a A por arriba: subimos en dos resistencias, a contracorriente, y en la pila, de − a +."),
      f(r`Q = \dfrac{C \cdot 2C}{C + 2C}\,\dfrac{3\varepsilon}{2} = C\varepsilon; \quad V_1 = \dfrac{Q}{C} = \varepsilon; \quad V_2 = \dfrac{Q}{2C} = \dfrac{\varepsilon}{2}`, "En serie comparten carga."),
    ],
    answer: "V_1 = ε; V_2 = ε/2", answerTex: r`V_1 = \varepsilon; \quad V_2 = \dfrac{\varepsilon}{2}`,
  },
  {
    title: "Desconectar la rama y meter un dieléctrico", level: "reto", lesson: 5, kind: "Condensador en un circuito", source: "Examen final",
    statement: "El circuito está en régimen estacionario, con $C_1 = C$ y $C_2 = 2C$. a) Halla las tensiones de los dos condensadores. b) Después se desconecta la rama de los condensadores y se llena $C_1$ con un dieléctrico $\\varepsilon_r = 3$. Halla las nuevas tensiones.",
    datos: true,
    steps: [
      f(r`I_C = 0`, "Con los condensadores cargados, la rama central no lleva corriente.", "a) Antes"),
      f(r`I = \dfrac{2\varepsilon + \varepsilon - \varepsilon}{4R} = \dfrac{\varepsilon}{2R}`, "En la malla exterior, las dos pilas de abajo empujan y la de arriba se opone."),
      f(r`V_L - V_M = \varepsilon + 2 I R = 2\varepsilon; \quad V_1 = \dfrac{2}{3}\,2\varepsilon = \dfrac{4\varepsilon}{3}; \quad V_2 = \dfrac{2\varepsilon}{3}`, "En serie, la tensión se reparte al revés que las capacidades."),
      f(r`Q = C_1 V_1 = \dfrac{4 C \varepsilon}{3}`, "Al desconectar la rama, esta carga ya no puede irse.", "b) Después"),
      f(r`C_1' = \varepsilon_r\,C_1 = 3C`, "El dieléctrico multiplica la capacidad."),
      f(r`V_1' = \dfrac{Q}{C_1'} = \dfrac{4\varepsilon}{9}; \quad V_2' = \dfrac{Q}{C_2} = \dfrac{2\varepsilon}{3}`, "Misma carga: solo cambia la tensión del que se ha llenado."),
    ],
    answer: "a) V_1 = 4ε/3; V_2 = 2ε/3; b) V_1' = 4ε/9; V_2' = 2ε/3", answerTex: r`V_1 = \dfrac{4\varepsilon}{3}; \quad V_2 = \dfrac{2\varepsilon}{3}; \quad V_1' = \dfrac{4\varepsilon}{9}; \quad V_2' = \dfrac{2\varepsilon}{3}`,
  },
  {
    title: "El amperímetro al cerrar y mucho después", level: "reto", lesson: 5, kind: "Condensador en un circuito", source: "Examen final",
    statement: "Los condensadores están descargados y la batería de $100\\,\\text{V}$ no tiene resistencia interna. Halla lo que marca el amperímetro ideal: a) justo al cerrar $S$; b) mucho tiempo después.",
    datos: true,
    steps: [
      f(r`R_N = \dfrac{50 \cdot 25}{50 + 25} = \dfrac{50}{3}\,\Omega`, "Descargados son cables: cortocircuitan sus resistencias y desde N quedan 50 Ω en paralelo con 25 Ω.", "a) Al cerrar"),
      f(r`I = \dfrac{100}{75 + 50/3 + 15} = \dfrac{15}{16} = 0{,}9375\,\text{A}`, "Sumamos lo que queda en serie con la batería."),
      f(r`R = 25 + 75 + (25 + 25) + 15 = 165\,\Omega`, "Cargados son cortes: la rama de 20 µF desaparece y las otras resistencias quedan en serie.", "b) Mucho después"),
      f(r`I = \dfrac{100}{165} = \dfrac{20}{33} \approx 0{,}606\,\text{A}`, "Aplicamos la ley de Ohm a la única malla."),
    ],
    answer: "0,9375 A y 0,606 A", answerTex: r`I_0 = 0{,}9375\,\text{A}; \quad I_\infty \approx 0{,}606\,\text{A}`,
  },
  {
    title: "Dos líneas y un voltímetro", level: "basico", lesson: 4, kind: "Diferencia de potencial", source: "Examen final",
    statement: "En las dos líneas de la figura, $I_2 = 2I_1$ y un voltímetro ideal entre $A$ y $B$ marca $V_A - V_B = V$. Halla $V_C - V_D$.",
    datos: true,
    steps: [
      f(r`V_C = V_A - I_1 R + \varepsilon`, "De A a C: caemos en R a favor de la corriente y subimos en la pila."),
      f(r`V_D = V_B + I_2 R + \varepsilon`, "De B a D vamos contra la corriente en R y también subimos en la pila."),
      f(r`V_C - V_D = (V_A - V_B) - R\,(I_1 + I_2)`, "Restamos: las dos pilas se cancelan."),
      f(r`V_C - V_D = V - R\,(I_1 + 2 I_1) = V - 3 R I_1`, "Sustituimos la relación entre corrientes."),
    ],
    answer: "V − 3RI_1", answerTex: r`V_C - V_D = V - 3 R I_1`,
  },
  {
    title: "Potencial entre A y B con varias pilas", level: "medio", lesson: 4, kind: "Diferencia de potencial", source: "Examen final",
    statement: "Todas las pilas valen $\\varepsilon$ y las resistencias $R$. En régimen estacionario, halla $V_A - V_B$.",
    datos: true,
    steps: [
      f(r`I_{TB} = I_{AB} = I_{BM} = 0`, "Las ramas T–B y A–B tienen condensador; por eso tampoco circula nada por la pila de B a M."),
      f(r`I = \dfrac{\varepsilon + \varepsilon - \varepsilon}{R + R} = \dfrac{\varepsilon}{2R}`, "Queda la malla exterior, con la corriente en sentido horario."),
      f(r`V_M = V_A - \varepsilon + I R = V_A - \dfrac{\varepsilon}{2}`, "De A a M por abajo: bajamos la primera pila y subimos en R a contracorriente."),
      f(r`V_B = V_M - \varepsilon = V_A - \dfrac{3\varepsilon}{2}`, "El borne + de la pila central mira a M, así que B está ε por debajo."),
      f(r`V_A - V_B = \dfrac{3\varepsilon}{2}`, "La resistencia de la rama A–B no interviene: no lleva corriente."),
    ],
    answer: "3ε/2", answerTex: r`V_A - V_B = \dfrac{3\varepsilon}{2}`,
  },
  {
    title: "Las dos resistencias que faltan", level: "medio", lesson: 2, kind: "Mallas e intensidades", source: "Examen final",
    statement: "El condensador de $10\\,\\text{µF}$ tiene una carga de $1\\,\\text{mC}$ y por la resistencia de $30\\,\\Omega$ pasan $5\\,\\text{A}$. Halla $R_1$ y $R_2$ en régimen estacionario.",
    datos: true,
    steps: [
      f(r`V_C = \dfrac{Q}{C} = \dfrac{10^{-3}}{10^{-5}} = 100\,\text{V}`, "La carga nos da la tensión del condensador, que es la de 10 Ω."),
      f(r`I_a = \dfrac{V_C}{10} = 10\,\text{A}`, "Por 10 Ω y por R_2 pasa la misma corriente: el condensador no toma nada."),
      f(r`V_L - V_D = I_b\,(30 + 5) = 5 \cdot 35 = 175\,\text{V}`, "La rama de abajo está completa."),
      f(r`10\,(10 + R_2) = 175 \Rightarrow R_2 = 7{,}5\,\Omega`, "La rama de arriba tiene la misma tensión."),
      f(r`I = I_a + I_b = 15\,\text{A}`, "Por la pila pasa la suma de las dos ramas."),
      f(r`295 = 15 R_1 + 175 \Rightarrow R_1 = 8\,\Omega`, "La pila se reparte entre R_1 y las dos ramas."),
    ],
    answer: "R_1 = 8 Ω; R_2 = 7,5 Ω", answerTex: r`R_1 = 8\,\Omega; \quad R_2 = 7{,}5\,\Omega`,
  },
  {
    title: "Intensidades por dos pilas y carga", level: "reto", lesson: 3, kind: "Mallas e intensidades", source: "Examen parcial",
    statement: "El circuito está en régimen estacionario. a) Halla las intensidades que pasan por las dos pilas y su sentido. b) Halla la carga del condensador.",
    datos: true,
    steps: [
      f(r`R_d = R + \dfrac{2R \cdot 2R}{2R + 2R} = 2R`, "Reducimos la rama derecha: R en serie con dos de 2R en paralelo.", "a) Intensidades"),
      f(r`I_1 = \dfrac{\varepsilon - V}{2R}; \quad I_2 = \dfrac{\varepsilon - V}{2R}`, "Llamamos V a la tensión de N_1 respecto a N_2; las dos flechas salen del + de su pila."),
      f(r`I_1 + I_2 = \dfrac{V}{R} \Rightarrow \varepsilon - V = V \Rightarrow V = \dfrac{\varepsilon}{2}`, "En N_1 entran las dos y sale la de la resistencia central."),
      f(r`I_1 = I_2 = \dfrac{\varepsilon - \varepsilon/2}{2R} = \dfrac{\varepsilon}{4R}`, "Salen positivas: cada pila da corriente por su borne +."),
      f(r`Q = C\,V = \dfrac{C\,\varepsilon}{2}`, "El condensador está entre N_1 y N_2; la armadura de N_1 es la positiva.", "b) Carga"),
    ],
    answer: "I_1 = I_2 = ε/(4R); Q = Cε/2", answerTex: r`I_1 = I_2 = \dfrac{\varepsilon}{4R}; \quad Q = \dfrac{C\,\varepsilon}{2}`,
  },
  {
    title: "De paralelo a serie", level: "basico", lesson: 2, kind: "Series y paralelos", source: "Examen final",
    statement: "Tres resistencias en paralelo conectadas a una batería ideal llevan $2$, $4$ y $6\\,\\text{mA}$; la resistencia equivalente es $20\\,\\text{k}\\Omega$. ¿Qué intensidad pasará si se conectan en serie a la misma batería?",
    datos: true,
    steps: [
      f(r`I = 2 + 4 + 6 = 12\,\text{mA}`, "En paralelo la batería da la suma de las tres."),
      f(r`V = I\,R_{eq} = 12\,\text{mA} \cdot 20\,\text{k}\Omega = 240\,\text{V}`, "Con la equivalente obtenemos la tensión de la batería."),
      f(r`R_i = \dfrac{V}{I_i}: \quad 120,\; 60,\; 40\,\text{k}\Omega`, "Cada resistencia tiene los 240 V."),
      f(r`R_s = 120 + 60 + 40 = 220\,\text{k}\Omega`, "En serie se suman."),
      f(r`I_s = \dfrac{V}{R_s} = \dfrac{240}{220\,000} = \dfrac{12}{11}\,\text{mA}`, "La batería sigue siendo la misma."),
    ],
    answer: "12/11 mA", answerTex: r`I_s = \dfrac{12}{11}\,\text{mA} \approx 1{,}09\,\text{mA}`,
  },
  {
    title: "La misma lectura con dos interruptores", level: "medio", lesson: 2, kind: "Series y paralelos", source: "Examen final",
    statement: "El amperímetro marca la misma intensidad con los dos interruptores abiertos que con los dos cerrados. Halla $R$.",
    datos: true,
    steps: [
      f(r`R_{ab} = 300 + 50 + 100 = 450\,\Omega`, "Abiertos, R no está conectada y todo queda en serie.", "Abiertos"),
      f(r`I = \dfrac{1{,}5}{450} = \dfrac{1}{300}\,\text{A}`, "Esa es la lectura que debe repetirse."),
      f(r`R_c = 100 + \dfrac{300\,R}{300 + R}`, "Cerrados, el 2 puentea los 50 Ω y el 1 pone R en paralelo con 300 Ω.", "Cerrados"),
      f(r`V_p = 300\,I = 300 \cdot \dfrac{1}{300} = 1\,\text{V}`, "El amperímetro está en la rama de 300 Ω: su tensión es la del paralelo."),
      f(r`1{,}5 - 1 = 100\,I_t \Rightarrow I_t = 5\,\text{mA}`, "El resto de la pila cae en los 100 Ω."),
      f(r`R = \dfrac{V_p}{I_t - I} = \dfrac{1}{0{,}005 - 1/300} = 600\,\Omega`, "Por R va lo que no pasa por el amperímetro."),
    ],
    answer: "600 Ω", answerTex: r`R = 600\,\Omega`,
  },
  {
    title: "Dos alambres a 10 V", level: "basico", lesson: 1, kind: "Resistencia y campo", source: "Hoja de problemas",
    statement: "Dos alambres de $1\\,\\text{m}$ y $2\\,\\text{mm}$ de diámetro, con resistividades $10^{-6}$ y $2\\cdot 10^{-6}\\,\\Omega\\,\\text{m}$, se conectan a $10\\,\\text{V}$: 1) en serie; 2) en paralelo. Halla la densidad de corriente, el campo y la diferencia de potencial en cada uno.",
    datos: true,
    steps: [
      f(r`S = \pi\,(10^{-3})^2 = \pi \cdot 10^{-6}\,\text{m}^2; \quad R_1 = \dfrac{\rho_1 L}{S} = \dfrac{1}{\pi}\,\Omega; \quad R_2 = \dfrac{2}{\pi}\,\Omega`, "El radio es 1 mm.", "1) Serie"),
      f(r`J = \dfrac{I}{S} = \dfrac{10}{(R_1 + R_2)\,S} = \dfrac{10}{3 \cdot 10^{-6}} \approx 3{,}33 \cdot 10^{6}\,\text{A/m}^2`, "Pasa la misma corriente y tienen la misma sección."),
      f(r`E_i = \rho_i J: \quad E_1 \approx 3{,}33, \; E_2 \approx 6{,}67\,\text{V/m}; \quad V_i = E_i L: \; 3{,}33 \text{ y } 6{,}67\,\text{V}`, "Comprobamos que las dos tensiones suman 10 V."),
      f(r`V_1 = V_2 = 10\,\text{V}; \quad E = \dfrac{V}{L} = 10\,\text{V/m}`, "En paralelo cada alambre recibe los 10 V.", "2) Paralelo"),
      f(r`J_i = \dfrac{E}{\rho_i}: \quad J_1 = 10^{7}, \; J_2 = 5 \cdot 10^{6}\,\text{A/m}^2`, "Más corriente por el de menor resistividad."),
    ],
    answer: "serie: J ≈ 3,33·10⁶ A/m²; paralelo: E = 10 V/m", answerTex: r`J_{s} \approx 3{,}33 \cdot 10^{6}\,\text{A/m}^2; \quad J_{p} = 10^{7} \text{ y } 5 \cdot 10^{6}\,\text{A/m}^2`,
  },
  {
    title: "Cargar un condensador", level: "medio", lesson: 6, kind: "Transitorio RC",
    statement: "Un condensador de $10\\ \\mu\\text{F}$ descargado se conecta a $12$ V a través de $200$ k$\\Omega$. Halla τ, la carga y la corriente iniciales y finales, la carga en $t = \\tau$ y cuándo alcanza el 90 %.",
    steps: [
      { tex: String.raw`\tau = R C = 2 \cdot 10^5 \cdot 10^{-5} = 2\ \text{s}`, say: "La constante de tiempo." },
      { tex: String.raw`I_0 = \dfrac{12}{2 \cdot 10^5} = 60\ \mu\text{A}; \quad q_f = 10 \cdot 12 = 120\ \mu\text{C}`, say: "Al principio es un cable; al final, un corte." },
      { tex: String.raw`q(\tau) = 120 (1 - e^{-1}) \approx 75{,}9\ \mu\text{C}`, say: "Sustituimos t = τ.", fig: { from: 2 } },
      { tex: String.raw`1 - e^{-t/2} = 0{,}9 \Rightarrow t = 2 \ln 10 \approx 4{,}6\ \text{s}`, say: "Despejamos el tiempo." },
    ],
    answer: "τ = 2 s; 60 µA; 120 µC; 75,9 µC; 4,6 s", answerTex: String.raw`t_{90} \approx 4{,}6\ \text{s}`,
  },
  {
    title: "Descarga a través de una resistencia", level: "basico", lesson: 6, kind: "Transitorio RC",
    statement: "Un condensador de $5\\ \\mu\\text{F}$ cargado a $100$ V se descarga por $1$ M$\\Omega$. ¿Cuándo queda la mitad de la tensión y cuánta energía se disipa en total?",
    steps: [
      { tex: String.raw`\tau = 10^6 \cdot 5 \cdot 10^{-6} = 5\ \text{s}`, say: "La constante de tiempo." },
      { tex: String.raw`100 e^{-t/5} = 50 \Rightarrow t = 5 \ln 2 \approx 3{,}47\ \text{s}`, say: "La tensión cae como la carga.", fig: { from: 1 } },
      { tex: String.raw`U = \dfrac{1}{2} \cdot 5 \cdot 10^{-6} \cdot 100^2 = 25\ \text{mJ}`, say: "Toda la energía guardada acaba en la resistencia." },
    ],
    answer: "t ≈ 3,47 s; 25 mJ", answerTex: String.raw`t \approx 3{,}47\ \text{s}; \quad U = 25\ \text{mJ}`,
  },
  ...delLibro(EJ_OYE, "oye3-ejercicios"),
];

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function CircuitosEjercicios() {
  return <ExerciseNotebook id="oye3-ejercicios" title="Corriente continua y circuitos" level="Ondas y Electromagnetismo; Tema 3" exercises={EXERCISES} figures={FIGURES} />;
}
