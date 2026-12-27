"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_NUM } from "../../uni-extra/ej-num";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { walkTabla } from "../../uni-num/iterar";
import { DIBUJOS } from "./SistemasFiguras";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
/** Los pasos con figura la redibujan desde el paso anterior. */
const fig = (pasos: ExerciseStep[]): ExerciseStep[] => pasos.map((p, k) => ({ ...p, fig: { from: k } }));

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Una factorización sin cambios de filas", level: "basico", lesson: 1, kind: "Factorización LU y PA = LU", source: "Examen parcial",
    statement: r`Comprueba que $A$ admite factorización LU y calcula $L$ y $U$. $$A = \begin{pmatrix} 1 & -4 & 2 \\ 2 & -1 & -3 \\ 4 & -4 & 8 \end{pmatrix}$$`,
    datos: true,
    steps: fig([
      s(r`\Delta_1 = 1 \ne 0; \quad \Delta_2 = 1 \cdot (-1) - (-4) \cdot 2 = 7 \ne 0`, "Basta con los dos primeros menores.", "Existencia"),
      s(r`m_{21} = \dfrac{2}{1} = 2; \quad m_{31} = \dfrac{4}{1} = 4; \quad F_2 = (0, 7, -7); \quad F_3 = (0, 12, 0)`, "Hacemos ceros en la columna 1.", "Eliminación"),
      s(r`m_{32} = \dfrac{12}{7}; \quad F_3 = (0, 12, 0) - \dfrac{12}{7} (0, 7, -7) = (0, 0, 12)`, "Hacemos el cero de la columna 2."),
      s(r`L = \begin{pmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 4 & 12/7 & 1 \end{pmatrix}; \quad U = \begin{pmatrix} 1 & -4 & 2 \\ 0 & 7 & -7 \\ 0 & 0 & 12 \end{pmatrix}`, "Escribimos las dos matrices."),
    ]),
    answer: "m21 = 2, m31 = 4, m32 = 12/7", answerTex: r`m_{21} = 2; \; m_{31} = 4; \; m_{32} = 12/7; \; u_{33} = 12`,
  },
  {
    title: "PA = LU con pivote parcial", level: "medio", lesson: 2, kind: "Factorización LU y PA = LU", source: "Examen final",
    statement: r`Calcula la factorización $PA = LU$ por Gauss con pivote parcial. $$A = \begin{pmatrix} 7 & 5 & 1 \\ 1 & 3 & 1 \\ 0 & 3 & 6 \end{pmatrix}$$`,
    datos: true,
    steps: fig([
      s(r`m_{21} = \dfrac{1}{7}; \quad m_{31} = 0; \quad F_2 = (0, 16/7, 6/7); \quad F_3 = (0, 3, 6)`, "El 7 ya es el mayor de la columna: no cambiamos filas."),
      s(r`|3| > |\dfrac{16}{7}| \Rightarrow F_2 \rightleftharpoons F_3`, "En la columna 2 sube el 3, y con él su multiplicador."),
      s(r`m_{32} = \dfrac{16/7}{3} = \dfrac{16}{21}; \quad u_{33} = \dfrac{6}{7} - \dfrac{16}{21} \cdot 6 = -\dfrac{26}{7}`, "Hacemos el último cero."),
      s(r`P = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}; \; L = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 1/7 & 16/21 & 1 \end{pmatrix}; \; U = \begin{pmatrix} 7 & 5 & 1 \\ 0 & 3 & 6 \\ 0 & 0 & -26/7 \end{pmatrix}`, "Reunimos P, L y U."),
    ]),
    answer: "u33 = −26/7", answerTex: r`u_{33} = -26/7; \; m_{32} = 16/21; \; F_2 \rightleftharpoons F_3`,
  },
  {
    title: "Una matriz que no tiene LU", level: "reto", lesson: 2, kind: "Factorización LU y PA = LU", source: "Examen parcial",
    statement: r`Estudia las factorizaciones de $A$, sin cambiar filas y con pivote parcial. $$A = \begin{pmatrix} -8 & 1 & 0 \\ 16 & -2 & 1 \\ 0 & -1 & 1 \end{pmatrix}$$ a) ¿Cuántas factorizaciones LU tiene? b) Halla $PA = LU$ con pivote parcial y, a partir de ella, $PA = L^* U^*$ con unos en la diagonal de $U^*$.`,
    datos: true,
    steps: fig([
      s(r`\det A = -8 \ne 0; \quad \Delta_2 = (-8) \cdot (-2) - 1 \cdot 16 = 0`, "Con A invertible y un menor nulo no existe ninguna LU.", "a) Cuántas LU"),
      s(r`F_1 \rightleftharpoons F_2; \quad m_{21} = \dfrac{-8}{16} = -\dfrac{1}{2}; \quad F_2 = (0, 0, 1/2)`, "El mayor de la columna 1 es el 16.", "b) Pivote parcial"),
      s(r`F_2 \rightleftharpoons F_3; \quad P = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}; \quad U = \begin{pmatrix} 16 & -2 & 1 \\ 0 & -1 & 1 \\ 0 & 0 & 1/2 \end{pmatrix}; \quad L = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -1/2 & 0 & 1 \end{pmatrix}`, "En la columna 2 sube el −1; el multiplicador viaja con su fila."),
      s(r`D = \text{diag}(16, -1, 1/2); \quad L^* = L D = \begin{pmatrix} 16 & 0 & 0 \\ 0 & -1 & 0 \\ -8 & 0 & 1/2 \end{pmatrix}`, "Pasamos los pivotes a L.", "Unos en U*"),
      s(r`U^* = D^{-1} U = \begin{pmatrix} 1 & -1/8 & 1/16 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}`, "Dividimos cada fila de U entre su pivote."),
    ]),
    answer: "Ninguna LU de A; sí de PA, con las filas en el orden 2, 3, 1",
  },
  {
    title: "Gauss con pivote escalado", level: "reto", lesson: 2, kind: "Factorización LU y PA = LU", source: "Examen parcial",
    statement: r`Resuelve por Gauss con pivote escalado: en la columna $k$, cada fila $i$ tiene escala $s_i$ (el mayor valor absoluto de sus coeficientes desde la columna $k$) y se toma como pivote la de mayor cociente $|a_{ik}| / s_i$. $$\begin{cases} 2x + 4y + 6z + 4t = 0 \\ 2x + 2y + 4z + 2t = 2 \\ x + 5y + 8z - t = 1 \\ x + 5y + 8z + 4t = 1 \end{cases}$$`,
    datos: true,
    steps: fig([
      s(r`\dfrac{2}{6}; \; \dfrac{2}{4}; \; \dfrac{1}{8}; \; \dfrac{1}{8} \Rightarrow F_1 \rightleftharpoons F_2; \quad m = 1; \; 1/2; \; 1/2`, "Gana la fila 2: cociente 1/2. Restamos y queda la columna 1 en cero."),
      s(r`\dfrac{2}{2}; \; \dfrac{4}{6}; \; \dfrac{4}{6}; \quad F_3 - 2 F_2; \quad F_4 - 2 F_2`, "Ahora gana la fila 2, aunque su 2 no sea el número mayor."),
      s(r`\dfrac{2}{6} < \dfrac{2}{2} \Rightarrow F_3 \rightleftharpoons F_4; \quad F_4 - F_3 = (0, 0, 0, -5 \mid 0)`, "En la columna 3 sube la última fila."),
      s(r`t = 0; \quad z = \dfrac{4 + t}{2} = 2; \quad y = \dfrac{-2 - 2z - 2t}{2} = -3; \quad x = \dfrac{2 - 2y - 4z - 2t}{2} = 0`, "Sustituimos de abajo arriba."),
    ]),
    answer: "x = 0, y = −3, z = 2, t = 0",
  },
  {
    title: "Resolver con los factores ya hechos", level: "basico", lesson: 3, kind: "Resolver con LU", source: "Examen final",
    statement: r`Resuelve $Ax = b$ sabiendo que $PA = LU$ intercambia las filas 2 y 3, con $$A = \begin{pmatrix} 4 & -2 & 0 \\ -2 & 2 & 2 \\ 0 & 2 & 8 \end{pmatrix}; \; b = \begin{pmatrix} 6 \\ -4 \\ -6 \end{pmatrix}; \; L = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -1/2 & 1/2 & 1 \end{pmatrix}; \; U = \begin{pmatrix} 4 & -2 & 0 \\ 0 & 2 & 8 \\ 0 & 0 & -2 \end{pmatrix}$$`,
    datos: true,
    steps: fig([
      s(r`PA x = Pb \Rightarrow LUx = Pb; \quad Pb = (6, -6, -4)`, "Reordenamos b como las filas."),
      s(r`y_1 = 6; \quad y_2 = -6; \quad y_3 = -4 + \dfrac{1}{2} \cdot 6 - \dfrac{1}{2} \cdot (-6) = 2`, "Resolvemos Ly = Pb bajando."),
      s(r`x_3 = \dfrac{2}{-2} = -1; \quad x_2 = \dfrac{-6 - 8 x_3}{2} = 1; \quad x_1 = \dfrac{6 + 2 x_2}{4} = 2`, "Resolvemos Ux = y subiendo."),
    ]),
    answer: "x = (2, 1, −1)",
  },
  {
    title: "Cholesky con un parámetro", level: "medio", lesson: 4, kind: "Cholesky", source: "Examen final",
    statement: r`Estudia la factorización de Cholesky de $A$ según el número real $a$. $$A = \begin{pmatrix} 1 & a & a \\ a & 1 & a \\ a & a & 1 \end{pmatrix}$$ a) ¿Para qué valores de $a$ admite factorización de Cholesky? b) Calcúlala para $a = 1/2$ con 4 decimales.`,
    datos: true,
    steps: fig([
      s(r`A = A^{T}; \quad \Delta_1 = 1 > 0`, "Es simétrica; falta que sea definida positiva.", "a) Valores de a"),
      s(r`\Delta_2 = 1 - a^2 > 0 \Leftrightarrow -1 < a < 1`, "Segundo menor."),
      s(r`\Delta_3 = 2a^3 - 3a^2 + 1 = (a - 1)^2 (2a + 1)`, "Calculamos el determinante y lo factorizamos."),
      s(r`\Delta_3 > 0 \Leftrightarrow a > -\dfrac{1}{2}, \; a \ne 1 \Rightarrow a \in \left( -\dfrac{1}{2}, 1 \right)`, "Cruzamos las tres condiciones."),
      s(r`l_{11} = 1; \quad l_{21} = l_{31} = 0{,}5`, "Columna 1.", "b) Para a = 1/2"),
      s(r`l_{22} = \sqrt{1 - 0{,}5^2} \approx 0{,}8660; \quad l_{32} = \dfrac{0{,}5 - 0{,}25}{0{,}8660} \approx 0{,}2887`, "Columna 2."),
      s(r`l_{33} = \sqrt{1 - 0{,}25 - 0{,}0833} \approx 0{,}8165`, "Columna 3."),
    ]),
    answer: "−1/2 < a < 1", answerTex: r`-1/2 < a < 1; \; l_{33} \approx 0{,}8165`,
  },
  {
    title: "Inversa, condicionamiento y una aproximación", level: "reto", lesson: 5, kind: "Normas y número de condición", source: "Examen final",
    statement: r`Estudia la inversa y el número de condición de $A$ según los números reales $a$ y $c$. $$A = \begin{pmatrix} 1 & a & 0 \\ 1 & 1 & 1 \\ 0 & c & 1 \end{pmatrix}$$ a) ¿Para qué $a$, $c$ tiene inversa? b) Calcula $\text{cond}_1(A)$, si existe, para $a = 1, c = 0$ y para $a = c = 1$. c) Con $a = c = 1$ y $b = (1, 1, 1)$ se obtiene $\hat{x} = (0; 0{,}989898; 0)$: acota su error relativo en norma 1. d) ¿Tiene Cholesky con $a = c = 1$?`,
    datos: true,
    steps: fig([
      s(r`\det A = 1 - a - c \ne 0 \Leftrightarrow a + c \ne 1`, "Calculamos el determinante.", "a) Inversa"),
      s(r`a = 1, c = 0: \det A = 0; \quad a = c = 1: A^{-1} = \begin{pmatrix} 0 & 1 & -1 \\ 1 & -1 & 1 \\ -1 & 1 & 0 \end{pmatrix}`, "El primer caso no tiene inversa ni cond; en el segundo la calculamos.", "b) Condicionamiento"),
      s(r`\text{cond}_1(A) = \|A\|_1 \cdot \|A^{-1}\|_1 = 3 \cdot 3 = 9`, "Sumamos por columnas y tomamos la mayor."),
      s(r`\|r\|_1 = 3 \cdot 0{,}010102 = 0{,}030306; \quad \dfrac{0{,}010102}{9} \le e_{rel} \le 9 \cdot 0{,}010102 \approx 0{,}091`, "El residuo relativo es 0,030306 / 3 = 0,010102.", "c) Error"),
      s(r`A = A^{T}; \quad \Delta_2 = 1 \cdot 1 - 1 \cdot 1 = 0`, "Es simétrica, pero no definida positiva: no hay Cholesky.", "d) Cholesky"),
    ]),
    answer: "cond = 9; error menor o igual que 0,091", answerTex: r`\text{cond}_1 = 9; \; e_{rel} \le 0{,}091`,
  },
  {
    title: "El residuo encierra el error", level: "medio", lesson: 6, kind: "Residuo y perturbaciones", source: "Examen final",
    statement: r`Para $Ax = b$ se tiene $\hat{x} = (0{,}26; -0{,}31; 0{,}64)$. Calcula el residuo y un intervalo del error relativo en norma infinito. $$A = \begin{pmatrix} 7 & 5 & 1 \\ 1 & 3 & 1 \\ 0 & 3 & 6 \end{pmatrix}; \; A^{-1} = \dfrac{1}{624} \begin{pmatrix} 120 & -216 & 16 \\ -48 & 336 & -48 \\ 24 & -168 & 128 \end{pmatrix}; \; b = \begin{pmatrix} 1 \\ 0 \\ 3 \end{pmatrix}$$`,
    datos: true,
    steps: fig([
      s(r`r = b - A\hat{x} = (0{,}09; \; 0{,}03; \; 0{,}09); \quad \|r\|_{\infty} = 0{,}09`, "Restamos a b lo que da A por la aproximación."),
      s(r`\|A\|_{\infty} = 13; \quad \|A^{-1}\|_{\infty} = \dfrac{48 + 336 + 48}{624} = \dfrac{9}{13}`, "Sumamos por filas en valor absoluto."),
      s(r`\text{cond}_{\infty}(A) = 13 \cdot \dfrac{9}{13} = 9; \quad \dfrac{\|r\|_{\infty}}{\|b\|_{\infty}} = \dfrac{0{,}09}{3} = 0{,}03`, "Calculamos cond y el residuo relativo."),
      s(r`\dfrac{0{,}03}{9} \approx 0{,}0033 \le \dfrac{\|x - \hat{x}\|_{\infty}}{\|x\|_{\infty}} \le 9 \cdot 0{,}03 = 0{,}27`, "Aplicamos la desigualdad."),
    ]),
    answer: "entre 0,0033 y 0,27",
  },
  {
    title: "Cuánto puede fallar el dato", level: "medio", lesson: 6, kind: "Residuo y perturbaciones", source: "Examen final",
    statement: r`Se resuelve $A(x + \Delta x) = b + \Delta b$. ¿Hasta qué valor de $\|\Delta b\|_{\infty}$ se garantiza $\|\Delta x\|_{\infty} / \|x\|_{\infty} < 10^{-3}$? $$A = \begin{pmatrix} 2 & -1{,}5 & 0 \\ -1{,}5 & 3 & 1 \\ 0 & 1 & 1 \end{pmatrix}; \; A^{-1} = \dfrac{1}{7} \begin{pmatrix} 8 & 6 & -6 \\ 6 & 8 & -8 \\ -6 & -8 & 15 \end{pmatrix}; \; b = \begin{pmatrix} 1 \\ 0 \\ -1{,}5 \end{pmatrix}$$`,
    steps: [
      s(r`\|A\|_{\infty} = 1{,}5 + 3 + 1 = 5{,}5; \quad \|A^{-1}\|_{\infty} = \dfrac{6 + 8 + 15}{7} = \dfrac{29}{7}`, "La mayor suma por filas de cada una."),
      s(r`\text{cond}_{\infty}(A) = 5{,}5 \cdot \dfrac{29}{7} \approx 22{,}7857`, "Multiplicamos."),
      s(r`\dfrac{\|\Delta x\|}{\|x\|} \le \text{cond}(A) \dfrac{\|\Delta b\|}{\|b\|} < 10^{-3}`, "Exigimos la tolerancia a la cota."),
      s(r`\|\Delta b\|_{\infty} < \dfrac{10^{-3} \cdot 1{,}5}{22{,}7857} \approx 6{,}58 \cdot 10^{-5}`, "Despejamos, con la norma de b igual a 1,5."),
    ],
    answer: "6,58 · 10⁻⁵", answerTex: r`\|\Delta b\|_{\infty} < 6{,}58 \cdot 10^{-5}`,
  },
  {
    title: "Dos iteraciones de Jacobi", level: "basico", lesson: 7, kind: "Jacobi y Gauss-Seidel", source: "Examen parcial",
    statement: r`Para $Ax = b$, escribe $B_J$ y $c_J$, justifica que Jacobi converge y haz dos iteraciones desde el vector nulo. $$A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 2 & 1 \\ 0 & 1 & 2 \end{pmatrix}; \quad b = \begin{pmatrix} 2 \\ 4 \\ 5 \end{pmatrix}$$`,
    steps: [
      s(r`x = 2; \quad y = \dfrac{4 - z}{2}; \quad z = \dfrac{5 - y}{2}`, "Despejamos cada incógnita."),
      s(r`B_J = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & -1/2 \\ 0 & -1/2 & 0 \end{pmatrix}; \quad c_J = \begin{pmatrix} 2 \\ 2 \\ 5/2 \end{pmatrix}`, "Los coeficientes de los despejes forman B."),
      s(r`\|B_J\|_{\infty} = \dfrac{1}{2} < 1`, "Con una norma menor que 1, converge."),
      {
        say: "Rellenamos las dos iteraciones; la fila 1 coincide con c.",
        walk: walkTabla({ id: "j", title: "Jacobi", cols: ["x", "y", "z"], filas: [
          { label: "0", celdas: ["0", "0", "0"] },
          { label: "1", celdas: [
            { v: "2", num: r`x = 2` },
            { v: "2", num: r`y = \dfrac{4 - 0}{2} = 2`, de: [[0, 2]] },
            { v: "2,5", num: r`z = \dfrac{5 - 0}{2} = 2{,}5`, de: [[0, 1]] },
          ] },
          { label: "2", celdas: [
            { v: "2", num: r`x = 2` },
            { v: "0,75", num: r`y = \dfrac{4 - 2{,}5}{2} = 0{,}75`, de: [[1, 2]] },
            { v: "1,5", num: r`z = \dfrac{5 - 2}{2} = 1{,}5`, de: [[1, 1]] },
          ] },
        ] }),
      },
    ],
    answer: "(2; 0,75; 1,5)",
  },
  {
    title: "Una iteración de Gauss-Seidel", level: "basico", lesson: 7, kind: "Jacobi y Gauss-Seidel", source: "Examen parcial",
    statement: r`Haz una iteración de Gauss-Seidel desde $(0, 0, 0, 0)$. $$\begin{cases} 2x + 4y + 6z + 4t = 0 \\ 2x + 2y + 4z + 2t = 2 \\ x + 5y + 8z - t = 1 \\ x + 5y + 8z + 4t = 1 \end{cases}$$`,
    steps: [
      s(r`x = \dfrac{-4y - 6z - 4t}{2}; \quad y = \dfrac{2 - 2x - 4z - 2t}{2}`, "Despejamos x de la primera e y de la segunda."),
      s(r`z = \dfrac{1 - x - 5y + t}{8}; \quad t = \dfrac{1 - x - 5y - 8z}{4}`, "Despejamos z de la tercera y t de la cuarta."),
      {
        say: "Sustituimos usando cada valor nuevo en cuanto lo tenemos.",
        walk: walkTabla({ id: "gs", title: "Gauss-Seidel", cols: ["x", "y", "z", "t"], filas: [
          { label: "0", celdas: ["0", "0", "0", "0"] },
          { label: "1", celdas: [
            { v: "0", num: r`x = \dfrac{0 - 0 - 0}{2} = 0` },
            { v: "1", num: r`y = \dfrac{2 - 2 \cdot 0 - 0 - 0}{2} = 1`, de: [[1, 0]] },
            { v: "−0,5", num: r`z = \dfrac{1 - 0 - 5 \cdot 1 + 0}{8} = -0{,}5`, de: [[1, 0], [1, 1]] },
            { v: "0", num: r`t = \dfrac{1 - 0 - 5 + 4}{4} = 0`, de: [[1, 0], [1, 1], [1, 2]] },
          ] },
        ] }),
      },
    ],
    answer: "(0; 1; −0,5; 0)",
  },
  {
    title: "Convergencia sin diagonal dominante", level: "reto", lesson: 8, kind: "Convergencia", source: "Examen final",
    statement: r`Aplica Jacobi al sistema $Ax = b$. $$A = \begin{pmatrix} 2 & -1{,}5 & 0 \\ -1{,}5 & 3 & 1 \\ 0 & 1 & 1 \end{pmatrix}; \quad b = \begin{pmatrix} 1 \\ 0 \\ -1{,}5 \end{pmatrix}$$ a) estudia la convergencia de Jacobi; b) haz una iteración desde el vector nulo.`,
    datos: true,
    steps: fig([
      s(r`A = A^{T}; \quad \Delta_1 = 2; \; \Delta_2 = 3{,}75; \; \Delta_3 = 1{,}75 > 0`, "Es simétrica definida positiva: Gauss-Seidel converge.", "a) Convergencia"),
      s(r`A \text{ tridiagonal} \Rightarrow \rho(B_J)^2 = \rho(B_{GS}) < 1 \Rightarrow \rho(B_J) < 1`, "Por ser tridiagonal, Jacobi también converge."),
      s(r`B_J = \begin{pmatrix} 0 & 3/4 & 0 \\ 1/2 & 0 & -1/3 \\ 0 & -1 & 0 \end{pmatrix}; \quad c_J = \begin{pmatrix} 1/2 \\ 0 \\ -3/2 \end{pmatrix}`, "Despejamos cada incógnita.", "b) Una iteración"),
      s(r`x^{(1)} = B_J x^{(0)} + c_J = (0{,}5; \; 0; \; -1{,}5)`, "Desde cero, la primera iteración es c."),
    ]),
    answer: "converge; (0,5; 0; −1,5)",
  },
  {
    title: "Jacobi con un parámetro", level: "medio", lesson: 8, kind: "Convergencia", source: "Examen parcial",
    statement: r`Halla para qué valores de $\alpha$ converge Jacobi con la matriz $A$. $$A = \begin{pmatrix} -2 & -\alpha & 0 \\ \alpha & 2 & -\alpha \\ 0 & -\alpha & 2 \end{pmatrix}$$ a) Da una condición suficiente sobre $\alpha$ para que Jacobi converja, sin calcular valores propios. b) Halla la condición necesaria y suficiente.`,
    datos: true,
    steps: fig([
      s(r`B_J = \begin{pmatrix} 0 & -\alpha/2 & 0 \\ -\alpha/2 & 0 & \alpha/2 \\ 0 & \alpha/2 & 0 \end{pmatrix}`, "Despejamos cada incógnita de su ecuación.", "a) Suficiente"),
      s(r`\|B_J\|_{\infty} = |\alpha| < 1`, "Es la diagonal dominante: basta, pero no es necesario."),
      s(r`\det (B_J - \lambda I) = -\lambda \left( \lambda^2 - \dfrac{\alpha^2}{2} \right) = 0`, "Buscamos los valores propios.", "b) Necesaria y suficiente"),
      s(r`\rho(B_J) = \dfrac{|\alpha|}{\sqrt{2}}`, "El mayor en valor absoluto."),
      s(r`\rho(B_J) < 1 \Leftrightarrow -\sqrt{2} < \alpha < \sqrt{2}`, "Despejamos alfa."),
    ]),
    answer: "α entre −√2 y √2", answerTex: r`-\sqrt{2} < \alpha < \sqrt{2}`,
  },
  ...delLibro(EJ_NUM, "num3-ejercicios"),
];

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function SistemasEjercicios() {
  return <ExerciseNotebook id="num3-ejercicios" title="Sistemas lineales" level="Métodos Numéricos; Tema 3" exercises={EXERCISES} figures={FIGURES} />;
}
