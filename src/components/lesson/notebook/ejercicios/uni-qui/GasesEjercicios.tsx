"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_QUI } from "../../uni-extra/ej-qui";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { Etanol, ExpansionSO2, HeliAguaNitrogeno, Humedad, Llave, Mercurio, OxigenoCO2, Saturado, Sodio } from "./GasesFiguras";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
const f = (from: number, paso: ExerciseStep): ExerciseStep => ({ ...paso, fig: { from } });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Densidad de un gas", level: "basico", lesson: 1, kind: "Gas ideal y masa molar", source: "Examen parcial",
    statement: "Calcula la densidad, a 30 °C y 2,00 atm, de un gas de masa molar 29,0 g/mol que se comporta como ideal.",
    steps: [
      s(r`PV = \dfrac{m}{M}RT \Rightarrow d = \dfrac{m}{V} = \dfrac{PM}{RT}`, "Escribimos la ecuación con la masa y despejamos la densidad."),
      s(r`T = 30 + 273 = 303\,\text{K}`, "Pasamos la temperatura a kelvin."),
      s(r`d = \dfrac{2{,}00 \cdot 29{,}0}{0{,}082 \cdot 303} \approx 2{,}33\,\text{g/L}`, "Sustituimos."),
    ],
    answer: "d ≈ 2,33 g/L", answerTex: r`d \approx 2{,}33\,\text{g/L}`,
  },
  {
    title: "Masa molar a partir de la densidad", level: "basico", lesson: 1, kind: "Gas ideal y masa molar",
    statement: "Un gas tiene una densidad de 1,80 g/L a 27 °C y 1,00 atm. Calcula su masa molar.",
    steps: [
      s(r`M = \dfrac{dRT}{P}`, "Despejamos la masa molar."),
      s(r`T = 27 + 273 = 300\,\text{K}`, "Temperatura en kelvin."),
      s(r`M = \dfrac{1{,}80 \cdot 0{,}082 \cdot 300}{1{,}00} \approx 44{,}3\,\text{g/mol}`, "Sustituimos."),
    ],
    answer: "M ≈ 44,3 g/mol", answerTex: r`M \approx 44{,}3\,\text{g/mol}`,
  },
  {
    title: "Comprimir y calentar a la vez", level: "medio", lesson: 1, kind: "Gas ideal y masa molar",
    statement: "Un gas ocupa 5,0 L a 27 °C y 2,0 atm. Se comprime hasta 2,0 L y se calienta a 127 °C. ¿Qué presión alcanza?",
    steps: [
      s(r`\dfrac{P_1V_1}{T_1} = \dfrac{P_2V_2}{T_2}`, "Es el mismo gas en dos estados."),
      s(r`T_1 = 300\,\text{K} \quad ; \quad T_2 = 400\,\text{K}`, "Las dos temperaturas en kelvin."),
      s(r`P_2 = \dfrac{P_1V_1T_2}{V_2T_1} = \dfrac{2{,}0 \cdot 5{,}0 \cdot 400}{2{,}0 \cdot 300} \approx 6{,}7\,\text{atm}`, "Despejamos la presión final."),
    ],
    answer: "6,7 atm", answerTex: r`P_2 \approx 6{,}7\,\text{atm}`,
  },
  {
    title: "Dos recipientes y una llave", level: "basico", lesson: 2, kind: "Mezclas de gases", datos: true,
    statement: "Un recipiente de 2,0 L con nitrógeno a 3,0 atm se une con otro de 3,0 L con oxígeno a 2,0 atm, a la misma temperatura. Al abrir la llave, calcula las presiones parciales, la total y las fracciones molares.",
    steps: [
      s(r`P_{\text{N}_2} = \dfrac{P V}{V_T} = \dfrac{3{,}0 \cdot 2{,}0}{5{,}0} = 1{,}2\,\text{atm}`, "El nitrógeno se reparte por los 5,0 L."),
      s(r`P_{\text{O}_2} = \dfrac{2{,}0 \cdot 3{,}0}{5{,}0} = 1{,}2\,\text{atm}`, "Lo mismo con el oxígeno."),
      f(2, s(r`P_T = 1{,}2 + 1{,}2 = 2{,}4\,\text{atm}`, "Sumamos las parciales.")),
      s(r`x_{\text{N}_2} = x_{\text{O}_2} = \dfrac{1{,}2}{2{,}4} = 0{,}50`, "Fracción molar: parcial entre total."),
    ],
    answer: "1,2 atm cada uno; 2,4 atm; x = 0,50 cada uno",
  },
  {
    title: "Metano y etano", level: "medio", lesson: 2, kind: "Mezclas de gases",
    statement: "En 10,0 L a 27 °C hay 3,20 g de metano, CH₄ (16,0 g/mol), y 9,00 g de etano, C₂H₆ (30,0 g/mol). Calcula las presiones parciales, la total y la composición en volumen y en masa.",
    steps: [
      s(r`n_{\text{CH}_4} = \dfrac{3{,}20}{16{,}0} = 0{,}200\,\text{mol} \quad ; \quad n_{\text{C}_2\text{H}_6} = \dfrac{9{,}00}{30{,}0} = 0{,}300\,\text{mol}`, "Pasamos las masas a moles.", "a) Presiones"),
      s(r`P_{\text{CH}_4} = \dfrac{nRT}{V} = \dfrac{0{,}200 \cdot 0{,}082 \cdot 300}{10{,}0} = 0{,}492\,\text{atm}`, "El metano ocupa los 10 L."),
      s(r`P_{\text{C}_2\text{H}_6} = \dfrac{0{,}300 \cdot 0{,}082 \cdot 300}{10{,}0} = 0{,}738\,\text{atm}`, "Igual para el etano."),
      s(r`P_T = 0{,}492 + 0{,}738 = 1{,}23\,\text{atm}`, "Sumamos."),
      s(r`\%V_{\text{CH}_4} = \dfrac{0{,}200}{0{,}500} \cdot 100 = 40{,}0\,\% \quad ; \quad \%V_{\text{C}_2\text{H}_6} = 60{,}0\,\%`, "El porcentaje en volumen va con los moles.", "b) Composición"),
      s(r`\%m_{\text{CH}_4} = \dfrac{3{,}20}{12{,}20} \cdot 100 \approx 26{,}2\,\% \quad ; \quad \%m_{\text{C}_2\text{H}_6} \approx 73{,}8\,\%`, "El porcentaje en masa va con los gramos."),
    ],
    answer: "1,23 atm; 40/60 % en volumen; 26,2/73,8 % en masa",
  },
  {
    title: "Tres gases y el agua no cabe", level: "medio", kind: "Mezclas de gases", source: "Examen final", datos: true,
    statement: "En un recipiente de 5,0 L a 27 °C se introducen 8,0 g de He, 84 g de N₂ y 90 g de agua en forma de vapor. La presión de vapor del agua a 27 °C es 26,7 mmHg. Calcula la presión total y la presión parcial y la fracción molar de cada gas.",
    steps: [
      s(r`n_{\text{He}} = \dfrac{8{,}0}{4{,}0} = 2{,}00 \quad ; \quad n_{\text{N}_2} = \dfrac{84}{28} = 3{,}00 \quad ; \quad n_{\text{agua}} = \dfrac{90}{18} = 5{,}00\,\text{mol}`, "Pasamos las masas a moles.", "a) Presión total"),
      s(r`P_{sup} = \dfrac{5{,}00 \cdot 0{,}082 \cdot 300}{5{,}0} = 24{,}6\,\text{atm}`, "Suponemos que toda el agua es gas."),
      f(2, s(r`P_{\text{agua}} = P_v = \dfrac{26{,}7}{760} \approx 0{,}0351\,\text{atm} < 24{,}6`, "No cabe: casi toda el agua condensa.")),
      f(3, s(r`P_T = P_{\text{He}} + P_{\text{N}_2} + P_v = 9{,}84 + 14{,}76 + 0{,}035 \approx 24{,}64\,\text{atm}`, "He y N₂ salen de la ecuación del gas; sumamos.")),
      s(r`x_{\text{He}} = \dfrac{9{,}84}{24{,}64} \approx 0{,}399 \quad ; \quad x_{\text{N}_2} = \dfrac{14{,}76}{24{,}64} \approx 0{,}599`, "Fracción molar en el gas: parcial entre total.", "b) Composición"),
      s(r`x_{\text{agua}} = \dfrac{0{,}0351}{24{,}64} \approx 0{,}0014`, "El vapor apenas cuenta."),
    ],
    answer: "24,64 atm; x = 0,399 (He); 0,599 (N2); 0,0014 (agua)", answerTex: r`P_T \approx 24{,}64\,\text{atm} \quad ; \quad x_{\text{He}} \approx 0{,}399 \quad ; \quad x_{\text{N}_2} \approx 0{,}599 \quad ; \quad x_{\text{agua}} \approx 0{,}0014`,
  },
  {
    title: "Masa molar de un gas recogido sobre agua", level: "basico", lesson: 3, kind: "Gas recogido sobre agua", source: "Examen final",
    statement: "Se recogen sobre agua 34,8 mL de un gas insoluble, a 22,6 °C y 0,895 atm. Secado y licuado, el gas pesa 114,6 mg. La presión de vapor del agua a esa temperatura es 20 mmHg. Calcula su masa molar.",
    steps: [
      s(r`P_{gas} = P_T - P_v = 0{,}895 - \dfrac{20}{760} \approx 0{,}869\,\text{atm}`, "Quitamos la parte del vapor de agua."),
      s(r`n = \dfrac{P_{gas}V}{RT} = \dfrac{0{,}869 \cdot 0{,}0348}{0{,}082 \cdot 295{,}6} \approx 1{,}247 \cdot 10^{-3}\,\text{mol}`, "Volumen en litros y temperatura en kelvin."),
      s(r`M = \dfrac{m}{n} = \dfrac{0{,}1146}{1{,}247 \cdot 10^{-3}} \approx 91{,}9\,\text{g/mol}`, "Masa en gramos entre moles."),
    ],
    answer: "M ≈ 92 g/mol", answerTex: r`M \approx 92\,\text{g/mol}`,
  },
  {
    title: "Sodio y agua", level: "medio", lesson: 3, kind: "Gas recogido sobre agua", source: "Examen final", datos: true,
    statement: "Un trozo de sodio reacciona por completo con agua y forma NaOH e hidrógeno. Se recogen sobre agua 246 mL de gas a 25 °C y 1,00 atm. La presión de vapor del agua es 23,78 mmHg. ¿Qué masa de sodio reaccionó? Na: 23,0 g/mol.",
    steps: [
      f(0, s(r`P_{\text{H}_2} = 1{,}00 - \dfrac{23{,}78}{760} \approx 0{,}969\,\text{atm}`, "Presión del hidrógeno seco.")),
      s(r`n_{\text{H}_2} = \dfrac{0{,}969 \cdot 0{,}246}{0{,}082 \cdot 298} \approx 9{,}75 \cdot 10^{-3}\,\text{mol}`, "Moles de hidrógeno."),
      f(2, s(r`2\,\text{Na} + 2\,\text{H}_2\text{O} \to 2\,\text{NaOH} + \text{H}_2 \quad ; \quad m = 2 \cdot 9{,}75 \cdot 10^{-3} \cdot 23{,}0 \approx 0{,}449\,\text{g}`, "Ajustamos: dos sodios por cada hidrógeno.")),
    ],
    answer: "0,449 g de Na",
  },
  {
    title: "Vapor a medio saturar", level: "basico", lesson: 4, kind: "Saturación", datos: true,
    statement: "En un recipiente vacío de 10,0 L a 25 °C se introducen 0,100 g de agua. La presión de vapor del agua es 23,8 mmHg. Calcula el grado de saturación y el volumen al que habría que comprimir, sin cambiar la temperatura, para saturar.",
    steps: [
      s(r`n = \dfrac{0{,}100}{18{,}0} = 5{,}56 \cdot 10^{-3}\,\text{mol}`, "Moles de agua.", "a) Grado de saturación"),
      s(r`P_{sup} = \dfrac{nRT}{V} = \dfrac{5{,}56 \cdot 10^{-3} \cdot 0{,}082 \cdot 298}{10{,}0} \approx 0{,}0136\,\text{atm}`, "Suponemos que todo es vapor."),
      s(r`P_{vapor} = 0{,}0136 \cdot 760 \approx 10{,}3\,\text{mmHg} < 23{,}8`, "Cabe todo: esa es su presión."),
      f(0, s(r`\varphi = \dfrac{P_{vapor}}{P_v} \cdot 100 = \dfrac{10{,}3}{23{,}8} \cdot 100 \approx 43\,\%`, "Comparamos con el tope.")),
      f(4, s(r`V_2 = \dfrac{P_{vapor}V_1}{P_v} = \dfrac{10{,}32 \cdot 10{,}0}{23{,}8} \approx 4{,}34\,\text{L}`, "Sin líquido, presión por volumen es constante.", "b) Volumen de saturación")),
    ],
    answer: "43 %; 4,34 L",
  },
  {
    title: "Dióxido de azufre: recoger y expandir", level: "medio", kind: "Saturación", source: "Examen final", datos: true,
    statement: "Se recogen sobre agua 0,1836 mol de SO₂ (insoluble a efectos del problema) en un recipiente de 20,0 L a 50 °C. La presión de vapor del agua es 92,65 mmHg. a) Calcula la presión en el recipiente. b) La mezcla gaseosa, sin agua líquida, se expande hasta 80,0 L a la misma temperatura. Calcula el grado de saturación.",
    steps: [
      s(r`P_{\text{SO}_2} = \dfrac{nRT}{V} = \dfrac{0{,}1836 \cdot 0{,}082 \cdot 323}{20{,}0} \approx 0{,}243\,\text{atm}`, "Presión del gas seco.", "a) Presión en 20 L"),
      s(r`P_v = \dfrac{92{,}65}{760} \approx 0{,}122\,\text{atm}`, "Sobre agua, el vapor está en su tope."),
      f(0, s(r`P_T = 0{,}243 + 0{,}122 = 0{,}365\,\text{atm}`, "Sumamos las dos presiones.")),
      s(r`P_{\text{agua}} = \dfrac{P_v V_1}{V_2} = \dfrac{0{,}122 \cdot 20{,}0}{80{,}0} \approx 0{,}0305\,\text{atm}`, "Sin líquido, el vapor se expande como un gas.", "b) Tras expandir"),
      f(3, s(r`\varphi = \dfrac{P_{\text{agua}}}{P_v} \cdot 100 = \dfrac{0{,}0305}{0{,}122} \cdot 100 = 25\,\%`, "Comparamos con la presión de vapor.")),
    ],
    answer: "0,365 atm; 25 %",
  },
  {
    title: "Óxido de mercurio", level: "reto", kind: "Saturación", source: "Examen final", datos: true,
    statement: "Se descomponen por completo 10,0 g de HgO en mercurio líquido y O₂. El oxígeno burbujea en agua y sale a 30 °C y 1,00 atm de presión total; después, ese gas, sin agua líquida, pasa a un recipiente de 10,0 L a 30 °C. Hg: 200,6 g/mol; O: 16,0 g/mol; presión de vapor del agua: 31,8 mmHg. Calcula la masa de O₂, su presión parcial y el volumen de la mezcla recogida; después, las presiones en los 10,0 L y el grado de saturación.",
    steps: [
      s(r`2\,\text{HgO} \to 2\,\text{Hg} + \text{O}_2 \quad ; \quad n_{\text{O}_2} = \dfrac{10{,}0}{2 \cdot 216{,}6} \approx 0{,}02308\,\text{mol}`, "Ajustamos y contamos moles.", "a) Mezcla recogida"),
      s(r`m_{\text{O}_2} = 0{,}02308 \cdot 32{,}0 \approx 0{,}739\,\text{g}`, "Pasamos a gramos."),
      f(0, s(r`P_{\text{O}_2} = 1{,}00 - \dfrac{31{,}8}{760} = 1{,}00 - 0{,}0418 \approx 0{,}958\,\text{atm}`, "Restamos el vapor de agua.")),
      f(3, s(r`V = \dfrac{nRT}{P_{\text{O}_2}} = \dfrac{0{,}02308 \cdot 0{,}082 \cdot 303}{0{,}958} \approx 0{,}599\,\text{L}`, "La mezcla ocupa lo que ocupa su oxígeno.")),
      s(r`P_{\text{O}_2}' = \dfrac{0{,}958 \cdot 0{,}599}{10{,}0} \approx 0{,}0574\,\text{atm} \quad ; \quad P_{\text{agua}}' = \dfrac{0{,}0418 \cdot 0{,}599}{10{,}0} \approx 0{,}0025\,\text{atm}`, "Sin líquido, los dos gases se expanden.", "b) En 10 L"),
      f(4, s(r`P_T = 0{,}0574 + 0{,}0025 = 0{,}0599\,\text{atm}`, "Sumamos.")),
      f(6, s(r`\varphi = \dfrac{0{,}0025}{0{,}0418} \cdot 100 \approx 6{,}0\,\%`, "Comparamos con la presión de vapor.")),
    ],
    answer: "0,739 g; 0,958 atm; 0,599 L; 0,0599 atm; 6 %",
  },
  {
    title: "Nitrógeno saturado que se comprime", level: "basico", lesson: 5, kind: "Compresión con vapor", datos: true,
    statement: "Un volumen de 20,0 L de nitrógeno saturado de agua, a 25 °C y 1,00 atm de presión total, se comprime hasta 5,0 L a la misma temperatura. Presión de vapor del agua: 23,8 mmHg. Calcula la presión final y la masa de agua que condensa.",
    steps: [
      s(r`P_{\text{N}_2,1} = 760 - 23{,}8 = 736{,}2\,\text{mmHg}`, "Separamos el nitrógeno seco.", "a) Presión final"),
      s(r`P_{\text{N}_2,2} = \dfrac{736{,}2 \cdot 20{,}0}{5{,}0} \approx 2945\,\text{mmHg}`, "El nitrógeno no condensa: ley de Boyle."),
      f(0, s(r`P_T = 2945 + 23{,}8 \approx 2969\,\text{mmHg} \approx 3{,}91\,\text{atm}`, "El vapor sigue en su tope.")),
      s(r`\Delta n = \dfrac{P_v (V_1 - V_2)}{RT} = \dfrac{0{,}0313 \cdot 15{,}0}{0{,}082 \cdot 298} \approx 0{,}0192\,\text{mol}`, "Cabe menos vapor: la diferencia condensa.", "b) Agua condensada"),
      f(3, s(r`m = 0{,}0192 \cdot 18{,}0 \approx 0{,}35\,\text{g}`, "Pasamos a gramos.")),
    ],
    answer: "3,91 atm; 0,35 g",
  },
  {
    title: "Oxígeno y dióxido de carbono sobre agua", level: "medio", kind: "Compresión con vapor", source: "Examen parcial", datos: true,
    statement: "En un recipiente de 3,0 L a 25 °C hay 1,60 g de O₂ y 10,2 g de CO₂. La mezcla se expande sobre agua hasta 5,0 L y después se comprime hasta 2,0 L, siempre a 25 °C. Presión de vapor del agua: 23,8 mmHg. Desprecia la disolución de los gases. Calcula las presiones parciales, la total y las fracciones molares iniciales; las presiones en 5,0 L, y en 2,0 L la composición en masa del gas.",
    steps: [
      s(r`n_{\text{O}_2} = \dfrac{1{,}60}{32{,}0} = 0{,}0500 \quad ; \quad n_{\text{CO}_2} = \dfrac{10{,}2}{44{,}0} = 0{,}232\,\text{mol}`, "Moles de cada gas.", "a) En 3,0 L"),
      s(r`P_{\text{O}_2} = \dfrac{0{,}0500 \cdot 0{,}082 \cdot 298}{3{,}0} \approx 0{,}407\,\text{atm} \quad ; \quad P_{\text{CO}_2} \approx 1{,}89\,\text{atm}`, "Cada uno en 3,0 L."),
      s(r`P_T \approx 2{,}30\,\text{atm} \quad ; \quad x_{\text{O}_2} = \dfrac{0{,}407}{2{,}30} \approx 0{,}177 \quad ; \quad x_{\text{CO}_2} \approx 0{,}823`, "Total y fracciones molares; el % en volumen es 17,7 y 82,3."),
      f(3, s(r`P_T' = (0{,}407 + 1{,}89) \cdot \dfrac{3{,}0}{5{,}0} + 0{,}0313 = 0{,}244 + 1{,}133 + 0{,}031 \approx 1{,}41\,\text{atm}`, "Los gases secos se expanden; el agua está en su tope.", "b) En 5,0 L sobre agua")),
      s(r`P_{\text{O}_2}'' = 0{,}611 \quad ; \quad P_{\text{CO}_2}'' = 2{,}83 \quad ; \quad P_{\text{agua}} = 0{,}0313\,\text{atm}`, "Al comprimir, el agua no pasa de su tope: condensa.", "c) En 2,0 L"),
      f(4, s(r`m_{\text{agua}} = \dfrac{0{,}0313 \cdot 2{,}0}{0{,}082 \cdot 298} \cdot 18{,}0 \approx 0{,}046\,\text{g} \quad ; \quad P_T'' \approx 3{,}47\,\text{atm}`, "Solo queda como gas el agua que cabe.")),
      s(r`\%m_{\text{O}_2} = \dfrac{1{,}60}{11{,}85} \cdot 100 \approx 13{,}5 \quad ; \quad \%m_{\text{CO}_2} \approx 86{,}1 \quad ; \quad \%m_{\text{agua}} \approx 0{,}4`, "Cada masa entre la masa total del gas."),
    ],
    answer: "2,30 atm; 1,41 atm; en masa 13,5 % O2, 86,1 % CO2 y 0,4 % agua", answerTex: r`P_T \approx 2{,}30\,\text{atm} \quad ; \quad P_T' \approx 1{,}41\,\text{atm} \quad ; \quad \%m_{\text{O}_2} \approx 13{,}5 \quad ; \quad \%m_{\text{CO}_2} \approx 86{,}1 \quad ; \quad \%m_{\text{agua}} \approx 0{,}4`,
  },
  {
    title: "Nitrógeno con etanol en un tanque", level: "reto", lesson: 5, kind: "Compresión con vapor", source: "Examen parcial", datos: true,
    statement: "Nitrógeno saturado al 60,0 % de etanol, C₂H₆O, a 40 °C y 760 mmHg se comprime en un tanque de 100,0 L a 10,0 atm y 30 °C, donde queda saturado. Presión de vapor del etanol: 78,80 mmHg a 30 °C y 135,3 mmHg a 40 °C. Calcula las presiones parciales antes y después, el volumen inicial, la masa máxima de etanol vapor en el tanque, la masa de etanol líquido y las fracciones molares finales.",
    steps: [
      s(r`P_{et,1} = 0{,}600 \cdot 135{,}3 = 81{,}2 \quad ; \quad P_{\text{N}_2,1} = 760 - 81{,}2 = 678{,}8\,\text{mmHg}`, "El grado de saturación da la presión del etanol.", "a) Presiones parciales"),
      s(r`P_{et,2} = 78{,}8 \quad ; \quad P_{\text{N}_2,2} = 7600 - 78{,}8 = 7521\,\text{mmHg}`, "En el tanque está saturado a 30 °C."),
      f(0, s(r`V_1 = \dfrac{P_{\text{N}_2,2}V_2 T_1}{P_{\text{N}_2,1}T_2} = \dfrac{7521 \cdot 100{,}0 \cdot 313}{678{,}8 \cdot 303} \approx 1145\,\text{L}`, "El nitrógeno enlaza los dos estados.", "b) Volumen inicial")),
      s(r`m_2 = \dfrac{P_{et,2}V_2}{RT_2}M = \dfrac{0{,}1037 \cdot 100{,}0}{0{,}082 \cdot 303} \cdot 46{,}0 = 0{,}417 \cdot 46{,}0 \approx 19{,}2\,\text{g}`, "Lo que cabe como vapor en el tanque.", "c) Etanol vapor máximo"),
      f(3, s(r`n_1 = \dfrac{0{,}1068 \cdot 1145}{0{,}082 \cdot 313} \approx 4{,}76\,\text{mol} > 0{,}417 \quad ; \quad m_{liq} = (4{,}76 - 0{,}417) \cdot 46{,}0 \approx 200\,\text{g}`, "Había más etanol del que cabe: el resto condensa.", "d) Etanol líquido")),
      s(r`x_{et} = \dfrac{78{,}8}{7600} \approx 0{,}0104 \quad ; \quad x_{\text{N}_2} \approx 0{,}9896`, "Parcial entre total.", "e) Fracciones molares"),
    ],
    answer: "V = 1145 L; 19,2 g de vapor; 200 g de líquido; x = 0,0104 y 0,9896",
  },
  ...delLibro(EJ_QUI, "qca4-ejercicios"),
];

const DIBUJOS: Record<string, ExerciseFigure> = {
  "Dos recipientes y una llave": Llave,
  "Tres gases y el agua no cabe": HeliAguaNitrogeno,
  "Sodio y agua": Sodio,
  "Vapor a medio saturar": Humedad,
  "Dióxido de azufre: recoger y expandir": ExpansionSO2,
  "Óxido de mercurio": Mercurio,
  "Nitrógeno saturado que se comprime": Saturado,
  "Oxígeno y dióxido de carbono sobre agua": OxigenoCO2,
  "Nitrógeno con etanol en un tanque": Etanol,
};
export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function GasesEjercicios() {
  return <ExerciseNotebook id="qca4-ejercicios" title="Gases y presión de vapor" level="Química; Tema 4" exercises={EXERCISES} figures={FIGURES} />;
}
