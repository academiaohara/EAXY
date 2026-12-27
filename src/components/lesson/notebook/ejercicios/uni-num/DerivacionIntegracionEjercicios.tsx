"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_NUM } from "../../uni-extra/ej-num";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { FIGURAS } from "./DerivacionIntegracionFiguras";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
const fig = (e: ExerciseStep): ExerciseStep => ({ ...e, fig: { from: 0 } });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Pendientes en una tabla corta", level: "basico", lesson: 1, kind: "Derivar con datos", source: "Examen parcial",
    statement: "De una función se conocen los datos $x = 0, 1, 2, 3$ con $y = 0, 2, 2, 0$. Aproxima $f'(1)$ y $f'(2)$ con diferencias centradas.",
    datos: true,
    steps: [
      fig(s(r`f'(x_i) \approx \dfrac{y_{i+1} - y_{i-1}}{2h}, \quad h = 1`, "Los dos puntos tienen vecinos a ambos lados: usamos la centrada.")),
      fig(s(r`f'(1) \approx \dfrac{y(2) - y(0)}{2} = \dfrac{2 - 0}{2} = 1`, "Vecinos de 1: los datos en 0 y en 2.")),
      fig(s(r`f'(2) \approx \dfrac{y(3) - y(1)}{2} = \dfrac{0 - 2}{2} = -1`, "Vecinos de 2: los datos en 1 y en 3.")),
    ],
    answer: "f′(1) ≈ 1; f′(2) ≈ −1", answerTex: r`f'(1) \approx 1, \quad f'(2) \approx -1`,
  },
  {
    title: "Dos derivadas del coseno tabulado", level: "basico", lesson: 1, kind: "Derivar con datos", source: "Examen final",
    statement: "Se conocen estos valores de $f(x) = \\cos x$: $x = 0;\\ 0{,}25;\\ 0{,}5;\\ 0{,}75;\\ 1$ con $f = 1;\\ 0{,}9689;\\ 0{,}8776;\\ 0{,}7317;\\ 0{,}5403$. Aproxima $f'(0{,}5)$ y $f''(0{,}5)$ con fórmulas centradas.",
    datos: true,
    steps: [
      fig(s(r`h = 0{,}25, \quad c = 0{,}5`, "Usamos los dos vecinos más próximos.", "a) f′")),
      s(r`f'(c) \approx \dfrac{f(c+h) - f(c-h)}{2h} = \dfrac{0{,}7317 - 0{,}9689}{0{,}5} = -0{,}4744`, "Centrada de primer orden."),
      s(r`f''(c) \approx \dfrac{f(c+h) - 2f(c) + f(c-h)}{h^2}`, "Fórmula de la segunda derivada.", "b) f″"),
      s(r`f''(0{,}5) \approx \dfrac{0{,}7317 - 2 \cdot 0{,}8776 + 0{,}9689}{0{,}0625} = -0{,}8736`, "Sustituimos y operamos."),
    ],
    answer: "f′(0,5) ≈ −0,4744; f″(0,5) ≈ −0,8736", answerTex: r`f'(0{,}5) \approx -0{,}4744, \quad f''(0{,}5) \approx -0{,}8736`,
  },
  {
    title: "Fórmula hacia atrás con tres puntos", level: "medio", lesson: 2, kind: "Deducir una fórmula", source: "Examen final",
    statement: "Sea $f$ de clase $C^1$ en $[c - 2h, c]$, con $h > 0$. Usando el polinomio que interpola a $f$ en $c - 2h$, $c - h$ y $c$, deduce una fórmula para $f'(c)$ y compruébala con $f = x^2$.",
    steps: [
      s(r`f[x_0, x_1] = \dfrac{f(c-h) - f(c-2h)}{h}, \quad f[x_1, x_2] = \dfrac{f(c) - f(c-h)}{h}`, "Diferencias divididas de orden 1."),
      s(r`f[x_0, x_1, x_2] = \dfrac{f(c) - 2f(c-h) + f(c-2h)}{2h^2}`, "Diferencia de orden 2: restamos las anteriores y dividimos entre 2h."),
      s(r`p'(c) = f[x_0, x_1] + f[x_0, x_1, x_2]\,(2c - x_0 - x_1) = f[x_0, x_1] + 3h\, f[x_0, x_1, x_2]`, "Derivamos el polinomio de Newton y ponemos x = c."),
      fig(s(r`f'(c) \approx \dfrac{3f(c) - 4f(c-h) + f(c-2h)}{2h}`, "Agrupamos por cada valor de f.")),
      s(r`c = 0, \; h = 1, \; f = x^2: \quad \dfrac{3 \cdot 0 - 4 \cdot 1 + 4}{2} = 0 = f'(0)`, "Comprobamos: es exacta hasta grado 2."),
    ],
    answer: "f′(c) ≈ (3f(c) − 4f(c−h) + f(c−2h)) / 2h", answerTex: r`f'(c) \approx \dfrac{3f(c) - 4f(c-h) + f(c-2h)}{2h}`,
  },
  {
    title: "La segunda derivada sale de una parábola", level: "medio", lesson: 2, kind: "Deducir una fórmula", source: "Examen final",
    statement: "Sea $f$ de clase $C^2$ cerca de $c$. Calcula el polinomio $p_2$ que interpola a $f$ en $c - h$, $c$ y $c + h$, y deduce con $p_2''$ una fórmula para $f''(c)$.",
    steps: [
      s(r`f[x_0, x_1] = \dfrac{f(c) - f(c-h)}{h}, \quad f[x_1, x_2] = \dfrac{f(c+h) - f(c)}{h}`, "Diferencias divididas de orden 1."),
      s(r`f[x_0, x_1, x_2] = \dfrac{f(c+h) - 2f(c) + f(c-h)}{2h^2}`, "Orden 2: los extremos distan 2h."),
      s(r`p_2(x) = f(c-h) + f[x_0, x_1](x - c + h) + f[x_0, x_1, x_2](x - c + h)(x - c)`, "Forma de Newton."),
      s(r`p_2''(x) = 2\, f[x_0, x_1, x_2]`, "Al derivar dos veces solo sobrevive el término cuadrático."),
      s(r`f''(c) \approx \dfrac{f(c+h) - 2f(c) + f(c-h)}{h^2}`, "El 2 se simplifica."),
    ],
    answer: "f″(c) ≈ (f(c+h) − 2f(c) + f(c−h)) / h²", answerTex: r`f''(c) \approx \dfrac{f(c+h) - 2f(c) + f(c-h)}{h^2}`,
  },
  {
    title: "Área de 1/x con dos reglas", level: "basico", lesson: 3, kind: "Aplicar las reglas", source: "Examen final",
    statement: "Aproxima $\\int_1^2 \\dfrac{dx}{x}$ con el trapecio compuesto de paso $h = 0{,}5$ y con la regla de Simpson simple.",
    datos: true,
    steps: [
      s(r`f(1) = 1, \quad f(1{,}5) = \dfrac{2}{3}, \quad f(2) = 0{,}5`, "Con h = 0,5 los nodos son 1; 1,5 y 2.", "a) Trapecio"),
      fig(s(r`T = \dfrac{h}{2}\left[f_0 + 2f_1 + f_2\right] = 0{,}25 \left(1 + \dfrac{4}{3} + 0{,}5\right) = \dfrac{17}{24} \approx 0{,}7083`, "El nodo central cuenta dos veces.")),
      fig(s(r`S = \dfrac{h}{3}\left[f_0 + 4f_1 + f_2\right] = \dfrac{0{,}5}{3} \left(1 + \dfrac{8}{3} + 0{,}5\right) = \dfrac{25}{36} \approx 0{,}6944`, "Los mismos tres valores, con pesos 1, 4, 1.", "b) Simpson")),
    ],
    answer: "Trapecio ≈ 0,7083; Simpson ≈ 0,6944", answerTex: r`T \approx 0{,}7083, \quad S \approx 0{,}6944`,
  },
  {
    title: "Extremo izquierdo compuesto", level: "medio", lesson: 4, kind: "Reglas compuestas", source: "Examen final",
    statement: "La regla del extremo izquierdo $L = f(a)(b - a)$ cumple $|E| \\le \\dfrac{M_1}{2}(b-a)^2$, con $M_1 = \\max |f'|$. Escribe la regla compuesta con $n + 1$ nodos equiespaciados y acota su error.",
    datos: true,
    steps: [
      fig(s(r`h = \dfrac{b-a}{n}, \quad x_i = a + ih`, "Con n + 1 nodos hay n trozos.")),
      s(r`L_C = \sum_{i=1}^{n} h\, f(x_{i-1}) = h\left[f(x_0) + f(x_1) + \ldots + f(x_{n-1})\right]`, "Aplicamos la regla simple en cada trozo y sumamos."),
      s(r`|E| \le \sum_{i=1}^{n} \dfrac{M_1}{2} h^2 = n\, \dfrac{M_1}{2} h^2`, "Cada trozo aporta como mucho su cota."),
      s(r`|E| \le \dfrac{M_1}{2}\, h\, (b-a)`, "Usamos que nh = b − a."),
    ],
    answer: "|E| ≤ M1 h (b − a) / 2", answerTex: r`|E| \le \dfrac{M_1}{2}\, h\, (b-a)`,
  },
  {
    title: "Área con los datos del coseno", level: "medio", lesson: 4, kind: "Reglas compuestas", source: "Examen final",
    statement: "Con los datos $x = 0;\\ 0{,}25;\\ 0{,}5;\\ 0{,}75;\\ 1$ y $f = 1;\\ 0{,}9689;\\ 0{,}8776;\\ 0{,}7317;\\ 0{,}5403$, aproxima $\\int_0^1 f$ con el trapecio compuesto y con Simpson compuesto.",
    datos: true,
    steps: [
      s(r`n = 4, \quad h = 0{,}25`, "Cinco datos son cuatro subintervalos, y 4 es par: valen las dos reglas."),
      fig(s(r`T = \dfrac{h}{2}\left[f_0 + 2(f_1 + f_2 + f_3) + f_4\right]`, "Trapecio compuesto.", "a) Trapecio")),
      s(r`T = 0{,}125\,(1 + 2 \cdot 2{,}5782 + 0{,}5403) \approx 0{,}8371`, "Sustituimos."),
      fig(s(r`S = \dfrac{h}{3}\left[f_0 + 4(f_1 + f_3) + 2f_2 + f_4\right]`, "Simpson compuesto.", "b) Simpson")),
      s(r`S = \dfrac{0{,}25}{3}\,(1 + 4 \cdot 1{,}7006 + 2 \cdot 0{,}8776 + 0{,}5403) \approx 0{,}8415`, "Coincide con sen 1 en las cuatro cifras."),
    ],
    answer: "Trapecio ≈ 0,8371; Simpson ≈ 0,8415", answerTex: r`T \approx 0{,}8371, \quad S \approx 0{,}8415`,
  },
  {
    title: "Punto medio y Simpson para sen x / x", level: "reto", lesson: 4, kind: "Reglas compuestas", source: "Examen final",
    statement: "Sea $I = \\int_0^{2\\pi} f$ con $f(x) = \\dfrac{\\sin x}{x}$ y $f(0) = 1$. a) Deduce el punto medio compuesto con $n = 2m$ subintervalos. b) Aproxima $I$ con él y con Simpson compuesto, $m = 2$. c) Acota ambos errores sabiendo que $\\max |f''| = 0{,}3333$ y $\\max |f^{(4)}| = 0{,}2000$.",
    datos: true,
    steps: [
      s(r`\int_{x_0}^{x_2} f \approx 2h\, f(x_1), \quad \int_{x_2}^{x_4} f \approx 2h\, f(x_3)`, "La regla simple en cada par de subintervalos: su ancho es 2h.", "a) Deducción"),
      fig(s(r`M_n = 2h \sum_{k=1}^{m} f(x_{2k-1})`, "Sumamos: solo entran los nodos impares.")),
      fig(s(r`M_4 = \pi \left(\dfrac{2}{\pi} - \dfrac{2}{3\pi}\right) = \dfrac{4}{3} \approx 1{,}3333`, "h = π/2; los nodos impares son π/2 y 3π/2.", "b) Valores")),
      fig(s(r`S_4 = \dfrac{\pi}{6}\left[1 + 4 \cdot \dfrac{2}{\pi} + 0 - 4 \cdot \dfrac{2}{3\pi} + 0\right] \approx 1{,}4125`, "Simpson: h/3 = π/6, con f(π) = f(2π) = 0.")),
      s(r`|E_M| \le \dfrac{(b-a)\, h^2}{6} \max |f''| = \dfrac{2\pi\, (\pi/2)^2}{6} \cdot 0{,}3333 \approx 0{,}8612`, "Cota del punto medio compuesto.", "c) Cotas"),
      s(r`|E_S| \le \dfrac{(b-a)\, h^4}{180} \max |f^{(4)}| = \dfrac{2\pi\, (\pi/2)^4}{180} \cdot 0{,}2 \approx 0{,}0425`, "Cota de Simpson: mucho menor."),
    ],
    answer: "Punto medio ≈ 1,3333; Simpson ≈ 1,4125; cotas 0,8612 y 0,0425", answerTex: r`M_4 \approx 1{,}3333, \; S_4 \approx 1{,}4125; \quad |E_M| \le 0{,}8612, \; |E_S| \le 0{,}0425`,
  },
  {
    title: "Paso del trapecio para 1/x", level: "medio", lesson: 5, kind: "Error y número de intervalos", source: "Examen final",
    statement: "Para $\\int_1^2 \\dfrac{dx}{x}$, halla un paso $h$ del trapecio compuesto que garantice un error menor que $0{,}02$. ¿Cuántos nodos bastan?",
    steps: [
      s(r`f''(x) = \dfrac{2}{x^3}, \quad M_2 = \max_{[1,2]} |f''| = 2`, "Decrece: su máximo está en x = 1."),
      s(r`|E| \le \dfrac{(b-a)\, h^2}{12}\, M_2 = \dfrac{h^2}{6} < 0{,}02`, "Imponemos que la cota quede bajo la tolerancia."),
      s(r`h < \sqrt{0{,}12} \approx 0{,}3464`, "Despejamos h."),
      s(r`n > \dfrac{1}{0{,}3464} \approx 2{,}89 \Rightarrow n = 3, \quad h = \dfrac{1}{3}`, "n entero y hacia arriba."),
      s(r`\dfrac{h^2}{6} = \dfrac{1}{54} \approx 0{,}0185 < 0{,}02`, "Comprobamos la cota: con n = 3 hacen falta 4 nodos."),
    ],
    answer: "h = 1/3; 4 nodos", answerTex: r`h = \dfrac{1}{3}, \; 4 \text{ nodos}`,
  },
  {
    title: "Intervalos para una exponencial", level: "reto", lesson: 5, kind: "Error y número de intervalos", source: "Examen parcial",
    statement: "Se calcula $\\int_{-1}^{1} g$, con $g(x) = e^{-x}(1 + x^2)$, por el trapecio compuesto. Sabiendo que $g''(x) = e^{-x}(x^2 - 4x + 3)$ y $g'''(x) = e^{-x}(-x^2 + 6x - 7)$, ¿cuántos subintervalos garantizan un error menor que $0{,}01$?",
    datos: true,
    steps: [
      s(r`g'''(x) < 0 \text{ en } [-1, 1]`, "El paréntesis de g''' es negativo en todo el intervalo: g'' decrece."),
      fig(s(r`g''(-1) = 8e \approx 21{,}746, \quad g''(1) = 0 \Rightarrow M_2 = 8e`, "El máximo de |g''| está en el extremo izquierdo.")),
      s(r`|E| \le \dfrac{(b-a)^3}{12\, n^2}\, M_2 = \dfrac{8 \cdot 8e}{12\, n^2} \approx \dfrac{14{,}498}{n^2}`, "Cota con h = 2/n."),
      s(r`\dfrac{14{,}498}{n^2} < 0{,}01 \Rightarrow n > \sqrt{1449{,}8} \approx 38{,}08`, "Despejamos n."),
      s(r`n = 39`, "Redondeamos hacia arriba."),
    ],
    answer: "n = 39 subintervalos", answerTex: r`n = 39`,
  },
  {
    title: "Error de Simpson sin calcular nada", level: "basico", lesson: 5, kind: "Error y número de intervalos", source: "Examen final",
    statement: "Sea $f(x) = x^3$ y $S_n$ la regla de Simpson compuesta en $[0, 1]$ con $n$ subintervalos dobles ($2n + 1$ nodos). Sin calcular la integral $I$ ni $S_n$, di cuánto vale $|I - S_n|$.",
    steps: [
      s(r`|I - S_n| \le \dfrac{(b-a)\, h^4}{180}\, \max |f^{(4)}|`, "Escribimos la cota de Simpson."),
      s(r`f(x) = x^3 \Rightarrow f^{(4)}(x) = 0`, "La derivada cuarta de un polinomio de grado 3 es nula."),
      s(r`|I - S_n| = 0`, "La cota es cero: Simpson es exacto, sea cual sea n."),
    ],
    answer: "0",
  },
  {
    title: "Simpson con cinco nodos y n mínimo", level: "reto", lesson: 5, kind: "Error y número de intervalos", source: "Examen parcial",
    statement: "Para $\\int_1^4 (1 + x^4)\\, dx$: a) aplica Simpson compuesto con 5 nodos; b) halla el menor $n$ que garantiza un error teórico menor que $10^{-4}$. El error es $-\\dfrac{(b-a)\\, h^4}{180} f^{(4)}(\\xi)$.",
    datos: true,
    steps: [
      s(r`n = 4, \quad h = \dfrac{4-1}{4} = 0{,}75`, "Cinco nodos son cuatro subintervalos.", "a) Simpson"),
      s(r`f_0 = 2, \; f_1 = 10{,}3789, \; f_2 = 40{,}0625, \; f_3 = 112{,}5664, \; f_4 = 257`, "Valores en 1; 1,75; 2,5; 3,25 y 4."),
      fig(s(r`S_4 = \dfrac{h}{3}\left[f_0 + 4(f_1 + f_3) + 2f_2 + f_4\right] = 0{,}25 \cdot 830{,}9063 \approx 207{,}7266`, "Aplicamos la regla. El valor exacto es 207,6.")),
      s(r`f^{(4)}(x) = 24, \quad |E| = \dfrac{3\, h^4}{180} \cdot 24 = 0{,}4\, h^4`, "La derivada cuarta es constante.", "b) n mínimo"),
      s(r`0{,}4\, \left(\dfrac{3}{n}\right)^4 < 10^{-4} \Rightarrow n > \sqrt[4]{324\,000} \approx 23{,}86`, "Despejamos n."),
      s(r`n = 24`, "El siguiente entero par."),
    ],
    answer: "a) 207,7266; b) n = 24", answerTex: r`S_4 \approx 207{,}7266, \quad n = 24`,
  },
  {
    title: "Newton-Cotes de cuatro nodos", level: "medio", lesson: 6, kind: "Pesos y grado", source: "Examen final",
    statement: "En $[-1, 1]$, obtén la fórmula de Newton-Cotes cerrada de 4 nodos, di su grado de precisión y escríbela en $[a, b]$.",
    datos: true,
    steps: [
      s(r`\int_{-1}^{1} f \approx \omega_1 f(-1) + \omega_2 f\left(-\tfrac{1}{3}\right) + \omega_3 f\left(\tfrac{1}{3}\right) + \omega_4 f(1)`, "Cuatro nodos equiespaciados con los extremos.", "a) Pesos"),
      s(r`\omega_1 = \omega_4, \; \omega_2 = \omega_3: \quad 2\omega_1 + 2\omega_2 = 2`, "Simetría y exactitud para f = 1; las impares salen solas."),
      fig(s(r`2\omega_1 + \dfrac{2}{9}\omega_2 = \dfrac{2}{3} \Rightarrow \omega_1 = \dfrac{1}{4}, \; \omega_2 = \dfrac{3}{4}`, "Exactitud para x², y resolvemos.")),
      s(r`f = x^4: \quad \dfrac{1}{2} + \dfrac{3}{2} \cdot \dfrac{1}{81} = \dfrac{14}{27} \ne \dfrac{2}{5}`, "x³ sale exacta por simetría y x⁴ falla: grado 3.", "b) Grado"),
      s(r`x = \dfrac{a+b}{2} + \dfrac{b-a}{2}\, t, \quad x \in \{a, \tfrac{2a+b}{3}, \tfrac{a+2b}{3}, b\}`, "Llevamos los nodos al nuevo intervalo.", "c) En [a, b]"),
      s(r`Q = \dfrac{b-a}{8}\left[f(a) + 3f\left(\tfrac{2a+b}{3}\right) + 3f\left(\tfrac{a+2b}{3}\right) + f(b)\right]`, "Multiplicamos los pesos por (b − a)/2."),
    ],
    answer: "Pesos 1/4, 3/4, 3/4, 1/4; grado 3", answerTex: r`\dfrac{1}{4}, \dfrac{3}{4}, \dfrac{3}{4}, \dfrac{1}{4}; \quad \text{grado } 3`,
  },
  {
    title: "Cuadratura con peso 1 + x²", level: "reto", lesson: 6, kind: "Pesos y grado", source: "Examen parcial",
    statement: "Halla $\\int_{-1}^{1} f(x)(1 + x^2)\\, dx \\approx A_0 f(x_0) + A_1 f(x_1)$, con $x_1 = -x_0$ y grado al menos 2. Di su grado y aproxima $\\int_{-1}^{1} e^{-x}(1 + x^2)\\, dx$.",
    datos: true,
    steps: [
      s(r`f = 1: \quad A_0 + A_1 = \int_{-1}^{1} (1 + x^2)\, dx = \dfrac{8}{3}`, "El peso 1 + x² va dentro de la integral.", "a) Fórmula"),
      s(r`f = x: \quad (A_0 - A_1)\, x_0 = 0 \Rightarrow A_0 = A_1 = \dfrac{4}{3}`, "La integral de x(1 + x²) es nula."),
      fig(s(r`f = x^2: \quad \dfrac{8}{3} x_0^2 = \dfrac{16}{15} \Rightarrow x_0 = -\sqrt{\dfrac{2}{5}}, \; x_1 = \sqrt{\dfrac{2}{5}}`, "De aquí salen los nodos.")),
      s(r`x^3: \; 0 = 0; \quad x^4: \; \dfrac{32}{75} \ne \dfrac{24}{35}`, "Falla en x⁴: grado 3.", "b) Grado"),
      s(r`I \approx \dfrac{4}{3}\left(e^{0{,}632456} + e^{-0{,}632456}\right) \approx 3{,}218017`, "Aquí f es solo la exponencial: el peso ya está en los coeficientes.", "c) Valor"),
    ],
    answer: "x = ±√(2/5); A = 4/3; grado 3; I ≈ 3,218017", answerTex: r`x = \pm\sqrt{2/5}, \; A = \dfrac{4}{3}, \; \text{grado } 3, \; I \approx 3{,}218017`,
  },
  {
    title: "Pesos en [0, 1] y salto a [0, 3]", level: "medio", lesson: 7, kind: "Cambio de intervalo y Gauss", source: "Examen parcial",
    statement: "a) Halla $A$ y $B$ para que $\\int_0^1 f \\approx A f(1/3) + B f(2/3)$ sea del mayor grado posible. b) Usa la fórmula para aproximar $\\int_0^3 x^2\\, dx$.",
    datos: true,
    steps: [
      s(r`f = 1: \; A + B = 1; \quad f = x: \; \dfrac{A}{3} + \dfrac{2B}{3} = \dfrac{1}{2}`, "Dos incógnitas, dos ecuaciones.", "a) Pesos"),
      s(r`A = B = \dfrac{1}{2}`, "Resolvemos. Con x² da 5/18 en vez de 1/3: grado 1."),
      fig(s(r`x = 3t, \quad \int_0^3 f(x)\, dx = 3 \int_0^1 f(3t)\, dt`, "La fórmula solo vale en [0, 1]: cambiamos de variable.", "b) En [0, 3]")),
      s(r`I \approx 3 \cdot \dfrac{f(1) + f(2)}{2} = 3 \cdot \dfrac{1 + 4}{2} = 7{,}5`, "Los nodos pasan a 1 y 2. El valor exacto es 9."),
    ],
    answer: "A = B = 1/2; valor 7,5",
  },
  {
    title: "Gauss con dos nodos en [1, 4]", level: "medio", lesson: 7, kind: "Cambio de intervalo y Gauss", source: "Examen parcial",
    statement: "Aproxima $\\int_1^4 (1 + x^4)\\, dx$ con la fórmula de Gauss de 2 nodos, que en $[-1, 1]$ tiene nodos $\\pm 1/\\sqrt{3}$ y pesos 1.",
    datos: true,
    steps: [
      fig(s(r`x = \dfrac{5}{2} + \dfrac{3}{2}\, t, \quad dx = \dfrac{3}{2}\, dt`, "Llevamos [−1, 1] a [1, 4].")),
      s(r`t = \pm \dfrac{1}{\sqrt{3}} \Rightarrow x_1 \approx 1{,}6340, \; x_2 \approx 3{,}3660`, "Usamos 1/√3, sin recortar decimales."),
      s(r`f(x_1) + f(x_2) = 137{,}5`, "Evaluamos la función en los nodos nuevos."),
      fig(s(r`I \approx \dfrac{3}{2} \cdot 137{,}5 = 206{,}25`, "Multiplicamos por el factor de escala. El exacto es 207,6.")),
    ],
    answer: "206,25",
  },
  ...delLibro(EJ_NUM, "num5-ejercicios"),
];

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => FIGURAS[e.title] ?? null);

export default function DerivacionIntegracionEjercicios() {
  return <ExerciseNotebook id="num5-ejercicios" title="Derivación e integración numérica" level="Métodos Numéricos; Tema 5" exercises={EXERCISES} figures={FIGURES} />;
}
