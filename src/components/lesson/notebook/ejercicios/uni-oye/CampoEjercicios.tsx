"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_OYE } from "../../uni-extra/ej-oye";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { BarraFig, BaseFig, CilindroAbFig, DosEsferasFig, EjeXFig, HuecoCorazaFig, HuecoFig, LaminaGruesaFig, CuadranteFig, SectorFig, TerceraFig, CorazaFig } from "./CampoFiguras";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
const f = (from: number, step: ExerciseStep): ExerciseStep => ({ ...step, fig: { from } });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "La tercera carga", level: "basico", lesson: 1, kind: "Cargas puntuales", source: "Examen final",
    statement: "Hay una carga $-q$ en el punto $(-d, 0)$ y una carga $+q$ en $(0, -d)$. Se coloca una tercera carga en $(d, -d)$. a) ¿Cuánto debe valer para que el campo en el origen sea nulo? b) Razona su signo.",
    datos: true,
    steps: [
      f(0, s(r`\vec E_1 = k\,\dfrac{q}{d^2}\,(-\vec i)`, "El campo de la carga negativa apunta hacia ella.", "a) Valor")),
      f(1, s(r`\vec E_2 = k\,\dfrac{q}{d^2}\,\vec j`, "El de la positiva sale de ella: hacia arriba.")),
      f(2, s(r`\vec E_3 = -(\vec E_1 + \vec E_2) = k\,\dfrac{q}{d^2}\,(\vec i - \vec j)`, "Para que la suma sea cero, el tercer campo debe ser el opuesto.")),
      s(r`k\,\dfrac{|Q|}{(\sqrt{2}\,d)^2} = \sqrt{2}\,k\,\dfrac{q}{d^2}; \quad |Q| = 2\sqrt{2}\,q`, "Igualamos los módulos; Q está en la diagonal."),
      f(4, s(r`Q = -2\sqrt{2}\,q`, "Ese campo apunta hacia la tercera carga, así que es negativa.", "b) Signo")),
    ],
    answer: "Q = −2√2 q", answerTex: r`Q = -2\sqrt{2}\,q`,
  },
  {
    title: "Carga en la altura de un triángulo", level: "medio", lesson: 1, kind: "Cargas puntuales", source: "Examen final",
    statement: "Dos cargas $-q$ están en los extremos de la base de un triángulo equilátero de lado $l$. C es el vértice superior y O el punto medio de la base. En el segmento OC se coloca otra carga de valor absoluto $Q$, a distancia $d$ de O. Halla su signo y $d$ para que el campo en C sea nulo.",
    datos: true,
    steps: [
      f(0, s(r`E_{-} = k\,\dfrac{q}{l^2}`, "Cada carga negativa está a distancia l de C y tira hacia ella.")),
      f(1, s(r`E_{base} = 2\,E_{-}\cos 30^\circ = \sqrt{3}\,k\,\dfrac{q}{l^2}`, "Las horizontales se anulan y quedan las verticales, hacia abajo.")),
      f(2, s(r`E_Q = E_{base}\ \text{hacia arriba} \Rightarrow \text{carga } +Q`, "Necesitamos un campo hacia arriba en C desde una carga que está debajo: es positiva.")),
      s(r`k\,\dfrac{Q}{a^2} = \sqrt{3}\,k\,\dfrac{q}{l^2}; \quad a = l\,\sqrt{\dfrac{Q}{\sqrt{3}\,q}}`, "Llamamos a a la distancia de Q a C e igualamos."),
      s(r`d = \dfrac{\sqrt{3}}{2}\,l - a = l\left(\dfrac{\sqrt{3}}{2} - \sqrt{\dfrac{Q}{\sqrt{3}\,q}}\right)`, "Restamos de la altura. Sirve mientras d no salga negativa."),
    ],
    answer: "Carga positiva, +Q; d = l(√3/2 − √(Q/(√3 q)))", answerTex: r`\text{carga } +Q; \quad d = l\left(\dfrac{\sqrt{3}}{2} - \sqrt{\dfrac{Q}{\sqrt{3}\,q}}\right)`,
  },
  {
    title: "Dos cargas en el eje", level: "basico", lesson: 2, kind: "Potencial y trabajo", source: "Examen final",
    statement: "Una carga $q_1 = -4{,}00$ nC está en $x = 0{,}60$ m y una carga $q_2$ en $x = -1{,}20$ m. a) Halla $q_2$, con su signo, para que el campo en el origen valga 50 N/C hacia $+x$. b) Calcula el potencial en el origen. Toma $k = 9 \\cdot 10^9$ N·m²/C².",
    datos: true,
    steps: [
      f(0, s(r`E_1 = k\,\dfrac{|q_1|}{r_1^2} = 9\cdot 10^9\,\dfrac{4\cdot 10^{-9}}{0{,}60^2} = 100\ \text{N/C}`, "La carga negativa atrae: su campo va hacia +x.", "a) La carga")),
      f(1, s(r`E_2 = E - E_1 = 50 - 100 = -50\ \text{N/C}`, "Falta un campo de 50 N/C hacia la izquierda.")),
      f(2, s(r`|q_2| = \dfrac{|E_2|\,r_2^2}{k} = \dfrac{50\cdot 1{,}20^2}{9\cdot 10^9} = 8\cdot 10^{-9}\ \text{C}; \quad q_2 = -8{,}00\ \text{nC}`, "Apunta hacia q₂, que está a la izquierda: es negativa.")),
      s(r`V = k\left(\dfrac{q_1}{r_1} + \dfrac{q_2}{r_2}\right) = 9\cdot 10^9\left(\dfrac{-4}{0{,}60} + \dfrac{-8}{1{,}20}\right)10^{-9} = -120\ \text{V}`, "Los potenciales se suman con signo.", "b) Potencial"),
    ],
    answer: "q₂ = −8,00 nC; V = −120 V", answerTex: r`q_2 = -8{,}00\ \text{nC}; \quad V = -120\ \text{V}`,
  },
  {
    title: "Alambre en forma de sector", level: "medio", lesson: 3, kind: "Carga repartida", source: "Examen final",
    statement: "Un alambre con densidad lineal uniforme $\\lambda$ forma dos arcos de 90° de radios $R$ y $2R$ con centro en O, unidos por dos tramos rectos radiales de longitud $R$. Calcula el potencial en O.",
    datos: true,
    steps: [
      f(0, s(r`V_1 = k\,\dfrac{\lambda\,\pi R/2}{R} = \dfrac{\pi}{2}\,k\lambda`, "Arco pequeño: toda su carga está a distancia R.")),
      f(1, s(r`V_2 = k\,\dfrac{\lambda\,\pi R}{2R} = \dfrac{\pi}{2}\,k\lambda`, "Arco grande: doble longitud y doble distancia.")),
      f(2, s(r`V_3 = k\int_R^{2R} \dfrac{\lambda\,dr}{r} = k\lambda\ln 2`, "En un tramo radial la distancia cambia: integramos.")),
      s(r`V = V_1 + V_2 + 2\,V_3 = k\lambda\,(\pi + 2\ln 2) = \dfrac{\lambda\,(\pi + 2\ln 2)}{4\pi\varepsilon_0}`, "Sumamos las cuatro piezas, con dos tramos rectos iguales."),
    ],
    answer: "V = λ(π + 2 ln 2)/(4πε₀)", answerTex: r`V = \dfrac{\lambda\,(\pi + 2\ln 2)}{4\pi\varepsilon_0}`,
  },
  {
    title: "Campo de un cuadrante", level: "medio", lesson: 3, kind: "Carga repartida", source: "Examen final",
    statement: "Un cuarto de circunferencia de radio 64 cm, situado en el primer cuadrante y con centro en el origen O, tiene una carga de $+1{,}5$ nC repartida uniformemente. Calcula el vector campo eléctrico en O. Toma $k = 9 \\cdot 10^9$ N·m²/C².",
    datos: true,
    steps: [
      f(0, s(r`\lambda = \dfrac{Q}{\pi R/2} = \dfrac{2Q}{\pi R}`, "Repartimos la carga entre la longitud del cuadrante.")),
      f(1, s(r`E_x = -\dfrac{k\lambda}{R}\int_0^{\pi/2}\cos\theta\,d\theta = -\dfrac{k\lambda}{R}`, "Cada trozo empuja alejándose de sí; sumamos las componentes x.")),
      s(r`E_x = -\dfrac{2kQ}{\pi R^2} = -\dfrac{2\cdot 9\cdot 10^9\cdot 1{,}5\cdot 10^{-9}}{\pi\cdot 0{,}64^2} \approx -21\ \text{V/m}`, "Sustituimos λ y los datos en metros y culombios."),
      f(2, s(r`E_y = E_x; \quad \vec E \approx -21\,\vec i - 21\,\vec j\ \text{V/m}`, "La figura es simétrica respecto a la diagonal.")),
    ],
    answer: "E ≈ −21 i − 21 j V/m", answerTex: r`\vec E \approx -21\,\vec i - 21\,\vec j\ \text{V/m}`,
  },
  {
    title: "Bola hueca cargada", level: "basico", lesson: 4, kind: "Gauss en esferas", source: "Examen final",
    statement: "Una esfera de radio $2R$ tiene un hueco concéntrico de radio $R$. La parte maciza está cargada con densidad uniforme $\\rho$. Halla el campo en un punto P situado a $3R/2$ del centro.",
    datos: true,
    steps: [
      f(0, s(r`E\,4\pi r^2 = \dfrac{Q_{int}}{\varepsilon_0}`, "Elegimos una esfera de Gauss de radio r = 3R/2 por P.")),
      f(1, s(r`Q_{int} = \rho\,\dfrac{4}{3}\pi\,(r^3 - R^3) = \rho\,\dfrac{4}{3}\pi\,\dfrac{19}{8}R^3`, "Solo cuenta la carga entre el hueco y P.")),
      s(r`E = \dfrac{\rho\,(r^3 - R^3)}{3\,\varepsilon_0\,r^2}`, "Despejamos E."),
      f(2, s(r`E = \dfrac{\rho\,\frac{19}{8}R^3}{3\,\varepsilon_0\,\frac{9}{4}R^2} = \dfrac{19\,\rho R}{54\,\varepsilon_0}`, "Sustituimos r; con ρ positiva va hacia fuera.")),
    ],
    answer: "E = 19ρR/(54ε₀), radial", answerTex: r`E = \dfrac{19\,\rho R}{54\,\varepsilon_0}\ \text{radial}`,
  },
  {
    title: "Densidad que cae con el radio", level: "reto", lesson: 5, kind: "Gauss en esferas", source: "Examen final",
    statement: "Una esfera aislante de radio 15 cm tiene densidad $\\rho = 20/r$ nC/m³, con $r$ en metros. La rodea una capa conductora concéntrica de radios 45 y 65 cm con carga neta 1,17 nC. Halla el campo a: a) 25 cm; b) 50 cm; c) 75 cm. Toma $k = 9 \\cdot 10^9$ N·m²/C².",
    datos: true,
    steps: [
      f(0, s(r`Q(r) = \int_0^r \dfrac{20}{r}\,4\pi r^2\,dr = 40\pi r^2\ \text{nC}`, "Como ρ cambia, sumamos capas de volumen 4πr² dr.")),
      s(r`Q = 40\pi\cdot 0{,}15^2 = 0{,}9\pi \approx 2{,}83\ \text{nC}`, "Carga total de la esfera: hasta su radio."),
      f(1, s(r`E_a = k\,\dfrac{Q}{r^2} = 9\cdot 10^9\,\dfrac{2{,}83\cdot 10^{-9}}{0{,}25^2} \approx 407\ \text{N/C}`, "A 25 cm solo encerramos la esfera.", "a) 25 cm")),
      f(2, s(r`E_b = 0`, "A 50 cm estamos dentro del metal en equilibrio.", "b) 50 cm")),
      f(3, s(r`E_c = k\,\dfrac{Q + Q_c}{r^2} = 9\cdot 10^9\,\dfrac{(2{,}83 + 1{,}17)\cdot 10^{-9}}{0{,}75^2} \approx 64\ \text{N/C}`, "Fuera sumamos las dos cargas; los tres campos son radiales hacia fuera.", "c) 75 cm")),
    ],
    answer: "407 N/C; 0; 64 N/C", answerTex: r`E_a \approx 407\ \text{N/C}; \quad E_b = 0; \quad E_c \approx 64\ \text{N/C}`,
  },
  {
    title: "Barra dentro de una corteza cilíndrica", level: "medio", lesson: 6, kind: "Cilindros y láminas", source: "Examen final",
    statement: "Una barra cilíndrica aislante de radio 6 cm y 200 m de largo tiene $Q_1 = 2$ nC repartida en volumen. La rodea una corteza conductora coaxial de radio 10 cm, igual de larga, con carga $Q_2 = -4$ nC. Halla el campo a 5, 8 y 15 cm del eje y la carga de cada cara de la corteza. Toma $k = 9 \\cdot 10^9$ N·m²/C².",
    datos: true,
    steps: [
      f(0, s(r`\lambda_1 = \dfrac{Q_1}{L} = \dfrac{2\cdot 10^{-9}}{200} = 10^{-11}\ \text{C/m}`, "La barra es tan larga que la tratamos como infinita.")),
      f(1, s(r`E_5 = \dfrac{2k\lambda_1\,r}{R^2} = \dfrac{2\cdot 9\cdot 10^9\cdot 10^{-11}\cdot 0{,}05}{0{,}06^2} = 2{,}5\ \text{N/C}`, "A 5 cm estamos dentro: encerramos la fracción r²/R². Va hacia fuera.", "a) Campo")),
      f(2, s(r`E_8 = \dfrac{2k\lambda_1}{r} = \dfrac{0{,}18}{0{,}08} = 2{,}25\ \text{N/C}`, "A 8 cm encerramos toda la barra. Va hacia fuera.")),
      f(3, s(r`E_{15} = \dfrac{2k\,|\lambda_1 + \lambda_2|}{r} = \dfrac{0{,}18}{0{,}15} = 1{,}2\ \text{N/C}`, "Fuera sumamos: la carga neta es −2 nC, así que va hacia el eje.")),
      f(4, s(r`Q_{int} = -Q_1 = -2\ \text{nC}; \quad Q_{ext} = Q_2 - Q_{int} = -2\ \text{nC}`, "Dentro del metal E = 0: la cara interior compensa a la barra.", "b) Corteza")),
    ],
    answer: "2,5 y 2,25 N/C hacia fuera; 1,2 N/C hacia el eje; −2 nC en cada cara",
  },
  {
    title: "Lámina gruesa cargada", level: "medio", lesson: 6, kind: "Cilindros y láminas", source: "Examen final",
    statement: "Entre dos planos paralelos infinitos separados una distancia $e$ hay carga con densidad uniforme $\\rho > 0$. O está en el plano medio, B dentro a distancia $d$ de O y A fuera a distancia $e$ de la cara derecha. Demuestra que: a) $E_A = \\rho e/(2\\varepsilon_0)$; b) $E_B = \\rho d/\\varepsilon_0$. c) Calcula $V_O - V_A$.",
    datos: true,
    steps: [
      f(0, s(r`2\,E_A\,S = \dfrac{\rho\,e\,S}{\varepsilon_0}; \quad E_A = \dfrac{\rho\,e}{2\,\varepsilon_0}`, "Cilindro de Gauss con tapas fuera: abarca todo el espesor.", "a) Fuera")),
      f(1, s(r`2\,E_B\,S = \dfrac{\rho\,2d\,S}{\varepsilon_0}; \quad E_B = \dfrac{\rho\,d}{\varepsilon_0}`, "Las tapas van en −d y +d: encerramos un espesor 2d.", "b) Dentro")),
      f(2, s(r`V_O - V_A = \int_0^{e/2} \dfrac{\rho\,x}{\varepsilon_0}\,dx + \int_{e/2}^{3e/2} \dfrac{\rho\,e}{2\,\varepsilon_0}\,dx`, "A está en x = 3e/2: partimos el camino en la cara.", "c) Potencial")),
      s(r`V_O - V_A = \dfrac{\rho\,e^2}{8\,\varepsilon_0} + \dfrac{\rho\,e^2}{2\,\varepsilon_0} = \dfrac{5\,\rho\,e^2}{8\,\varepsilon_0}`, "Integramos y sumamos los dos tramos."),
    ],
    answer: "V_O − V_A = 5ρe²/(8ε₀)", answerTex: r`V_O - V_A = \dfrac{5\,\rho\,e^2}{8\,\varepsilon_0}`,
  },
  {
    title: "Potencial junto a un cilindro", level: "basico", lesson: 7, kind: "Potencial desde el campo", source: "Examen final",
    statement: "Un cilindro infinito de radio $R$ tiene densidad volúmica de carga uniforme $\\rho$. A y B están en la misma perpendicular al eje, a $2R$ y $5R$ de él. Halla $V_A - V_B$.",
    datos: true,
    steps: [
      f(0, s(r`E\,2\pi r L = \dfrac{\rho\,\pi R^2 L}{\varepsilon_0}; \quad E = \dfrac{\rho\,R^2}{2\,\varepsilon_0\,r}`, "Fuera del cilindro encerramos toda su sección.")),
      f(1, s(r`V_A - V_B = \int_{2R}^{5R} E\,dr`, "Integramos el campo de A a B, siguiendo el radio.")),
      f(2, s(r`V_A - V_B = \dfrac{\rho\,R^2}{2\,\varepsilon_0}\,\ln\dfrac{5}{2}`, "Sacamos las constantes; la integral de 1/r es un logaritmo.")),
    ],
    answer: "V_A − V_B = ρR² ln(5/2)/(2ε₀)", answerTex: r`V_A - V_B = \dfrac{\rho R^2}{2\varepsilon_0}\ln\dfrac{5}{2}`,
  },
  {
    title: "Dos esferas de signo contrario", level: "reto", lesson: 8, kind: "Superposición", source: "Examen final",
    statement: "Una esfera de centro O y radio $2R$ tiene densidad $+\\rho$; otra de centro O′ y radio $R$, densidad $-\\rho$. Con O en el origen, O′ está en $(4R, 3R)$. A es el punto $(4R, 0)$; B y C están en el segmento OO′, a $R$ y $3R$ de O. Halla: a) el campo y el potencial en A; b) el campo en B; c) el trabajo del campo sobre una carga $+q$ de A a C.",
    datos: true,
    steps: [
      f(0, s(r`\vec E_1 = \dfrac{\rho\,(2R)^3}{3\,\varepsilon_0\,(4R)^2}\,\vec i = \dfrac{\rho R}{6\,\varepsilon_0}\,\vec i`, "A está fuera de las dos. La grande empuja desde O.", "a) En A")),
      f(1, s(r`\vec E_2 = \dfrac{\rho\,R^3}{3\,\varepsilon_0\,(3R)^2}\,\vec j = \dfrac{\rho R}{27\,\varepsilon_0}\,\vec j`, "La negativa atrae hacia O′, que está justo encima.")),
      f(2, s(r`\vec E_A = \dfrac{\rho R}{6\,\varepsilon_0}\,\vec i + \dfrac{\rho R}{27\,\varepsilon_0}\,\vec j`, "Sumamos los dos vectores.")),
      s(r`V_A = \dfrac{\rho\,8R^3}{3\,\varepsilon_0\,4R} - \dfrac{\rho\,R^3}{3\,\varepsilon_0\,3R} = \dfrac{5\,\rho R^2}{9\,\varepsilon_0}`, "Sumamos los potenciales con su signo."),
      f(3, s(r`E_1 = \dfrac{\rho R}{3\,\varepsilon_0}; \quad E_2 = \dfrac{\rho\,R^3}{3\,\varepsilon_0\,(4R)^2} = \dfrac{\rho R}{48\,\varepsilon_0}`, "B está dentro de la grande y a 4R de O′.", "b) En B")),
      f(4, s(r`\vec E_B = \dfrac{17\,\rho R}{48\,\varepsilon_0}\,(0{,}8\,\vec i + 0{,}6\,\vec j)`, "Los dos apuntan de O hacia O′: se suman.")),
      f(5, s(r`V_C = \dfrac{\rho\,8R^3}{3\,\varepsilon_0\,3R} - \dfrac{\rho\,R^3}{3\,\varepsilon_0\,2R} = \dfrac{13\,\rho R^2}{18\,\varepsilon_0}`, "C está fuera de las dos: a 3R de O y 2R de O′.", "c) Trabajo")),
      s(r`W = q\,(V_A - V_C) = -\dfrac{q\,\rho R^2}{6\,\varepsilon_0}`, "Restamos inicial menos final."),
    ],
    answer: "W = −qρR²/(6ε₀)", answerTex: r`W_{AC} = -\dfrac{q\,\rho R^2}{6\,\varepsilon_0}`,
  },
  {
    title: "Esfera hueca dentro de una carcasa", level: "reto", lesson: 8, kind: "Superposición", source: "Examen final",
    statement: "Una esfera de radio $R_1$ con un hueco concéntrico de radio $R_0$ tiene en su parte maciza densidad uniforme $-\\rho$. La rodea una carcasa conductora descargada de radios $R_2$ y $R_3$. a) Halla el campo en el hueco, en la carga y fuera de ella. b) ¿Qué carga aparece en cada cara de la carcasa? c) ¿Cuál es su potencial? d) ¿Y si se pone además una carga $+q$ en el centro?",
    datos: true,
    steps: [
      f(0, s(r`r < R_0: \quad E = 0`, "En el hueco no encerramos carga.", "a) Campo")),
      f(1, s(r`R_0 < r < R_1: \quad E = -\dfrac{\rho\,(r^3 - R_0^3)}{3\,\varepsilon_0\,r^2}`, "Encerramos la carga entre R_0 y r; el signo menos apunta al centro.")),
      f(2, s(r`r > R_1: \quad E = -\dfrac{\rho\,(R_1^3 - R_0^3)}{3\,\varepsilon_0\,r^2}`, "Encerramos toda la carga. Dentro del metal, en cambio, E = 0.")),
      f(3, s(r`Q = \rho\,\dfrac{4}{3}\pi\,(R_1^3 - R_0^3); \quad Q_{R_2} = +Q; \quad Q_{R_3} = -Q`, "La cara interior compensa; como está descargada, fuera queda lo contrario.", "b) Cargas")),
      s(r`V = -\dfrac{k\,Q}{R_3} = -\dfrac{\rho\,(R_1^3 - R_0^3)}{3\,\varepsilon_0\,R_3}`, "Desde fuera vemos la carga total −Q; el metal tiene el potencial de R_3.", "c) Potencial"),
      f(4, s(r`V' = k\,\dfrac{q - Q}{R_3}`, "Al añadir q en el centro, la carga total pasa a ser q − Q.", "d) Con carga")),
    ],
    answer: "V = −kQ/R₃; con q, V = k(q − Q)/R₃", answerTex: r`V = -\dfrac{kQ}{R_3}; \quad V' = \dfrac{k(q-Q)}{R_3}`,
  },
  ...delLibro(EJ_OYE, "oye1-ejercicios"),
];

const DIBUJOS: Record<string, ExerciseFigure> = {
  "La tercera carga": TerceraFig,
  "Carga en la altura de un triángulo": BaseFig,
  "Dos cargas en el eje": EjeXFig,
  "Alambre en forma de sector": SectorFig,
  "Campo de un cuadrante": CuadranteFig,
  "Bola hueca cargada": HuecoFig,
  "Densidad que cae con el radio": CorazaFig,
  "Barra dentro de una corteza cilíndrica": BarraFig,
  "Lámina gruesa cargada": LaminaGruesaFig,
  "Potencial junto a un cilindro": CilindroAbFig,
  "Dos esferas de signo contrario": DosEsferasFig,
  "Esfera hueca dentro de una carcasa": HuecoCorazaFig,
};
export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function CampoEjercicios() {
  return <ExerciseNotebook id="oye1-ejercicios" title="Campo y potencial eléctrico" level="Ondas y Electromagnetismo; Tema 1" exercises={EXERCISES} figures={FIGURES} />;
}
