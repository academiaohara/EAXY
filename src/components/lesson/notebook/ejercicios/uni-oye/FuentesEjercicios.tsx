"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { Coaxial, CuatroArcos, Cuadrado, DosHilos, EspiraHilo, HiloTubo, Sector, Semicirculos, Solenoide5, Toroide5, TresD, Triangulo } from "./FuentesFiguras";

const r = String.raw;
const s = (tex: string, say: string, from: number, part?: string): ExerciseStep => ({ tex, say, fig: { from }, ...(part ? { part } : {}) });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Dos hilos y el origen", level: "basico", lesson: 2, kind: "Varios hilos", source: "Examen final",
    statement: "Dos hilos muy largos, perpendiculares al plano $xy$, llevan corriente entrante. El hilo 1, con 4 A, pasa por (0; 0,4) m y el hilo 2, con 5 A, por (0,3; 0,4) m. Halla el vector $\\vec B$ en el origen.",
    datos: true,
    steps: [
      s(r`\vec B_1 = \dfrac{\mu_0 I_1}{2\pi d_1}(-\hat i) = -\dfrac{\mu_0 \cdot 4}{2\pi \cdot 0{,}4}\hat i = -\dfrac{5\mu_0}{\pi}\hat i`, "Hilo 1, a 0,4 m: su campo en O va hacia la izquierda.", 0),
      s(r`\vec B_2 = \dfrac{\mu_0 \cdot 5}{2\pi \cdot 0{,}5}(-0{,}8\,\hat i + 0{,}6\,\hat j) = \dfrac{\mu_0}{\pi}(-4\,\hat i + 3\,\hat j)`, "Hilo 2, a 0,5 m: su campo es perpendicular a la recta que lo une con O.", 1),
      s(r`\vec B = \vec B_1 + \vec B_2 = \dfrac{\mu_0}{\pi}(-9\,\hat i + 3\,\hat j)\ \text{T}`, "Sumamos componente a componente.", 2),
    ],
    answer: "B = (μ₀/π)(−9i + 3j) T", answerTex: r`\vec B = \dfrac{\mu_0}{\pi}(-9\,\hat i + 3\,\hat j)\ \text{T}`,
  },
  {
    title: "Cuatro hilos en un cuadrado", level: "medio", lesson: 2, kind: "Varios hilos", source: "Examen parcial",
    statement: "Cuatro hilos muy largos, perpendiculares al plano $xy$, pasan por los vértices de un cuadrado de lado $a$ y todos llevan $I$. En A (arriba izquierda) y B (abajo izquierda) la corriente sale; en C (abajo derecha) y D (arriba derecha) entra. Halla $\\vec B$ en el centro O.",
    datos: true,
    steps: [
      s(r`B_1 = \dfrac{\mu_0 I}{2\pi d} \; ; \quad d = \dfrac{a}{\sqrt 2} \Rightarrow B_1 = \dfrac{\mu_0 I}{\sqrt 2\,\pi a}`, "Los cuatro hilos están a media diagonal de O: mismo módulo.", 0),
      s(r`\hat b_A = \dfrac{\hat i + \hat j}{\sqrt 2} \; ; \quad \hat b_B = \dfrac{-\hat i + \hat j}{\sqrt 2}`, "Cada campo es perpendicular a su diagonal.", 0),
      s(r`\hat b_C = \dfrac{\hat i + \hat j}{\sqrt 2} \; ; \quad \hat b_D = \dfrac{-\hat i + \hat j}{\sqrt 2}`, "Los hilos entrantes repiten las mismas direcciones.", 1),
      s(r`\vec B = B_1 \dfrac{4}{\sqrt 2}\,\hat j = \dfrac{\mu_0 I}{\sqrt 2\,\pi a}\cdot\dfrac{4}{\sqrt 2}\,\hat j = \dfrac{2\mu_0 I}{\pi a}\,\hat j`, "Las componentes x se anulan y las y se suman.", 2),
    ],
    answer: "B = 2μ₀I/(πa) j", answerTex: r`\vec B = \dfrac{2\mu_0 I}{\pi a}\,\hat j`,
  },
  {
    title: "Dos hilos en el espacio y un electrón", level: "reto", lesson: 1, kind: "Varios hilos", source: "Examen final",
    statement: "Un hilo muy largo, paralelo al eje $y$, pasa por $x = 4$ m, $z = 3$ m y lleva 5 A hacia $+y$. Otro, paralelo al eje $z$, pasa por $x = 1$ m, $y = 2$ m y lleva 2 A hacia $-z$. a) Halla $\\vec B$ en el origen O. b) Halla la aceleración de un electrón que pasa por O con $v = 3$ m/s hacia $+x$. Datos: $q = -1{,}6\\cdot10^{-19}$ C; $m = 9{,}1\\cdot10^{-31}$ kg.",
    datos: true,
    steps: [
      s(r`\vec B_1 = \dfrac{\mu_0 \cdot 5}{2\pi \cdot 5}(-0{,}6\,\hat i + 0{,}8\,\hat k) = (-1{,}2\,\hat i + 1{,}6\,\hat k)\cdot 10^{-7}\ \text{T}`, "Distancia al hilo 1: 5 m. Su dirección sale de j × u, con u = (−0,8; 0; −0,6).", 0, "a) Campo en O"),
      s(r`\vec B_2 = \dfrac{\mu_0 \cdot 2}{2\pi \sqrt 5}\cdot\dfrac{-2\,\hat i + \hat j}{\sqrt 5} = (-1{,}6\,\hat i + 0{,}8\,\hat j)\cdot 10^{-7}\ \text{T}`, "Distancia al hilo 2: √5 m. La corriente va hacia −z.", 1),
      s(r`\vec B = \vec B_1 + \vec B_2 = (-2{,}8\,\hat i + 0{,}8\,\hat j + 1{,}6\,\hat k)\cdot 10^{-7}\ \text{T}`, "Sumamos los dos campos.", 2),
      s(r`\vec v \times \vec B = 3\,\hat i \times \vec B = (-4{,}8\,\hat j + 2{,}4\,\hat k)\cdot 10^{-7}`, "Producto vectorial; la componente x de B no cuenta.", 3, "b) Aceleración"),
      s(r`\vec a = \dfrac{q\,\vec v \times \vec B}{m} \approx (8{,}44\,\hat j - 4{,}22\,\hat k)\cdot 10^{4}\ \text{m/s}^2`, "La carga negativa cambia los dos signos.", 4),
    ],
    answer: "a ≈ (8,44j − 4,22k)·10⁴ m/s²", answerTex: r`\vec a \approx (8{,}44\,\hat j - 4{,}22\,\hat k)\cdot 10^{4}\ \text{m/s}^2`,
  },
  {
    title: "Espira en forma de sector", level: "basico", lesson: 3, kind: "Arcos y espiras", source: "Examen final",
    statement: "Una espira del plano $xy$ está formada por dos radios y un arco de radio $R$ y amplitud $\\pi/4$, con centro en O. Lleva una corriente $I$ antihoraria. Halla $\\vec B$ en O por Biot y Savart.",
    datos: true,
    steps: [
      s(r`d\vec l \parallel \hat r \Rightarrow d\vec B = \dfrac{\mu_0 I}{4\pi}\dfrac{d\vec l \times \hat r}{r^2} = 0`, "En los dos radios, el hilo apunta al punto O.", 0),
      s(r`B = \dfrac{\mu_0 I}{4\pi R^2}\int dl = \dfrac{\mu_0 I}{4\pi R^2}\cdot R\,\dfrac{\pi}{4} = \dfrac{\mu_0 I}{16 R}`, "En el arco, dl es perpendicular al radio y la longitud es Rπ/4.", 1),
      s(r`\vec B = \dfrac{\mu_0 I}{16 R}\,\hat k`, "Giro antihorario: el campo sale del plano.", 1),
    ],
    answer: "B = μ₀I/(16R) k", answerTex: r`\vec B = \dfrac{\mu_0 I}{16 R}\,\hat k`,
  },
  {
    title: "Dos semicircunferencias concéntricas", level: "medio", lesson: 3, kind: "Arcos y espiras", source: "Examen parcial",
    statement: "Un circuito con $I = 10$ A tiene dos semicircunferencias de centro O, de radios $R_1 = 0{,}4$ m y $R_2 = 0{,}8$ m, en el mismo lado, unidas por dos tramos radiales. En la pequeña la corriente es antihoraria y en la grande, horaria. Halla $\\vec B$ en O.",
    datos: true,
    steps: [
      s(r`B_1 = \dfrac{\mu_0 I}{4 R_1} \quad (\text{sale})`, "Los tramos radiales no aportan. El arco pequeño gira antihorario.", 0),
      s(r`B_2 = \dfrac{\mu_0 I}{4 R_2} \quad (\text{entra})`, "El arco grande gira horario: campo contrario.", 1),
      s(r`\vec B = \dfrac{\mu_0 I}{4}\left(\dfrac{1}{R_1} - \dfrac{1}{R_2}\right)\hat k = \dfrac{4\pi\cdot10^{-7}\cdot 10}{4}\left(\dfrac{1}{0{,}4} - \dfrac{1}{0{,}8}\right)\hat k`, "Restamos, porque van en sentidos opuestos.", 2),
      s(r`\vec B = 1{,}25\,\pi\cdot 10^{-6}\,\hat k \approx 3{,}93\cdot10^{-6}\,\hat k\ \text{T}`, "Operamos: gana el arco más cercano.", 2),
    ],
    answer: "B ≈ 3,93 µT k", answerTex: r`\vec B \approx 3{,}93\cdot10^{-6}\,\hat k\ \text{T}`,
  },
  {
    title: "Arcos de dos radios", level: "medio", lesson: 3, kind: "Arcos y espiras", source: "Examen final",
    statement: "Una espira con corriente $I$ antihoraria está formada por un cuarto de circunferencia de radio $2R$ (arriba) y tres cuartos de radio $R$, con el mismo centro O, cerrados por dos tramos radiales. Halla $B$ en O.",
    datos: true,
    steps: [
      s(r`B_a = \dfrac{\mu_0 I\,\theta}{4\pi\,(2R)} = \dfrac{\mu_0 I}{4\pi\cdot 2R}\cdot\dfrac{\pi}{2} = \dfrac{\mu_0 I}{16 R}`, "Arco grande: un cuarto de vuelta con radio 2R.", 0),
      s(r`B_b = \dfrac{\mu_0 I}{4\pi R}\cdot\dfrac{3\pi}{2} = \dfrac{3\mu_0 I}{8 R}`, "Arco pequeño: tres cuartos de vuelta con radio R.", 1),
      s(r`B = B_a + B_b = \dfrac{\mu_0 I}{16 R} + \dfrac{6\mu_0 I}{16 R} = \dfrac{7\mu_0 I}{16 R} \quad (\text{sale})`, "Los dos giran antihorario: se suman.", 2),
    ],
    answer: "B = 7μ₀I/(16R), saliente", answerTex: r`B = \dfrac{7\mu_0 I}{16 R}\ (\text{sale})`,
  },
  {
    title: "Hilo dentro de un cilindro hueco", level: "medio", lesson: 4, kind: "Ley de Ampère", source: "Examen final",
    statement: "Un cable coaxial tiene un conductor macizo de radio $R$ y un cilindro hueco de radios $2R$ y $3R$. Llevan corrientes $I$ opuestas, repartidas por igual. a) Halla $B$ a la distancia $3R/2$ del eje. b) Halla $B$ en las demás regiones.",
    datos: true,
    steps: [
      s(r`B\cdot 2\pi r = \mu_0 I \; ; \quad r = \dfrac{3R}{2} \Rightarrow B = \dfrac{\mu_0 I}{2\pi\cdot 3R/2} = \dfrac{\mu_0 I}{3\pi R}`, "Entre los conductores solo encerramos la corriente del centro.", 0, "a) En 3R/2"),
      s(r`r<R: \quad I_{enc} = I\dfrac{r^2}{R^2} \Rightarrow B = \dfrac{\mu_0 I r}{2\pi R^2}`, "Dentro del macizo cuenta la fracción de área.", 1, "b) Resto de regiones"),
      s(r`2R<r<3R: \quad I_{enc} = I - I\dfrac{r^2-4R^2}{5R^2} = I\,\dfrac{9R^2-r^2}{5R^2}`, "En el hueco restamos la parte de la corriente contraria que queda dentro.", 2),
      s(r`B = \dfrac{\mu_0 I_{enc}}{2\pi r} = \dfrac{\mu_0 I\,(9R^2-r^2)}{10\pi R^2 r}`, "Aplicamos Ampère con esa corriente.", 3),
      s(r`r>3R: \quad I_{enc} = I - I = 0 \Rightarrow B = 0`, "Fuera, las dos corrientes se anulan.", 4),
    ],
    answer: "B = μ₀I/(3πR) en 3R/2", answerTex: r`B\left(\tfrac{3R}{2}\right) = \dfrac{\mu_0 I}{3\pi R}`,
  },
  {
    title: "Un hilo y un tubo", level: "reto", lesson: 4, kind: "Ley de Ampère", source: "Examen final",
    statement: "Un hilo fino en el origen y un tubo conductor de radios 2 cm y 3 cm, con eje en (6, 0) cm, son paralelos y muy largos. Cada uno lleva 4 A hacia fuera del plano; en el tubo la densidad es uniforme. Halla $\\vec B$ en el punto P (6, 5) cm.",
    datos: true,
    steps: [
      s(r`\vec B_t = -\dfrac{\mu_0 \cdot 4}{2\pi \cdot 0{,}05}\,\hat i = -\dfrac{40\mu_0}{\pi}\,\hat i`, "P está fuera del tubo, a 5 cm de su eje: el tubo actúa como un hilo.", 0),
      s(r`d = \sqrt{6^2+5^2} = \sqrt{61}\ \text{cm} \; ; \quad \hat k \times \hat u = \dfrac{-5\,\hat i + 6\,\hat j}{\sqrt{61}}`, "Distancia y dirección del campo del hilo.", 1),
      s(r`\vec B_h = \dfrac{\mu_0 \cdot 4}{2\pi\cdot\sqrt{61}/100}\cdot\dfrac{-5\,\hat i + 6\,\hat j}{\sqrt{61}} = \dfrac{\mu_0}{\pi}\left(-\dfrac{1000}{61}\,\hat i + \dfrac{1200}{61}\,\hat j\right)`, "Las dos raíces se multiplican y queda 61.", 2),
      s(r`\vec B = \vec B_t + \vec B_h = \dfrac{10\mu_0}{\pi}\left(-\dfrac{344}{61}\,\hat i + \dfrac{120}{61}\,\hat j\right)\ \text{T}`, "Sumamos: 40 = 2440/61.", 3),
    ],
    answer: "B = (10μ₀/π)(−344i + 120j)/61 T", answerTex: r`\vec B = \dfrac{10\mu_0}{\pi}\left(-\dfrac{344}{61}\,\hat i + \dfrac{120}{61}\,\hat j\right)\ \text{T}`,
  },
  {
    title: "Espiras y cable de un solenoide", level: "basico", lesson: 5, kind: "Solenoide y toroide", source: "Examen final",
    statement: "Se enrolla un solenoide sobre un tubo de 2,5 cm de radio y 120 cm de largo. Con 1,0 A, el campo en el centro es 3,8 mT. ¿Cuántas espiras tiene y qué longitud de hilo se ha usado?",
    datos: true,
    steps: [
      s(r`B = \mu_0 \dfrac{N}{\ell} I \Rightarrow N = \dfrac{B\,\ell}{\mu_0 I}`, "Despejamos las espiras del campo de un solenoide largo.", 0),
      s(r`N = \dfrac{3{,}8\cdot10^{-3}\cdot 1{,}2}{4\pi\cdot10^{-7}\cdot 1{,}0} \approx 3630`, "Pasamos todo al sistema internacional.", 1),
      s(r`L_{hilo} = N\cdot 2\pi r = \dfrac{B\,\ell}{\mu_0 I}\cdot 2\pi r = \dfrac{3{,}8\cdot10^{-3}\cdot 1{,}2\cdot 0{,}025}{2\cdot10^{-7}} = 570\ \text{m}`, "Cada espira gasta una circunferencia; π se simplifica.", 2),
    ],
    answer: "N ≈ 3630 espiras; 570 m de hilo", answerTex: r`N \approx 3630 \; ; \quad L_{hilo} = 570\ \text{m}`,
  },
  {
    title: "Toroide de sección rectangular", level: "medio", lesson: 5, kind: "Solenoide y toroide", source: "Examen final",
    statement: "Un toroide de sección rectangular, con radios interior $a$ y exterior $b$ y altura $c$, tiene $N$ espiras con corriente $I$. a) Halla $B$ por Ampère para $r<a$, $a<r<b$ y $r>b$. b) Halla su autoinducción.",
    datos: true,
    steps: [
      s(r`a<r<b: \quad B\cdot 2\pi r = \mu_0 N I \Rightarrow B = \dfrac{\mu_0 N I}{2\pi r}`, "La curva del núcleo encierra las N corrientes interiores.", 0, "a) Campo"),
      s(r`r<a: \ I_{enc}=0 \; ; \quad r>b: \ I_{enc}=NI-NI=0 \Rightarrow B=0`, "En el hueco no hay corriente y fuera se anulan.", 1),
      s(r`\Phi = \int_a^b \dfrac{\mu_0 N I}{2\pi r}\, c\, dr = \dfrac{\mu_0 N I c}{2\pi}\ln\dfrac{b}{a}`, "Integramos el flujo de una espira por franjas.", 2, "b) Autoinducción"),
      s(r`L = \dfrac{N\Phi}{I} = \dfrac{\mu_0 N^2 c}{2\pi}\ln\dfrac{b}{a}`, "Sumamos las N espiras y dividimos entre la corriente.", 3),
    ],
    answer: "L = (μ₀N²c/2π) ln(b/a)", answerTex: r`L = \dfrac{\mu_0 N^2 c}{2\pi}\ln\dfrac{b}{a}`,
  },
  {
    title: "Tres hilos en un triángulo", level: "medio", lesson: 6, kind: "Fuerza entre corrientes", source: "Examen final",
    statement: "Tres hilos paralelos muy largos pasan por los vértices de un triángulo equilátero de 10 cm de lado; cada uno lleva 15 A. En el vértice superior (1) la corriente sale y en los dos inferiores (2 y 3) entra. a) Halla la fuerza por unidad de longitud sobre el hilo 1. b) Halla $\\vec B$ donde está el hilo 1.",
    datos: true,
    steps: [
      s(r`f = \dfrac{\mu_0 I^2}{2\pi d} = \dfrac{2\cdot10^{-7}\cdot 15^2}{0{,}1} = 4{,}5\cdot10^{-4}\ \text{N/m}`, "Cada hilo inferior repele al superior: corrientes opuestas.", 0, "a) Fuerza"),
      s(r`\dfrac{\vec F}{\ell} = 2 f \cos 30^\circ\,\hat j = 4{,}5\sqrt 3\cdot10^{-4}\,\hat j \approx 7{,}8\cdot10^{-4}\,\hat j\ \text{N/m}`, "Sumamos: las componentes horizontales se anulan.", 1),
      s(r`\dfrac{\vec F}{\ell} = I\,\hat k \times \vec B \Rightarrow \vec B = \dfrac{F/\ell}{I}\,\hat i = 3\sqrt 3\cdot10^{-5}\,\hat i \approx 5{,}2\cdot10^{-5}\,\hat i\ \text{T}`, "Despejamos B; la dirección que hace salir la fuerza hacia arriba es +x.", 2, "b) Campo"),
    ],
    answer: "F/ℓ ≈ 7,8·10⁻⁴ j N/m; B ≈ 5,2·10⁻⁵ i T", answerTex: r`\dfrac{\vec F}{\ell} \approx 7{,}8\cdot10^{-4}\,\hat j\ \text{N/m} \; ; \quad \vec B \approx 5{,}2\cdot10^{-5}\,\hat i\ \text{T}`,
  },
  {
    title: "Espira circular y cable recto", level: "reto", kind: "Problema completo", source: "Examen final",
    statement: "Una espira de radio $R$ en el plano $xy$, centrada en O, lleva $I_1$ antihoraria. En el mismo plano, un cable recto en $x = 3R/2$ lleva $I_2$ hacia $+y$. a) Halla $\\vec B$ en O. b) En O se coloca una espira pequeña de radio $r \\ll R$ en el plano $yz$, con corriente $I_3$ y momento hacia $+x$: halla el momento de fuerzas sobre ella. c) Sin $I_3$, la pequeña se pone en el plano $xy$, concéntrica, e $I_2 = I_0 e^{-t/\\tau}$: halla la fem inducida y su sentido.",
    datos: true,
    steps: [
      s(r`\vec B_1 = \dfrac{\mu_0 I_1}{2R}\,\hat k`, "Centro de una espira: antihoraria, campo saliente.", 0, "a) Campo en O"),
      s(r`\vec B = \vec B_1 + \dfrac{\mu_0 I_2}{2\pi\cdot 3R/2}\,\hat k = \dfrac{\mu_0}{R}\left(\dfrac{I_1}{2} + \dfrac{I_2}{3\pi}\right)\hat k`, "El cable está a 3R/2 y a su izquierda el campo también sale.", 1),
      s(r`\vec m = I_3\,\pi r^2\,\hat i`, "La espira pequeña es casi un punto: basta su momento magnético.", 2, "b) Momento"),
      s(r`\vec M = \vec m \times \vec B = -\dfrac{\mu_0 \pi r^2 I_3}{R}\left(\dfrac{I_1}{2} + \dfrac{I_2}{3\pi}\right)\hat j`, "Como i × k = −j, el momento va hacia −y.", 3),
      s(r`\Phi = \pi r^2 B = \dfrac{\pi r^2 \mu_0}{R}\left(\dfrac{I_1}{2} + \dfrac{I_0 e^{-t/\tau}}{3\pi}\right)`, "Flujo en la espira pequeña, ahora en el plano xy.", 4, "c) Fem inducida"),
      s(r`\varepsilon = -\dfrac{d\Phi}{dt} = \dfrac{\mu_0 r^2 I_0}{3 R \tau}\, e^{-t/\tau} \quad (\text{antihoraria})`, "El flujo saliente disminuye: la corriente inducida lo refuerza.", 5),
    ],
    answer: "ε = μ₀r²I₀e^(−t/τ)/(3Rτ), antihoraria", answerTex: r`\varepsilon = \dfrac{\mu_0 r^2 I_0}{3R\tau}\,e^{-t/\tau}`,
  },
];

const DIBUJOS: Record<string, ExerciseFigure> = {
  "Dos hilos y el origen": DosHilos,
  "Cuatro hilos en un cuadrado": Cuadrado,
  "Dos hilos en el espacio y un electrón": TresD,
  "Espira en forma de sector": Sector,
  "Dos semicircunferencias concéntricas": Semicirculos,
  "Arcos de dos radios": CuatroArcos,
  "Hilo dentro de un cilindro hueco": Coaxial,
  "Un hilo y un tubo": HiloTubo,
  "Espiras y cable de un solenoide": Solenoide5,
  "Toroide de sección rectangular": Toroide5,
  "Tres hilos en un triángulo": Triangulo,
  "Espira circular y cable recto": EspiraHilo,
};

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function FuentesEjercicios() {
  return <ExerciseNotebook id="oye5-ejercicios" title="Fuentes del campo magnético" level="Ondas y Electromagnetismo; Tema 5" exercises={EXERCISES} figures={FIGURES} />;
}
