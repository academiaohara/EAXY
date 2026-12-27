"use client";

import type { ExerciseFigure, ExerciseSpec, ExerciseStep } from "../ExerciseSheet";
import { CAL } from "../../uni-calc/dibujo";
import { BandaX, Grafica, Punto, Rotulo } from "../../uni-calc/grafica";

/**
 * University; Cálculo; Tema 3: problemas de la hoja de problemas de la asignatura, con su enunciado, agrupados de dos o
 * tres apartados por ejercicio. Van detrás de los ejercicios propios de `SeriesEjercicios.tsx`, con los mismos tipos
 * (`kind`). En `source` solo se dice que es de la hoja, sin nombrar universidad, grupo ni curso.
 */

const r = String.raw;

const LIMITES = "Límites de sucesiones";
const SUMAS = "Suma de series";
const CARACTER = "Carácter de series";
const POTENCIAS = "Series de potencias y desarrollos";

const hoja = (n: number) => `Hoja de problemas; ${n}`;

const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
/** Paso que dibuja la figura del ejercicio, animada desde el principio. */
const conFigura = (step: ExerciseStep): ExerciseStep => ({ ...step, fig: { from: 0 } });

export const EXERCISES_EXAMEN: ExerciseSpec[] = [
  // ── Límites de sucesiones ──────────────────────────────────────────────
  {
    title: "Restas con una raíz cuadrada y una cúbica",
    level: "basico",
    lesson: 3,
    kind: LIMITES,
    source: hoja(1),
    statement: r`Calcula a) $\displaystyle\lim_n \left(\sqrt{n^2 + 2n + 3} - n\right)$; b) $\displaystyle\lim_n \left(\sqrt[3]{n^3 + 2n^2} - n\right)$.`,
    steps: [
      s(r`\frac{(n^2 + 2n + 3) - n^2}{\sqrt{n^2 + 2n + 3} + n} = \frac{2n + 3}{\sqrt{n^2 + 2n + 3} + n} \to \frac{2}{2} = 1`, "Es infinito menos infinito: multiplicamos y dividimos por el conjugado.", "a) Raíz cuadrada"),
      s(r`A - B = \frac{A^3 - B^3}{A^2 + AB + B^2},\quad A^3 - B^3 = 2n^2`, "Con la cúbica usamos la diferencia de cubos.", "b) Raíz cúbica"),
      s(r`\frac{2n^2}{A^2 + AB + B^2} \sim \frac{2n^2}{3n^2} \to \frac{2}{3}`, "Abajo, A y B se comportan como n: los tres términos suman 3n²."),
    ],
    answer: "a) 1; b) 2/3",
    answerTex: r`1;\ \tfrac{2}{3}`,
  },
  {
    title: "Raíces n-ésimas con el criterio del cociente",
    level: "medio",
    lesson: 3,
    kind: LIMITES,
    source: hoja(1),
    statement: r`Calcula a) $\displaystyle\lim_n \sqrt[n]{n}$; b) $\displaystyle\lim_n \frac{\sqrt[n]{n!}}{n}$.`,
    steps: [
      s(r`\lim \sqrt[n]{a_n} = \lim \frac{a_{n + 1}}{a_n}\ \text{si este existe}`, "Usamos el criterio de la raíz y el cociente: la raíz n-ésima tiene el límite del cociente."),
      s(r`a_n = n:\quad \frac{n + 1}{n} \to 1 \Rightarrow \sqrt[n]{n} \to 1`, "Lo aplicamos a n.", "a) Raíz n-ésima de n"),
      s(r`\frac{\sqrt[n]{n!}}{n} = \sqrt[n]{\frac{n!}{n^n}},\quad \frac{(n + 1)!\,n^n}{(n + 1)^{n + 1}\,n!} = \left(\frac{n}{n + 1}\right)^n \to \frac{1}{e}`, "Metemos la n dentro de la raíz y aplicamos el cociente.", "b) Factorial"),
    ],
    answer: "a) 1; b) 1/e",
    answerTex: r`1;\ \tfrac{1}{e}`,
  },
  {
    title: "Dos límites que dan el número e",
    level: "basico",
    lesson: 3,
    kind: LIMITES,
    source: hoja(1),
    statement: r`Calcula a) $\displaystyle\lim_n \left(1 + \frac{1}{n!}\right)^{n! - 1}$; b) $\displaystyle\lim_n \left(1 + \operatorname{sen}\frac{1}{n}\right)^n$.`,
    steps: [
      s(r`1^\infty:\quad \lim\,(1 + a_n)^{b_n} = e^{\lim a_n b_n}`, "Las dos son 1 elevado a infinito: usamos la regla del número e."),
      s(r`a_n b_n = \frac{n! - 1}{n!} \to 1 \Rightarrow e^1 = e`, "Multiplicamos lo que se suma al 1 por el exponente.", "a)"),
      s(r`n\operatorname{sen}\frac{1}{n} \sim n\cdot\frac{1}{n} = 1 \Rightarrow e^1 = e`, "El seno de algo pequeño se comporta como ese algo.", "b)"),
    ],
    answer: "a) e; b) e",
    answerTex: r`e;\ e`,
  },
  {
    title: "Un exponente con logaritmo y un coseno entero",
    level: "medio",
    lesson: 3,
    kind: LIMITES,
    source: hoja(1),
    statement: r`Calcula a) $\displaystyle\lim_n \left(\frac{n + 1}{3n^3 - 1}\right)^{\frac{1}{\ln(n^4 - 3)}}$; b) $\displaystyle\lim_n (\cos 2\pi n)^{2n + 3}$.`,
    steps: [
      s(r`\ln L = \lim \frac{\ln(n + 1) - \ln(3n^3 - 1)}{\ln(n^4 - 3)}`, "Es 0 elevado a 0: tomamos logaritmos.", "a) Con logaritmos"),
      s(r`\frac{\ln n - 3\ln n}{4\ln n} \to -\frac{1}{2} \Rightarrow L = e^{-1/2} = \frac{1}{\sqrt{e}}`, "Cada logaritmo se comporta como el de la potencia mayor de n."),
      s(r`\cos 2\pi n = 1 \Rightarrow 1^{2n + 3} = 1`, "Con n entero, 2πn es un número de vueltas completas: el coseno vale 1 exacto.", "b) Coseno"),
    ],
    answer: "a) 1/√e; b) 1",
    answerTex: r`\tfrac{1}{\sqrt{e}};\ 1`,
  },
  {
    title: "Un límite con infinitésimos",
    level: "medio",
    lesson: 3,
    kind: LIMITES,
    source: hoja(1),
    statement: r`Calcula $$\lim_n \frac{8n\ln\left(1 + \frac{1}{2n}\operatorname{sen}^3\frac{1}{n}\right)}{(2n^2 + 5n)\cos\left(\frac{2\pi n - 2}{6n - 3}\right)}.$$`,
    steps: [
      s(r`\ln\left(1 + \frac{1}{2n}\operatorname{sen}^3\frac{1}{n}\right) \sim \frac{1}{2n}\cdot\frac{1}{n^3}`, "Arriba, ln(1 + algo pequeño) se comporta como ese algo, y el seno, como su ángulo."),
      s(r`\frac{2\pi n - 2}{6n - 3} \to \frac{\pi}{3} \Rightarrow \cos \to \frac{1}{2}`, "Abajo, el ángulo del coseno tiende a π/3."),
      s(r`\frac{8n\cdot\frac{1}{2n^4}}{2n^2\cdot\frac{1}{2}} = \frac{4}{n^5} \to 0`, "Juntamos: arriba va a 0 y abajo a infinito."),
    ],
    answer: "0",
    answerTex: r`0`,
  },
  {
    title: "Logaritmo del factorial con Stolz",
    level: "medio",
    lesson: 3,
    kind: LIMITES,
    source: hoja(1),
    statement: r`Calcula $$\lim_n \frac{\ln(n!)}{\ln(n^n)}.$$`,
    steps: [
      s(r`\frac{\ln(n!)}{n\ln n},\quad \frac{a_{n + 1} - a_n}{b_{n + 1} - b_n} = \frac{\ln(n + 1)}{(n + 1)\ln(n + 1) - n\ln n}`, "Abajo crece hacia infinito: aplicamos Stolz. Arriba, ln((n + 1)!) − ln(n!) es ln(n + 1)."),
      s(r`(n + 1)\ln(n + 1) - n\ln n = \ln(n + 1) + n\ln\frac{n + 1}{n}`, "Separamos el denominador."),
      s(r`n\ln\left(1 + \frac{1}{n}\right) \to 1 \Rightarrow \frac{\ln(n + 1)}{\ln(n + 1) + 1} \to 1`, "El último término tiende a 1, que frente al logaritmo no cuenta."),
    ],
    answer: "1",
    answerTex: r`1`,
  },
  {
    title: "Dos límites con la fórmula de Stirling",
    level: "reto",
    lesson: 3,
    kind: LIMITES,
    source: hoja(1),
    statement: r`Usando la fórmula de Stirling $n! \sim n^n e^{-n}\sqrt{2\pi n}$, calcula a) $\displaystyle\lim_n \frac{(n!)^2 e^{2n}}{n^{2n + 1}}$; b) $\displaystyle\lim_n \frac{\sqrt{n}}{2^{2n}}\cdot\frac{(2n)!}{(n!)^2}$.`,
    steps: [
      s(r`(n!)^2 \sim n^{2n}e^{-2n}\cdot 2\pi n`, "Elevamos la fórmula al cuadrado.", "a)"),
      s(r`\frac{n^{2n}e^{-2n}\,2\pi n\cdot e^{2n}}{n^{2n + 1}} = 2\pi`, "Sustituimos: se van las potencias de n y las de e."),
      s(r`\frac{(2n)!}{(n!)^2} \sim \frac{(2n)^{2n}e^{-2n}\sqrt{4\pi n}}{n^{2n}e^{-2n}\,2\pi n} = \frac{2^{2n}}{\sqrt{\pi n}}`, "Aplicamos Stirling arriba con 2n y abajo con n.", "b)"),
      s(r`\frac{\sqrt{n}}{2^{2n}}\cdot\frac{2^{2n}}{\sqrt{\pi n}} = \frac{1}{\sqrt{\pi}}`, "Multiplicamos por lo de fuera."),
    ],
    answer: "a) 2π; b) 1/√π",
    answerTex: r`2\pi;\ \tfrac{1}{\sqrt{\pi}}`,
  },
  {
    title: "Sumas de n términos: progresión y factoriales",
    level: "basico",
    lesson: 3,
    kind: LIMITES,
    source: hoja(2),
    statement: r`Calcula a) $\displaystyle\lim_n \frac{3 + 6 + \cdots + 3n}{n^2}$; b) $\displaystyle\lim_n \frac{1! + 2! + \cdots + n!}{n!}$.`,
    steps: [
      s(r`3 + 6 + \cdots + 3n = \frac{3n(n + 1)}{2}`, "Arriba hay una progresión aritmética: la sumamos.", "a) Progresión"),
      s(r`\frac{3n(n + 1)}{2n^2} \to \frac{3}{2}`, "Dividimos y nos quedamos con los términos de mayor grado."),
      s(r`\frac{(n + 1)!}{(n + 1)! - n!} = \frac{(n + 1)!}{n!\cdot n} = \frac{n + 1}{n} \to 1`, "Aplicamos Stolz: abajo n! crece hacia infinito.", "b) Stolz"),
    ],
    answer: "a) 3/2; b) 1",
    answerTex: r`\tfrac{3}{2};\ 1`,
  },
  {
    title: "Stolz con raíces y con la armónica",
    level: "medio",
    lesson: 3,
    kind: LIMITES,
    source: hoja(2),
    statement: r`Calcula a) $\displaystyle\lim_n \frac{\sqrt{1 + 2^2} + \sqrt{1 + 3^2} + \cdots + \sqrt{1 + n^2}}{n^2 + 1}$; b) $\displaystyle\lim_n \frac{1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{n}}{\ln n}$.`,
    steps: [
      s(r`\frac{\sqrt{1 + (n + 1)^2}}{(n + 1)^2 - n^2} = \frac{\sqrt{1 + (n + 1)^2}}{2n + 1} \to \frac{1}{2}`, "Aplicamos Stolz: arriba queda el término nuevo y abajo la diferencia.", "a)"),
      s(r`\frac{\frac{1}{n + 1}}{\ln(n + 1) - \ln n} = \frac{1/(n + 1)}{\ln\left(1 + \frac{1}{n}\right)}`, "Otra vez Stolz: abajo queda el logaritmo de un cociente.", "b)"),
      s(r`\ln\left(1 + \frac{1}{n}\right) \sim \frac{1}{n} \Rightarrow \frac{n}{n + 1} \to 1`, "El logaritmo se comporta como 1/n."),
    ],
    answer: "a) 1/2; b) 1",
    answerTex: r`\tfrac{1}{2};\ 1`,
  },
  {
    title: "Stolz con cosenos y con logaritmos",
    level: "medio",
    lesson: 3,
    kind: LIMITES,
    source: hoja(2),
    statement: r`Calcula a) $\displaystyle\lim_n \frac{\cos 1 + \cos 2 + \cdots + \cos n}{n^2}$; b) $\displaystyle\lim_n \frac{\ln(1 + 1) + \ln(1 + 1/2) + \cdots + \ln(1 + 1/n)}{n^2}$.`,
    steps: [
      s(r`\frac{\cos(n + 1)}{(n + 1)^2 - n^2} = \frac{\cos(n + 1)}{2n + 1} \to 0`, "Aplicamos Stolz: arriba algo acotado, abajo algo que crece.", "a)"),
      s(r`\ln\left(1 + \frac{1}{k}\right) = \ln(k + 1) - \ln k \Rightarrow \sum_{k = 1}^{n} = \ln(n + 1)`, "Arriba la suma es telescópica.", "b)"),
      s(r`\frac{\ln(n + 1)}{n^2} \to 0`, "El logaritmo crece mucho más despacio que n²."),
    ],
    answer: "a) 0; b) 0",
    answerTex: r`0;\ 0`,
  },

  // ── Suma de series ─────────────────────────────────────────────────────
  {
    title: "Tres series geométricas",
    level: "basico",
    lesson: 4,
    kind: SUMAS,
    source: hoja(3),
    statement: r`Calcula la suma de a) $\displaystyle\sum_{n = 1}^{+\infty} \frac{5}{4^n}$; b) $\displaystyle\sum_{n = 1}^{+\infty} \frac{2}{3^{n - 1}}$; c) $\displaystyle\sum_{n = 1}^{+\infty} \frac{3^n + 2^{n - 1}}{6^n}$.`,
    steps: [
      s(r`\sum_{n = 1}^{\infty} a\,r^{n - 1} = \frac{a}{1 - r}:\quad \frac{5/4}{1 - 1/4} = \frac{5}{3}`, "Es geométrica de razón 1/4: primer término entre 1 menos la razón.", "a)"),
      s(r`\frac{2}{1 - 1/3} = 3`, "Razón 1/3 y primer término 2.", "b)"),
      s(r`\sum \left(\frac{1}{2}\right)^n + \frac{1}{2}\sum \left(\frac{1}{3}\right)^n = 1 + \frac{1}{2}\cdot\frac{1}{2} = \frac{5}{4}`, "Separamos en dos geométricas, de razones 1/2 y 1/3.", "c)"),
    ],
    answer: "a) 5/3; b) 3; c) 5/4",
    answerTex: r`\tfrac{5}{3};\ 3;\ \tfrac{5}{4}`,
  },
  {
    title: "Tres series telescópicas",
    level: "medio",
    lesson: 4,
    kind: SUMAS,
    source: hoja(3),
    statement: r`Calcula la suma de a) $\displaystyle\sum_{n = 1}^{+\infty} \frac{1}{n(n + 1)}$; b) $\displaystyle\sum_{n = 1}^{+\infty} \frac{1}{n^2 + 3n + 2}$; c) $\displaystyle\sum_{n = 1}^{+\infty} \frac{2}{n^2 + 5n + 6}$.`,
    steps: [
      s(r`\frac{1}{n(n + 1)} = \frac{1}{n} - \frac{1}{n + 1} \Rightarrow S_n = 1 - \frac{1}{n + 1} \to 1`, "Separamos en fracciones simples: en la suma parcial se cancela todo menos el primero y el último.", "a)"),
      s(r`\frac{1}{(n + 1)(n + 2)} = \frac{1}{n + 1} - \frac{1}{n + 2} \Rightarrow S = \frac{1}{2}`, "Igual, factorizando el denominador; sobrevive el primero, 1/2.", "b)"),
      s(r`\frac{2}{(n + 2)(n + 3)} = 2\left(\frac{1}{n + 2} - \frac{1}{n + 3}\right) \Rightarrow S = 2\cdot\frac{1}{3} = \frac{2}{3}`, "Otra vez: sobrevive 1/3, multiplicado por 2.", "c)"),
    ],
    answer: "a) 1; b) 1/2; c) 2/3",
    answerTex: r`1;\ \tfrac{1}{2};\ \tfrac{2}{3}`,
  },
  {
    title: "Dos telescópicas que no suman",
    level: "basico",
    lesson: 4,
    kind: SUMAS,
    source: hoja(3),
    statement: r`Calcula la suma de a) $\displaystyle\sum_{n = 1}^{+\infty} \left(\sqrt{n + 1} - \sqrt{n}\right)$; b) $\displaystyle\sum_{n = 1}^{+\infty} \ln\left(\frac{n + 1}{n}\right)$.`,
    steps: [
      s(r`S_n = \sqrt{n + 1} - 1 \to +\infty`, "Es telescópica: sumamos hasta n y se cancela todo menos el último y el primero.", "a)"),
      s(r`\ln\frac{n + 1}{n} = \ln(n + 1) - \ln n \Rightarrow S_n = \ln(n + 1) \to +\infty`, "Escribimos el logaritmo como resta: también es telescópica.", "b)"),
    ],
    answer: "Las dos divergen a +∞",
    answerTex: r`+\infty;\ +\infty`,
  },

  // ── Carácter de series ─────────────────────────────────────────────────
  {
    title: "Tres series con el criterio del cociente",
    level: "basico",
    lesson: 6,
    kind: CARACTER,
    source: hoja(4),
    statement: r`Estudia el carácter de a) $\displaystyle\sum_{n = 1}^{+\infty} \frac{1}{n\,2^n}$; b) $\displaystyle\sum_{n = 1}^{+\infty} \frac{n!}{3^n}$; c) $\displaystyle\sum_{n = 1}^{+\infty} \frac{1 + n^2}{n!}$.`,
    steps: [
      s(r`\frac{a_{n + 1}}{a_n} = \frac{n\,2^n}{(n + 1)\,2^{n + 1}} \to \frac{1}{2} < 1`, "Hacemos el cociente de un término entre el anterior.", "a) Converge"),
      s(r`\frac{(n + 1)!\,3^n}{3^{n + 1}\,n!} = \frac{n + 1}{3} \to +\infty`, "El factorial le gana a la potencia.", "b) Diverge"),
      s(r`\frac{1 + (n + 1)^2}{(n + 1)!}\cdot\frac{n!}{1 + n^2} = \frac{1 + (n + 1)^2}{(1 + n^2)(n + 1)} \to 0 < 1`, "Ahora el factorial está abajo.", "c) Converge"),
    ],
    answer: "a) converge; b) diverge; c) converge",
    answerTex: r`\text{a) conv.;\ b) div.;\ c) conv.}`,
  },
  {
    title: "Términos que no tienden a 0",
    level: "basico",
    lesson: 5,
    kind: CARACTER,
    source: hoja(4),
    statement: r`Estudia el carácter de a) $\displaystyle\sum_{n = 1}^{+\infty} \frac{2^n}{n^3}$; b) $\displaystyle\sum_{n = 1}^{+\infty} \left(\frac{n + 2}{n + 1}\right)^{2n}$.`,
    steps: [
      s(r`\frac{2^n}{n^3} \to +\infty \ne 0 \Rightarrow \text{diverge}`, "Miramos el término general: la exponencial le gana a la potencia.", "a)"),
      s(r`\left(1 + \frac{1}{n + 1}\right)^{2n} \to e^{\lim \frac{2n}{n + 1}} = e^2 \ne 0 \Rightarrow \text{diverge}`, "Es 1 elevado a infinito y tiende a e², no a 0.", "b)"),
    ],
    answer: "a) diverge; b) diverge",
    answerTex: r`\text{a) div.;\ b) div.}`,
  },
  {
    title: "Tres series con el criterio de la raíz",
    level: "medio",
    lesson: 6,
    kind: CARACTER,
    source: hoja(4),
    statement: r`Estudia el carácter de a) $\displaystyle\sum_{n = 1}^{+\infty} \left(\frac{5n^2 + 1}{2n^2 + 3}\right)^n$; b) $\displaystyle\sum_{n = 1}^{+\infty} \left(\frac{n + 1}{2n + 3}\right)^{2n + 1}$; c) $\displaystyle\sum_{n = 1}^{+\infty} \left(\frac{n + 1}{n}\right)^{n^2}$.`,
    steps: [
      s(r`\sqrt[n]{a_n} = \frac{5n^2 + 1}{2n^2 + 3} \to \frac{5}{2} > 1`, "Todo está elevado a n: la raíz lo quita.", "a) Diverge"),
      s(r`\sqrt[n]{a_n} = \left(\frac{n + 1}{2n + 3}\right)^{\frac{2n + 1}{n}} \to \left(\frac{1}{2}\right)^2 = \frac{1}{4} < 1`, "La raíz deja el exponente (2n + 1)/n, que tiende a 2.", "b) Converge"),
      s(r`\sqrt[n]{a_n} = \left(1 + \frac{1}{n}\right)^{n} \to e > 1`, "La raíz baja el n² a n: queda el número e.", "c) Diverge"),
    ],
    answer: "a) diverge; b) converge; c) diverge",
    answerTex: r`\text{a) div.;\ b) conv.;\ c) div.}`,
  },
  {
    title: "Tres series alternadas",
    level: "medio",
    lesson: 7,
    kind: CARACTER,
    source: hoja(4),
    statement: r`Estudia el carácter de a) $\displaystyle\sum_{n = 1}^{+\infty} (-1)^n\frac{1}{2n}$; b) $\displaystyle\sum_{n = 1}^{+\infty} (-1)^{n + 1}\frac{2}{(n + 1)!}$; c) $\displaystyle\sum_{n = 1}^{+\infty} (-1)^{n + 1}\left(\frac{n}{n + 1}\right)^{n^2}$.`,
    steps: [
      s(r`\frac{1}{2n}\ \text{decrece y}\ \to 0 \Rightarrow \text{converge};\quad \sum \frac{1}{2n}\ \text{diverge}`, "Cumple Leibniz, pero en valor absoluto es media armónica: converge condicionalmente.", "a) Condicional"),
      s(r`\sum \frac{2}{(n + 1)!}:\quad \frac{a_{n + 1}}{a_n} = \frac{1}{n + 2} \to 0`, "Miramos el valor absoluto con el cociente: converge.", "b) Absoluta"),
      s(r`\sqrt[n]{|a_n|} = \left(\frac{n}{n + 1}\right)^n \to \frac{1}{e} < 1`, "Miramos el valor absoluto con la raíz: también converge.", "c) Absoluta"),
    ],
    answer: "a) converge condicionalmente; b) y c) convergen absolutamente",
    answerTex: r`\text{a) cond.;\ b) y c) abs.}`,
  },

  // ── Series de potencias y desarrollos ──────────────────────────────────
  {
    title: "Radios extremos: 0 e infinito",
    level: "basico",
    lesson: 8,
    kind: POTENCIAS,
    source: hoja(5),
    statement: r`Halla el intervalo de convergencia de a) $\displaystyle\sum_{n = 0}^{+\infty} n!\,x^n$; b) $\displaystyle\sum_{n = 1}^{+\infty} \frac{x^n}{n^n}$; c) $\displaystyle\sum_{n = 0}^{+\infty} \frac{n^2}{n!}x^n$.`,
    steps: [
      s(r`L = \lim \frac{(n + 1)!}{n!} = +\infty \Rightarrow R = 0`, "Calculamos L con el cociente de coeficientes: el radio es 1/L.", "a) Solo en x = 0"),
      s(r`L = \lim \sqrt[n]{\frac{1}{n^n}} = \lim \frac{1}{n} = 0 \Rightarrow R = +\infty`, "Con la raíz, el n elevado a n sale entero.", "b) Todo R"),
      s(r`L = \lim \frac{(n + 1)^2}{(n + 1)\,n^2} = 0 \Rightarrow R = +\infty`, "Con el cociente: el factorial manda.", "c) Todo R"),
    ],
    answer: "a) {0}; b) R; c) R",
    answerTex: r`\{0\};\ \mathbb{R};\ \mathbb{R}`,
  },
  {
    title: "Radio 1: qué pasa en los extremos",
    level: "medio",
    lesson: 8,
    kind: POTENCIAS,
    source: hoja(5),
    statement: r`Halla el intervalo de convergencia de a) $\displaystyle\sum_{n = 0}^{+\infty} \frac{n}{n + 1}x^n$; b) $\displaystyle\sum_{n = 1}^{+\infty} (-1)^n\frac{x^n}{n^2}$.`,
    steps: [
      s(r`L = \lim \frac{n + 1}{n + 2}\cdot\frac{n + 1}{n} = 1 \Rightarrow R = 1`, "Hacemos el cociente de coeficientes.", "a) Radio 1"),
      s(r`x = \pm 1:\ \left|\frac{n}{n + 1}(\pm 1)^n\right| \to 1 \ne 0 \Rightarrow (-1;\ 1)`, "En los extremos el término no tiende a 0: no entran.", "a) Extremos"),
      s(r`R = 1;\quad x = \pm 1:\ \sum \frac{1}{n^2}\ \text{converge} \Rightarrow [-1;\ 1]`, "En los dos extremos, en valor absoluto, queda la serie de 1/n², que converge.", "b)"),
    ],
    answer: "a) (−1; 1); b) [−1; 1]",
    answerTex: r`(-1;\ 1);\ [-1;\ 1]`,
  },
  {
    title: "Potencias pares y una serie centrada en 1",
    level: "reto",
    lesson: 8,
    kind: POTENCIAS,
    source: hoja(5),
    statement: r`Halla el intervalo de convergencia de a) $\displaystyle\sum_{n = 0}^{+\infty} (-1)^n\frac{x^{2n}}{2^n}$; b) $\displaystyle\sum_{n = 1}^{+\infty} \frac{(x - 1)^n}{n\,5^n}$.`,
    steps: [
      s(r`\sum \left(-\frac{x^2}{2}\right)^n:\quad \frac{x^2}{2} < 1 \Leftrightarrow |x| < \sqrt{2}`, "Es una geométrica de razón −x²/2: converge si la razón es menor que 1 en valor absoluto.", "a)"),
      s(r`x = \pm\sqrt{2}:\ \sum (-1)^n\ \text{diverge} \Rightarrow (-\sqrt{2};\ \sqrt{2})`, "En los extremos la razón vale −1 y el término no tiende a 0."),
      s(r`L = \lim \frac{n\,5^n}{(n + 1)\,5^{n + 1}} = \frac{1}{5} \Rightarrow |x - 1| < 5`, "El centro es 1 y el radio, 5.", "b)"),
      conFigura(s(r`x = 6:\ \sum \frac{1}{n}\ \text{diverge};\quad x = -4:\ \sum \frac{(-1)^n}{n}\ \text{converge}`, "En x = 6 queda la armónica; en x = −4, una alternada que cumple Leibniz.")),
    ],
    answer: "a) (−√2; √2); b) [−4; 6)",
    answerTex: r`(-\sqrt{2};\ \sqrt{2});\ [-4;\ 6)`,
  },
  {
    title: "Desarrollos: x³⁰ eˣ, la geométrica y 1/(1 + x²)",
    level: "basico",
    lesson: 9,
    kind: POTENCIAS,
    source: hoja(6),
    statement: r`Halla el desarrollo en serie de potencias en un entorno de 0 de a) $f(x) = x^{30}e^x$; b) $f(x) = \frac{1}{1 - x}$; c) $f(x) = \frac{1}{1 + x^2}$.`,
    steps: [
      s(r`e^x = \sum_{n = 0}^{\infty} \frac{x^n}{n!} \Rightarrow x^{30}e^x = \sum_{n = 0}^{\infty} \frac{x^{n + 30}}{n!},\quad x \in \mathbb{R}`, "Partimos de la serie de la exponencial y multiplicamos cada término por x³⁰.", "a)"),
      s(r`\frac{1}{1 - x} = \sum_{n = 0}^{\infty} x^n,\quad |x| < 1`, "Es la suma de la geométrica de razón x.", "b)"),
      s(r`\frac{1}{1 + x^2} = \frac{1}{1 - (-x^2)} = \sum_{n = 0}^{\infty} (-1)^n x^{2n},\quad |x| < 1`, "Cambiamos x por −x² en la geométrica.", "c)"),
    ],
    answer: "a) Σ xⁿ⁺³⁰/n!; b) Σ xⁿ; c) Σ (−1)ⁿ x²ⁿ",
    answerTex: r`\sum \tfrac{x^{n + 30}}{n!};\ \sum x^n;\ \sum (-1)^n x^{2n}`,
  },
  {
    title: "Desarrollos de 3/(2 + x) y de la arcotangente",
    level: "medio",
    lesson: 9,
    kind: POTENCIAS,
    source: hoja(6),
    statement: r`Halla el desarrollo en serie de potencias en un entorno de 0 de a) $f(x) = \frac{3}{2 + x}$; b) $f(x) = \operatorname{arctg}x$.`,
    steps: [
      s(r`\frac{3}{2 + x} = \frac{3}{2}\cdot\frac{1}{1 + x/2} = \frac{3}{2}\sum_{n = 0}^{\infty} \left(-\frac{x}{2}\right)^n,\quad |x| < 2`, "Sacamos el 2 para dejar 1 más algo y usamos la geométrica.", "a)"),
      s(r`(\operatorname{arctg}x)' = \frac{1}{1 + x^2} = \sum_{n = 0}^{\infty} (-1)^n x^{2n}`, "La derivada de la arcotangente ya la tenemos desarrollada.", "b)"),
      s(r`\operatorname{arctg}x = \sum_{n = 0}^{\infty} (-1)^n\frac{x^{2n + 1}}{2n + 1},\quad x \in [-1;\ 1]`, "Integramos término a término desde 0; en ±1 converge por Leibniz."),
    ],
    answer: "a) (3/2) Σ (−x/2)ⁿ, |x| < 2; b) Σ (−1)ⁿ x²ⁿ⁺¹/(2n + 1), [−1; 1]",
    answerTex: r`\tfrac{3}{2}\sum \left(-\tfrac{x}{2}\right)^n;\ \sum (-1)^n\tfrac{x^{2n + 1}}{2n + 1}`,
  },
];

// ── Figuras (graficador de Cálculo) ──────────────────────────────────────

/** Intervalo [−4; 6) centrado en 1: el extremo izquierdo entra y el derecho no. */
function IntervaloCentradoFig() {
  return (
    <Grafica
      label="Intervalo de convergencia de −4 a 6, centrado en 1: el extremo izquierdo entra y el derecho no"
      vista={{ xMin: -6, xMax: 8, yMin: -1, yMax: 1 }}
      sinCuadricula
      xMarcas={[{ v: -4, label: "−4" }, { v: 1, label: "1" }, { v: 6, label: "6" }]}
      yMarcas={[]}
    >
      {(e) => (
        <>
          <BandaX e={e} x0={-4} x1={6} color={CAL.ok} opacity={0.14} />
          <Punto e={e} x={1} y={0} color={CAL.p} />
          <Punto e={e} x={-4} y={0} color={CAL.ok} />
          <Punto e={e} x={6} y={0} hueco color={CAL.bad} />
          <Rotulo e={e} x={-4} y={0.5} color={CAL.ok}>
            converge
          </Rotulo>
          <Rotulo e={e} x={6} y={0.5} color={CAL.bad}>
            diverge
          </Rotulo>
        </>
      )}
    </Grafica>
  );
}

/** Dibujo de cada ejercicio de la hoja, por su posición en `EXERCISES_EXAMEN`. */
export const FIGURES_EXAMEN: Record<number, ExerciseFigure> = {
  19: IntervaloCentradoFig,
};
