"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_QUI } from "../../uni-extra/ej-qui";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { DescomposicionFigure, diluirFigure, repartoFigure } from "./EstequiometriaFiguras";

/** Química; Tema 1: estequiometría y disoluciones. */

const r = String.raw;
/** Paso `n` (desde 1): la figura se anima desde el estado anterior. */
const s = (n: number, tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, fig: { from: n - 1 }, ...(part ? { part } : {}) });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Una lámina de hierro que se oxida", level: "basico", lesson: 5, kind: "Limitante y rendimiento", source: "Examen final", datos: true,
    statement: "Una lámina de 150 g de hierro se oxida con 100 g de oxígeno y se obtienen 80 g de óxido de hierro(III). Indica el reactivo limitante, la masa del reactivo en exceso que sobra y el rendimiento. Masas atómicas: Fe 56; O 16.",
    steps: [
      s(1, r`4\,\mathrm{Fe} + 3\,\mathrm{O_2} \rightarrow 2\,\mathrm{Fe_2O_3}`, "Formulamos y ajustamos.", "a) Limitante y exceso"),
      s(2, r`n_{\mathrm{Fe}} = \dfrac{150}{56} = 2{,}679\ \mathrm{mol}; \quad n_{\mathrm{O_2}} = \dfrac{100}{32} = 3{,}125\ \mathrm{mol}`, "Pasamos los dos reactivos a moles."),
      s(3, r`\dfrac{2{,}679}{4} = 0{,}670 < \dfrac{3{,}125}{3} = 1{,}042`, "Dividimos entre el coeficiente: el menor es el del hierro, que es el limitante."),
      s(4, r`m_{sobra} = \left(3{,}125 - 2{,}679 \cdot \dfrac{3}{4}\right) \cdot 32 = 35{,}7\ \mathrm{g}`, "Restamos al oxígeno que había el que gasta el hierro."),
      s(5, r`m_{teo} = 2{,}679 \cdot \dfrac{2}{4} \cdot 160 = 214{,}3\ \mathrm{g}`, "El óxido teórico sale del limitante.", "b) Rendimiento"),
      s(6, r`\dfrac{80}{214{,}3} \cdot 100 = 37{,}3\ \%`, "Comparamos lo obtenido con lo teórico."),
    ],
    answer: "Limitante Fe; sobran 35,7 g de O₂; rendimiento 37,3 %",
    answerTex: r`\mathrm{Fe}; \quad 35{,}7\ \mathrm{g\ de\ O_2}; \quad 37{,}3\ \%`,
  },
  {
    title: "Un precipitado de carbonato de calcio", level: "basico", lesson: 1, kind: "Limitante y rendimiento", datos: true,
    statement: "Se mezclan disoluciones con 0,95 g de cloruro de calcio y 1,05 g de carbonato de sodio. Precipita carbonato de calcio y queda cloruro de sodio disuelto. Tras filtrar y secar se pesan 0,78 g de precipitado. Escribe la ecuación, halla el limitante y el rendimiento. Masas molares (g/mol): cloruro de calcio 110,9; carbonato de sodio 106; carbonato de calcio 100,1.",
    steps: [
      s(1, r`\mathrm{CaCl_2} + \mathrm{Na_2CO_3} \rightarrow \mathrm{CaCO_3} + 2\,\mathrm{NaCl}`, "Formulamos cada sal cruzando las cargas de sus iones y ajustamos.", "a) Ecuación"),
      s(2, r`n_{\mathrm{CaCl_2}} = \dfrac{0{,}95}{110{,}9} = 0{,}00857; \quad n_{\mathrm{Na_2CO_3}} = \dfrac{1{,}05}{106} = 0{,}00991`, "Pasamos a moles.", "b) Limitante"),
      s(3, r`\dfrac{0{,}00857}{1} < \dfrac{0{,}00991}{1}`, "Reaccionan uno a uno: se acaba antes el cloruro de calcio."),
      s(4, r`m_{teo} = 0{,}00857 \cdot 100{,}1 = 0{,}857\ \mathrm{g}`, "Calculamos el precipitado máximo.", "c) Rendimiento"),
      s(5, r`\dfrac{0{,}78}{0{,}857} \cdot 100 = 91{,}0\ \%`, "Dividimos lo pesado entre lo teórico."),
    ],
    answer: "Limitante CaCl₂; rendimiento 91,0 %",
    answerTex: r`\mathrm{CaCl_2}; \quad 91{,}0\ \%`,
  },
  {
    title: "Antimonio y cloro", level: "basico", lesson: 5, kind: "Limitante y rendimiento", source: "Examen parcial", datos: true,
    statement: "Se hacen reaccionar 3,00 g de antimonio (moléculas Sb₄) con 2,00 g de cloro gaseoso y se obtienen 3,65 g de tricloruro de antimonio. Ajusta la reacción, halla el limitante, la masa del reactivo en exceso que queda sin reaccionar y el rendimiento. Masas atómicas: Sb 121,8; Cl 35,5.",
    steps: [
      s(1, r`\mathrm{Sb_4} + 6\,\mathrm{Cl_2} \rightarrow 4\,\mathrm{SbCl_3}`, "Ajustamos: 4 átomos de Sb y 12 de Cl a cada lado.", "a) Ecuación"),
      s(2, r`n_{\mathrm{Sb_4}} = \dfrac{3{,}00}{487{,}2} = 0{,}006158; \quad n_{\mathrm{Cl_2}} = \dfrac{2{,}00}{71} = 0{,}02817`, "Pasamos a moles, con moléculas de 4 antimonios y de 2 cloros.", "b) Limitante"),
      s(3, r`\dfrac{0{,}02817}{6} = 0{,}004695 < \dfrac{0{,}006158}{1}`, "El cociente menor es el del cloro: es el limitante."),
      s(4, r`m_{sobra} = (0{,}006158 - 0{,}004695) \cdot 487{,}2 = 0{,}713\ \mathrm{g}`, "Solo reacciona un mol de Sb₄ por cada 6 de cloro.", "c) Exceso"),
      s(5, r`m_{teo} = 0{,}02817 \cdot \dfrac{4}{6} \cdot 228{,}3 = 4{,}29\ \mathrm{g}`, "Calculamos el producto máximo desde el cloro.", "d) Rendimiento"),
      s(6, r`\dfrac{3{,}65}{4{,}29} \cdot 100 = 85{,}1\ \%`, "Comparamos con lo obtenido."),
    ],
    answer: "Limitante Cl₂; sobran 0,713 g de Sb₄; rendimiento 85,1 %",
    answerTex: r`\mathrm{Cl_2}; \quad 0{,}713\ \mathrm{g\ de\ Sb_4}; \quad 85{,}1\ \%`,
  },
  {
    title: "Cobre impuro y ácido sulfúrico concentrado", level: "medio", lesson: 4, kind: "Limitante y rendimiento", source: "Examen final", datos: true,
    statement: "Se añaden 20,0 cm³ de ácido sulfúrico del 98 % en masa (densidad 1,836 g/mL) a 26,5 g de cobre que lleva un 5,0 % de impurezas inertes. Se forman sulfato de cobre(II), dióxido de azufre y agua. Formula y ajusta la reacción y halla los gramos de sulfato de cobre(II) que se obtienen. Masas molares (g/mol): Cu 63,5; sulfato de cobre(II) 159,5; ácido sulfúrico 98.",
    steps: [
      s(1, r`\mathrm{Cu} + 2\,\mathrm{H_2SO_4} \rightarrow \mathrm{CuSO_4} + \mathrm{SO_2} + 2\,\mathrm{H_2O}`, "Formulamos y ajustamos: un ácido va a la sal y el otro se convierte en SO₂.", "a) Ecuación"),
      s(2, r`n_{\mathrm{Cu}} = \dfrac{26{,}5 \cdot 0{,}95}{63{,}5} = 0{,}3965\ \mathrm{mol}`, "Quitamos las impurezas y pasamos a moles.", "b) Sulfato de cobre"),
      s(3, r`n_{ac} = \dfrac{20{,}0 \cdot 1{,}836 \cdot 0{,}98}{98} = 0{,}3672\ \mathrm{mol}`, "Con la densidad y el porcentaje sacamos los moles de ácido."),
      s(4, r`\dfrac{0{,}3672}{2} = 0{,}1836 < \dfrac{0{,}3965}{1}`, "El limitante es el ácido."),
      s(5, r`m = 0{,}1836 \cdot 159{,}5 = 29{,}3\ \mathrm{g}`, "Sale 1 mol de sulfato por cada 2 de ácido."),
    ],
    answer: "29,3 g de CuSO₄",
    answerTex: r`29{,}3\ \mathrm{g\ de\ CuSO_4}`,
  },
  {
    title: "Azufre a partir de sulfuro de hidrógeno", level: "medio", lesson: 5, kind: "Limitante y rendimiento", source: "Examen final", datos: true,
    statement: "En el proceso Claus el sulfuro de hidrógeno reacciona con oxígeno y da azufre S₈ (sólido) y vapor de agua. Se parte de 30,0 g de H₂S y 50,0 g de O₂, con un rendimiento del 98 %. Halla la masa de S₈ obtenida y la masa del reactivo en exceso que sobra. Masas atómicas: H 1; O 16; S 32.",
    steps: [
      s(1, r`8\,\mathrm{H_2S} + 4\,\mathrm{O_2} \rightarrow \mathrm{S_8} + 8\,\mathrm{H_2O}`, "Ajustamos empezando por los 8 azufres.", "a) Masa de azufre"),
      s(2, r`n_{\mathrm{H_2S}} = \dfrac{30{,}0}{34} = 0{,}8824; \quad n_{\mathrm{O_2}} = \dfrac{50{,}0}{32} = 1{,}5625`, "Pasamos a moles."),
      s(3, r`\dfrac{0{,}8824}{8} = 0{,}110 < \dfrac{1{,}5625}{4} = 0{,}391`, "El limitante es el H₂S."),
      s(4, r`m_{\mathrm{S_8}} = \dfrac{0{,}8824}{8} \cdot 256 \cdot 0{,}98 = 27{,}7\ \mathrm{g}`, "Calculamos la masa teórica y aplicamos el 98 %."),
      s(5, r`m_{sobra} = 50{,}0 - 0{,}8824 \cdot \dfrac{4}{8} \cdot 32 = 35{,}9\ \mathrm{g}`, "Suponemos, como es habitual, que se gasta todo el limitante y que el 98 % afecta al producto recogido.", "b) Exceso"),
    ],
    answer: "27,7 g de S₈; sobran 35,9 g de O₂",
    answerTex: r`27{,}7\ \mathrm{g\ de\ S_8}; \quad 35{,}9\ \mathrm{g\ de\ O_2}`,
  },
  {
    title: "Sulfuro de aluminio con un gas en condiciones normales", level: "medio", lesson: 5, kind: "Limitante y rendimiento", source: "Examen final", datos: true,
    statement: "6 g de nitrato de aluminio en disolución reaccionan con 2 L de sulfuro de hidrógeno medidos en condiciones normales y dan sulfuro de aluminio y ácido nítrico. Ajusta la reacción, halla el limitante y los gramos que sobran del otro reactivo, los gramos de sulfuro de aluminio y el rendimiento si se forman 2 g. Masas molares (g/mol): nitrato de aluminio 213,0; H₂S 34,1; sulfuro de aluminio 150,2. Un mol de gas en condiciones normales ocupa 22,4 L.",
    steps: [
      s(1, r`2\,\mathrm{Al(NO_3)_3} + 3\,\mathrm{H_2S} \rightarrow \mathrm{Al_2S_3} + 6\,\mathrm{HNO_3}`, "Formulamos y ajustamos.", "a) Ecuación"),
      s(2, r`n_{sal} = \dfrac{6}{213{,}0} = 0{,}02817; \quad n_{\mathrm{H_2S}} = \dfrac{2}{22{,}4} = 0{,}08929`, "La sal, con su masa molar; el gas, con el volumen molar.", "b) Limitante y sobrante"),
      s(3, r`\dfrac{0{,}02817}{2} = 0{,}0141 < \dfrac{0{,}08929}{3} = 0{,}0298`, "El limitante es el nitrato de aluminio."),
      s(4, r`m_{sobra} = \left(0{,}08929 - 0{,}02817 \cdot \dfrac{3}{2}\right) \cdot 34{,}1 = 1{,}60\ \mathrm{g}`, "Restamos el H₂S gastado."),
      s(5, r`m_{teo} = \dfrac{0{,}02817}{2} \cdot 150{,}2 = 2{,}116\ \mathrm{g}`, "Sale 1 mol de sulfuro por cada 2 de sal.", "c) Sulfuro de aluminio"),
      s(6, r`\dfrac{2}{2{,}116} \cdot 100 = 94{,}5\ \%`, "Guardamos decimales; redondeando antes a 2,12 g saldría 94,3 %.", "d) Rendimiento"),
    ],
    answer: "Limitante Al(NO₃)₃; sobran 1,60 g de H₂S; 2,12 g de Al₂S₃; rendimiento 94,5 %",
    answerTex: r`1{,}60\ \mathrm{g\ de\ H_2S}; \quad 2{,}12\ \mathrm{g\ de\ Al_2S_3}; \quad 94{,}5\ \%`,
  },
  {
    title: "Hierro en un alto horno", level: "reto", lesson: 5, kind: "Limitante y rendimiento", source: "Examen final", datos: true,
    statement: "En un alto horno, el óxido de hierro(III) reacciona con monóxido de carbono y da hierro y dióxido de carbono. Se usan 1,55 t de óxido y 2,00·10⁵ L de CO a 1 atm y 700 K. Halla el limitante y la masa de hierro si el rendimiento es del 85 %. Datos: masa atómica del Fe 55,9; masa molar del óxido 159,89 g/mol; R = 0,082 atm·L/(mol·K).",
    steps: [
      s(1, r`\mathrm{Fe_2O_3} + 3\,\mathrm{CO} \rightarrow 2\,\mathrm{Fe} + 3\,\mathrm{CO_2}`, "Formulamos y ajustamos.", "a) Limitante"),
      s(2, r`n_{ox} = \dfrac{1{,}55 \cdot 10^6}{159{,}89} = 9694\ \mathrm{mol}`, "Pasamos las toneladas a gramos y luego a moles."),
      s(3, r`n_{\mathrm{CO}} = \dfrac{p V}{R T} = \dfrac{1 \cdot 2{,}00 \cdot 10^5}{0{,}082 \cdot 700} = 3484\ \mathrm{mol}`, "Para el gas usamos la ecuación de los gases ideales."),
      s(4, r`\dfrac{3484}{3} = 1161 < \dfrac{9694}{1}`, "El limitante es el CO."),
      s(5, r`n_{\mathrm{Fe}} = 3484 \cdot \dfrac{2}{3} = 2323\ \mathrm{mol}`, "Salen 2 Fe por cada 3 CO.", "b) Masa de hierro"),
      s(6, r`m = 2323 \cdot 55{,}9 \cdot 0{,}85 = 1{,}104 \cdot 10^5\ \mathrm{g} = 110{,}4\ \mathrm{kg}`, "Aplicamos el rendimiento."),
    ],
    answer: "Limitante CO; 110,4 kg de Fe",
    answerTex: r`\mathrm{CO}; \quad 110{,}4\ \mathrm{kg\ de\ Fe}`,
  },
  {
    title: "Fórmula de un ácido graso por combustión", level: "medio", lesson: 3, kind: "Fórmulas y composición", source: "Examen parcial",
    statement: "La combustión de 0,750 g de ácido esteárico, que solo tiene C, H y O, da 0,856 g de agua y 2,092 g de dióxido de carbono. Su masa molar es de unos 284 g/mol. Halla la composición en masa y la fórmula molecular, y ajusta la combustión. Masas atómicas: H 1; C 12; O 16.",
    steps: [
      { tex: r`m_C = 2{,}092 \cdot \dfrac{12}{44} = 0{,}5705\ \mathrm{g}; \quad m_H = 0{,}856 \cdot \dfrac{2}{18} = 0{,}0951\ \mathrm{g}`, say: "Todo el carbono está en el CO₂ y todo el hidrógeno en el agua.", part: "a) Composición y fórmula" },
      { tex: r`m_O = 0{,}750 - 0{,}5705 - 0{,}0951 = 0{,}0844\ \mathrm{g}`, say: "El oxígeno sale por diferencia." },
      { tex: r`\%C = 76{,}1\ \%; \quad \%H = 12{,}7\ \%; \quad \%O = 11{,}2\ \%`, say: "Dividimos cada masa entre los 0,750 g." },
      { tex: r`n_C = 0{,}04755; \quad n_H = 0{,}0951; \quad n_O = 0{,}00527`, say: "Pasamos cada masa a moles." },
      { tex: r`C : H : O = 9 : 18 : 1`, say: "Dividimos entre el menor: la empírica es C₉H₁₈O." },
      { tex: r`k = \dfrac{284}{142} = 2; \quad \mathrm{C_{18}H_{36}O_2}`, say: "La molécula es la empírica repetida dos veces." },
      { tex: r`\mathrm{C_{18}H_{36}O_2} + 26\,\mathrm{O_2} \rightarrow 18\,\mathrm{CO_2} + 18\,\mathrm{H_2O}`, say: "Ajustamos C, después H y al final O, contando los 2 oxígenos del ácido.", part: "b) Combustión" },
    ],
    answer: "C 76,1 %; H 12,7 %; O 11,2 %; C₁₈H₃₆O₂ (con 26 O₂)",
    answerTex: r`\mathrm{C_{18}H_{36}O_2}; \quad 26\,\mathrm{O_2}`,
  },
  {
    title: "Un compuesto de bario que se forma al precipitar", level: "medio", lesson: 3, kind: "Fórmulas y composición", source: "Examen parcial", datos: true,
    statement: "a) Un compuesto A, formado por Ba, N y O, tiene un 52,49 % de Ba y un 10,73 % de N: halla su fórmula. b) Al mezclar 2,90 g de nitrato de plata y 1,56 g de cloruro de bario en disolución se obtienen 1,82 g de cloruro de plata y el compuesto A. Halla el limitante, la masa que sobra del otro reactivo, el rendimiento, la masa máxima de A y la que se obtiene si A tiene ese mismo rendimiento. Masas atómicas: Ba 137; Ag 108; Cl 35,5; N 14; O 16.",
    steps: [
      s(1, r`\%O = 100 - 52{,}49 - 10{,}73 = 36{,}78`, "El oxígeno es lo que falta hasta 100.", "a) Fórmula"),
      s(2, r`\dfrac{52{,}49}{137} = 0{,}383; \quad \dfrac{10{,}73}{14} = 0{,}766; \quad \dfrac{36{,}78}{16} = 2{,}299`, "En 100 g, pasamos cada elemento a moles."),
      s(3, r`Ba : N : O = 1 : 2 : 6`, "Dividimos entre 0,383: es BaN₂O₆, el nitrato de bario."),
      s(4, r`\mathrm{BaCl_2} + 2\,\mathrm{AgNO_3} \rightarrow 2\,\mathrm{AgCl} + \mathrm{Ba(NO_3)_2}`, "Escribimos la precipitación ajustada.", "b) Precipitación"),
      s(5, r`n_{\mathrm{BaCl_2}} = \dfrac{1{,}56}{208} = 0{,}00750; \quad n_{\mathrm{AgNO_3}} = \dfrac{2{,}90}{170} = 0{,}01706`, "Pasamos a moles."),
      s(6, r`\dfrac{0{,}00750}{1} < \dfrac{0{,}01706}{2} = 0{,}00853`, "El limitante es el cloruro de bario."),
      s(7, r`m_{sobra} = (0{,}01706 - 2 \cdot 0{,}00750) \cdot 170 = 0{,}35\ \mathrm{g}`, "Restamos el nitrato de plata gastado."),
      s(8, r`\dfrac{1{,}82}{2 \cdot 0{,}00750 \cdot 143{,}5} \cdot 100 = \dfrac{1{,}82}{2{,}1525} \cdot 100 = 84{,}6\ \%`, "Comparamos el cloruro de plata obtenido con el teórico."),
      s(9, r`m_A = 0{,}00750 \cdot 261 = 1{,}96\ \mathrm{g}; \quad 1{,}96 \cdot 0{,}846 = 1{,}66\ \mathrm{g}`, "Damos la masa máxima de A y la que corresponde a ese rendimiento."),
    ],
    answer: "Ba(NO₃)₂; limitante BaCl₂; sobran 0,35 g de AgNO₃; 84,6 %; A: 1,96 g teóricos (1,66 g con ese rendimiento)",
    answerTex: r`\mathrm{Ba(NO_3)_2}; \quad 0{,}35\ \mathrm{g}; \quad 84{,}6\ \%; \quad 1{,}96\ \mathrm{g}`,
  },
  {
    title: "Un compuesto de cromo que se descompone al calentar", level: "reto", lesson: 2, kind: "Fórmulas y composición", source: "Examen final", datos: true,
    statement: "Un compuesto solo tiene N, H, O y Cr. Al calentar 1,664 g se obtienen 160 mL de N₂ recogidos sobre mercurio a 20 °C y 756,245 mmHg de presión total, 0,475 g de agua y 1,004 g de un óxido de cromo con un 68,41 % de Cr. Halla las masas de N, H, Cr y O de la muestra y la fórmula empírica. Datos: N 14; H 1; O 16; Cr 52; R = 0,082 atm·L/(mol·K); presión de vapor del mercurio a 20 °C, 0,0012 mmHg.",
    steps: [
      s(1, r`p = \dfrac{756{,}245 - 0{,}0012}{760} = 0{,}9951\ \mathrm{atm}`, "Quitamos el vapor de mercurio para quedarnos con la presión del N₂.", "a) N, H y Cr"),
      s(2, r`n_{\mathrm{N_2}} = \dfrac{p V}{R T} = \dfrac{0{,}9951 \cdot 0{,}160}{0{,}082 \cdot 293} = 0{,}006627; \quad m_N = 0{,}006627 \cdot 28 = 0{,}1856\ \mathrm{g}`, "Con los gases ideales sacamos los moles de N₂ y su masa."),
      s(3, r`m_H = 0{,}475 \cdot \dfrac{2}{18} = 0{,}0528\ \mathrm{g}`, "Todo el hidrógeno está en el agua."),
      s(4, r`m_{Cr} = 1{,}004 \cdot 0{,}6841 = 0{,}687\ \mathrm{g}`, "Todo el cromo está en el óxido."),
      s(5, r`m_O = 1{,}664 - 0{,}1856 - 0{,}0528 - 0{,}687 = 0{,}739\ \mathrm{g}`, "El oxígeno sale por diferencia.", "b) Oxígeno"),
      s(6, r`n_N = 0{,}01325; \quad n_H = 0{,}0528; \quad n_{Cr} = 0{,}01321; \quad n_O = 0{,}0462`, "Pasamos a moles de átomos.", "c) Fórmula empírica"),
      s(7, r`Cr : N : H : O = 1 : 1 : 4 : 3{,}5 = 2 : 2 : 8 : 7`, "Dividimos entre el menor y multiplicamos por 2 para quitar el medio."),
    ],
    answer: "N 0,186 g; H 0,053 g; Cr 0,687 g; O 0,739 g; Cr₂N₂H₈O₇",
    answerTex: r`\mathrm{Cr_2N_2H_8O_7}`,
  },
  {
    title: "Diluir ácido nítrico comercial", level: "basico", lesson: 6, kind: "Disoluciones", source: "Examen parcial", datos: true,
    statement: "Un ácido nítrico comercial es del 65 % en masa y tiene una densidad de 1,39 g/mL. Halla su molaridad y el volumen que hay que tomar para preparar 250 mL de HNO₃ 0,5 M. Masas atómicas: H 1; N 14; O 16.",
    steps: [
      s(1, r`c_1 = \dfrac{1000 \cdot 1{,}39 \cdot 0{,}65}{63} = 14{,}34\ \mathrm{M}`, "En 1 L hay 1390 g de disolución y el 65 % es ácido.", "a) Molaridad"),
      s(2, r`V_1 = \dfrac{c_2 V_2}{c_1} = \dfrac{0{,}5 \cdot 250}{14{,}34} = 8{,}72\ \mathrm{mL}`, "Los moles de ácido no cambian al diluir.", "b) Volumen"),
    ],
    answer: "14,34 M; 8,72 mL",
    answerTex: r`14{,}34\ \mathrm{M}; \quad 8{,}72\ \mathrm{mL}`,
  },
  {
    title: "Preparar ácido sulfúrico 2 M", level: "basico", lesson: 6, kind: "Disoluciones", datos: true,
    statement: "Hay que preparar 250 mL de H₂SO₄ 2 M a partir de ácido concentrado del 95 % en masa y densidad 1,83 g/mL (masa molar 98,08 g/mol). Halla el volumen de ácido concentrado y describe cómo se prepara.",
    steps: [
      s(1, r`n = c V = 2 \cdot 0{,}250 = 0{,}500\ \mathrm{mol}`, "Calculamos los moles que tendrá la disolución.", "a) Volumen"),
      s(2, r`m = 0{,}500 \cdot 98{,}08 = 49{,}04\ \mathrm{g}`, "Los pasamos a gramos de ácido puro."),
      s(3, r`m_{dis} = \dfrac{49{,}04}{0{,}95} = 51{,}62\ \mathrm{g}`, "Buscamos la masa de ácido concentrado que los contiene."),
      s(4, r`V_1 = \dfrac{51{,}62}{1{,}83} = 28{,}2\ \mathrm{mL}`, "Con la densidad pasamos a volumen."),
      s(5, r`V_1 = 28{,}2\ \mathrm{mL} \rightarrow V_2 = 250\ \mathrm{mL}`, "Ponemos agua en el matraz aforado, echamos el ácido poco a poco sobre ella, dejamos enfriar, enrasamos hasta el aforo y agitamos.", "b) Preparación"),
    ],
    answer: "28,2 mL de ácido concentrado, sobre agua, y enrasar a 250 mL",
    answerTex: r`28{,}2\ \mathrm{mL}`,
  },
  ...delLibro(EJ_QUI, "qca1-ejercicios"),
];

const reparto = repartoFigure;
const DIBUJOS: Record<string, ExerciseFigure> = {
  "Una lámina de hierro que se oxida": reparto({ label: "Hierro y oxígeno: datos, moles y reactivo limitante", eq: "4 Fe + 3 O2 → 2 Fe2O3", reactivos: [["Fe", "150 g", "2,679 mol", 4, 2.679], ["O2", "100 g", "3,125 mol", 3, 3.125]], en: { eq: 1, moles: 2, limite: 3, fin: 6 }, fin: "sobran 35,7 g de O2; rendimiento 37,3 %" }),
  "Un precipitado de carbonato de calcio": reparto({ label: "Cloruro de calcio y carbonato de sodio: datos, moles y limitante", eq: "CaCl2 + Na2CO3 → CaCO3 + 2 NaCl", reactivos: [["CaCl2", "0,95 g", "0,00857 mol", 1, 0.00857], ["Na2CO3", "1,05 g", "0,00991 mol", 1, 0.00991]], en: { eq: 1, moles: 2, limite: 3, fin: 5 }, fin: "0,78 g de 0,857 g: 91,0 %" }),
  "Antimonio y cloro": reparto({ label: "Antimonio y cloro: datos, moles y limitante", eq: "Sb4 + 6 Cl2 → 4 SbCl3", reactivos: [["Sb4", "3,00 g", "0,006158 mol", 1, 0.006158], ["Cl2", "2,00 g", "0,02817 mol", 6, 0.02817]], en: { eq: 1, moles: 2, limite: 3, fin: 6 }, fin: "sobran 0,713 g de Sb4; rendimiento 85,1 %" }),
  "Cobre impuro y ácido sulfúrico concentrado": reparto({ label: "Cobre y ácido sulfúrico: datos, moles y limitante", eq: "Cu + 2 H2SO4 → CuSO4 + SO2 + 2 H2O", reactivos: [["Cu", "26,5 g; 95 % puro", "0,3965 mol", 1, 0.3965], ["H2SO4", "20,0 mL; 98 %", "0,3672 mol", 2, 0.3672]], en: { eq: 1, moles: 3, limite: 4, fin: 5 }, fin: "29,3 g de CuSO4" }),
  "Azufre a partir de sulfuro de hidrógeno": reparto({ label: "Sulfuro de hidrógeno y oxígeno: datos, moles y limitante", eq: "8 H2S + 4 O2 → S8 + 8 H2O", reactivos: [["H2S", "30,0 g", "0,8824 mol", 8, 0.8824], ["O2", "50,0 g", "1,5625 mol", 4, 1.5625]], en: { eq: 1, moles: 2, limite: 3, fin: 5 }, fin: "27,7 g de S8; sobran 35,9 g de O2" }),
  "Sulfuro de aluminio con un gas en condiciones normales": reparto({ label: "Nitrato de aluminio y sulfuro de hidrógeno: datos, moles y limitante", eq: "2 Al(NO3)3 + 3 H2S → Al2S3 + 6 HNO3", reactivos: [["Al(NO3)3", "6 g", "0,02817 mol", 2, 0.02817], ["H2S", "2 L en c. n.", "0,08929 mol", 3, 0.08929]], en: { eq: 1, moles: 2, limite: 3, fin: 6 }, fin: "2,12 g teóricos; rendimiento 94,5 %" }),
  "Hierro en un alto horno": reparto({ label: "Óxido de hierro y monóxido de carbono: datos, moles y limitante", eq: "Fe2O3 + 3 CO → 2 Fe + 3 CO2", reactivos: [["Fe2O3", "1,55 t", "9694 mol", 1, 9694], ["CO", "200 000 L; 700 K", "3484 mol", 3, 3484]], en: { eq: 1, moles: 3, limite: 4, fin: 6 }, fin: "110,4 kg de Fe" }),
  "Un compuesto de bario que se forma al precipitar": reparto({ label: "Cloruro de bario y nitrato de plata: datos, moles y limitante", eq: "BaCl2 + 2 AgNO3 → 2 AgCl + Ba(NO3)2", reactivos: [["BaCl2", "1,56 g", "0,00750 mol", 1, 0.0075], ["AgNO3", "2,90 g", "0,01706 mol", 2, 0.01706]], en: { eq: 4, moles: 5, limite: 6, fin: 8 }, fin: "1,82 g de AgCl de 2,15 g: 84,6 %" }),
  "Un compuesto de cromo que se descompone al calentar": DescomposicionFigure,
  "Diluir ácido nítrico comercial": diluirFigure({ bote: ["HNO3 65 %", "d = 1,39"], meta: ["250 mL", "0,5 M"], c: "14,34 M", v: "8,72 mL", en: { c: 1, v: 2 } }),
  "Preparar ácido sulfúrico 2 M": diluirFigure({ bote: ["H2SO4 95 %", "d = 1,83"], meta: ["250 mL", "2 M"], c: "95 % en masa", v: "28,2 mL", en: { c: 0, v: 4 } }),
};

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function EstequiometriaEjercicios() {
  return <ExerciseNotebook id="qca1-ejercicios" title="Estequiometría y disoluciones" level="Química; Tema 1" exercises={EXERCISES} figures={FIGURES} />;
}
