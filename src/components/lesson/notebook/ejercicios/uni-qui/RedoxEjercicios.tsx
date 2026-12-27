"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_QUI } from "../../uni-extra/ej-qui";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { DIBUJOS } from "./RedoxFiguras";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
const f = (from: number, tex: string, say: string, part?: string): ExerciseStep => ({ ...s(tex, say, part), fig: { from } });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Cuáles son redox", level: "basico", lesson: 1, kind: "Número de oxidación", source: "Examen final",
    statement: "Di si son redox: a) $S + H_2 \\to H_2S$; b) $CuCl_2 + Zn \\to ZnCl_2 + Cu$ (¿se oxida el Zn?); c) $HCl + NaOH \\to NaCl + H_2O$.",
    steps: [
      s(r`\text{S}: 0 \to -2 \quad ; \quad \text{H}: 0 \to +1`, "Los elementos solos valen 0. Cambian los dos: es redox.", "a) Azufre e hidrógeno"),
      s(r`\text{Zn}: 0 \to +2 \Rightarrow \text{se oxida}`, "El cinc sube de número: cede electrones.", "b) Cinc y cloruro de cobre"),
      s(r`\text{Cu}: +2 \to 0 \Rightarrow \text{se reduce}`, "El cobre los recoge."),
      s(r`\text{Na}: +1 \to +1 \quad ; \quad \text{Cl}: -1 \to -1`, "Ni el hidrógeno ni el oxígeno cambian tampoco: no es redox.", "c) Ácido y base"),
    ],
    answer: "a) sí; b) sí, el Zn se oxida; c) no",
  },
  {
    title: "Permanganato con ácido clorhídrico", level: "medio", lesson: 2, kind: "Ajuste redox", source: "Examen final",
    statement: "Al reducir $KMnO_4$ con $HCl$ se obtienen $MnCl_2$, $Cl_2$, $KCl$ y agua. Compruébalo ajustando la reacción.",
    steps: [
      s(r`\text{MnO}_4^{-} + 8\,\text{H}^{+} + 5\,e^- \to \text{Mn}^{2+} + 4\,\text{H}_2\text{O}`, "El manganeso baja de +7 a +2: reducción."),
      s(r`2\,\text{Cl}^{-} \to \text{Cl}_2 + 2\,e^-`, "El cloro sube de −1 a 0: oxidación."),
      s(r`2\,\text{MnO}_4^{-} + 16\,\text{H}^{+} + 10\,\text{Cl}^{-} \to 2\,\text{Mn}^{2+} + 5\,\text{Cl}_2 + 8\,\text{H}_2\text{O}`, "Por 2 y por 5 para cancelar 10 electrones."),
      s(r`2\,\text{KMnO}_4 + 16\,\text{HCl} \to 2\,\text{MnCl}_2 + 5\,\text{Cl}_2 + 2\,\text{KCl} + 8\,\text{H}_2\text{O}`, "Volvemos a las fórmulas: 6 cloros más no cambian de número."),
    ],
    answer: "2 KMnO₄ + 16 HCl → 2 MnCl₂ + 5 Cl₂ + 2 KCl + 8 H₂O",
    answerTex: r`2\,\text{KMnO}_4 + 16\,\text{HCl} \to 2\,\text{MnCl}_2 + 5\,\text{Cl}_2 + 2\,\text{KCl} + 8\,\text{H}_2\text{O}`,
  },
  {
    title: "Permanganato y yoduro: ajuste", level: "medio", lesson: 2, kind: "Ajuste redox", source: "Examen final",
    statement: "El $KMnO_4$ reacciona con $KI$ en presencia de $HCl$ y da $Mn^{2+}$ e $I_2$. a) Ajusta la ecuación iónica. b) Indica oxidante y reductor. c) Escribe la ecuación molecular.",
    steps: [
      s(r`\text{MnO}_4^{-} + 8\,\text{H}^{+} + 5\,e^- \to \text{Mn}^{2+} + 4\,\text{H}_2\text{O}`, "Oxígeno con agua, hidrógeno con protones y carga con electrones.", "a) Ecuación iónica"),
      s(r`2\,\text{I}^{-} \to \text{I}_2 + 2\,e^-`, "El yoduro se oxida."),
      s(r`2\,\text{MnO}_4^{-} + 16\,\text{H}^{+} + 10\,\text{I}^{-} \to 2\,\text{Mn}^{2+} + 5\,\text{I}_2 + 8\,\text{H}_2\text{O}`, "Multiplicamos por 2 y por 5 y sumamos."),
      s(r`\text{oxidante}: \text{MnO}_4^{-} \quad ; \quad \text{reductor}: \text{I}^{-}`, "El oxidante es el que se reduce.", "b) Papeles"),
      s(r`2\,\text{KMnO}_4 + 10\,\text{KI} + 16\,\text{HCl} \to 2\,\text{MnCl}_2 + 5\,\text{I}_2 + 8\,\text{H}_2\text{O} + 12\,\text{KCl}`, "Quedan 12 potasios y 12 cloros libres: forman KCl.", "c) Molecular"),
    ],
    answer: "2 KMnO₄ + 10 KI + 16 HCl → 2 MnCl₂ + 5 I₂ + 8 H₂O + 12 KCl",
    answerTex: r`2\,\text{KMnO}_4 + 10\,\text{KI} + 16\,\text{HCl} \to 2\,\text{MnCl}_2 + 5\,\text{I}_2 + 8\,\text{H}_2\text{O} + 12\,\text{KCl}`,
  },
  {
    title: "Cobre con ácido sulfúrico", level: "medio", lesson: 2, kind: "Ajuste redox",
    statement: "El cobre reacciona con ácido sulfúrico concentrado y da $CuSO_4$, $SO_2$ y agua. Ajusta la reacción por ion-electrón.",
    steps: [
      s(r`\text{Cu} \to \text{Cu}^{2+} + 2\,e^-`, "El cobre pasa de 0 a +2."),
      s(r`\text{SO}_4^{2-} + 4\,\text{H}^{+} + 2\,e^- \to \text{SO}_2 + 2\,\text{H}_2\text{O}`, "El azufre baja de +6 a +4."),
      s(r`\text{Cu} + \text{SO}_4^{2-} + 4\,\text{H}^{+} \to \text{Cu}^{2+} + \text{SO}_2 + 2\,\text{H}_2\text{O}`, "Los electrones ya coinciden: se suman."),
      s(r`\text{Cu} + 2\,\text{H}_2\text{SO}_4 \to \text{CuSO}_4 + \text{SO}_2 + 2\,\text{H}_2\text{O}`, "Un sulfato se reduce y el otro acompaña al cobre."),
    ],
    answer: "Cu + 2 H₂SO₄ → CuSO₄ + SO₂ + 2 H₂O",
    answerTex: r`\text{Cu} + 2\,\text{H}_2\text{SO}_4 \to \text{CuSO}_4 + \text{SO}_2 + 2\,\text{H}_2\text{O}`,
  },
  {
    title: "Los dos montajes de Daniell", level: "basico", lesson: 3, kind: "Montaje de pilas", source: "Examen final",
    statement: "Un estudiante A sumerge una lámina de Cu en una disolución de $Zn^{2+}$; otro, B, una de Zn en una de $Cu^{2+}$. $E^\\circ(Zn^{2+}/Zn) = -0{,}76$ V y $E^\\circ(Cu^{2+}/Cu) = +0{,}34$ V. Para cada montaje, escribe la reacción, su potencial y el signo de $\\Delta G^\\circ$. ¿Alguno enciende una bombilla?",
    datos: true,
    steps: [
      s(r`\text{Cu} + \text{Zn}^{2+} \to \text{Cu}^{2+} + \text{Zn}`, "En A tendría que oxidarse el cobre (ánodo) y reducirse el Zn²⁺ (cátodo).", "a) Montaje A"),
      f(1, r`E^\circ = -0{,}76 - 0{,}34 = -1{,}10\,\text{V} \Rightarrow \Delta G^\circ \gt 0`, "Potencial negativo: no ocurre."),
      s(r`\text{Zn} + \text{Cu}^{2+} \to \text{Zn}^{2+} + \text{Cu}`, "En B se oxida el cinc (ánodo) y se reduce el Cu²⁺ (cátodo).", "b) Montaje B"),
      f(3, r`E^\circ = 0{,}34 - (-0{,}76) = 1{,}10\,\text{V} \Rightarrow \Delta G^\circ \lt 0`, "Potencial positivo: es espontánea."),
      s(r`\text{Zn} \mid \text{Zn}^{2+} \parallel \text{Cu}^{2+} \mid \text{Cu}`, "En un solo vaso los electrones pasan del cinc al cobre sin salir: hay que separar en dos vasos.", "c) La bombilla"),
    ],
    answer: "A no reacciona; B reacciona con 1,10 V; ninguno sirve así como pila",
  },
  {
    title: "Perclorato y estaño: montar la pila", level: "medio", lesson: 3, kind: "Montaje de pilas", source: "Examen final",
    statement: "Una pila tiene un electrodo inerte en una disolución con $ClO_4^-$, $ClO_3^-$ y $H^+$, y otro de Sn en $SnCl_2$ 1 M. $E^\\circ(ClO_4^-/ClO_3^-) = +1{,}19$ V y $E^\\circ(Sn^{2+}/Sn) = -0{,}14$ V. Da las semirreacciones, ánodo, cátodo, reacción global y notación.",
    datos: true,
    steps: [
      s(r`\text{Sn} \to \text{Sn}^{2+} + 2\,e^-`, "El estaño tiene el menor E°: ánodo, se oxida."),
      f(1, r`\text{ClO}_4^{-} + 2\,\text{H}^{+} + 2\,e^- \to \text{ClO}_3^{-} + \text{H}_2\text{O}`, "Cátodo: el cloro baja de +7 a +5."),
      s(r`\text{Sn} + \text{ClO}_4^{-} + 2\,\text{H}^{+} \to \text{Sn}^{2+} + \text{ClO}_3^{-} + \text{H}_2\text{O}`, "Dos electrones en cada una: se suman."),
      s(r`\text{Sn} \mid \text{Sn}^{2+} \parallel \text{ClO}_4^{-}, \text{ClO}_3^{-}, \text{H}^{+} \mid \text{Pt}`, "Ánodo a la izquierda; el platino cierra la derecha."),
    ],
    answer: "Ánodo Sn; cátodo platino, donde se reduce el perclorato",
  },
  {
    title: "Níquel y cobalto en condiciones estándar", level: "basico", lesson: 4, kind: "Potencial, ΔG° y K", source: "Examen final",
    statement: "Pila de un electrodo de Ni en $NiCl_2$ y otro de Co en $CoCl_2$, en condiciones estándar. $E^\\circ(Ni^{2+}/Ni) = -0{,}23$ V; $E^\\circ(Co^{2+}/Co) = -0{,}28$ V; $F = 96500$ C/mol. Da ánodo, cátodo, oxidante, reductor, reacción global, $E^\\circ$, $\\Delta G^\\circ$ y notación.",
    datos: true,
    steps: [
      f(0, r`\text{Co} \to \text{Co}^{2+} + 2\,e^- \quad ; \quad \text{Ni}^{2+} + 2\,e^- \to \text{Ni}`, "Menor E°, el cobalto: ánodo. El níquel es el cátodo.", "a) Electrodos"),
      s(r`\text{Co} + \text{Ni}^{2+} \to \text{Co}^{2+} + \text{Ni}`, "Sumamos. El oxidante es Ni²⁺ y el reductor, Co."),
      s(r`E^\circ = E^\circ_{c} - E^\circ_{a} = -0{,}23 - (-0{,}28) = 0{,}05\,\text{V}`, "Cátodo menos ánodo.", "b) Potencial y energía"),
      f(3, r`\Delta G^\circ = -nFE^\circ = -2 \cdot 96500 \cdot 0{,}05 = -9650\,\text{J}`, "Negativa: espontánea."),
      s(r`\text{Co} \mid \text{Co}^{2+} \parallel \text{Ni}^{2+} \mid \text{Ni}`, "Ánodo a la izquierda.", "c) Notación"),
    ],
    answer: "E° = 0,05 V; −9,65 kJ; Co ánodo y Ni cátodo",
  },
  {
    title: "Plomo y sodio", level: "basico", lesson: 4, kind: "Potencial, ΔG° y K", source: "Examen final",
    statement: "Se afirma que la reducción de $Pb^{2+}$ con Na metálico tiene $E^\\circ = 5{,}29$ V. $E^\\circ(Pb^{2+}/Pb) = -0{,}13$ V y $E^\\circ(Na^+/Na) = -2{,}71$ V. ¿Es cierto?",
    steps: [
      s(r`\text{Pb}^{2+} + 2\,\text{Na} \to \text{Pb} + 2\,\text{Na}^{+}`, "El plomo se reduce y el sodio se oxida: hacen falta dos sodios."),
      s(r`E^\circ = E^\circ_{c} - E^\circ_{a} = -0{,}13 - (-2{,}71) = 2{,}58\,\text{V}`, "El potencial del sodio se toma una sola vez."),
      s(r`-0{,}13 + 2 \cdot 2{,}71 = 5{,}29\,\text{V} \ne E^\circ`, "La cifra falsa sale de multiplicar E° por el coeficiente."),
    ],
    answer: "Falso: E° = 2,58 V",
  },
  {
    title: "Yodo y aluminio", level: "basico", lesson: 4, kind: "Potencial, ΔG° y K", source: "Examen final",
    statement: "«Como $E^\\circ(Al^{3+}/Al) < E^\\circ(I_2/I^-)$, el ion $I^-$ reacciona con Al y da $Al^{3+}$ e $I_2$». Valores: $-1{,}66$ V y $+0{,}54$ V. Razona y escribe la reacción espontánea.",
    steps: [
      s(r`\text{Al} \to \text{Al}^{3+} + 3\,e^- \quad ; \quad \text{I}_2 + 2\,e^- \to 2\,\text{I}^{-}`, "Se reduce el de mayor E°, el yodo, y se oxida el aluminio."),
      s(r`2\,\text{Al} + 3\,\text{I}_2 \to 2\,\text{Al}^{3+} + 6\,\text{I}^{-}`, "Por 2 y por 3: seis electrones."),
      s(r`E^\circ = 0{,}54 - (-1{,}66) = 2{,}20\,\text{V} \gt 0`, "Es espontánea en este sentido: el I⁻ no puede oxidar al Al."),
    ],
    answer: "Falso: reacciona el yodo, no el yoduro",
  },
  {
    title: "Dicromato y ácido clorhídrico", level: "medio", lesson: 4, kind: "Potencial, ΔG° y K", source: "Examen final",
    statement: "A 298 K se intenta $Cr_2O_7^{2-} + HCl \\to Cr^{3+} + Cl_2$. $E^\\circ(Cl_2/Cl^-) = 1{,}36$ V; $E^\\circ(Cr_2O_7^{2-}/Cr^{3+}) = 1{,}33$ V; $F = 96500$; $R = 8{,}314$. a) Semirreacciones. b) $E^\\circ$, $\\Delta G^\\circ$: ¿funciona como pila? c) $K$.",
    steps: [
      s(r`\text{Cr}_2\text{O}_7^{2-} + 14\,\text{H}^{+} + 6\,e^- \to 2\,\text{Cr}^{3+} + 7\,\text{H}_2\text{O}`, "Reducción del cromo, de +6 a +3.", "a) Semirreacciones"),
      s(r`6\,\text{Cl}^{-} \to 3\,\text{Cl}_2 + 6\,e^-`, "Oxidación del cloruro, ya multiplicada por 3."),
      s(r`E^\circ = 1{,}33 - 1{,}36 = -0{,}03\,\text{V}`, "Reducción propuesta menos oxidación propuesta.", "b) ¿Es espontánea?"),
      s(r`\Delta G^\circ = -nFE^\circ = -6 \cdot 96500 \cdot (-0{,}03) = 17\,370\,\text{J}`, "Positiva: así no funciona como pila."),
      s(r`K = e^{-\Delta G^\circ/(RT)} = e^{-17370/(8{,}314 \cdot 298)} \approx 9{,}0 \cdot 10^{-4}`, "Constante menor que 1.", "c) Constante"),
    ],
    answer: "E° = −0,03 V; +17,4 kJ; K ≈ 9,0·10⁻⁴; no es pila",
    answerTex: r`E^\circ = -0{,}03\,\text{V}; \Delta G^\circ \approx 17{,}4\,\text{kJ}; K \approx 9{,}0 \cdot 10^{-4}; \text{no es pila}`,
  },
  {
    title: "Permanganato y yoduro: energía y pila", level: "medio", lesson: 4, kind: "Potencial, ΔG° y K", source: "Examen final",
    statement: "Para $2MnO_4^- + 16H^+ + 10I^- \\to 2Mn^{2+} + 5I_2 + 8H_2O$: $E^\\circ(MnO_4^-/Mn^{2+}) = 1{,}507$ V y $E^\\circ(I_2/I^-) = 0{,}535$ V; $F = 96485$; $T = 298$ K. Calcula $E^\\circ$, $\\Delta G^\\circ$ y $K$; demuestra que puede ser una pila y da su diagrama.",
    datos: true,
    steps: [
      s(r`E^\circ = E^\circ_{c} - E^\circ_{a} = 1{,}507 - 0{,}535 = 0{,}972\,\text{V}`, "El permanganato es el cátodo.", "a) Potencial"),
      s(r`\Delta G^\circ = -nFE^\circ = -10 \cdot 96485 \cdot 0{,}972 \approx -937{,}8\,\text{kJ}`, "Con n = 10, los electrones cancelados.", "b) Energía y constante"),
      s(r`\log K = \dfrac{nE^\circ}{0{,}0592} = \dfrac{10 \cdot 0{,}972}{0{,}0592} \approx 164 \Rightarrow K \approx 10^{164}`, "Enorme: la reacción es total."),
      f(3, r`\Delta G^\circ \lt 0 \Rightarrow \text{espontánea: sirve como pila}`, "Basta separar las dos semirreacciones.", "c) La pila"),
      s(r`\text{Pt} \mid \text{I}^{-}, \text{I}_2 \parallel \text{MnO}_4^{-}, \text{Mn}^{2+}, \text{H}^{+} \mid \text{Pt}`, "Dos platinos: no hay ningún metal en las semirreacciones."),
    ],
    answer: "0,972 V; −937,8 kJ; K del orden de 10¹⁶⁴",
    answerTex: r`E^\circ = 0{,}972\,\text{V}; \Delta G^\circ \approx -937{,}8\,\text{kJ}; K \approx 10^{164}`,
  },
  {
    title: "Constante de la pila de níquel y cobalto", level: "medio", lesson: 4, kind: "Potencial, ΔG° y K", source: "Examen final",
    statement: "La pila $Co \\mid Co^{2+} \\parallel Ni^{2+} \\mid Ni$ tiene $E^\\circ = 0{,}05$ V. Calcula su constante de equilibrio a 298 K ($F = 96500$; $R = 8{,}314$).",
    steps: [
      s(r`\ln K = \dfrac{nFE^\circ}{RT}`, "Sale de igualar las dos expresiones de ΔG°."),
      s(r`\ln K = \dfrac{2 \cdot 96500 \cdot 0{,}05}{8{,}314 \cdot 298} \approx 3{,}89`, "Dos electrones."),
      s(r`K = e^{3{,}89} \approx 49`, "Mayor que 1, pero no enorme: en el equilibrio queda de todo."),
    ],
    answer: "K ≈ 49",
    answerTex: r`K \approx 49`,
  },
  {
    title: "Permanganato y yoduro: fuera del estándar", level: "medio", lesson: 5, kind: "Ecuación de Nernst", source: "Examen final",
    statement: "En la pila de $2MnO_4^- + 16H^+ + 10I^- \\to 2Mn^{2+} + 5I_2(s) + 8H_2O$, con $E^\\circ = 0{,}972$ V, calcula $E$ a 298 K con $[H^+] = 1$ M, $[MnO_4^-] = 0{,}1$ M, $[I^-] = 0{,}2$ M y $[Mn^{2+}] = 0{,}1$ M.",
    steps: [
      s(r`Q = \dfrac{[\text{Mn}^{2+}]^2}{[\text{MnO}_4^{-}]^2\,[\text{I}^{-}]^{10}\,[\text{H}^{+}]^{16}}`, "El yodo sólido y el agua no entran."),
      s(r`Q = \dfrac{0{,}1^2}{0{,}1^2 \cdot 0{,}2^{10} \cdot 1^{16}} \approx 9{,}8 \cdot 10^{6}`, "Las dos concentraciones de 0,1 se simplifican."),
      s(r`E = E^\circ - \dfrac{0{,}0592}{n}\log Q = 0{,}972 - \dfrac{0{,}0592}{10} \cdot 6{,}99 \approx 0{,}93\,\text{V}`, "Con n = 10."),
    ],
    answer: "E ≈ 0,93 V",
    answerTex: r`E \approx 0{,}93\,\text{V}`,
  },
  {
    title: "Níquel y cobalto diluidos", level: "reto", lesson: 5, kind: "Ecuación de Nernst", source: "Examen final",
    statement: "En la pila de Ni y Co ($E^\\circ$: $-0{,}23$ V y $-0{,}28$ V) se usan $NiCl_2$ $10^{-3}$ M y $CoCl_2$ 0,5 M a 298 K. Calcula $E$ de la pila y di cuál es el ánodo y cuál el cátodo.",
    datos: true,
    steps: [
      s(r`E_{Ni} = -0{,}23 + \dfrac{0{,}0592}{2}\log 0{,}001 \approx -0{,}319\,\text{V}`, "Potencial de reducción del níquel con poco ion."),
      s(r`E_{Co} = -0{,}28 + \dfrac{0{,}0592}{2}\log 0{,}5 \approx -0{,}289\,\text{V}`, "Lo mismo para el cobalto."),
      f(2, r`E = E_{Co} - E_{Ni} = -0{,}289 - (-0{,}319) \approx 0{,}03\,\text{V}`, "El mayor es ahora el del cobalto."),
      f(3, r`\text{Ni} + \text{Co}^{2+} \to \text{Ni}^{2+} + \text{Co}`, "La pila se ha invertido: el Ni es el ánodo y el Co, el cátodo."),
    ],
    answer: "E ≈ 0,03 V; ánodo Ni y cátodo Co",
    answerTex: r`E \approx 0{,}03\,\text{V}; \text{ánodo Ni y cátodo Co}`,
  },
  {
    title: "Perclorato y estaño: E, K y pH", level: "reto", lesson: 5, kind: "Ecuación de Nernst", source: "Examen final",
    statement: "En la pila $Sn + ClO_4^- + 2H^+ \\to Sn^{2+} + ClO_3^- + H_2O$ a 298 K ($E^\\circ$: $+1{,}19$ V y $-0{,}14$ V; $F = 96485$; $R = 8{,}314$) hay $[ClO_4^-] = 2 \\cdot 10^{-2}$, $[ClO_3^-] = 10^{-3}$, $[H^+] = 1$ y $[Sn^{2+}] = 1$ M. a) $E$ y $K$. b) pH para que $E = 1{,}2$ V con las demás a 1 M.",
    steps: [
      s(r`E^\circ = 1{,}19 - (-0{,}14) = 1{,}33\,\text{V}`, "Cátodo menos ánodo.", "a) Potencial y constante"),
      s(r`Q = \dfrac{[\text{Sn}^{2+}]\,[\text{ClO}_3^{-}]}{[\text{ClO}_4^{-}]\,[\text{H}^{+}]^2} = \dfrac{1 \cdot 0{,}001}{0{,}02 \cdot 1} = 0{,}05`, "El estaño sólido y el agua no entran."),
      s(r`E = E^\circ - \dfrac{0{,}0592}{2}\log Q = 1{,}33 - 0{,}0296 \cdot (-1{,}30) \approx 1{,}37\,\text{V}`, "Logaritmo negativo: E sube."),
      s(r`K = e^{nFE^\circ/(RT)} = e^{2 \cdot 96485 \cdot 1{,}33/(8{,}314 \cdot 298)} \approx 9{,}7 \cdot 10^{44}`, "K usa E°, no E."),
      s(r`Q = \dfrac{1}{[\text{H}^{+}]^2} \Rightarrow E = 1{,}33 - 0{,}0592\,\text{pH}`, "Con las demás a 1 M solo queda el protón.", "b) El pH"),
      s(r`\text{pH} = \dfrac{1{,}33 - 1{,}2}{0{,}0592} \approx 2{,}2`, "Despejamos."),
    ],
    answer: "E ≈ 1,37 V; K ≈ 9,7·10⁴⁴; pH ≈ 2,2",
    answerTex: r`E \approx 1{,}37\,\text{V}; K \approx 9{,}7 \cdot 10^{44}; \text{pH} \approx 2{,}2`,
  },
  {
    title: "La pila de cromo y cloro", level: "reto", lesson: 5, kind: "Ecuación de Nernst", source: "Examen final",
    statement: "$Cr_2O_7^{2-}$ no oxida al $Cl^-$ en estándar ($E^\\circ$: $Cl_2/Cl^-$ 1,36 V; $Cr_2O_7^{2-}/Cr^{3+}$ 1,33 V). a) Para la pila que sí funciona, da semirreacciones, ánodo, cátodo, oxidante, reductor y global. b) Calcula $E$ a 298 K con $P(Cl_2) = 1$ atm y todas las especies disueltas a 0,1 M.",
    datos: true,
    steps: [
      s(r`2\,\text{Cr}^{3+} + 7\,\text{H}_2\text{O} \to \text{Cr}_2\text{O}_7^{2-} + 14\,\text{H}^{+} + 6\,e^-`, "Ánodo: se oxida el Cr³⁺, que es el reductor.", "a) La pila inversa"),
      f(1, r`3\,\text{Cl}_2 + 6\,e^- \to 6\,\text{Cl}^{-}`, "Cátodo: se reduce el Cl_2, que es el oxidante."),
      s(r`2\,\text{Cr}^{3+} + 3\,\text{Cl}_2 + 7\,\text{H}_2\text{O} \to \text{Cr}_2\text{O}_7^{2-} + 6\,\text{Cl}^{-} + 14\,\text{H}^{+}`, "La global: E° = 1,36 − 1,33 = 0,03 V."),
      s(r`Q = \dfrac{[\text{Cr}_2\text{O}_7^{2-}]\,[\text{Cl}^{-}]^6\,[\text{H}^{+}]^{14}}{[\text{Cr}^{3+}]^2\,P_{Cl_2}^3} = \dfrac{0{,}1 \cdot 0{,}1^6 \cdot 0{,}1^{14}}{0{,}1^2 \cdot 1^3} = 10^{-19}`, "El protón también está a 0,1 M.", "b) Potencial real"),
      s(r`E = 0{,}03 - \dfrac{0{,}0592}{6} \cdot (-19) \approx 0{,}217\,\text{V}`, "Seis electrones."),
    ],
    answer: "Ánodo: se oxida Cr³⁺; cátodo: se reduce Cl₂; E ≈ 0,217 V",
    answerTex: r`\text{ánodo}: \text{Cr}^{3+}; \text{cátodo}: \text{Cl}_2; E \approx 0{,}217\,\text{V}`,
  },
  {
    title: "Electrólisis de la salmuera", level: "basico", lesson: 6, kind: "Electrólisis y corrosión", source: "Examen final",
    statement: "«En la electrólisis de NaCl se obtiene sodio en el ánodo». Se electroliza NaCl en agua: $E^\\circ(Cl_2/Cl^-) = 1{,}36$ V; $E^\\circ(H_2O/H_2) = -0{,}83$ V; $E^\\circ(Na^+/Na) = -2{,}71$ V. Corrige la frase y da la tensión mínima en condiciones estándar.",
    datos: true,
    steps: [
      f(0, r`2\,\text{Cl}^{-} \to \text{Cl}_2 + 2\,e^-`, "En el ánodo siempre hay oxidación: sale cloro, no un metal."),
      s(r`2\,\text{H}_2\text{O} + 2\,e^- \to \text{H}_2 + 2\,\text{OH}^{-}`, "En el cátodo gana el agua: su E° es mayor que el del sodio."),
      f(2, r`2\,\text{Cl}^{-} + 2\,\text{H}_2\text{O} \to \text{Cl}_2 + \text{H}_2 + 2\,\text{OH}^{-}`, "Sumamos; el sodio queda disuelto como NaOH."),
      s(r`E^\circ = -0{,}83 - 1{,}36 = -2{,}19\,\text{V} \Rightarrow V \gt 2{,}19\,\text{V}`, "La fuente tiene que superar ese valor."),
    ],
    answer: "Falso: salen Cl_2 y H_2; más de 2,19 V",
    answerTex: r`\text{Cl}_2 \text{ y H}_2; V \gt 2{,}19\,\text{V}`,
  },
  {
    title: "Qué metal protege al hierro", level: "basico", lesson: 6, kind: "Electrólisis y corrosión", source: "Examen final",
    statement: "Para proteger por sacrificio una tubería de Fe ($E^\\circ = -0{,}44$ V) se puede unir Cu (+0,34 V) o Mg (−2,37 V). ¿Cuál sirve? ¿Por qué el oro (+1,50 V) no se corroe al aire, si $E^\\circ(O_2/H_2O) = +1{,}23$ V?",
    datos: true,
    steps: [
      s(r`E^\circ_{Mg} \lt E^\circ_{Fe} \lt E^\circ_{Cu}`, "Ordenamos: se oxida antes el de menor E°."),
      f(1, r`\text{Mg} \to \text{Mg}^{2+} + 2\,e^-`, "El magnesio se gasta y el hierro queda de cátodo. El cobre haría lo contrario."),
      s(r`E^\circ_{Au} = 1{,}50\,\text{V} \gt E^\circ_{O_2} = 1{,}23\,\text{V}`, "El oxígeno no puede oxidar al oro."),
    ],
    answer: "Magnesio; el oro tiene un potencial demasiado alto",
  },
  ...delLibro(EJ_QUI, "qca9-ejercicios"),
];

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function RedoxEjercicios() {
  return <ExerciseNotebook id="qca9-ejercicios" title="Redox y electroquímica" level="Química; Tema 9" exercises={EXERCISES} figures={FIGURES} />;
}
