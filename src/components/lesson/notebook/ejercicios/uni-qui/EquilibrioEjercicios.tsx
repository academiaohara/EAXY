"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_QUI } from "../../uni-extra/ej-qui";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { figura } from "./EquilibrioFiguras";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
/** El paso que cambia la figura: se anima desde el estado anterior. */
const f = (from: number, step: ExerciseStep): ExerciseStep => ({ ...step, fig: { from } });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Yoduro de hidrógeno con tabla", level: "basico", lesson: 3, kind: "Tabla de equilibrio",
    statement: "En un recipiente de 2,0 L se introducen 1,00 mol de H₂ y 1,00 mol de I₂. Se forma HI: $H_2(g) + I_2(g) \\rightleftharpoons 2\\,HI(g)$, con $K_c = 50$. Calcula las concentraciones en el equilibrio.",
    datos: true,
    steps: [
      f(0, s(r`n_{eq}(\text{H}_2) = n_{eq}(\text{I}_2) = 1 - x; \quad n_{eq}(\text{HI}) = 2x`, "Montamos la tabla: cada reactivo pierde x y aparecen 2x de HI.")),
      s(r`K_c = \dfrac{\left(2x/V\right)^2}{\left((1-x)/V\right)^2} = \dfrac{(2x)^2}{(1-x)^2} = 50`, "El volumen se cancela porque Δn = 0."),
      s(r`\dfrac{2x}{1-x} = \sqrt{50} \approx 7{,}07`, "Es un cuadrado perfecto: sacamos la raíz."),
      s(r`x = \dfrac{7{,}07}{2 + 7{,}07} \approx 0{,}780\,\text{mol}`, "Despejamos x."),
      f(4, s(r`[\text{H}_2] = [\text{I}_2] = \dfrac{1 - 0{,}780}{2} = 0{,}110\,\text{M}; \quad [\text{HI}] = \dfrac{2 \cdot 0{,}780}{2} = 0{,}780\,\text{M}`, "Dividimos los moles finales entre 2 L.")),
    ],
    answer: "[H₂] = [I₂] = 0,110 M; [HI] = 0,780 M",
    answerTex: r`[\text{H}_2] = [\text{I}_2] \approx 0{,}110\,\text{M}; \; [\text{HI}] \approx 0{,}780\,\text{M}`,
  },
  {
    title: "Presiones con una presión conocida", level: "medio", lesson: 3, kind: "Tabla de equilibrio", source: "Examen final",
    statement: "En un recipiente vacío de 2,0 L se introducen 0,20 mol de CO₂, 0,10 mol de H₂ y 0,16 mol de H₂O. A 500 K se establece $CO_2(g) + H_2(g) \\rightleftharpoons CO(g) + H_2O(g)$ y la presión parcial del agua en el equilibrio es 3,51 atm. a) Halla las presiones parciales de CO₂, H₂ y CO. b) Calcula Kp y Kc. c) ¿Qué ocurre si se añade CO, si se aumenta el volumen y si se pone un catalizador?",
    datos: true,
    steps: [
      f(0, s(r`n(\text{H}_2\text{O}) = \dfrac{PV}{RT} = \dfrac{3{,}51 \cdot 2}{0{,}082 \cdot 500} \approx 0{,}1712\,\text{mol}`, "Con su presión sacamos los moles de agua en el equilibrio.", "a) Presiones")),
      f(1, s(r`x = 0{,}1712 - 0{,}16 = 0{,}0112\,\text{mol}`, "Lo que ha aumentado el agua es lo que ha avanzado la reacción.")),
      f(2, s(r`n(\text{CO}_2) = 0{,}20 - x = 0{,}1888; \quad n(\text{H}_2) = 0{,}10 - x = 0{,}0888; \quad n(\text{CO}) = x = 0{,}0112`, "Completamos la última fila, en moles.")),
      f(3, s(r`P_i = \dfrac{n_i RT}{V} = 20{,}5\, n_i; \quad P(\text{CO}_2) = 3{,}87; \quad P(\text{H}_2) = 1{,}82; \quad P(\text{CO}) = 0{,}230\,\text{atm}`, "Cada gas ocupa los 2 L.")),
      s(r`K_p = \dfrac{P_{CO} \, P_{H_2O}}{P_{CO_2} \, P_{H_2}} = \dfrac{0{,}230 \cdot 3{,}51}{3{,}87 \cdot 1{,}82} \approx 0{,}115`, "Metemos las presiones de equilibrio.", "b) Constantes"),
      s(r`\Delta n = 2 - 2 = 0 \Rightarrow K_c = K_p \approx 0{,}115`, "Hay los mismos moles de gas a los dos lados."),
      s(r`\text{CO}: Q > K \Rightarrow \leftarrow; \quad V: \Delta n = 0; \quad \text{catalizador}: Q = K`, "Añadir CO lo desplaza a la izquierda; volumen y catalizador no lo desplazan.", "c) Cambios"),
    ],
    answer: "P = 3,87; 1,82 y 0,230 atm; Kp = Kc = 0,115; solo el CO desplaza, a la izquierda",
    answerTex: r`P = 3{,}87; \, 1{,}82; \, 0{,}230\,\text{atm}; \; K_p = K_c \approx 0{,}115; \; \text{CO}: \leftarrow`,
  },
  {
    title: "Dímero del dióxido de nitrógeno", level: "medio", lesson: 3, kind: "Tabla de equilibrio", source: "Examen final",
    statement: "Para $N_2O_4(g) \\rightleftharpoons 2\\,NO_2(g)$, Kp = 0,32 a 35 °C. a) Calcula Kc. b) Se introducen 0,20 mol de NO₂ en un recipiente vacío de 10 L: halla las concentraciones en el equilibrio. c) ¿Hacia dónde se desplaza al reducir el volumen a la mitad?",
    datos: true,
    steps: [
      s(r`K_c = \dfrac{K_p}{(RT)^{\Delta n}} = \dfrac{0{,}32}{0{,}082 \cdot 308} \approx 0{,}01267`, "Δn = 2 − 1 = 1.", "a) Kc"),
      f(1, s(r`[\text{NO}_2]_0 = \dfrac{0{,}20}{10} = 0{,}020\,\text{M}; \quad [\text{NO}_2] = 0{,}020 - 2y; \quad [\text{N}_2\text{O}_4] = y`, "Solo hay NO₂, así que la reacción va hacia N₂O₄.", "b) Equilibrio")),
      s(r`K_c = \dfrac{(0{,}020 - 2y)^2}{y} = 0{,}01267`, "Kc es la de la reacción tal como está escrita: NO₂ arriba."),
      s(r`4y^2 - 0{,}09267\, y + 0{,}0004 = 0 \Rightarrow y \approx 0{,}00574`, "La otra raíz, 0,0174, dejaría NO₂ negativo."),
      f(4, s(r`[\text{N}_2\text{O}_4] \approx 0{,}0057\,\text{M}; \quad [\text{NO}_2] = 0{,}020 - 2 \cdot 0{,}00574 \approx 0{,}0085\,\text{M}`, "Completamos la última fila.")),
      s(r`V \downarrow \Rightarrow \text{hacia menos moles de gas: } 2\,\text{NO}_2 \to \text{N}_2\text{O}_4`, "El lado del N₂O₄ tiene 1 mol de gas frente a 2.", "c) Volumen"),
    ],
    answer: "Kc = 0,0127; [N₂O₄] = 0,0057 M; [NO₂] = 0,0085 M; hacia N₂O₄",
    answerTex: r`K_c \approx 1{,}27 \cdot 10^{-2}; \; [\text{N}_2\text{O}_4] \approx 0{,}0057; \; [\text{NO}_2] \approx 0{,}0085\,\text{M}; \; \to \text{N}_2\text{O}_4`,
  },
  {
    title: "Sentido y constante en un intervalo", level: "medio", lesson: 2, kind: "Tabla de equilibrio", source: "Examen final",
    statement: "En un recipiente de 5,0 L se introducen 0,10 mol de A, 0,10 mol de B y 0,10 mol de C. A 500 K: $2\\,A(g) + B(g) \\rightleftharpoons 2\\,C(g)$, con Kc entre 100 y 150. En el equilibrio la presión total es 2,38 atm. a) ¿En qué sentido avanza? b) Halla las concentraciones y el valor de Kc. c) Calcula las presiones parciales y Kp.",
    datos: true,
    steps: [
      s(r`Q = \dfrac{[C]^2}{[A]^2 [B]} = \dfrac{0{,}02^2}{0{,}02^2 \cdot 0{,}02} = 50`, "Cada concentración inicial es 0,10/5 = 0,02 M.", "a) Sentido"),
      s(r`Q = 50 < 100 \le K_c \Rightarrow \text{hacia C}`, "Q queda por debajo de todo el intervalo."),
      f(2, s(r`n_T = \dfrac{PV}{RT} = \dfrac{2{,}38 \cdot 5}{0{,}082 \cdot 500} \approx 0{,}290\,\text{mol}`, "La presión total da los moles totales.", "b) Concentraciones")),
      f(3, s(r`n_T = (0{,}1 - 2x) + (0{,}1 - x) + (0{,}1 + 2x) = 0{,}3 - x \Rightarrow x = 0{,}010`, "Sumamos la última fila de la tabla.")),
      f(4, s(r`[A] = \dfrac{0{,}08}{5} = 0{,}016; \quad [B] = \dfrac{0{,}09}{5} = 0{,}018; \quad [C] = \dfrac{0{,}12}{5} = 0{,}024\,\text{M}`, "Dividimos entre 5 L.")),
      s(r`K_c = \dfrac{0{,}024^2}{0{,}016^2 \cdot 0{,}018} = 125`, "Está entre 100 y 150, como debía."),
      s(r`P_i = [i] RT = 41\,[i]; \quad P_A = 0{,}656; \quad P_B = 0{,}738; \quad P_C = 0{,}984\,\text{atm}`, "Pasamos de concentración a presión.", "c) Presiones"),
      s(r`K_p = \dfrac{P_C^2}{P_A^2 \, P_B} = \dfrac{0{,}984^2}{0{,}656^2 \cdot 0{,}738} \approx 3{,}05`, "Coincide con Kc/(RT), porque Δn = −1."),
    ],
    answer: "Hacia C; 0,016, 0,018 y 0,024 M; Kc = 125; 0,656, 0,738 y 0,984 atm; Kp = 3,05",
    answerTex: r`\to C; \; K_c = 125; \; P = 0{,}656; \, 0{,}738; \, 0{,}984\,\text{atm}; \; K_p \approx 3{,}05`,
  },
  {
    title: "Reducir el volumen a la mitad", level: "reto", lesson: 4, kind: "Cambios sobre un equilibrio", source: "Examen final",
    statement: "En un recipiente de 1,0 L a 25 °C hay en equilibrio 0,060 mol de NO₂ y 0,770 mol de N₂O₄: $N_2O_4(g) \\rightleftharpoons 2\\,NO_2(g)$. a) Calcula Kc y Kp. b) El volumen se reduce a la mitad a temperatura constante: ¿en qué sentido evoluciona? c) Halla los moles en el nuevo equilibrio.",
    datos: true,
    steps: [
      s(r`K_c = \dfrac{[\text{NO}_2]^2}{[\text{N}_2\text{O}_4]} = \dfrac{0{,}060^2}{0{,}770} \approx 4{,}68 \cdot 10^{-3}`, "En 1 L los moles son las concentraciones.", "a) Constantes"),
      s(r`K_p = K_c (RT)^{1} = 4{,}68 \cdot 10^{-3} \cdot 0{,}082 \cdot 298 \approx 0{,}114`, "Δn = 1."),
      s(r`Q = \dfrac{(0{,}060/0{,}5)^2}{0{,}770/0{,}5} = \dfrac{0{,}12^2}{1{,}54} \approx 9{,}35 \cdot 10^{-3} > K_c`, "Al pasar a 0,5 L las concentraciones se doblan: va hacia la izquierda.", "b) Sentido"),
      f(3, s(r`n(\text{N}_2\text{O}_4) = 0{,}770 + x; \quad n(\text{NO}_2) = 0{,}060 - 2x`, "La tabla parte de los moles que había.", "c) Nuevo equilibrio")),
      s(r`K_c = \dfrac{(0{,}060 - 2x)^2}{(0{,}770 + x) \cdot 0{,}5}`, "Con V = 0,5 L queda un volumen en el denominador."),
      s(r`4x^2 - 0{,}2423\, x + 0{,}0018 = 0 \Rightarrow x \approx 0{,}0087`, "La otra raíz, 0,052, dejaría NO₂ negativo."),
      f(6, s(r`n(\text{N}_2\text{O}_4) = 0{,}779\,\text{mol}; \quad n(\text{NO}_2) = 0{,}060 - 2 \cdot 0{,}0087 \approx 0{,}043\,\text{mol}`, "Completamos la última fila.")),
    ],
    answer: "Kc = 0,00468; Kp = 0,114; a la izquierda; 0,779 mol de N₂O₄ y 0,043 mol de NO₂",
    answerTex: r`K_c \approx 4{,}68 \cdot 10^{-3}; \; K_p \approx 0{,}114; \; \leftarrow; \; 0{,}779 \text{ y } 0{,}043\,\text{mol}`,
  },
  {
    title: "Cuatro cambios sobre el nitrato de amonio", level: "basico", lesson: 4, kind: "Cambios sobre un equilibrio", source: "Examen final",
    statement: "Sea el equilibrio $NH_4NO_3(s) \\rightleftharpoons N_2O(g) + 2\\,H_2O(g)$, con ΔH = −36 kJ/mol. Razona hacia dónde se desplaza si: a) se sube la temperatura; b) se añade más NH₄NO₃ sólido; c) se duplica el volumen; d) se añade un catalizador.",
    steps: [
      s(r`\Delta H < 0, \; T \uparrow \Rightarrow K \downarrow \Rightarrow \leftarrow`, "Es exotérmica: al calentar, K baja y va hacia el sólido.", "a) Temperatura"),
      s(r`K_p = P(\text{N}_2\text{O}) \cdot P(\text{H}_2\text{O})^2 \Rightarrow Q = K`, "El sólido no aparece en K: no se desplaza.", "b) Más sólido"),
      s(r`V \to 2V \Rightarrow Q = \dfrac{P_1}{2} \left( \dfrac{P_2}{2} \right)^2 = \dfrac{K_p}{8} < K_p`, "Las dos presiones caen a la mitad.", "c) Volumen"),
      s(r`Q < K_p \Rightarrow \rightarrow`, "Va hacia los gases, donde hay más moles."),
      s(r`\text{catalizador} \Rightarrow Q = K`, "Acelera los dos sentidos: no desplaza nada.", "d) Catalizador"),
    ],
    answer: "a) izquierda; b) no cambia; c) derecha; d) no cambia",
    answerTex: r`\text{a)} \leftarrow; \; \text{b) no cambia}; \; \text{c)} \rightarrow; \; \text{d) no cambia}`,
  },
  {
    title: "Cloruro de hidrógeno y 1-buteno: K a dos temperaturas", level: "medio", lesson: 5, kind: "Gibbs y van 't Hoff", source: "Examen final",
    statement: (
      <div>
        <p>Se hacen reaccionar 12,2 L de HCl gas, medidos a 25 °C y 1 atm, con exceso de 1-buteno para dar 2-clorobutano (todo en fase gas). Calcula: a) la constante de equilibrio a 25 °C; b) el calor desprendido; c) la constante a 100 °C.</p>
        <p>1-buteno: ΔHf = −0,54; ΔGf = 70,4. HCl: ΔHf = −92,3; ΔGf = −95,2. 2-clorobutano: ΔHf = −165,7; ΔGf = −55,1 (kJ/mol).</p>
      </div>
    ),
    steps: [
      s(r`\Delta G^\circ = -55{,}1 - (70{,}4 - 95{,}2) = -30{,}3\,\text{kJ/mol}`, "Productos menos reactivos; todos con coeficiente 1.", "a) K a 25 °C"),
      s(r`K = e^{-\Delta G^\circ / RT} = e^{30\,300/(8{,}314 \cdot 298)} = e^{12{,}23} \approx 2{,}05 \cdot 10^{5}`, "ΔG° va en julios."),
      s(r`\Delta H^\circ = -165{,}7 - (-0{,}54 - 92{,}3) = -72{,}86\,\text{kJ/mol}`, "Igual, con las entalpías de formación.", "b) Calor"),
      s(r`n = \dfrac{PV}{RT} = \dfrac{1 \cdot 12{,}2}{0{,}082 \cdot 298} \approx 0{,}499\,\text{mol}`, "Reacciona todo el HCl, porque K es muy grande y sobra buteno."),
      s(r`q = n \cdot |\Delta H^\circ| = 0{,}499 \cdot 72{,}86 \approx 36{,}4\,\text{kJ}`, "Es exotérmica: ese calor se desprende."),
      s(r`\ln \dfrac{K_2}{K_1} = -\dfrac{-72\,860}{8{,}314} \left( \dfrac{1}{373} - \dfrac{1}{298} \right) \approx -5{,}91`, "Aplicamos van 't Hoff.", "c) K a 100 °C"),
      s(r`K_2 = 2{,}05 \cdot 10^{5} \cdot e^{-5{,}91} \approx 554`, "Al calentar una exotérmica, K baja."),
    ],
    answer: "K = 2,05·10⁵; 36,4 kJ; K = 554",
    answerTex: r`K_{298} \approx 2{,}05 \cdot 10^{5}; \; q \approx 36{,}4\,\text{kJ}; \; K_{373} \approx 554`,
  },
  {
    title: "Hidrogenosulfuro de amonio", level: "basico", lesson: 6, kind: "Sólidos que se descomponen",
    statement: "Se introducen 10,0 g de NH₄HS(s) en un recipiente vacío de 5,0 L a 25 °C: $NH_4HS(s) \\rightleftharpoons NH_3(g) + H_2S(g)$. La presión total en el equilibrio es 0,660 atm. a) Calcula Kp y Kc. b) ¿Cuánto sólido queda? M(NH₄HS) = 51 g/mol.",
    datos: true,
    steps: [
      f(0, s(r`P(\text{NH}_3) = P(\text{H}_2\text{S}) = p = \dfrac{0{,}660}{2} = 0{,}330\,\text{atm}`, "Salen en la misma proporción.", "a) Constantes")),
      s(r`K_p = p^2 = 0{,}330^2 \approx 0{,}109`, "El sólido no se escribe."),
      s(r`K_c = \dfrac{K_p}{(RT)^2} = \dfrac{0{,}1089}{(0{,}082 \cdot 298)^2} \approx 1{,}82 \cdot 10^{-4}`, "Δn = 2."),
      f(3, s(r`n = \dfrac{pV}{RT} = \dfrac{0{,}330 \cdot 5}{0{,}082 \cdot 298} \approx 0{,}0675\,\text{mol}`, "Moles de cada gas, que son los de sólido gastado.", "b) Sólido")),
      f(4, s(r`m = 10{,}0 - 0{,}0675 \cdot 51 = 10{,}0 - 3{,}44 = 6{,}56\,\text{g}`, "Queda sólido, así que el equilibrio existe.")),
    ],
    answer: "Kp = 0,109; Kc = 1,82·10⁻⁴; quedan 6,56 g",
    answerTex: r`K_p \approx 0{,}109; \; K_c \approx 1{,}82 \cdot 10^{-4}; \; m \approx 6{,}56\,\text{g}`,
  },
  {
    title: "Bicarbonato a 125 grados", level: "reto", lesson: 6, kind: "Sólidos que se descomponen", source: "Examen final",
    statement: "Se calientan 100 g de NaHCO₃ a 125 °C en un recipiente cerrado y vacío de 2,0 L, donde se alcanza el equilibrio $2\\,NaHCO_3(s) \\rightleftharpoons Na_2CO_3(s) + CO_2(g) + H_2O(g)$. A 298 K, Kp = 6,63·10⁻⁶ y ΔH° = 129,1 kJ (constante). Calcula: a) las presiones de CO₂ y H₂O y la total; b) la masa de NaHCO₃ descompuesta y la masa total de sólido. Masas molares: NaHCO₃, 84; Na₂CO₃, 106 g/mol.",
    datos: true,
    steps: [
      s(r`\ln \dfrac{K_2}{K_1} = -\dfrac{129\,100}{8{,}314} \left( \dfrac{1}{398} - \dfrac{1}{298} \right) \approx 13{,}09`, "Primero llevamos Kp a 398 K con van 't Hoff.", "a) Presiones"),
      s(r`K_p(398) = 6{,}63 \cdot 10^{-6} \cdot e^{13{,}09} \approx 3{,}22`, "Es endotérmica: al calentar, K sube mucho."),
      f(2, s(r`K_p = p^2 \Rightarrow p = \sqrt{3{,}22} \approx 1{,}79\,\text{atm}; \quad P_T = 2p = 3{,}59\,\text{atm}`, "Los dos gases tienen la misma presión.")),
      f(3, s(r`n = \dfrac{pV}{RT} = \dfrac{1{,}79 \cdot 2}{0{,}082 \cdot 398} \approx 0{,}110\,\text{mol}`, "Moles de CO₂ formados.", "b) Masas")),
      s(r`m_{\text{gastada}} = 2 \cdot 0{,}110 \cdot 84 \approx 18{,}5\,\text{g}`, "Se gastan 2 mol de NaHCO₃ por cada mol de CO₂."),
      f(5, s(r`m_{\text{sólido}} = (100 - 18{,}5) + 0{,}110 \cdot 106 = 81{,}5 + 11{,}7 = 93{,}2\,\text{g}`, "Sumamos el bicarbonato que queda y el carbonato formado.")),
    ],
    answer: "1,79 atm cada gas; total 3,59 atm; se descomponen 18,5 g; quedan 93,2 g de sólido",
    answerTex: r`p \approx 1{,}79; \; P_T \approx 3{,}59\,\text{atm}; \; 18{,}5\,\text{g}; \; m \approx 93{,}2\,\text{g}`,
  },
  {
    title: "Carbono y dióxido de carbono", level: "basico", lesson: 1, kind: "Constantes de equilibrio",
    statement: "Para $C(s) + CO_2(g) \\rightleftharpoons 2\\,CO(g)$, Kp = 1,72 a 1000 K. a) Escribe Kc y Kp. b) Calcula Kc. c) Halla Kp y Kc de la reacción inversa.",
    steps: [
      s(r`K_c = \dfrac{[\text{CO}]^2}{[\text{CO}_2]}; \quad K_p = \dfrac{P_{CO}^2}{P_{CO_2}}`, "El carbono es sólido: no se escribe.", "a) Expresiones"),
      s(r`\Delta n = 2 - 1 = 1`, "Contamos solo los moles de gas.", "b) Kc"),
      s(r`K_c = \dfrac{K_p}{(RT)^{\Delta n}} = \dfrac{1{,}72}{0{,}082 \cdot 1000} \approx 0{,}0210`, "Despejamos Kc."),
      s(r`K_p' = \dfrac{1}{K_p} = \dfrac{1}{1{,}72} \approx 0{,}581`, "Al invertir la reacción, la constante se invierte.", "c) Inversa"),
      s(r`K_c' = \dfrac{1}{K_c} = \dfrac{82}{1{,}72} \approx 47{,}7`, "Lo mismo con Kc, sin arrastrar el redondeo."),
    ],
    answer: "Kc = 0,0210; inversa: Kp = 0,581 y Kc = 47,7",
    answerTex: r`K_c \approx 0{,}0210; \; K_p' \approx 0{,}581; \; K_c' \approx 47{,}7`,
  },
  ...delLibro(EJ_QUI, "qca7-ejercicios"),
];

const DIBUJOS: Record<string, ExerciseFigure> = {
  "Yoduro de hidrógeno con tabla": figura({
    reaccion: "H₂ + I₂ ⇌ 2 HI", datos: ["V = 2,0 L; Kc = 50"],
    tabla: { unidad: "mol", especies: ["H₂", "I₂", "HI"], inicio: ["1,00", "1,00", "0"], cambio: ["−x", "−x", "+2x"], equilibrio: ["1 − x", "1 − x", "2x"], desde: [0, 1, 1] },
    notas: [{ desde: 5, texto: "0,110 M; 0,110 M; 0,780 M" }],
  }),
  "Presiones con una presión conocida": figura({
    reaccion: "CO₂ + H₂ ⇌ CO + H₂O", datos: ["V = 2,0 L; T = 500 K", "P(H₂O) en equilibrio = 3,51 atm"],
    tabla: { unidad: "mol", especies: ["CO₂", "H₂", "CO", "H₂O"], inicio: ["0,20", "0,10", "0", "0,16"], cambio: ["−x", "−x", "+x", "+x"], equilibrio: ["0,189", "0,089", "0,011", "0,171"], desde: [0, 2, 3] },
    notas: [{ desde: 4, texto: "atm: 3,87; 1,82; 0,230; 3,51" }, { desde: 5, texto: "Kp = Kc = 0,115" }],
  }),
  "Dímero del dióxido de nitrógeno": figura({
    reaccion: "N₂O₄ ⇌ 2 NO₂", datos: ["Kp = 0,32 a 35 °C", "0,20 mol de NO₂ en 10 L"],
    tabla: { unidad: "mol/L", especies: ["N₂O₄", "NO₂"], inicio: ["0", "0,020"], cambio: ["+y", "−2y"], equilibrio: ["y", "0,020 − 2y"], desde: [0, 2, 2] },
    notas: [{ desde: 1, texto: "Kc = 0,01267" }, { desde: 5, texto: "[N₂O₄] = 0,0057 M; [NO₂] = 0,0085 M" }],
  }),
  "Sentido y constante en un intervalo": figura({
    reaccion: "2 A + B ⇌ 2 C", datos: ["V = 5,0 L; T = 500 K; 100 < Kc < 150", "P total en equilibrio = 2,38 atm"],
    tabla: { unidad: "mol", especies: ["A", "B", "C"], inicio: ["0,10", "0,10", "0,10"], cambio: ["−2x", "−x", "+2x"], equilibrio: ["0,08", "0,09", "0,12"], desde: [0, 3, 5] },
    notas: [{ desde: 2, texto: "Q = 50: hacia C" }, { desde: 4, texto: "x = 0,010 mol" }, { desde: 6, texto: "Kc = 125" }],
  }),
  "Reducir el volumen a la mitad": figura({
    reaccion: "N₂O₄ ⇌ 2 NO₂", datos: ["V = 1,0 L; después, 0,50 L; 25 °C"],
    tabla: { unidad: "mol", especies: ["N₂O₄", "NO₂"], inicio: ["0,770", "0,060"], cambio: ["+x", "−2x"], equilibrio: ["0,779", "0,043"], desde: [0, 4, 7] },
    notas: [{ desde: 1, texto: "Kc = 0,00468" }, { desde: 3, texto: "Q > Kc: hacia la izquierda" }],
  }),
  "Hidrogenosulfuro de amonio": figura({
    reaccion: "NH₄HS(s) ⇌ NH₃(g) + H₂S(g)", datos: ["V = 5,0 L; 25 °C; 10,0 g de sólido", "P total en equilibrio = 0,660 atm"],
    tabla: { unidad: "atm", especies: ["NH₃", "H₂S"], inicio: ["0", "0"], cambio: ["+p", "+p"], equilibrio: ["0,330", "0,330"], desde: [0, 1, 1] },
    notas: [{ desde: 4, texto: "0,0675 mol de sólido gastados" }, { desde: 5, texto: "quedan 6,56 g" }],
  }),
  "Bicarbonato a 125 grados": figura({
    reaccion: "2 NaHCO₃(s) ⇌ Na₂CO₃(s) + CO₂ + H₂O", datos: ["100 g; V = 2,0 L; T = 398 K"],
    tabla: { unidad: "atm", especies: ["CO₂", "H₂O"], inicio: ["0", "0"], cambio: ["+p", "+p"], equilibrio: ["1,79", "1,79"], desde: [0, 3, 3] },
    notas: [{ desde: 4, texto: "0,110 mol de CO₂" }, { desde: 6, texto: "sólido total: 93,2 g" }],
  }),
};

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function EquilibrioEjercicios() {
  return <ExerciseNotebook id="qca7-ejercicios" title="Equilibrio químico" level="Química; Tema 7" exercises={EXERCISES} figures={FIGURES} />;
}
