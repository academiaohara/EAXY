"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_NUM } from "../../uni-extra/ej-num";
import { PasosFigura } from "../../uni-num/pasos";
import { CAL } from "../../uni-calc/dibujo";
import { Lienzo, T } from "../../uni-myt/dibujo";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import type { TableWalk, WalkCell, WalkTable } from "../table-walk";

/** Métodos Numéricos; Tema 6: ejercicios resueltos. */

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });

type Celda = string | { v: string; num: string; why: string; de?: [number, number][] };
/** Tabla de iteraciones que se rellena por filas; texto = dato ya puesto. */
function tabla(title: string, cols: string[], filas: Celda[][]): TableWalk {
  const given: WalkTable["given"] = {};
  const cells: WalkCell[] = [];
  filas.forEach((f, i) =>
    f.forEach((c, col) => {
      if (typeof c === "string") given[`${i}|${col}`] = c;
      else cells.push({ table: "e", row: String(i), col, value: c.v, label: `${cols[col]}; fila n = ${i}`, num: c.num, why: c.why, ...(c.de ? { src: c.de.map(([a, b]) => ({ table: "e", row: String(a), col: b })) } : {}) });
    }),
  );
  return { tables: [{ id: "e", title, cols, rows: filas.map((_, i) => ({ key: String(i), label: String(i) })), given }], cells };
}
const c = (v: string, num: string, why: string, ...de: [number, number][]): Celda => ({ v, num, why, de });

const PEND = "Pendiente: f en el punto de la fila.";
const AVANCE = "Valor anterior más h por la pendiente.";

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Elegir la solución", level: "basico", lesson: 1, kind: "Problema de valor inicial", source: "Examen parcial",
    statement: "Sea $y' = t\\,y$ en $(0, 1]$ con $y(0) = 1$. ¿Cuál de estas funciones es solución de la ecuación para cualquier $k$: $e^{kt^2}$, $k\\,e^{t^2/2}$ o $k\\,t\\,e^{t}$? Halla la que cumple el dato inicial.",
    steps: [
      s(r`y = e^{kt^2} \Rightarrow y' = 2kt\, e^{kt^2} = 2k\, t\, y`, "La primera solo cumple la ecuación si 2k = 1: no vale para cualquier k."),
      s(r`y = k\, t\, e^{t} \Rightarrow y' = k (1 + t)\, e^{t} \ne t\, y = k\, t^2 e^{t}`, "La tercera no cumple la ecuación."),
      s(r`y = k\, e^{t^2/2} \Rightarrow y' = k\, t\, e^{t^2/2} = t\, y`, "La segunda la cumple para todo k."),
      s(r`y(0) = k\, e^{0} = k = 1 \Rightarrow y(t) = e^{t^2/2}`, "El dato inicial fija la constante."),
    ],
    answer: "y = e^(t²/2)", answerTex: r`y(t) = e^{t^2/2}`,
  },
  {
    title: "Una familia de soluciones", level: "basico", lesson: 1, kind: "Problema de valor inicial", source: "Examen final",
    statement: "Sea $y'(t) = y(t)\\,f'(t)$ en $[t_0, T]$, con $f$ derivable. a) Prueba que $y = K e^{f(t)}$ es solución para todo $K$. b) Con $f(t) = \\text{sen}\\, t$ en $[0, 1]$, halla la solución con $y(0) = 1$.",
    steps: [
      s(r`y = K e^{f(t)} \Rightarrow y'(t) = K e^{f(t)} f'(t)`, "Derivamos con la regla de la cadena.", "a) Comprobar"),
      s(r`y(t)\, f'(t) = K e^{f(t)} f'(t) = y'(t)`, "El lado derecho coincide con la derivada, sea cual sea K."),
      s(r`y(0) = K e^{\text{sen}\, 0} = K e^{0} = K = 1`, "Imponemos el dato inicial.", "b) Constante"),
      s(r`y(t) = e^{\text{sen}\, t}`, "Sustituimos la constante."),
    ],
    answer: "y = e^(sen t)", answerTex: r`y(t) = e^{\text{sen}\, t}`,
  },
  {
    title: "Euler con y' = t y", level: "basico", lesson: 2, kind: "Euler", source: "Examen parcial",
    statement: "Aproxima con Euler la solución de $y' = t\\,y$, $y(0) = 1$, en $[0, 1]$ usando 3 nodos.",
    steps: [
      s(r`h = \dfrac{T - t_0}{N} = \dfrac{1 - 0}{2} = 0{,}5`, "Tres nodos son dos pasos."),
      { say: "Rellenamos la tabla fila a fila.", fig: { from: 1 }, walk: tabla("Euler", ["t", "y", "f = t·y"], [
        ["0", "1", c("0", r`f = 0 \cdot 1 = 0`, PEND, [0, 0], [0, 1])],
        ["0,5", c("1", r`y_1 = 1 + 0{,}5 \cdot 0 = 1`, AVANCE, [0, 1], [0, 2]), c("0,5", r`f = 0{,}5 \cdot 1 = 0{,}5`, PEND, [1, 0], [1, 1])],
        ["1", c("1,25", r`y_2 = 1 + 0{,}5 \cdot 0{,}5 = 1{,}25`, AVANCE, [1, 1], [1, 2]), "—"],
      ]) },
    ],
    answer: "y(1) ≈ 1,25", answerTex: r`y(1) \approx 1{,}25`,
  },
  {
    title: "Comprobar y aplicar Euler", level: "basico", lesson: 2, kind: "Euler", source: "Examen final",
    statement: "Sea $y' = y + t$ en $[0, 1]$ con $y(0) = 0$. a) Comprueba que $y = e^t - t - 1$ resuelve el problema. b) Da dos pasos iguales de Euler y calcula el error en $t = 1$.",
    steps: [
      s(r`y' = e^t - 1 = (e^t - t - 1) + t = y + t`, "La derivada coincide con el lado derecho.", "a) Comprobar"),
      s(r`y(0) = e^0 - 0 - 1 = 0`, "Cumple también el dato inicial."),
      s(r`h = \dfrac{1 - 0}{2} = 0{,}5`, "Dos pasos iguales.", "b) Euler"),
      { say: "Rellenamos la tabla.", fig: { from: 3 }, walk: tabla("Euler", ["t", "y", "f = y + t"], [
        ["0", "0", c("0", r`f = 0 + 0 = 0`, PEND, [0, 0], [0, 1])],
        ["0,5", c("0", r`y_1 = 0 + 0{,}5 \cdot 0 = 0`, AVANCE, [0, 1], [0, 2]), c("0,5", r`f = 0 + 0{,}5 = 0{,}5`, PEND, [1, 0], [1, 1])],
        ["1", c("0,25", r`y_2 = 0 + 0{,}5 \cdot 0{,}5 = 0{,}25`, AVANCE, [1, 1], [1, 2]), "—"],
      ]) },
      { ...s(r`E = |y(1) - y_2| = |e - 2 - 0{,}25| \approx 0{,}4683`, "Comparamos con la exacta, que vale e − 2 ≈ 0,7183."), fig: { from: 2 } },
    ],
    answer: "y(1) ≈ 0,25; error ≈ 0,4683", answerTex: r`y_2 = 0{,}25; \quad E \approx 0{,}4683`,
  },
  {
    title: "Euler con y' = y cos t", level: "medio", lesson: 2, kind: "Euler", source: "Examen final",
    statement: "La solución de $y' = y \\cos t$, $y(0) = 1$, es $y = e^{\\text{sen}\\, t}$. Aproxima $y(1)$ con Euler en dos pasos (ángulos en radianes).",
    steps: [
      s(r`h = \dfrac{1 - 0}{2} = 0{,}5; \quad f(t, y) = y \cos t`, "Identificamos el paso y la función."),
      { say: "Rellenamos la tabla.", fig: { from: 1 }, walk: tabla("Euler", ["t", "y", "f = y·cos t"], [
        ["0", "1", c("1", r`f = 1 \cdot \cos 0 = 1`, PEND, [0, 0], [0, 1])],
        ["0,5", c("1,5", r`y_1 = 1 + 0{,}5 \cdot 1 = 1{,}5`, AVANCE, [0, 1], [0, 2]), c("1,3164", r`f = 1{,}5 \cos 0{,}5 \approx 1{,}3164`, PEND, [1, 0], [1, 1])],
        ["1", c("2,1582", r`y_2 = 1{,}5 + 0{,}5 \cdot 1{,}3164 = 2{,}1582`, AVANCE, [1, 1], [1, 2]), "—"],
      ]) },
    ],
    answer: "y(1) ≈ 2,1582", answerTex: r`y(1) \approx 2{,}1582`,
  },
  {
    title: "Euler y Heun para y = x ln x", level: "medio", lesson: 3, kind: "Heun", source: "Examen final",
    statement: "Sea $y' = \\dfrac{y}{x} + 1$ para $x > 1$, con $y(1) = 0$. a) Prueba que $y = x \\ln x$ es solución. b) Aproxima $y(1{,}2)$ con Euler y $h = 0{,}1$ y da el error. c) Lo mismo con Heun y $h = 0{,}2$.",
    steps: [
      s(r`y' = \ln x + 1 = \dfrac{x \ln x}{x} + 1 = \dfrac{y}{x} + 1; \quad y(1) = 1 \cdot \ln 1 = 0`, "Cumple la ecuación y el dato inicial.", "a) Comprobar"),
      { say: "Damos dos pasos de Euler con h = 0,1.", part: "b) Euler", fig: { from: 0 }, walk: tabla("Euler; h = 0,1", ["x", "y", "f = y/x + 1"], [
        ["1", "0", c("1", r`f = 0 / 1 + 1 = 1`, PEND, [0, 0], [0, 1])],
        ["1,1", c("0,1", r`y_1 = 0 + 0{,}1 \cdot 1 = 0{,}1`, AVANCE, [0, 1], [0, 2]), c("1,0909", r`f = \dfrac{0{,}1}{1{,}1} + 1 \approx 1{,}0909`, PEND, [1, 0], [1, 1])],
        ["1,2", c("0,2091", r`y_2 = 0{,}1 + 0{,}1 \cdot 1{,}0909 \approx 0{,}2091`, AVANCE, [1, 1], [1, 2]), "—"],
      ]) },
      s(r`E = |y(1{,}2) - y_2| = |0{,}2188 - 0{,}2091| = 0{,}0097`, "La exacta es 1,2 · ln 1,2 ≈ 0,2188."),
      { say: "Damos un solo paso de Heun con h = 0,2.", part: "c) Heun", fig: { from: 3 }, walk: tabla("Heun; h = 0,2", ["x", "y", "k₁", "y*", "k₂"], [
        ["1", "0", c("1", r`k_1 = 0 / 1 + 1 = 1`, "Pendiente al principio.", [0, 0], [0, 1]), c("0,2", r`y^* = 0 + 0{,}2 \cdot 1 = 0{,}2`, "Paso de prueba.", [0, 1], [0, 2]), c("1,1667", r`k_2 = \dfrac{0{,}2}{1{,}2} + 1 \approx 1{,}1667`, "Pendiente al final, en el punto predicho.", [0, 3])],
        ["1,2", c("0,2167", r`y_1 = 0 + \dfrac{0{,}2}{2} (1 + 1{,}1667) \approx 0{,}2167`, "Media de las dos pendientes.", [0, 1], [0, 2], [0, 4]), "—", "—", "—"],
      ]) },
      s(r`E = |0{,}2188 - 0{,}2167| = 0{,}0021`, "Con la mitad de pasos, Heun se equivoca bastante menos."),
    ],
    answer: "Euler 0,2091 (error 0,0097); Heun 0,2167 (error 0,0021)", answerTex: r`0{,}2091\ (E = 0{,}0097); \quad 0{,}2167\ (E = 0{,}0021)`,
  },
  {
    title: "Vaciado de un depósito", level: "medio", lesson: 3, kind: "Heun", source: "Examen final", datos: true,
    statement: "La altura del líquido de un depósito que se vacía, sin entrada, cumple $y' = -0{,}6\\, \\sqrt[3]{y}$ con $y(0) = 8$. Aproxima $y(1)$ en dos pasos: a) con Euler; b) con Heun.",
    steps: [
      s(r`h = \dfrac{1 - 0}{2} = 0{,}5; \quad f(y) = -0{,}6\, \sqrt[3]{y}`, "La pendiente solo depende de la altura."),
      { say: "Aplicamos Euler.", part: "a) Euler", fig: { from: 1 }, walk: tabla("Euler", ["t", "y", "f"], [
        ["0", "8", c("−1,2", r`f = -0{,}6 \sqrt[3]{8} = -1{,}2`, PEND, [0, 1])],
        ["0,5", c("7,4", r`y_1 = 8 + 0{,}5 \cdot (-1{,}2) = 7{,}4`, AVANCE, [0, 1], [0, 2]), c("−1,1692", r`f = -0{,}6 \sqrt[3]{7{,}4} \approx -1{,}1692`, PEND, [1, 1])],
        ["1", c("6,8154", r`y_2 = 7{,}4 + 0{,}5 \cdot (-1{,}1692) = 6{,}8154`, AVANCE, [1, 1], [1, 2]), "—"],
      ]) },
      { say: "Aplicamos Heun: en cada fila predecimos y corregimos.", part: "b) Heun", fig: { from: 2 }, walk: tabla("Heun", ["t", "y", "k₁", "y*", "k₂"], [
        ["0", "8", c("−1,2", r`k_1 = -0{,}6 \sqrt[3]{8} = -1{,}2`, "Pendiente al principio.", [0, 1]), c("7,4", r`y^* = 8 + 0{,}5 \cdot (-1{,}2) = 7{,}4`, "Paso de prueba.", [0, 1], [0, 2]), c("−1,1692", r`k_2 = -0{,}6 \sqrt[3]{7{,}4} \approx -1{,}1692`, "Pendiente en el punto predicho.", [0, 3])],
        ["0,5", c("7,4077", r`y_1 = 8 + 0{,}25 \cdot (-1{,}2 - 1{,}1692) = 7{,}4077`, "Media de las dos pendientes.", [0, 1], [0, 2], [0, 4]), c("−1,1696", r`k_1 = -0{,}6 \sqrt[3]{7{,}4077} \approx -1{,}1696`, "Pendiente al principio.", [1, 1]), c("6,8229", r`y^* = 7{,}4077 + 0{,}5 \cdot (-1{,}1696) = 6{,}8229`, "Paso de prueba.", [1, 1], [1, 2]), c("−1,138", r`k_2 = -0{,}6 \sqrt[3]{6{,}8229} \approx -1{,}138`, "Pendiente en el punto predicho.", [1, 3])],
        ["1", c("6,8308", r`y_2 = 7{,}4077 + 0{,}25 \cdot (-1{,}1696 - 1{,}138) = 6{,}8308`, "Media de las dos pendientes.", [1, 1], [1, 2], [1, 4]), "—", "—", "—"],
      ]) },
    ],
    answer: "Euler 6,8154; Heun 6,8308", answerTex: r`y_E(1) \approx 6{,}8154; \quad y_H(1) \approx 6{,}8308`,
  },
  {
    title: "Estimar el error de Heun con otro paso", level: "medio", lesson: 4, kind: "Error y número de pasos", source: "Examen parcial",
    statement: "Para $y' = t\\,y$, $y(0) = 1$, Heun con $h = 0{,}01$ da $1{,}6487142$ en $t = 1$; el valor exacto es $y(1) = 1{,}6487212$. Estima el error que se tendría con $H = 0{,}1$.",
    steps: [
      s(r`E(h) = |y(1) - y_{100}| = |1{,}6487212 - 1{,}6487142| = 7 \cdot 10^{-6}`, "Medimos el error con el paso pequeño."),
      s(r`E(H) \approx E(h) \left( \dfrac{H}{h} \right)^2 = E(h) \cdot 10^2`, "Heun es de orden 2 y el paso es diez veces mayor."),
      s(r`E(0{,}1) \approx 7 \cdot 10^{-6} \cdot 100 = 7 \cdot 10^{-4}`, "El error crece cien veces."),
    ],
    answer: "Error ≈ 7·10⁻⁴", answerTex: r`E(0{,}1) \approx 7 \cdot 10^{-4}`,
  },
  {
    title: "Error de Euler con un paso diez veces menor", level: "medio", lesson: 4, kind: "Error y número de pasos", source: "Examen final",
    statement: "Sea $y' = 2\\sqrt{y}$, $0 < t \\le 1$, $y(0) = 1$. a) Prueba que $y = (t + k)^2$ es solución para todo $k \\ge 0$ y di cuál cumple el dato inicial. b) Aplica Euler con $h = 0{,}5$. c) Estima el error en $t = 1$ si se usa $h = 0{,}05$.",
    steps: [
      s(r`y' = 2 (t + k) = 2 \sqrt{(t + k)^2} = 2 \sqrt{y}`, "Como t + k no es negativo, la raíz es t + k.", "a) Comprobar"),
      s(r`y(0) = k^2 = 1 \Rightarrow k = 1; \quad y = (t + 1)^2`, "Nos quedamos con la raíz no negativa."),
      { say: "Damos dos pasos de Euler.", part: "b) Euler", fig: { from: 2 }, walk: tabla("Euler; h = 0,5", ["t", "y", "f = 2√y"], [
        ["0", "1", c("2", r`f = 2 \sqrt{1} = 2`, PEND, [0, 1])],
        ["0,5", c("2", r`y_1 = 1 + 0{,}5 \cdot 2 = 2`, AVANCE, [0, 1], [0, 2]), c("2,8284", r`f = 2 \sqrt{2} \approx 2{,}8284`, PEND, [1, 1])],
        ["1", c("3,4142", r`y_2 = 2 + 0{,}5 \cdot 2{,}8284 = 3{,}4142`, AVANCE, [1, 1], [1, 2]), "—"],
      ]) },
      s(r`E(0{,}5) = |y(1) - y_2| = |4 - 3{,}4142| = 0{,}5858`, "La exacta vale (1 + 1)² = 4.", "c) Otro paso"),
      s(r`E(0{,}05) \approx E(0{,}5) \cdot \dfrac{0{,}05}{0{,}5} = \dfrac{0{,}5858}{10} \approx 0{,}059`, "Euler es de orden 1: paso entre diez, error entre diez. Es una estimación."),
    ],
    answer: "Con h = 0,05 el error es del orden de 0,06", answerTex: r`E(0{,}05) \approx 0{,}06`,
  },
  {
    title: "Número de pasos para una tolerancia", level: "reto", lesson: 4, kind: "Error y número de pasos", source: "Examen final",
    statement: "Para $y' = -0{,}6\\, \\sqrt[3]{y}$, $y(0) = 8$, con $h = 0{,}5$ se obtiene en $t = 1$: Euler $6{,}8154$ y Heun $6{,}8308$. Estima el error de Euler y cuántos pasos de Euler hacen falta para que sea menor que $10^{-3}$.",
    steps: [
      s(r`E \approx |y_H - y_E| = |6{,}8308 - 6{,}8154| = 0{,}0154`, "Heun, de orden 2, hace de valor de referencia."),
      s(r`C = \dfrac{E}{h} = \dfrac{0{,}0154}{0{,}5} = 0{,}0308`, "Euler es de orden 1: el error es C por el paso."),
      s(r`C\, H < 10^{-3} \Rightarrow H < \dfrac{0{,}001}{0{,}0308} \approx 0{,}0325`, "Despejamos el paso máximo."),
      s(r`N > \dfrac{1 - 0}{0{,}0325} \approx 30{,}8 \Rightarrow N = 31`, "Redondeamos hacia arriba."),
    ],
    answer: "Error ≈ 0,0154; 31 pasos", answerTex: r`E \approx 0{,}0154; \quad N = 31`,
  },
  {
    title: "Sistema de tres ecuaciones", level: "reto", lesson: 5, kind: "Sistemas y orden superior", source: "Examen parcial",
    statement: "Dado $x' = x + y - t$, $y' = y + z + t$, $z' = x - z$, con $x(0) = 0$, $y(0) = 1$, $z(0) = 1$, calcula $x(2)$, $y(2)$, $z(2)$ con $h = 1$ y este Runge-Kutta: $$K_1 = h F(t_n, u_n)$$ $$K_2 = h F\\left(t_n + \\tfrac{h}{2}, u_n + \\tfrac{K_1}{2}\\right)$$ $$u_{n+1} = u_n + K_2$$",
    steps: [
      s(r`u_0 = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}; \quad F = \begin{pmatrix} x + y - t \\ y + z + t \\ x - z \end{pmatrix}`, "Escribimos el sistema como un vector.", "Planteamiento"),
      s(r`K_1 = F(0, u_0) = \begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}; \quad u_0 + \dfrac{K_1}{2} = \begin{pmatrix} 0{,}5 \\ 2 \\ 0{,}5 \end{pmatrix}`, "Como h = 1, K es la propia F.", "Primer paso"),
      s(r`K_2 = F\left( 0{,}5;\ u_0 + \dfrac{K_1}{2} \right) = \begin{pmatrix} 2 \\ 3 \\ 0 \end{pmatrix}; \quad u_1 = u_0 + K_2 = \begin{pmatrix} 2 \\ 4 \\ 1 \end{pmatrix}`, "Calculamos en la mitad del paso y avanzamos desde u₀."),
      s(r`K_1 = F(1, u_1) = \begin{pmatrix} 5 \\ 6 \\ 1 \end{pmatrix}; \quad u_1 + \dfrac{K_1}{2} = \begin{pmatrix} 4{,}5 \\ 7 \\ 1{,}5 \end{pmatrix}`, "Repetimos desde t = 1.", "Segundo paso"),
      s(r`K_2 = F\left( 1{,}5;\ u_1 + \dfrac{K_1}{2} \right) = \begin{pmatrix} 10 \\ 10 \\ 3 \end{pmatrix}; \quad u_2 = u_1 + K_2 = \begin{pmatrix} 12 \\ 14 \\ 4 \end{pmatrix}`, "Llegamos a t = 2."),
    ],
    answer: "x(2) ≈ 12; y(2) ≈ 14; z(2) ≈ 4", answerTex: r`x(2) \approx 12; \quad y(2) \approx 14; \quad z(2) \approx 4`,
  },
  {
    title: "Una ecuación de tercer orden", level: "reto", lesson: 5, kind: "Sistemas y orden superior", source: "Examen parcial",
    statement: "Dado $y'''(x) + y(x) = x$, con $y(1) = 1$, $y'(1) = -1$, $y''(1) = 0$, calcula $y(3)$ con $h = 1$ y este Runge-Kutta: $$K_1 = h F(x_i, u_i)$$ $$K_2 = h F(x_i + h, u_i + K_1)$$ $$u_{i+1} = u_i + \\tfrac{K_1}{2} + \\tfrac{K_2}{2}$$",
    steps: [
      s(r`u = \begin{pmatrix} y \\ y' \\ y'' \end{pmatrix}; \quad F = \begin{pmatrix} y' \\ y'' \\ x - y \end{pmatrix}; \quad u_0 = \begin{pmatrix} 1 \\ -1 \\ 0 \end{pmatrix}`, "La última componente sale de despejar la tercera derivada.", "Sistema"),
      s(r`K_1 = F(1, u_0) = \begin{pmatrix} -1 \\ 0 \\ 0 \end{pmatrix}; \quad u_0 + K_1 = \begin{pmatrix} 0 \\ -1 \\ 0 \end{pmatrix}`, "Predecimos con la pendiente del principio.", "Primer paso"),
      s(r`K_2 = F(2, u_0 + K_1) = \begin{pmatrix} -1 \\ 0 \\ 2 \end{pmatrix}; \quad u_1 = u_0 + \dfrac{K_1 + K_2}{2} = \begin{pmatrix} 0 \\ -1 \\ 1 \end{pmatrix}`, "Corregimos con la media."),
      s(r`K_1 = F(2, u_1) = \begin{pmatrix} -1 \\ 1 \\ 2 \end{pmatrix}; \quad u_1 + K_1 = \begin{pmatrix} -1 \\ 0 \\ 3 \end{pmatrix}`, "Repetimos desde x = 2.", "Segundo paso"),
      s(r`K_2 = F(3, u_1 + K_1) = \begin{pmatrix} 0 \\ 3 \\ 4 \end{pmatrix}; \quad u_2 = u_1 + \dfrac{K_1 + K_2}{2} = \begin{pmatrix} -0{,}5 \\ 1 \\ 4 \end{pmatrix}`, "La solución pedida es la primera componente."),
    ],
    answer: "y(3) ≈ −0,5", answerTex: r`y(3) \approx -0{,}5`,
  },
  ...delLibro(EJ_NUM, "num6-ejercicios"),
];

const n = (beat: number, antes: number) => (beat > antes ? 2 : 0);

const EulerTy: ExerciseFigure = ({ beat }) => (
  <PasosFigura label="Euler para y' = t y" vista={{ xMin: -0.15, xMax: 1.15, yMin: -0.1, yMax: 1.8 }} f={(t, y) => t * y} t0={0} y0={1} h={0.5} pasos={2} hasta={n(beat, 1)} />
);
const EulerYt: ExerciseFigure = ({ beat }) => (
  <PasosFigura label="Euler para y' = y + t y solución exacta" vista={{ xMin: -0.15, xMax: 1.15, yMin: -0.1, yMax: 0.85 }} f={(t, y) => y + t}
    exacta={beat >= 5 ? (t) => Math.exp(t) - t - 1 : undefined} t0={0} y0={0} h={0.5} pasos={2} hasta={n(beat, 3)} />
);
const EulerCos: ExerciseFigure = ({ beat }) => (
  <PasosFigura label="Euler para y' = y cos t" vista={{ xMin: -0.15, xMax: 1.15, yMin: -0.2, yMax: 2.5 }} f={(t, y) => y * Math.cos(t)} t0={0} y0={1} h={0.5} pasos={2} hasta={n(beat, 1)} />
);
const xlnx = (x: number) => x * Math.log(x);
function XlnFigure({ beat }: { beat: number }) {
  const heun = beat >= 4;
  return (
    <PasosFigura label={heun ? "Un paso de Heun y la solución" : "Dos pasos de Euler y la solución"} vista={{ xMin: 0.97, xMax: 1.23, yMin: -0.02, yMax: 0.25 }}
      f={(x, y) => y / x + 1} exacta={xlnx} x="x" pendiente={heun ? "media" : "f(x, y)"} metodo={heun ? "heun" : "euler"} t0={1} y0={0} h={heun ? 0.2 : 0.1} pasos={heun ? 1 : 2}
      hasta={heun ? 1 : beat >= 2 ? 2 : 0} />
  );
}
function Deposito() {
  return (
    <Lienzo label="Depósito que se vacía, con 8 de altura de líquido al principio">
      <path d="M150 40 V270 H214 M234 270 H330 V40" fill="none" stroke={CAL.ink} strokeWidth={4} />
      <rect x={152} y={84} width={176} height={184} fill={CAL.fTint} />
      <line x1={152} y1={84} x2={328} y2={84} stroke={CAL.f} strokeWidth={3} />
      <path d="M214 270 V294 M234 270 V294" stroke={CAL.ink} strokeWidth={3} fill="none" />
      <path d="M224 286 V304 M217 297 L224 306 L231 297" stroke={CAL.f} strokeWidth={3} fill="none" />
      <path d="M354 84 V268 M346 84 H362 M346 268 H362" stroke={CAL.g} strokeWidth={2.5} fill="none" />
      <T x={372} y={182} size={20} bold color={CAL.g} anchor="start">y(0) = 8</T>
      <T x={240} y={170} size={18} color={CAL.f}>líquido</T>
      <T x={120} y={298} size={17} anchor="middle">solo salida</T>
    </Lienzo>
  );
}
const raiz = (y: number) => -0.6 * Math.cbrt(y);
function DepositoFigure({ beat }: { beat: number }) {
  if (beat < 2) return <Deposito />;
  const heun = beat >= 3;
  return (
    <PasosFigura label={heun ? "Altura aproximada con Heun" : "Altura aproximada con Euler"} vista={{ xMin: -0.15, xMax: 1.15, yMin: 6.4, yMax: 8.3 }}
      f={(_t, y) => raiz(y)} metodo={heun ? "heun" : "euler"} pendiente={heun ? "media" : "f(y)"} t0={0} y0={8} h={0.5} pasos={2} hasta={2} pie={heun ? "Heun" : "Euler"} />
  );
}
const EulerRaiz: ExerciseFigure = ({ beat }) => (
  <PasosFigura label="Euler para y' = 2 raíz de y y solución exacta" vista={{ xMin: -0.15, xMax: 1.15, yMin: -0.3, yMax: 4.6 }} f={(_t, y) => 2 * Math.sqrt(y)}
    exacta={(t) => (t + 1) ** 2} t0={0} y0={1} h={0.5} pasos={2} hasta={n(beat, 2)} />
);

const DIBUJOS: Record<string, ExerciseFigure> = {
  "Euler con y' = t y": EulerTy,
  "Comprobar y aplicar Euler": EulerYt,
  "Euler con y' = y cos t": EulerCos,
  "Euler y Heun para y = x ln x": XlnFigure,
  "Vaciado de un depósito": DepositoFigure,
  "Error de Euler con un paso diez veces menor": EulerRaiz,
};
export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function EdoEjercicios() {
  return <ExerciseNotebook id="num6-ejercicios" title="Ecuaciones diferenciales" level="Métodos Numéricos; Tema 6" exercises={EXERCISES} figures={FIGURES} />;
}
