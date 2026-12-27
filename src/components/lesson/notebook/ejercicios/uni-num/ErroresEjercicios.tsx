"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_NUM } from "../../uni-extra/ej-num";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { BarrasFigure, CocienteFigure, PuntoMedioFigure, VecinosFigure } from "./ErroresFiguras";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });

/** Una fila de la tabla: operación y [valor, cuenta en TeX] con todas las cifras, con 4 y su error relativo. */
type Fila = { op: string; todas: [string, string]; cuatro: [string, string]; error: [string, string] };

const FILAS_1: Fila[] = [
  { op: "ac", todas: ["106,05", r`105 \cdot 1{,}01 = 106{,}05`], cuatro: ["106,1", r`106{,}05 \to 106{,}1`], error: ["0,047 %", r`\dfrac{0{,}05}{106{,}05} \approx 0{,}00047`] },
  { op: "bd", todas: ["−101", r`-100 \cdot 1{,}01 = -101`], cuatro: ["−101,0", r`-101 \to -101{,}0`], error: ["0 %", r`\dfrac{0}{101} = 0`] },
  { op: "ac + bd", todas: ["5,05", r`106{,}05 - 101 = 5{,}05`], cuatro: ["5,100", r`106{,}1 - 101{,}0 = 5{,}100`], error: ["0,99 %", r`\dfrac{0{,}05}{5{,}05} \approx 0{,}0099`] },
  { op: "c² = d²", todas: ["1,0201", r`1{,}01^2 = 1{,}0201`], cuatro: ["1,020", r`1{,}0201 \to 1{,}020`], error: ["0,0098 %", r`\dfrac{0{,}0001}{1{,}0201} \approx 0{,}000098`] },
  { op: "c² + d²", todas: ["2,0402", r`1{,}0201 + 1{,}0201 = 2{,}0402`], cuatro: ["2,040", r`1{,}020 + 1{,}020 = 2{,}040`], error: ["0,0098 %", r`\dfrac{0{,}0002}{2{,}0402} \approx 0{,}000098`] },
  { op: "R", todas: ["2,475248", r`\dfrac{5{,}05}{2{,}0402} \approx 2{,}475248`], cuatro: ["2,500", r`\dfrac{5{,}100}{2{,}040} = 2{,}500`], error: ["1 %", r`\dfrac{|2{,}475248 - 2{,}500|}{2{,}475248} \approx 0{,}010`] },
];
const FILAS_2: Fila[] = [
  { op: "a + b", todas: ["5", r`105 - 100 = 5`], cuatro: ["5,000", r`105{,}0 - 100{,}0 = 5{,}000`], error: ["0 %", r`\dfrac{0}{5} = 0`] },
  { op: "(a + b)/c", todas: ["4,950495", r`\dfrac{5}{1{,}01} \approx 4{,}950495`], cuatro: ["4,950", r`\dfrac{5{,}000}{1{,}010} \to 4{,}950`], error: ["0,01 %", r`\dfrac{0{,}000495}{4{,}950495} \approx 0{,}0001`] },
  { op: "R", todas: ["2,475248", r`\dfrac{4{,}950495}{2} \approx 2{,}475248`], cuatro: ["2,475", r`\dfrac{4{,}950}{2} = 2{,}475`], error: ["0,01 %", r`\dfrac{0{,}000248}{2{,}475248} \approx 0{,}0001`] },
];

const COLUMNAS = ["todas las cifras", "4 dígitos", "error relativo"];
function tabla(id: string, title: string, filas: Fila[], say: string, part: string): ExerciseStep {
  return {
    say,
    part,
    walk: {
      tables: [{ id, title, cols: COLUMNAS, rows: filas.map((f, i) => ({ key: String(i), label: f.op })), given: {} }],
      cells: filas.flatMap((f, i) =>
        [f.todas, f.cuatro, f.error].map(([value, num], col) => ({
          table: id,
          row: String(i),
          col,
          value,
          label: `${f.op}; ${COLUMNAS[col]}`,
          sym: col === 0 ? r`v` : col === 1 ? r`v_4 = fl(\ldots)` : r`e_r = \dfrac{|v - v_4|}{|v|}`,
          num,
          why: col === 0 ? "Calculadora, sin redondear." : col === 1 ? "Operamos con los valores de 4 cifras y redondeamos." : "Comparamos las dos columnas.",
          src: col === 2 ? [{ table: id, row: String(i), col: 0 }, { table: id, row: String(i), col: 1 }] : [],
        })),
      ),
    },
  };
}

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Dos datos redondeados", level: "basico", lesson: 1, kind: "Cotas de error", source: "Examen parcial",
    statement: "Los números $5{,}12$ y $2{,}1$ son aproximaciones obtenidas por redondeo. Da una cota del error absoluto y otra del error relativo de cada una.",
    steps: [
      s(r`\delta_1 = \dfrac{1}{2} \cdot 10^{-2} = 0{,}005; \quad \delta_2 = \dfrac{1}{2} \cdot 10^{-1} = 0{,}05`, "La cota absoluta es media unidad de la última cifra escrita."),
      s(r`x_1 \in [5{,}115;\; 5{,}125); \quad x_2 \in [2{,}05;\; 2{,}15)`, "Escribimos dónde puede estar cada valor exacto."),
      s(r`e_r(x_1) \le \dfrac{\delta_1}{|a_1| - \delta_1} = \dfrac{0{,}005}{5{,}115} \approx 0{,}00098`, "Dividimos entre el menor valor posible."),
      s(r`e_r(x_2) \le \dfrac{\delta_2}{|a_2| - \delta_2} = \dfrac{0{,}05}{2{,}05} \approx 0{,}0244`, "Lo mismo con el segundo dato: es mucho peor porque tiene menos cifras."),
    ],
    answer: "e ≤ 0,005 y 0,05",
    answerTex: r`e \le 0{,}005 \text{ y } 0{,}05; \quad e_r \le 0{,}00098 \text{ y } 0{,}0244`,
  },
  {
    title: "La rueda de la bicicleta", level: "medio", lesson: 1, kind: "Cotas de error", source: "Examen parcial",
    statement: "Un cuentakilómetros multiplica el número de vueltas por el perímetro de la rueda usando $\\pi \\approx 3{,}1$. El diámetro es $0{,}8 \\pm 0{,}02$ m. Un amigo dice que hay que usar al menos $3{,}14$. Compara los errores relativos: ¿cuál manda y cuánto se gana cambiando π?",
    datos: true,
    steps: [
      s(r`e_r(\pi) = \dfrac{|\pi - 3{,}1|}{\pi} \approx \dfrac{0{,}0416}{3{,}1416} \approx 0{,}013`, "Calculamos el error relativo de usar 3,1."),
      { ...s(r`e_r(D) \le \dfrac{0{,}02}{0{,}8 - 0{,}02} \approx 0{,}026`, "El del diámetro es el doble: manda la medida de la rueda."), fig: { from: 0 } },
      { ...s(r`e_r(d) \approx e_r(\pi) + e_r(D) \approx 0{,}013 + 0{,}026 = 0{,}039`, "La distancia es un producto: sumamos los relativos."), fig: { from: 2 } },
      { ...s(r`\dfrac{|\pi - 3{,}14|}{\pi} \approx 0{,}0005 \Rightarrow e_r(d) \approx 0{,}0005 + 0{,}026 \approx 0{,}026`, "Con 3,14 ganamos algo, pero el total no baja del error del diámetro."), fig: { from: 3 } },
    ],
    answer: "Manda el diámetro",
    answerTex: r`\text{Manda el diámetro; con 3,14 la cota solo baja de 0,039 a 0,026}`,
  },
  {
    title: "Cota del error de un cociente", level: "medio", lesson: 2, kind: "Cotas de error", source: "Examen parcial",
    statement: "$A \\approx a = 1{,}2$ y $B \\approx b = 1{,}1$ se han obtenido por redondeo. Obtén paso a paso una cota del error absoluto al calcular $A/B$ con $a/b$ y, con ella, del error relativo. Déjalas como cociente de enteros.",
    datos: true,
    steps: [
      s(r`A \in [1{,}15;\; 1{,}25); \quad B \in [1{,}05;\; 1{,}15)`, "Escribimos los intervalos, con media unidad de holgura."),
      s(r`\dfrac{a}{b} = \dfrac{1{,}2}{1{,}1} = \dfrac{12}{11}`, "Este es el valor que calculamos."),
      { ...s(r`m = \dfrac{1{,}15}{1{,}15} = 1; \quad M = \dfrac{1{,}25}{1{,}05} = \dfrac{25}{21}`, "Buscamos el menor y el mayor cociente posibles."), fig: { from: 0 } },
      { ...s(r`\dfrac{12}{11} - 1 = \dfrac{1}{11} = \dfrac{21}{231}; \quad \dfrac{25}{21} - \dfrac{12}{11} = \dfrac{23}{231}`, "Medimos las dos distancias con el mismo denominador."), fig: { from: 3 } },
      s(r`e \le \max\left\{\dfrac{21}{231},\; \dfrac{23}{231}\right\} = \dfrac{23}{231}`, "Nos quedamos con la peor."),
      s(r`e_r = \dfrac{e}{|A/B|} \le \dfrac{23/231}{1} = \dfrac{23}{231}`, "Como A/B es mayor que 1, dividimos entre el mínimo."),
    ],
    answer: "e ≤ 23/231",
    answerTex: r`e \le \dfrac{23}{231}; \quad e_r \le \dfrac{23}{231}`,
  },
  {
    title: "Los reales que se guardan como 99995", level: "medio", lesson: 3, kind: "Coma flotante", source: "Examen parcial",
    statement: "Un ordenador trabaja con 4 cifras y redondeo. Da el intervalo de números reales que coinciden en él con $99\\,995$.",
    datos: true,
    steps: [
      s(r`99\,995 = 9{,}9995 \cdot 10^4 \;\to\; fl = 1{,}000 \cdot 10^5`, "Redondeamos a 4 cifras: el 5 que sobra sube y arrastra todos los nueves."),
      { ...s(r`y^{-} = 9{,}999 \cdot 10^4 = 99\,990; \quad y^{+} = 1{,}001 \cdot 10^5 = 100\,100`, "Escribimos los vecinos: por debajo van de 10 en 10 y por arriba de 100 en 100."), fig: { from: 0 } },
      { ...s(r`\dfrac{99\,990 + 100\,000}{2} = 99\,995; \quad \dfrac{100\,000 + 100\,100}{2} = 100\,050`, "Llegamos hasta la mitad de cada lado."), fig: { from: 2 } },
      { ...s(r`x \in [99\,995;\; 100\,050)`, "El extremo de arriba ya se redondea al vecino siguiente."), fig: { from: 3 } },
    ],
    answer: "[99 995; 100 050)",
    answerTex: r`[99\,995;\; 100\,050)`,
  },
  {
    title: "Un punto medio fuera del intervalo", level: "basico", lesson: 4, kind: "Aritmética de k dígitos", source: "Examen final",
    statement: "Sean $a = 1{,}3524$ y $b = 1{,}3528$. Calcula el punto medio de $[a, b]$ con aritmética de 4 dígitos y redondeo, y comenta el resultado.",
    datos: true,
    steps: [
      { ...s(r`fl(a) = 1{,}352; \quad fl(b) = 1{,}353`, "Antes de operar redondeamos los datos."), fig: { from: 0 } },
      s(r`fl(1{,}352 + 1{,}353) = 2{,}705`, "Sumamos: el resultado ya tiene 4 cifras."),
      { ...s(r`p = fl\left(\dfrac{2{,}705}{2}\right) = fl(1{,}3525) = 1{,}353`, "Dividimos y volvemos a redondear."), fig: { from: 1 } },
      s(r`1{,}353 > b = 1{,}3528 \Rightarrow p \notin [a, b]`, "Comparamos con el intervalo: el punto medio exacto es 1,3526, pero el redondeo nos ha sacado fuera."),
    ],
    answer: "1,353; queda fuera del intervalo",
  },
  {
    title: "Horner con 3 cifras", level: "medio", lesson: 4, kind: "Aritmética de k dígitos", source: "Examen parcial",
    statement: "Evalúa $P(x) = 3x^3 + 2x^2 - 1$ en $x = 1/3$ con el algoritmo de Horner ($b_2 = a_3$; $b_j = a_{j+1} + \\alpha\\, b_{j+1}$; $P(\\alpha) = a_0 + \\alpha\\, b_0$) usando 3 dígitos y redondeo. El valor exacto es $-2/3$. ¿En cuántas cifras coincide tu resultado con el exacto redondeado?",
    steps: [
      s(r`\alpha = fl\left(\dfrac{1}{3}\right) = 0{,}333; \quad b_2 = a_3 = 3{,}00`, "Redondeamos el punto y empezamos por el coeficiente principal."),
      s(r`b_1 = fl(2 + fl(0{,}333 \cdot 3{,}00)) = fl(2 + 0{,}999) = 3{,}00`, "Multiplicamos, sumamos y redondeamos: 2,999 pasa a 3,00."),
      s(r`b_0 = fl(0 + fl(0{,}333 \cdot 3{,}00)) = 0{,}999`, "El coeficiente de x es cero: no lo olvidamos."),
      s(r`P = fl(-1 + fl(0{,}333 \cdot 0{,}999)) = fl(-1 + 0{,}333) = -0{,}667`, "El último paso da el valor del polinomio."),
      s(r`e_r = \dfrac{|-2/3 + 0{,}667|}{2/3} = 0{,}0005`, "Comparamos con el exacto: coincide con −2/3 redondeado a 3 cifras."),
    ],
    answer: "−0,667; 3 cifras",
  },
  {
    title: "Dos fórmulas para la misma parte real", level: "reto", lesson: 4, kind: "Aritmética de k dígitos", source: "Examen final",
    statement: "La parte real de $(a + bi)/(c + di)$ es $R = \\dfrac{ac + bd}{c^2 + d^2}$; si $c = d$, también $R = \\dfrac{(a + b)/c}{2}$. Con $a = 105$, $b = -100$ y $c = d = 1{,}01$: a) calcula R con las dos expresiones, con todas las cifras y con aritmética de 4 dígitos, organizando cada una en una tabla con el error relativo de cada resultado parcial; b) ¿qué expresión es mejor y por qué?",
    steps: [
      s(r`fl(a) = 1{,}050 \cdot 10^2; \quad fl(b) = -1{,}000 \cdot 10^2; \quad fl(c) = 1{,}010 \cdot 10^0`, "Comprobamos los datos: con 4 cifras se guardan sin error.", "a) Las dos tablas"),
      tabla("f1", "Primera expresión", FILAS_1, "Rellenamos la tabla de la primera expresión, fila a fila.", "a) Primera expresión"),
      tabla("f2", "Segunda expresión", FILAS_2, "Repetimos con la segunda.", "a) Segunda expresión"),
      s(r`e_r: \; 1\,\% \; \text{frente a} \; 0{,}01\,\%`, "La segunda es mejor: en la primera restamos 106,1 y 101,0, casi iguales, y hay cancelación; además hacemos más operaciones.", "b) Cuál es mejor"),
    ],
    answer: "La segunda, (a + b)/c entre 2",
  },
  {
    title: "Una raíz enorme y otra diminuta", level: "medio", lesson: 5, kind: "Cancelación", source: "Examen final",
    statement: "Resuelve $x^2 + 10^{16}x + 1 = 0$ usando expresiones adecuadas y justifica el procedimiento.",
    steps: [
      s(r`x = \dfrac{-10^{16} \pm \sqrt{10^{32} - 4}}{2}; \quad \sqrt{10^{32} - 4} \approx 10^{16}`, "Vemos el problema: con el signo más restamos dos números casi iguales."),
      s(r`x_1 = \dfrac{-10^{16} - \sqrt{10^{32} - 4}}{2} \approx -10^{16}`, "Calculamos primero la raíz en la que los dos términos se suman."),
      s(r`x_1\,x_2 = \dfrac{c}{a} = 1 \Rightarrow x_2 = \dfrac{1}{x_1}`, "La otra la sacamos del producto de las raíces, sin restar."),
      s(r`x_2 \approx \dfrac{1}{-10^{16}} = -10^{-16}`, "La fórmula directa habría dado 0 en el ordenador."),
    ],
    answer: "−10¹⁶ y −10⁻¹⁶",
    answerTex: r`x_1 \approx -10^{16}; \quad x_2 \approx -10^{-16}`,
  },
  {
    title: "Diferencia de raíces cúbicas", level: "reto", lesson: 5, kind: "Cancelación", source: "Examen final",
    statement: "Se quiere $B = \\sqrt[3]{A + 1} - \\sqrt[3]{A}$ con $A = 10^{15}$. Un programa que opera directamente devuelve $2{,}9104 \\cdot 10^{-11}$. a) Explica por qué no es preciso. b) Aproxima B con Taylor de $f(x) = \\sqrt[3]{A + x}$ en 0, di qué tipo de error se comete y acótalo.",
    steps: [
      s(r`\sqrt[3]{A + 1} \approx \sqrt[3]{A} = 10^{5}`, "Vemos que restamos dos números que coinciden en casi todas las cifras que guarda la máquina: hay cancelación y queda, como mucho, una cifra fiable.", "a) Por qué falla"),
      s(r`B = f(1) - f(0) = f'(0) + \dfrac{f''(c)}{2}; \quad c \in (0, 1)`, "Escribimos la diferencia con Taylor y paso 1.", "b) Con Taylor"),
      s(r`f'(x) = \dfrac{1}{3}(A + x)^{-2/3}; \quad f''(x) = -\dfrac{2}{9}(A + x)^{-5/3}`, "Derivamos dos veces."),
      s(r`B \approx f'(0) = \dfrac{1}{3 \cdot 10^{10}} \approx 3{,}33 \cdot 10^{-11}`, "Nos quedamos con el primer término: ya no hay ninguna resta."),
      s(r`e = \dfrac{|f''(c)|}{2} \le \dfrac{1}{9} A^{-5/3} = \dfrac{10^{-25}}{9} \le 1{,}12 \cdot 10^{-26}`, "Acotamos lo que hemos cortado: es error de truncamiento, y el máximo está en c = 0."),
    ],
    answer: "3,33 por 10 a la −11",
    answerTex: r`B \approx 3{,}33 \cdot 10^{-11}; \quad e_{\text{trunc}} \le 1{,}12 \cdot 10^{-26}`,
  },
  {
    title: "Problemas sin cálculo simbólico", level: "basico", lesson: 1, kind: "Teoría", source: "Examen parcial",
    statement: "Cita dos problemas matemáticos de distinta naturaleza que no puedan resolverse por cálculo simbólico, explicando por qué, y un tercero en el que no sea aconsejable usarlo.",
    steps: [
      s(r`a_n x^n + \ldots + a_1 x + a_0 = 0; \quad n \ge 5`, "Primero, las raíces de un polinomio de grado 5 o más: sabemos por Abel y Galois que no hay fórmula general."),
      s(r`\int_0^1 e^{-x^2}\,dx`, "Segundo, de otra naturaleza, una integral: no tenemos primitiva elemental para aplicar Barrow."),
      s(r`Ax = b; \quad n = 100\,000`, "Tercero, un sistema enorme: podemos resolverlo exactamente, pero no conviene por el número de operaciones y la memoria."),
    ],
    answer: "Polinomio de grado 5, integral de la campana y sistemas enormes",
  },
  ...delLibro(EJ_NUM, "num1-ejercicios"),
];

const DIBUJOS: Record<string, ExerciseFigure> = {
  "La rueda de la bicicleta": BarrasFigure,
  "Cota del error de un cociente": CocienteFigure,
  "Los reales que se guardan como 99995": VecinosFigure,
  "Un punto medio fuera del intervalo": PuntoMedioFigure,
};
export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function ErroresEjercicios() {
  return <ExerciseNotebook id="num1-ejercicios" title="Errores y aritmética finita" level="Métodos Numéricos; Tema 1" exercises={EXERCISES} figures={FIGURES} />;
}
