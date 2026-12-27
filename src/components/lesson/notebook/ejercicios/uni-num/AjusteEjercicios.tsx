"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_NUM } from "../../uni-extra/ej-num";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { StatementTable } from "../statement-table";
import { FIG } from "./AjusteFiguras";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
const f = (from: number, tex: string, say: string, part?: string): ExerciseStep => ({ ...s(tex, say, part), fig: { from } });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "La gravedad a partir de tres caídas", level: "basico", lesson: 6, kind: "Mínimos cuadrados", source: "Examen final",
    statement: "Se deja caer un objeto desde $1$, $3$ y $5$ m y tarda $0{,}45$, $0{,}78$ y $1{,}01$ s. Halla la función $h(t) = \\frac{1}{2} g t^2$ que mejor ajusta por mínimos cuadrados y da $g$ con dos decimales.",
    datos: true,
    steps: [
      s(r`h = g\,\varphi(t) ; \quad \varphi(t) = \dfrac{t^2}{2}`, "Solo hay un coeficiente, g, y una función conocida."),
      s(r`\varphi_i = \dfrac{t_i^2}{2} : \quad 0{,}10125 ; \quad 0{,}30420 ; \quad 0{,}51005`, "Evaluamos la función en los tres tiempos."),
      s(r`\sum \varphi_i^2 \approx 0{,}36294`, "Sumamos los cuadrados."),
      s(r`\sum \varphi_i h_i = 0{,}10125 \cdot 1 + 0{,}30420 \cdot 3 + 0{,}51005 \cdot 5 = 3{,}5641`, "Multiplicamos cada valor por su altura."),
      f(4, r`g = \dfrac{\sum \varphi_i h_i}{\sum \varphi_i^2} = \dfrac{3{,}5641}{0{,}36294} \approx 9{,}82`, "La ecuación normal es una sola división."),
    ],
    answer: "h(t) = 4,91 t², con g ≈ 9,82 m/s²",
    answerTex: r`g \approx 9{,}82 \; \text{m/s}^2 ; \quad h(t) \approx 4{,}91\,t^2`,
  },
  {
    title: "Tres puntos y dos parábolas", level: "basico", lesson: 5, kind: "Mínimos cuadrados", source: "Examen parcial",
    statement: "Dados los puntos $(0, 6)$, $(1, 0)$ y $(2, 50)$: a) halla el polinomio de grado 2 de mínimos cuadrados; b) para $y = a x^2$, halla el $a$ que minimiza el error cuadrático total y ese error.",
    datos: true,
    steps: [
      s(r`m = 3 \; \text{puntos} ; \quad 3 \; \text{coeficientes}`, "Con tantos coeficientes como puntos, la mejor parábola pasa por todos: es el interpolador.", "a) Parábola"),
      f(1, r`p = a_0 + a_1 x + a_2 x^2 ; \quad a_0 = 6 ; \quad a_1 + a_2 = -6 ; \quad 2 a_1 + 4 a_2 = 44`, "Imponemos los tres puntos."),
      s(r`a_2 = 28 ; \quad a_1 = -34 ; \quad p(x) = 6 - 34x + 28x^2`, "Resolvemos; su error cuadrático es 0."),
      f(3, r`a = \dfrac{\sum x_i^2 y_i}{\sum x_i^4} = \dfrac{0 + 0 + 4 \cdot 50}{0 + 1 + 16} = \dfrac{200}{17} \approx 11{,}76`, "Ahora hay un solo coeficiente, con la función x al cuadrado.", "b) Modelo a x²"),
      s(r`E = \sum (a x_i^2 - y_i)^2 = 6^2 + \left(\dfrac{200}{17}\right)^2 + \left(\dfrac{800}{17} - 50\right)^2`, "Sumamos los residuos al cuadrado."),
      s(r`E = 36 + \dfrac{40000 + 2500}{289} = \dfrac{3112}{17} \approx 183{,}06`, "Operamos."),
    ],
    answer: "p = 6 − 34x + 28x²; a = 200/17; E ≈ 183,06",
    answerTex: r`p = 6 - 34x + 28x^2 ; \quad a = \dfrac{200}{17} ; \quad E \approx 183{,}06`,
  },
  {
    title: "Ajuste con una constante y un seno", level: "medio", lesson: 6, kind: "Mínimos cuadrados", source: "Examen final",
    statement: "Halla la función $f(x) = A + B \\, \\text{sen}\\, x$ que ajusta por mínimos cuadrados los valores de $y = \\cos x$ en $x = 0$, $\\pi/4$ y $\\pi/2$.",
    datos: true,
    steps: [
      s(r`X = \begin{pmatrix} 1 & 0 \\ 1 & \sqrt{2}/2 \\ 1 & 1 \end{pmatrix} ; \quad y = \begin{pmatrix} 1 \\ \sqrt{2}/2 \\ 0 \end{pmatrix}`, "Una columna por función: 1 y sen x, en radianes."),
      s(r`X^T X = \begin{pmatrix} 3 & 1{,}70711 \\ 1{,}70711 & 1{,}5 \end{pmatrix}`, "Sumamos 1, sen x y sen² x en los tres datos."),
      s(r`X^T y = \begin{pmatrix} 1{,}70711 \\ 0{,}5 \end{pmatrix}`, "Cada columna por los datos."),
      s(r`\det = 3 \cdot 1{,}5 - 1{,}70711^2 \approx 1{,}58579`, "Resolvemos el sistema de dos por dos con el determinante."),
      s(r`A = \dfrac{1{,}70711 \cdot 1{,}5 - 1{,}70711 \cdot 0{,}5}{1{,}58579} \approx 1{,}0765`, "Regla de Cramer para A."),
      f(5, r`B = \dfrac{3 \cdot 0{,}5 - 1{,}70711^2}{1{,}58579} \approx -0{,}8918`, "Y para B."),
    ],
    answer: "f(x) ≈ 1,0765 − 0,8918 sen x",
    answerTex: r`f(x) \approx 1{,}0765 - 0{,}8918 \, \text{sen}\,x`,
  },
  {
    title: "Linealizar a partido por x más b", level: "basico", lesson: 7, kind: "Linealizar", source: "Examen parcial",
    statement: "Ajusta los datos $(0; 1{,}5)$ y $(-1; 3)$ a la función $y = a/(x + b)$ linealizando: toma $y' = y$ y $x' = xy$.",
    datos: true,
    steps: [
      s(r`y (x + b) = a \Rightarrow x y + b y = a`, "Quitamos el denominador."),
      s(r`y = \dfrac{a}{b} - \dfrac{1}{b}\,x y = a' + b' x' ; \quad a' = \dfrac{a}{b} ; \quad b' = -\dfrac{1}{b}`, "Despejamos y: ya es una recta en x'."),
      s(r`x' = x y : \quad 0 ; \quad -3 ; \quad y' : \quad 1{,}5 ; \quad 3`, "Transformamos los dos datos."),
      s(r`b' = \dfrac{3 - 1{,}5}{-3 - 0} = -0{,}5 ; \quad a' = 1{,}5`, "Con dos puntos, la recta de regresión pasa por ambos."),
      s(r`b = -\dfrac{1}{b'} = 2`, "Deshacemos el cambio."),
      f(5, r`a = a' \, b = 1{,}5 \cdot 2 = 3`, "Y recuperamos a."),
    ],
    answer: "a = 3; b = 2",
  },
  {
    title: "Exponencial por x: plantear y linealizar", level: "reto", lesson: 7, kind: "Linealizar", source: "Examen final",
    statement: (
      <div>
        <p>Se quiere ajustar y(x) = a·x·exp(−bx) a los datos de la tabla. a) Plantea el sistema no lineal de mínimos cuadrados. b) Linealiza con z = ln(y/x) y calcula a y b.</p>
        <StatementTable head={["1", "2", "3"]} corner="x" rows={[{ label: "y", cells: ["1,48", "2,19", "2,44"] }]} />
      </div>
    ),
    datos: true,
    steps: [
      s(r`E(a,b) = \sum (a x_i e^{-b x_i} - y_i)^2`, "Escribimos la suma de cuadrados.", "a) Sistema no lineal"),
      s(r`\dfrac{\partial E}{\partial a} = 0 \Rightarrow \sum x_i e^{-b x_i} (a x_i e^{-b x_i} - y_i) = 0`, "Derivamos respecto de a y quitamos el 2."),
      s(r`\dfrac{\partial E}{\partial b} = 0 \Rightarrow \sum x_i^2 e^{-b x_i} (a x_i e^{-b x_i} - y_i) = 0`, "Al derivar respecto de b baja otra x; el factor −2a se quita porque a no es 0."),
      s(r`z = \ln\dfrac{y}{x} = \ln a - b x = A + B x`, "Cambiamos de variable.", "b) Linealización"),
      s(r`z_i : \quad 0{,}3920 ; \quad 0{,}0908 ; \quad -0{,}2066 ; \quad \bar z \approx 0{,}09206`, "Calculamos los tres z y su media."),
      s(r`B = \dfrac{\sum x_i z_i - m \bar x \bar z}{\sum x_i^2 - m \bar x^2} = \dfrac{-0{,}04628 - 3 \cdot 2 \cdot 0{,}09206}{14 - 3 \cdot 4} \approx -0{,}2993`, "Ajustamos la recta."),
      f(6, r`A = \bar z - B \bar x \approx 0{,}6907 ; \quad a = e^{A} \approx 1{,}995 ; \quad b = -B \approx 0{,}299`, "Deshacemos el cambio."),
    ],
    answer: "a ≈ 2,00; b ≈ 0,30",
    answerTex: r`a \approx 2{,}00 ; \quad b \approx 0{,}30`,
  },
  {
    title: "Base de Lagrange con tres cosenos", level: "basico", lesson: 1, kind: "Polinomio interpolador", source: "Examen final",
    statement: "Se interpola $\\cos x$ en los nodos $-\\pi/4$, $0$ y $\\pi/4$. a) Escribe la base de Lagrange. b) Da $p_2(x)$. c) Sin calcular $\\cos(\\pi/12)$, acota $|p_2(\\pi/12) - \\cos(\\pi/12)|$.",
    datos: true,
    steps: [
      s(r`\ell_0 = \dfrac{x (x - \pi/4)}{(-\pi/4)(-\pi/2)} = \dfrac{8}{\pi^2}\,x \left(x - \dfrac{\pi}{4}\right)`, "Numerador con los otros nodos; denominador, lo mismo en su nodo.", "a) Base"),
      s(r`\ell_1 = \dfrac{(x + \pi/4)(x - \pi/4)}{(\pi/4)(-\pi/4)} = -\dfrac{16}{\pi^2}\left(x + \dfrac{\pi}{4}\right)\left(x - \dfrac{\pi}{4}\right)`, "La del nodo central."),
      s(r`\ell_2 = \dfrac{8}{\pi^2}\,x \left(x + \dfrac{\pi}{4}\right)`, "La del último, simétrica de la primera."),
      f(3, r`p_2 = \dfrac{\sqrt{2}}{2}\,\ell_0 + \ell_1 + \dfrac{\sqrt{2}}{2}\,\ell_2`, "Cada pieza por el coseno de su nodo.", "b) Polinomio"),
      s(r`|E| \le \dfrac{M_3}{3!}\,|\omega(x)| ; \quad M_3 = 1`, "La tercera derivada es sen x, que nunca pasa de 1.", "c) Cota"),
      s(r`|\omega(\pi/12)| = \left(\dfrac{\pi}{12} + \dfrac{\pi}{4}\right) \cdot \dfrac{\pi}{12} \cdot \left|\dfrac{\pi}{12} - \dfrac{\pi}{4}\right| = \dfrac{\pi^3}{216}`, "Sustituimos el punto en el producto."),
      s(r`|E| \le \dfrac{\pi^3}{6 \cdot 216} \approx 2{,}4 \cdot 10^{-2}`, "Multiplicamos las dos partes."),
    ],
    answer: "Cota ≈ 2,4·10⁻²",
    answerTex: r`|E(\pi/12)| \le 2{,}4 \cdot 10^{-2}`,
  },
  {
    title: "Interpolador, cota y ajuste en tres nodos", level: "medio", lesson: 1, kind: "Polinomio interpolador", source: "Examen final",
    statement: "Sea $f(x) = \\cos x$ y los nodos $-0{,}5$, $0$ y $0{,}5$. a) Da la base de Lagrange. b) Da $p(x)$. c) Acota $|p - f|$ en $[-0{,}5; 0{,}5]$ con 2 cifras de mantisa. d) Da el polinomio de grado 2 de mínimos cuadrados en esos nodos.",
    datos: true,
    steps: [
      s(r`\ell_0 = 2x (x - 0{,}5) ; \quad \ell_1 = 1 - 4x^2 ; \quad \ell_2 = 2x (x + 0{,}5)`, "Aplicamos la definición; los denominadores son 0,5, −0,25 y 0,5.", "a) Base"),
      s(r`p = \cos 0{,}5 \,(\ell_0 + \ell_2) + \ell_1 = 4 \cos 0{,}5 \, x^2 + 1 - 4x^2`, "Los datos extremos son iguales por simetría.", "b) Polinomio"),
      f(2, r`p(x) = 1 - 4 (1 - \cos 0{,}5)\, x^2 \approx 1 - 0{,}4897 \, x^2`, "Dejamos el polinomio simplificado."),
      s(r`h = 0{,}5 ; \quad M_3 = \max |\text{sen}\, x| = \text{sen}\, 0{,}5 \approx 0{,}4794`, "Tres nodos equiespaciados: hace falta la tercera derivada.", "c) Cota"),
      s(r`\max |p - f| \le \dfrac{M_3 h^3}{9\sqrt{3}} = \dfrac{0{,}4794 \cdot 0{,}125}{15{,}588} \approx 0{,}38 \cdot 10^{-2}`, "Aplicamos la cota de tres nodos."),
      s(r`m = 3 \; \text{datos} ; \quad 3 \; \text{coeficientes} \Rightarrow q(x) = p(x)`, "El interpolador deja error 0, y no se puede bajar de 0.", "d) Mínimos cuadrados"),
    ],
    answer: "p ≈ 1 − 0,4897x²; cota ≈ 0,38·10⁻²; q = p",
    answerTex: r`p \approx 1 - 0{,}4897\,x^2 ; \quad |p - f| \le \dfrac{M_3 h^3}{9\sqrt{3}} \approx 0{,}38 \cdot 10^{-2} ; \quad q = p`,
  },
  {
    title: "Tres y cuatro nodos de x⁴ + x", level: "medio", lesson: 2, kind: "Polinomio interpolador", source: "Examen parcial",
    statement: "Para $f(x) = x^4 + x$: a) halla el polinomio interpolador con nodos $-1$, $0$ y $2$; b) con nodos $-1$, $0$, $1$ y $2$.",
    datos: true,
    steps: [
      s(r`f(-1) = 0 ; \quad f(0) = 0 ; \quad f(2) = 18`, "Calculamos los datos.", "a) Tres nodos"),
      s(r`p_2 = 18 \, \ell_2 = 18 \, \dfrac{(x + 1) x}{(2 + 1) \cdot 2}`, "Solo sobrevive la pieza del dato distinto de 0."),
      f(2, r`p_2 = 3x^2 + 3x`, "Simplificamos."),
      s(r`f(1) = 2 ; \quad f[2, 1] = \dfrac{2 - 18}{1 - 2} = 16`, "Añadimos el nodo 1 al final del triángulo.", "b) Cuatro nodos"),
      s(r`f[0, 2, 1] = \dfrac{16 - 9}{1 - 0} = 7 ; \quad f[-1, 0, 2, 1] = \dfrac{7 - 3}{1 - (-1)} = 2`, "Seguimos la diagonal de abajo; antes teníamos 9 y 3."),
      f(5, r`p_3 = p_2 + 2 (x + 1)\, x\, (x - 2) = 2x^3 + x^2 - x`, "Sumamos el término nuevo y agrupamos."),
    ],
    answer: "p₂ = 3x² + 3x; p₃ = 2x³ + x² − x",
    answerTex: r`p_2 = 3x^2 + 3x ; \quad p_3 = 2x^3 + x^2 - x`,
  },
  {
    title: "Cuatro nodos del coseno: dos cotas", level: "medio", lesson: 3, kind: "Cota del error", source: "Examen final",
    statement: "Se aproxima $\\cos x$ en $[-\\pi/2, \\pi/2]$ con cuatro nodos equiespaciados. a) Da los nodos. b) Acota el error del polinomio de Lagrange. c) Acota el del interpolante lineal a trozos.",
    datos: true,
    steps: [
      f(0, r`h = \dfrac{\pi}{3} ; \quad x_i = -\dfrac{\pi}{2}, \; -\dfrac{\pi}{6}, \; \dfrac{\pi}{6}, \; \dfrac{\pi}{2}`, "Cuatro nodos son tres tramos iguales.", "a) Nodos"),
      s(r`M_4 = \max |\cos x| = 1`, "Con cuatro nodos hace falta la cuarta derivada.", "b) Polinomio"),
      f(2, r`\max |E| \le \dfrac{M_4 h^4}{24} = \dfrac{(\pi/3)^4}{24} \approx 5{,}01 \cdot 10^{-2}`, "Aplicamos la cota de cuatro nodos."),
      f(3, r`M_2 = \max |\cos x| = 1 ; \quad \max |f - s| \le \dfrac{M_2 h^2}{8} = \dfrac{(\pi/3)^2}{8} \approx 1{,}37 \cdot 10^{-1}`, "A trozos solo cuenta la segunda derivada.", "c) A trozos"),
    ],
    answer: "Lagrange ≈ 5,01·10⁻²; a trozos ≈ 1,37·10⁻¹",
    answerTex: r`5{,}01 \cdot 10^{-2} ; \quad 1{,}37 \cdot 10^{-1}`,
  },
  {
    title: "Newton y a trozos con cuatro datos", level: "medio", lesson: 4, kind: "Lineal a trozos", source: "Examen parcial",
    statement: "Se sabe que $f(2) = 2$, $f(1) = 1$, $f(3) = 1$ y $f(4) = 2$. a) Halla el polinomio interpolador en la forma de Newton. b) Aproxima $f(2{,}5)$ con interpolación lineal a trozos.",
    datos: true,
    steps: [
      s(r`x = 1, 2, 3, 4 ; \quad y = 1, 2, 1, 2`, "Ordenamos los datos.", "a) Newton"),
      s(r`\text{orden 1} : \quad 1 ; \quad -1 ; \quad 1`, "Restamos valores vecinos y dividimos entre 1."),
      s(r`\text{orden 2} : \quad \dfrac{-1 - 1}{2} = -1 ; \quad \dfrac{1 + 1}{2} = 1`, "Ahora los nodos están separados 2."),
      s(r`\text{orden 3} : \quad \dfrac{1 - (-1)}{4 - 1} = \dfrac{2}{3}`, "Los extremos están separados 3."),
      f(4, r`p_3 = 1 + (x-1) - (x-1)(x-2) + \dfrac{2}{3}(x-1)(x-2)(x-3)`, "Usamos la diagonal de arriba."),
      s(r`2{,}5 \in [2, 3]`, "Buscamos el tramo del punto.", "b) A trozos"),
      f(6, r`s(2{,}5) = 2 + \dfrac{1 - 2}{3 - 2}(2{,}5 - 2) = 1{,}5`, "Usamos la recta de ese tramo."),
    ],
    answer: "s(2,5) = 1,5",
    answerTex: r`p_3 = 1 + (x-1) - (x-1)(x-2) + \dfrac{2}{3}(x-1)(x-2)(x-3) ; \quad s(2{,}5) = 1{,}5`,
  },
  {
    title: "Los mejores tres nodos para el logaritmo", level: "medio", lesson: 8, kind: "Nodos de Chebyshev", source: "Examen parcial",
    statement: "De los polinomios de grado 2 que interpolan $f(x) = \\ln x$ en $[1, 2]$, ¿qué nodos hacen mínima la cota del error? Da los nodos y la cota.",
    datos: true,
    steps: [
      s(r`x_k = \dfrac{3}{2} + \dfrac{1}{2}\cos\dfrac{(2k+1)\pi}{6} ; \quad k = 0, 1, 2`, "Son los tres nodos de Chebyshev llevados a [1, 2]."),
      s(r`x_0 \approx 1{,}9330 ; \quad x_1 = 1{,}5 ; \quad x_2 \approx 1{,}0670`, "Sustituimos los tres ángulos."),
      s(r`\max |\omega| = 2\left(\dfrac{b - a}{4}\right)^3 = \dfrac{1}{32}`, "Es el máximo del producto con esos nodos."),
      f(3, r`f''' = \dfrac{2}{x^3} \Rightarrow M_3 = 2`, "La tercera derivada es mayor en x = 1."),
      s(r`\max |E| \le \dfrac{M_3}{3!} \cdot \dfrac{1}{32} = \dfrac{2}{6 \cdot 32} = \dfrac{1}{96} \approx 1{,}04 \cdot 10^{-2}`, "Juntamos las dos partes."),
    ],
    answer: "Nodos 1,067; 1,5; 1,933; cota 1/96",
    answerTex: r`x \approx 1{,}067 ; \; 1{,}5 ; \; 1{,}933 ; \quad |E| \le \dfrac{1}{96}`,
  },
  {
    title: "Spline cúbico con cuatro incógnitas", level: "reto", kind: "Spline cúbico", source: "Examen parcial",
    statement: "Para $f(x) = x^4 + x$, halla $a, b, c, d$ para que sea un spline cúbico interpolador ($s$, $s'$ y $s''$ continuas) en $[-1, 2]$ con nodos $-1, 0, 2$ y condición «no un nudo» ($s'''$ también continua en $0$): $$s = \\begin{cases} (x+1)^3 + a(x+1)^2 + b(x+1) & [-1, 0] \\\\ (x-2)^3 + c(x-2)^2 + d(x-2) + 18 & [0, 2] \\end{cases}$$",
    datos: true,
    steps: [
      s(r`s_1(0) = 0 \Rightarrow a + b = -1`, "El primer trozo pasa por (0, 0)."),
      s(r`s_2(0) = 0 \Rightarrow 4c - 2d = -10`, "El segundo también."),
      s(r`s_1'(0) = s_2'(0) \Rightarrow 3 + 2a + b = 12 - 4c + d`, "Las pendientes coinciden en el nodo interior."),
      s(r`s_1''(0) = s_2''(0) \Rightarrow 6 + 2a = -12 + 2c`, "Las segundas derivadas también."),
      s(r`s_1''' = 6 = s_2'''`, "La condición «no un nudo» ya se cumple sola."),
      s(r`a = c - 9 ; \quad b = 8 - c ; \quad d = 2c + 5`, "Despejamos todo en función de c."),
      s(r`c - 7 = 17 - 2c \Rightarrow c = 8`, "Sustituimos en la ecuación de las pendientes."),
      f(7, r`a = -1 ; \quad b = 0 ; \quad c = 8 ; \quad d = 21`, "Volvemos atrás para hallar el resto."),
    ],
    answer: "a = −1; b = 0; c = 8; d = 21",
  },
  {
    title: "Ajuste trigonométrico con cuatro datos", level: "medio", lesson: 9, kind: "Fourier discreto",
    statement: "Ajusta $q(x) = \\dfrac{a_0}{2} + a_1 \\cos x + b_1 \\sin x$ a los valores $4, 1, 0, 1$ en $x = 0, \\pi/2, \\pi, 3\\pi/2$. Calcula la suma de los cuadrados de los residuos.",
    steps: [
      { tex: String.raw`a_0 = \dfrac{2}{4} (4 + 1 + 0 + 1) = 3`, say: "El término constante será la mitad, 1,5." },
      { tex: String.raw`a_1 = \dfrac{2}{4} (4 \cdot 1 + 0 \cdot (-1)) = 2`, say: "El coseno vale 1, 0, −1 y 0 en los nodos." },
      { tex: String.raw`b_1 = \dfrac{2}{4} (1 \cdot 1 + 1 \cdot (-1)) = 0`, say: "El seno vale 0, 1, 0 y −1." },
      { tex: String.raw`q = 1{,}5 + 2 \cos x: \quad q(x_k) = (3{,}5;\ 1{,}5;\ -0{,}5;\ 1{,}5)`, say: "Evaluamos en los nodos." },
      { tex: String.raw`\sum r_k^2 = 4 \cdot 0{,}5^2 = 1`, say: "Todos los residuos valen 0,5 en valor absoluto." },
    ],
    answer: "q = 1,5 + 2 cos x; suma = 1", answerTex: String.raw`q(x) = 1{,}5 + 2 \cos x; \quad \sum r_k^2 = 1`,
  },
  {
    title: "Interpolar con tres nodos periódicos", level: "basico", lesson: 9, kind: "Fourier discreto",
    statement: "Halla el polinomio trigonométrico de grado 1 que vale $3, 0, 0$ en $x = 0, 2\\pi/3, 4\\pi/3$.",
    steps: [
      { tex: String.raw`a_0 = \dfrac{2}{3} \cdot 3 = 2`, say: "Solo el primer dato es distinto de cero." },
      { tex: String.raw`a_1 = \dfrac{2}{3} \cdot 3 \cos 0 = 2 \qquad b_1 = \dfrac{2}{3} \cdot 3 \sin 0 = 0`, say: "Los coeficientes del coseno y del seno." },
      { tex: String.raw`q(x) = 1 + 2 \cos x; \quad q\left( \dfrac{2\pi}{3} \right) = 1 - 1 = 0`, say: "Con 2n + 1 = m, interpola." },
    ],
    answer: "q = 1 + 2 cos x", answerTex: String.raw`q(x) = 1 + 2 \cos x`,
  },
  {
    title: "La mejor parábola para el valor absoluto", level: "reto", lesson: 10, kind: "Ajuste continuo",
    statement: "Halla el polinomio de grado $\\le 2$ que mejor aproxima $f(x) = |x|$ en $[-1, 1]$ con la norma integral.",
    steps: [
      { tex: String.raw`a_1 = \dfrac{3}{2} \int_{-1}^{1} |x|\, x\, dx = 0`, say: "f es par: el coeficiente impar se anula." },
      { tex: String.raw`a_0 = \dfrac{1}{2} \int_{-1}^{1} |x|\, dx = \dfrac{1}{2}`, say: "Es la media de f." },
      { tex: String.raw`a_2 = \dfrac{5}{2} \int_{-1}^{1} |x|\, \dfrac{3x^2 - 1}{2}\, dx = \dfrac{5}{8}`, say: "Usamos la simetría e integramos de 0 a 1." },
      { tex: String.raw`p = \dfrac{1}{2} + \dfrac{5}{8} P_2 = \dfrac{3}{16} + \dfrac{15}{16} x^2`, say: "Sumamos y agrupamos." },
    ],
    answer: "p = 3/16 + (15/16)x²", answerTex: String.raw`p(x) = \dfrac{3}{16} + \dfrac{15}{16} x^2`,
  },
  {
    title: "La mejor recta en otro intervalo", level: "medio", lesson: 10, kind: "Ajuste continuo",
    statement: "Halla la recta que mejor aproxima $x^2$ en $[0, 1]$ con la norma integral.",
    steps: [
      { tex: String.raw`t = 2x - 1 \Rightarrow x^2 = \dfrac{t^2 + 2t + 1}{4}`, say: "Llevamos el intervalo a [−1, 1]." },
      { tex: String.raw`t^2 = \dfrac{1}{3} + \dfrac{2}{3} P_2(t)`, say: "Escribimos t² en la base de Legendre." },
      { tex: String.raw`p(t) = \dfrac{1}{4} \left( \dfrac{1}{3} + 1 \right) + \dfrac{t}{2} = \dfrac{1}{3} + \dfrac{t}{2}`, say: "Nos quedamos hasta grado 1." },
      { tex: String.raw`p(x) = x - \dfrac{1}{6}`, say: "Deshacemos el cambio." },
    ],
    answer: "p = x − 1/6", answerTex: String.raw`p(x) = x - \dfrac{1}{6}`,
  },
  ...delLibro(EJ_NUM, "num4-ejercicios"),
];

const DIBUJOS: Record<string, ExerciseFigure> = {
  "La gravedad a partir de tres caídas": FIG.caida,
  "Tres puntos y dos parábolas": FIG.tres,
  "Ajuste con una constante y un seno": FIG.seno,
  "Linealizar a partido por x más b": FIG.racional,
  "Exponencial por x: plantear y linealizar": FIG.expo,
  "Base de Lagrange con tres cosenos": FIG.cuarto,
  "Interpolador, cota y ajuste en tres nodos": FIG.medio,
  "Tres y cuatro nodos de x⁴ + x": FIG.cuartica,
  "Cuatro nodos del coseno: dos cotas": FIG.cuatro,
  "Newton y a trozos con cuatro datos": FIG.newton,
  "Los mejores tres nodos para el logaritmo": FIG.logs,
  "Spline cúbico con cuatro incógnitas": FIG.spline,
};
export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function AjusteEjercicios() {
  return <ExerciseNotebook id="num4-ejercicios" title="Interpolación y ajuste" level="Métodos Numéricos; Tema 4" exercises={EXERCISES} figures={FIGURES} />;
}
