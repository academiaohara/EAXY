"use client";

import type { ExerciseFigure, ExerciseSpec } from "../ExerciseSheet";
import { AluminioVaporFig, CalorimetroAluminioFig, CobreHierroFig, HieloEquivalenteFig, HieloKcalFig, HieloMinimoFig, HieloMitadFig, IntervaloFig, MetalHieloFig, MonedasFig, NitrogenoFig, ResistenciaDepositoFig, ResistenciaHieloFig, SerpentinFig } from "./CalorFiguras";

/**
 * University; Mecánica y Termodinámica; Tema 5: cuestiones de calorimetría de exámenes finales, por tipos (`kind`). Van
 * detrás de los ejercicios propios de `CalorEjercicios.tsx`. En `source` solo se dice que es de examen, sin
 * universidad, grupo ni fecha.
 */

const r = String.raw;

const CALOR = "Calor y potencia";
const MEZCLAS = "Mezclas y calorímetro";
const FASES = "Cambios de fase";
const HIELO = "Mezclas con hielo";
const VAPOR = "Mezclas con vapor";

export const EXERCISES_EXAMEN: ExerciseSpec[] = [
  // ── Calor y potencia ────────────────────────────────────────────────────
  {
    title: "Tres muestras",
    level: "basico",
    lesson: 4,
    kind: CALOR,
    source: "Examen final",
    statement: r`Tres muestras de aluminio, cobre y madera, de $1$ kg cada una, están a $25$ °C. Sus calores específicos son $900$, $387$ y $1700$ J/(kg K). a) Ordénalas de mayor a menor temperatura después de que cada una absorba $200$ J. b) Ordénalas de mayor a menor calor absorbido cuando todas suben $30$ °C.`,
    steps: [
      { tex: r`\Delta T = \frac{Q}{m\,c}`, say: "Con el mismo calor y la misma masa, sube más la de menor calor específico.", part: "a) El mismo calor" },
      { tex: r`\Delta T_{Al} \approx 0{,}22,\quad \Delta T_{Cu} \approx 0{,}52,\quad \Delta T_m \approx 0{,}12\ °\mathrm{C}`, say: "Dividimos 200 J entre cada capacidad." },
      { tex: r`T_{Cu} > T_{Al} > T_m`, say: "Todas partían de 25 °C." },
      { tex: r`Q = m\,c\,\Delta T`, say: "Ahora el salto es el mismo: absorbe más la de mayor calor específico.", part: "b) La misma subida" },
      { tex: r`Q_m = 51\,000 > Q_{Al} = 27\,000 > Q_{Cu} = 11\,610\ \mathrm{J}`, say: "Con ΔT = 30 °C." },
    ],
    answer: "a) cobre, aluminio, madera; b) madera, aluminio, cobre",
    answerTex: r`T_{Cu} > T_{Al} > T_m;\ Q_m > Q_{Al} > Q_{Cu}`,
  },
  // ── Mezclas y calorímetro ───────────────────────────────────────────────
  {
    title: "¿Son de níquel las monedas?",
    level: "reto",
    lesson: 6,
    kind: MEZCLAS,
    source: "Examen final",
    statement: r`Para saber si unas monedas son de níquel puro, se calientan $10$ de ellas a $200$ °C y se introducen en un calorímetro con $100$ mL de agua a $0$ °C. La temperatura de equilibrio es $15$ °C. Cada moneda tiene $8{,}50$ g y el níquel, $c = 440$ J/(kg K). ¿Qué equivalente en agua tendría que tener el calorímetro para que fueran de níquel? ¿Y si es despreciable? $c_a = 4180$ J/(kg K).`,
    steps: [
      { tex: r`m\,c\,(T_e - T) + (m_a + A)\,c_a\,(T_e - T_0) = 0`, say: "Las monedas ceden calor al agua y al calorímetro.", part: "a) Si fueran de níquel", fig: { from: 0 } },
      { tex: r`0{,}085\cdot 440\cdot 185 \approx 6919\ \mathrm{J}`, say: "Lo que cederían 85 g de níquel al bajar de 200 a 15 °C." },
      { tex: r`(0{,}1 + A)\cdot 4180\cdot 15 = 6919 \Rightarrow A \approx 0{,}010\ \mathrm{kg}`, say: "Despejamos A." },
      { tex: r`A = 0 \Rightarrow c = \frac{0{,}1\cdot 4180\cdot 15}{0{,}085\cdot 185} \approx 399\ \frac{\mathrm{J}}{\mathrm{kg\cdot K}}`, say: "Si el calorímetro no absorbe calor, hallamos el c de las monedas.", part: "b) Calorímetro despreciable" },
    ],
    answer: "Serían de níquel solo si A ≈ 10 g; con A = 0, c ≈ 399 J/(kg K) y no lo serían",
    answerTex: r`A \approx 10\ \mathrm{g};\ c \approx 399\ \frac{\mathrm{J}}{\mathrm{kg\cdot K}}`,
  },
  // ── Cambios de fase ─────────────────────────────────────────────────────
  {
    title: "Calentar y vaporizar 50 litros",
    level: "medio",
    lesson: 7,
    kind: FASES,
    source: "Examen final",
    statement: r`Un depósito de paredes adiabáticas contiene $50$ L de agua a $10$ °C, a presión atmosférica, y se calienta con una resistencia de $1$ kW. Halla el tiempo que tarda: a) en empezar a vaporizarse; b) desde entonces, en vaporizarse toda, si una válvula mantiene la presión atmosférica. $c_a = 4180$ J/(kg °C); $L_V = 2{,}25\cdot 10^6$ J/kg.`,
    steps: [
      { tex: r`P\,t_1 = m\,c_a\,(100 - 10)`, say: "Toda la energía de la resistencia calienta el agua hasta 100 °C.", part: "a) Hasta empezar a hervir", fig: { from: 0 } },
      { tex: r`t_1 = \frac{50\cdot 4180\cdot 90}{1000} = 18\,810\ \mathrm{s} \approx 5{,}2\ \mathrm{h}`, say: "50 L de agua son 50 kg." },
      { tex: r`P\,t_2 = m\,L_V`, say: "Mientras hierve, la temperatura no cambia.", part: "b) Hasta vaporizarla toda" },
      { tex: r`t_2 = \frac{50\cdot 2{,}25\cdot 10^6}{1000} = 112\,500\ \mathrm{s} = 31{,}25\ \mathrm{h}`, say: "Unas seis veces más que calentarla." },
    ],
    answer: "a) 5,2 h; b) 31,25 h más",
    answerTex: r`t_1 \approx 5{,}2\ \mathrm{h};\ t_2 = 31{,}25\ \mathrm{h}`,
  },
  {
    title: "Hielo con una resistencia",
    level: "basico",
    lesson: 7,
    kind: FASES,
    source: "Examen final",
    statement: r`Un recipiente aislado contiene $2$ kg de hielo a $-3$ °C y se calienta con una resistencia de $1$ kW. ¿Cuánto tarda en llegar a $20$ °C? $c_a = 4186$ y $c_h = 2093$ J/(kg K); $L_F = 3{,}33\cdot 10^5$ J/kg.`,
    steps: [
      { tex: r`Q_1 = 2\cdot 2093\cdot 3 = 12\,558\ \mathrm{J}`, say: "El hielo sube hasta 0 °C.", fig: { from: 0 } },
      { tex: r`Q_2 = 2\cdot 3{,}33\cdot 10^5 = 666\,000\ \mathrm{J}`, say: "Se funde." },
      { tex: r`Q_3 = 2\cdot 4186\cdot 20 = 167\,440\ \mathrm{J}`, say: "El agua sube hasta 20 °C." },
      { tex: r`t = \frac{845\,998}{1000} \approx 846\ \mathrm{s} \approx 14{,}1\ \mathrm{min}`, say: "Se suman los tres y se dividen entre la potencia." },
    ],
    answer: "846 s, unos 14 min",
    answerTex: r`t \approx 846\ \mathrm{s} \approx 14{,}1\ \mathrm{min}`,
  },
  {
    title: "Cobre en nitrógeno líquido",
    level: "medio",
    lesson: 7,
    kind: FASES,
    source: "Examen final",
    statement: r`Un bloque de $1$ kg de cobre a $20$ °C se introduce en un recipiente adiabático con nitrógeno líquido, que hierve a $77$ K. ¿Cuántos litros de nitrógeno se evaporan mientras el cobre llega a $77$ K? Nitrógeno: $L_V = 48$ cal/g y densidad $0{,}8$ g/cm³. Cobre: $c = 0{,}0924$ cal/(g °C).`,
    steps: [
      { tex: r`T_0 = 20 + 273 = 293\ \mathrm{K}`, say: "Pasamos las dos temperaturas a la misma escala.", fig: { from: 0 } },
      { tex: r`Q = m\,c\,\Delta T = 1000\cdot 0{,}0924\cdot 216 \approx 19\,958\ \mathrm{cal}`, say: "Lo que cede el cobre al bajar de 293 a 77 K." },
      { tex: r`m_N = \frac{Q}{L_V} \approx 416\ \mathrm{g}`, say: "El nitrógeno ya está hirviendo: todo el calor lo evapora." },
      { tex: r`V = \frac{m_N}{\rho} = \frac{416}{0{,}8} \approx 520\ \mathrm{cm^3} = 0{,}52\ \mathrm{L}`, say: "De masa a volumen de líquido." },
    ],
    answer: "0,52 L",
    answerTex: r`V \approx 0{,}52\ \mathrm{L}`,
  },
  // ── Mezclas con hielo ───────────────────────────────────────────────────
  {
    title: "Agua con aceite y agua con hielo",
    level: "medio",
    lesson: 8,
    kind: HIELO,
    source: "Examen final",
    statement: r`En un recipiente de paredes adiabáticas hay $1$ kg de agua a $10$ °C, con $c_a = 4180$ J/(kg °C). Halla la temperatura final al mezclarla con: a) $1$ kg de aceite a $150$ °C, con $c = 2090$ J/(kg °C); b) $1$ kg de hielo a $-5$ °C, con $c_h = 2090$ J/(kg °C) y $L_F = 3{,}33\cdot 10^5$ J/kg.`,
    steps: [
      { tex: r`T = \frac{4180\cdot 10 + 2090\cdot 150}{4180 + 2090} \approx 56{,}7\ °\mathrm{C}`, say: "Media ponderada: no hay cambio de fase.", part: "a) Con aceite" },
      { tex: r`Q_{\text{cede}} = 4180\cdot 10 = 41\,800\ \mathrm{J}`, say: "Lo que daría el agua al bajar a 0 °C.", part: "b) Con hielo" },
      { tex: r`Q_{\text{pide}} = 2090\cdot 5 + 3{,}33\cdot 10^5 = 343\,450\ \mathrm{J}`, say: "Calentar el hielo y fundirlo entero." },
      { tex: r`41\,800 < 343\,450 \Rightarrow T = 0\ °\mathrm{C}`, say: "No llega para fundirlo todo: queda hielo con agua." },
    ],
    answer: "a) 56,7 °C; b) 0 °C",
    answerTex: r`T_a \approx 56{,}7\ °\mathrm{C};\ T_b = 0\ °\mathrm{C}`,
  },
  {
    title: "Hielo en un calorímetro de aluminio",
    level: "medio",
    lesson: 8,
    kind: HIELO,
    source: "Examen final",
    statement: r`El vaso de un calorímetro es de aluminio, de $100$ g, y contiene $200$ g de agua, los dos a $20$ °C. Se introducen $180$ g de hielo a $-20$ °C. ¿Cuánto hielo se funde? $L_F = 3{,}33\cdot 10^5$ J/kg; calores específicos en J/(kg K): aluminio, $880$; agua, $4186$; hielo, $2093$.`,
    steps: [
      { tex: r`Q_{\text{cede}} = (0{,}1\cdot 880 + 0{,}2\cdot 4186)\cdot 20 = 18\,504\ \mathrm{J}`, say: "El vaso y el agua, hasta 0 °C.", fig: { from: 0 } },
      { tex: r`Q_h = 0{,}18\cdot 2093\cdot 20 \approx 7535\ \mathrm{J}`, say: "Para llevar el hielo a 0 °C." },
      { tex: r`m_h L_F = 0{,}18\cdot 3{,}33\cdot 10^5 = 59\,940\ \mathrm{J}`, say: "Para fundirlo todo haría falta esto, y no lo hay: el equilibrio está a 0 °C." },
      { tex: r`m_f = \frac{18\,504 - 7535}{3{,}33\cdot 10^5} \approx 0{,}033\ \mathrm{kg}`, say: "Lo que sobra tras calentar el hielo se emplea en fundir." },
    ],
    answer: "33 g",
    answerTex: r`m_f \approx 0{,}033\ \mathrm{kg}`,
  },
  {
    title: "Un metal sobre hielo",
    level: "medio",
    lesson: 8,
    kind: HIELO,
    source: "Examen final",
    statement: r`Un objeto metálico de $2$ kg a $90$ °C se introduce en un recipiente adiabático, de capacidad calorífica despreciable, con $1$ kg de hielo a $-20$ °C. Halla la temperatura de equilibrio. Metal: $2000$ J/(kg °C); hielo: $2090$ J/(kg °C) y $L_F = 3{,}33\cdot 10^5$ J/kg; agua: $4180$ J/(kg °C).`,
    steps: [
      { tex: r`Q_{\text{cede}} = 2\cdot 2000\cdot 90 = 360\,000\ \mathrm{J}`, say: "Lo que da el metal al bajar hasta 0 °C.", fig: { from: 0 } },
      { tex: r`Q_{\text{pide}} = 2090\cdot 20 + 3{,}33\cdot 10^5 = 374\,800\ \mathrm{J}`, say: "Calentar el kilo de hielo y fundirlo." },
      { tex: r`T = 0\ °\mathrm{C}`, say: "Queda hielo sin fundir, en equilibrio con agua." },
      { tex: r`m_f = \frac{360\,000 - 41\,800}{3{,}33\cdot 10^5} \approx 0{,}956\ \mathrm{kg}`, say: "Para describir el estado final: quedan unos 44 g de hielo." },
    ],
    answer: "0 °C; quedan unos 44 g de hielo",
    answerTex: r`T = 0\ °\mathrm{C}`,
  },
  {
    title: "Hielo justo y la mitad",
    level: "medio",
    lesson: 8,
    kind: HIELO,
    source: "Examen final",
    statement: r`Un recipiente aislado contiene $0{,}30$ kg de agua a $20$ °C. a) ¿Qué masa de hielo a $0$ °C hay que añadir para tener solo agua a $0$ °C? b) ¿Qué temperatura se alcanza con la mitad de ese hielo? $c_a = 4186$ J/(kg K); $L_F = 3{,}33\cdot 10^5$ J/kg.`,
    steps: [
      { tex: r`m_a\,c_a\,T_a = m_h\,L_F`, say: "Lo que cede el agua hasta 0 °C funde justo todo el hielo.", part: "a) Hielo necesario", fig: { from: 0 } },
      { tex: r`m_h = \frac{0{,}3\cdot 4186\cdot 20}{3{,}33\cdot 10^5} \approx 0{,}075\ \mathrm{kg}`, say: "25 116 J entre el calor latente." },
      { tex: r`Q_{\text{sobra}} = \frac{25\,116}{2} = 12\,558\ \mathrm{J}`, say: "Con la mitad del hielo se emplea la mitad del calor.", part: "b) Con la mitad" },
      { tex: r`T = \frac{12\,558}{(0{,}3 + 0{,}0377)\cdot 4186} \approx 8{,}9\ °\mathrm{C}`, say: "Lo que sobra calienta toda el agua." },
    ],
    answer: "a) 75 g; b) 8,9 °C",
    answerTex: r`m_h \approx 0{,}075\ \mathrm{kg};\ T \approx 8{,}9\ °\mathrm{C}`,
  },
  {
    title: "Cuánto hielo queda",
    level: "medio",
    lesson: 8,
    kind: HIELO,
    source: "Examen final",
    statement: r`Un recipiente aislado contiene $1$ kg de agua a $25$ °C. a) Si se introducen $500$ g de hielo a $-25$ °C, ¿cuánto hielo queda al final? b) ¿Cuál sería la temperatura de equilibrio con la mitad de hielo? $L_F = 80$ kcal/kg; $c_a = 1$ y $c_h = 0{,}5$ kcal/(kg °C).`,
    steps: [
      { tex: r`Q_{\text{cede}} = 1\cdot 1\cdot 25 = 25\ \mathrm{kcal}`, say: "El agua, hasta 0 °C.", part: "a) Con 500 g", fig: { from: 0 } },
      { tex: r`Q_{\text{pide}} = 0{,}5\cdot 0{,}5\cdot 25 + 0{,}5\cdot 80 = 46{,}25\ \mathrm{kcal}`, say: "Pide más de lo que hay: queda hielo a 0 °C." },
      { tex: r`m_f = \frac{25 - 6{,}25}{80} \approx 0{,}234\ \mathrm{kg} \Rightarrow 0{,}5 - m_f \approx 0{,}266\ \mathrm{kg}`, say: "Se funden 234 g y quedan 266." },
      { tex: r`Q'_{\text{pide}} = 3{,}125 + 20 = 23{,}125\ \mathrm{kcal}`, say: "Con 250 g se pide la mitad, y ahora sí llega.", part: "b) Con 250 g" },
      { tex: r`T = \frac{25 - 23{,}125}{1{,}25} = 1{,}5\ °\mathrm{C}`, say: "Las 1,875 kcal que sobran calientan 1,25 kg de agua." },
    ],
    answer: "a) 266 g; b) 1,5 °C",
    answerTex: r`0{,}266\ \mathrm{kg};\ T = 1{,}5\ °\mathrm{C}`,
  },
  {
    title: "Hielo en un calorímetro",
    level: "medio",
    lesson: 8,
    kind: HIELO,
    source: "Examen final",
    statement: r`Un calorímetro de equivalente en agua $A = 43$ g contiene $500$ g de agua a $10$ °C. Se introducen $200$ g de hielo a $-20$ °C. ¿Cuánto hielo queda en el equilibrio? $L_F = 80$ cal/g; $c_a = 1$ y $c_h = 0{,}5$ cal/(g °C).`,
    steps: [
      { tex: r`Q_{\text{cede}} = (500 + 43)\cdot 1\cdot 10 = 5430\ \mathrm{cal}`, say: "El calorímetro cuenta como 43 g más de agua.", fig: { from: 0 } },
      { tex: r`Q_h = 200\cdot 0{,}5\cdot 20 = 2000\ \mathrm{cal}`, say: "Para subir el hielo a 0 °C." },
      { tex: r`m_h L_F = 16\,000 > 5430 - 2000`, say: "No llega para fundirlo todo: el equilibrio está a 0 °C." },
      { tex: r`m_f = \frac{3430}{80} \approx 42{,}9\ \mathrm{g}`, say: "Masa que se funde." },
      { tex: r`200 - 42{,}9 \approx 157\ \mathrm{g}`, say: "Lo que queda." },
    ],
    answer: "157 g",
    answerTex: r`m \approx 157\ \mathrm{g}`,
  },
  {
    title: "Enfriar el agua o congelarla",
    level: "reto",
    lesson: 8,
    kind: HIELO,
    source: "Examen final",
    statement: r`En un recipiente de paredes adiabáticas hay $150$ g de agua a $20$ °C. Halla la masa mínima de hielo a $-20$ °C que hace falta: a) para enfriar el sistema hasta $0$ °C; b) para congelar toda el agua. $c_a = 1$ y $c_h = 0{,}5$ cal/(g K); $L_F = 79{,}55$ cal/g.`,
    steps: [
      { tex: r`150\cdot 1\cdot 20 = 3000\ \mathrm{cal}`, say: "Lo que tiene que ceder el agua para llegar a 0 °C.", part: "a) Hasta 0 °C", fig: { from: 0 } },
      { tex: r`m\,(0{,}5\cdot 20 + 79{,}55) = 3000`, say: "Con la masa mínima, el hielo se aprovecha entero: sube a 0 °C y se funde todo." },
      { tex: r`m = \frac{3000}{89{,}55} \approx 33{,}5\ \mathrm{g}`, say: "Despejamos." },
      { tex: r`150\cdot 20 + 150\cdot 79{,}55 = 14\,932{,}5\ \mathrm{cal}`, say: "Ahora el agua se enfría y además se congela.", part: "b) Congelarla toda" },
      { tex: r`m'\cdot 0{,}5\cdot 20 = 14\,932{,}5`, say: "El hielo solo puede subir de −20 a 0 °C." },
      { tex: r`m' \approx 1493\ \mathrm{g}`, say: "Diez veces la masa de agua." },
    ],
    answer: "a) 33,5 g; b) 1493 g",
    answerTex: r`m \approx 33{,}5\ \mathrm{g};\ m' \approx 1493\ \mathrm{g}`,
  },
  {
    title: "Entre qué temperaturas",
    level: "reto",
    lesson: 8,
    kind: HIELO,
    source: "Examen final",
    statement: r`En un recipiente aislado se mezclan $1$ kg de hielo a $-10$ °C y $1$ kg de agua. ¿Entre qué temperaturas puede estar el agua para que la mezcla acabe a $0$ °C? $c_h = 2{,}09$ y $c_a = 4{,}18$ kJ/(kg °C); $L_F = 3{,}34\cdot 10^5$ J/kg.`,
    steps: [
      { tex: r`Q_h = 1\cdot 2{,}09\cdot 10 = 20{,}9\ \mathrm{kJ}`, say: "El hielo tiene que subir siempre hasta 0 °C.", fig: { from: 0 } },
      { tex: r`1\cdot 4{,}18\cdot T_{\text{máx}} = 20{,}9 + 334`, say: "Lo más caliente posible: el hielo se funde justo entero." },
      { tex: r`T_{\text{máx}} = \frac{354{,}9}{4{,}18} \approx 84{,}9\ °\mathrm{C}`, say: "Despejamos." },
      { tex: r`T_a = 0:\quad m_c\cdot 334 = 20{,}9 \Rightarrow m_c \approx 0{,}063\ \mathrm{kg}`, say: "Lo más fría posible: agua a 0 °C. Se congela una parte y el hielo sube a 0 °C." },
      { tex: r`0\ °\mathrm{C} \leq T_a \leq 84{,}9\ °\mathrm{C}`, say: "Cualquier temperatura del agua en ese intervalo sirve." },
    ],
    answer: "Entre 0 y 84,9 °C",
    answerTex: r`0\ °\mathrm{C} \leq T_a \leq 84{,}9\ °\mathrm{C}`,
  },
  {
    title: "Hierro caliente en agua con hielo",
    level: "medio",
    lesson: 8,
    kind: HIELO,
    source: "Examen final",
    statement: r`Un calorímetro de cobre de $100$ g contiene $160$ g de agua y $18$ g de hielo en equilibrio. Se introducen $0{,}750$ kg de hierro a $255$ °C. Halla la temperatura final, sin pérdidas. Calores específicos en J/(kg K): cobre, $390$; hierro, $470$; agua, $4190$. $L_F = 3{,}34\cdot 10^5$ J/kg.`,
    steps: [
      { tex: r`T_0 = 0\ °\mathrm{C}`, say: "Si hay agua y hielo en equilibrio, todo está a 0 °C, también el cobre.", fig: { from: 0 } },
      { tex: r`Q_{\text{cede}} = 0{,}75\cdot 470\cdot 255 \approx 89\,890\ \mathrm{J}`, say: "El hierro, hasta 0 °C." },
      { tex: r`Q_{\text{pide}} = 0{,}018\cdot 3{,}34\cdot 10^5 = 6012\ \mathrm{J}`, say: "Sobra calor: se funde todo el hielo." },
      { tex: r`C = 0{,}1\cdot 390 + 0{,}178\cdot 4190 + 352{,}5 \approx 1137\ \mathrm{J/K}`, say: "Capacidad del cobre, de toda el agua y del hierro." },
      { tex: r`T = \frac{89\,890 - 6012}{1137} \approx 73{,}7\ °\mathrm{C}`, say: "El calor sobrante entre la capacidad total." },
    ],
    answer: "73,7 °C",
    answerTex: r`T \approx 73{,}7\ °\mathrm{C}`,
  },
  // ── Mezclas con vapor ───────────────────────────────────────────────────
  {
    title: "Vapor por un serpentín",
    level: "medio",
    lesson: 8,
    kind: VAPOR,
    source: "Examen final",
    statement: r`Un depósito tiene $2{,}05$ kg de agua a $16$ °C. Por un serpentín interior circulan $30$ g de vapor de agua a $100$ °C, que condensan, y el conjunto acaba en equilibrio a $25$ °C. Halla el calor latente de condensación del vapor. $c_a = 4180$ J/(kg °C).`,
    steps: [
      { tex: r`m_v L_V + m_v c_a\,(100 - 25) = m_a c_a\,(25 - 16)`, say: "El vapor condensa y se enfría como agua hasta 25 °C.", fig: { from: 0 } },
      { tex: r`2{,}05\cdot 4180\cdot 9 = 77\,121\ \mathrm{J}`, say: "Lo que gana el agua del depósito." },
      { tex: r`0{,}03\cdot 4180\cdot 75 = 9405\ \mathrm{J}`, say: "Lo que cede el agua condensada al enfriarse." },
      { tex: r`L_V = \frac{77\,121 - 9405}{0{,}03} \approx 2{,}26\cdot 10^6\ \mathrm{J/kg}`, say: "Despejamos." },
    ],
    answer: "2,26 · 10⁶ J/kg",
    answerTex: r`L_V \approx 2{,}26\cdot 10^6\ \mathrm{J/kg}`,
  },
  {
    title: "Agua en un recipiente muy caliente",
    level: "reto",
    lesson: 8,
    kind: VAPOR,
    source: "Examen final",
    statement: r`Un recipiente de aluminio de $1{,}3$ kg, tapa incluida, está a $160$ °C. Se vierten $0{,}15$ kg de agua a $20$ °C y se tapa enseguida, sin que escape vapor. Halla las masas de agua líquida y de vapor en el equilibrio, a presión atmosférica. $c_{Al} = 910$ y $c_a = 4190$ J/(kg K); $L_V = 2{,}25\cdot 10^6$ J/kg.`,
    steps: [
      { tex: r`Q_{\text{cede}} = 1{,}3\cdot 910\cdot(160 - 100) = 70\,980\ \mathrm{J}`, say: "Comparamos en 100 °C, donde el agua cambia de fase.", fig: { from: 0 } },
      { tex: r`Q_a = 0{,}15\cdot 4190\cdot 80 = 50\,280\ \mathrm{J}`, say: "Para llevar el agua a 100 °C." },
      { tex: r`m_v = \frac{70\,980 - 50\,280}{2{,}25\cdot 10^6} = 0{,}0092\ \mathrm{kg}`, say: "Lo que sobra vaporiza una parte." },
      { tex: r`m_l = 0{,}15 - 0{,}0092 = 0{,}1408\ \mathrm{kg}`, say: "El resto sigue líquido. Todo está a 100 °C." },
    ],
    answer: "140,8 g de agua y 9,2 g de vapor, a 100 °C",
    answerTex: r`m_l = 0{,}1408\ \mathrm{kg};\ m_v = 0{,}0092\ \mathrm{kg}`,
  },
];

/** Figura de cada ejercicio, por su posición en `EXERCISES_EXAMEN`. */
export const FIGURES_EXAMEN: Record<number, ExerciseFigure> = { 1: MonedasFig, 2: ResistenciaDepositoFig, 3: ResistenciaHieloFig, 4: NitrogenoFig, 6: CalorimetroAluminioFig, 7: MetalHieloFig, 8: HieloMitadFig, 9: HieloKcalFig, 10: HieloEquivalenteFig, 11: HieloMinimoFig, 12: IntervaloFig, 13: CobreHierroFig, 14: SerpentinFig, 15: AluminioVaporFig };
