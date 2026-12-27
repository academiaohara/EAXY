/** Química; Tema 9: preguntas de test. */
import type { TestQuestion } from "../types";
const r = String.raw;
export const TEMA_9: TestQuestion[] = [
  {
    id: "qca9-redox-cual",
    lesson: "numero-de-oxidacion",
    q: "¿Cuál de estas reacciones no es redox?",
    options: ["$S + H_2 \\to H_2S$", "$HCl + NaOH \\to NaCl + H_2O$", "$CuCl_2 + Zn \\to ZnCl_2 + Cu$", "$2Na + Cl_2 \\to 2NaCl$"],
    answer: 1,
    steps: [
      { say: "En la neutralización cada elemento conserva su número:", tex: r`\text{Na}: +1;\ \text{Cl}: -1;\ \text{H}: +1;\ \text{O}: -2` },
      { say: "En las demás hay elementos libres que pasan a combinados.", tex: r`0 \to \pm n` },
    ],
  },
  {
    id: "qca9-numero-cr",
    lesson: "numero-de-oxidacion",
    q: "¿Qué número de oxidación tiene el cromo en $Cr_2O_7^{2-}$?",
    options: ["$+7$", "$+12$", "$+6$", "$+3$"],
    answer: 2,
    steps: [
      { say: "La suma de todos debe dar la carga del ion:", tex: r`2x + 7 \cdot (-2) = -2` },
      { say: "Se despeja para un cromo:", tex: r`x = +6` },
    ],
  },
  {
    id: "qca9-mn-hcl",
    lesson: "ajuste-ion-electron",
    q: "Al reducir $KMnO_4$ con $HCl$, ¿qué productos se obtienen además de agua?",
    options: ["$MnCl_2$, $Cl_2$ y $KCl$", "$MnO_2$, $H_2$ y $KCl$", "$MnCl_2$, $H_2$ y $KOH$", "$Mn$, $Cl_2$ y $KOH$"],
    answer: 0,
    steps: [
      { say: "En medio ácido el permanganato baja hasta +2:", tex: r`\text{MnO}_4^{-} \to \text{Mn}^{2+}` },
      { say: "El cloruro es quien se oxida:", tex: r`2\,\text{Cl}^{-} \to \text{Cl}_2 + 2\,e^-` },
    ],
  },
  {
    id: "qca9-electrones",
    lesson: "ajuste-ion-electron",
    q: "En $MnO_4^- \\to Mn^{2+}$, ajustada en medio ácido, ¿qué se añade?",
    options: ["$4H_2O$ a la izquierda y $5e^-$ a la derecha", "$8H^+$ y $7e^-$ a la izquierda", "$4H_2O$ a la derecha y $3e^-$ a la izquierda", "$8H^+$ y $5e^-$ a la izquierda"],
    answer: 3,
    steps: [
      { say: "El oxígeno se ajusta con agua y el hidrógeno con protones:", tex: r`\text{MnO}_4^{-} + 8\,\text{H}^{+} \to \text{Mn}^{2+} + 4\,\text{H}_2\text{O}` },
      { say: "La carga se iguala con electrones:", tex: r`+7 - 5 = +2` },
    ],
  },
  {
    id: "qca9-anodo",
    lesson: "la-pila",
    q: "En una pila galvánica, ¿qué ocurre en el ánodo?",
    options: ["Hay reducción y es el polo positivo", "Hay oxidación y es el polo negativo", "Hay oxidación y es el polo positivo", "Hay reducción y es el polo negativo"],
    answer: 1,
    steps: [
      { say: "El ánodo es donde se oxida:", tex: r`\text{Red} \to \text{Ox} + n\,e^-` },
      { say: "Suelta electrones al hilo, así que en la pila es el negativo.", tex: r`e^-: \text{ánodo} \to \text{cátodo}` },
    ],
  },
  {
    id: "qca9-puente",
    lesson: "la-pila",
    q: "En la pila $Zn \\mid Zn^{2+} \\parallel Cu^{2+} \\mid Cu$, ¿hacia dónde van los aniones del puente salino?",
    options: ["Hacia el vaso del cobre", "No se mueven", "Hacia el vaso del cinc", "Por el hilo, hacia el cobre"],
    answer: 2,
    steps: [
      { say: "En el vaso del cinc aparecen cationes:", tex: r`\text{Zn} \to \text{Zn}^{2+} + 2\,e^-` },
      { say: "Los aniones van allí a compensar la carga.", tex: r`\text{aniones} \to \text{ánodo}` },
    ],
  },
  {
    id: "qca9-al-yodo",
    lesson: "potencial-y-constante",
    q: "$E^\\circ(Al^{3+}/Al) = -1{,}66$ V y $E^\\circ(I_2/I^-) = +0{,}54$ V. ¿Qué reacción es espontánea?",
    options: ["$I^-$ con $Al$, da $Al^{3+}$ e $I_2$", "$I_2$ con $Al^{3+}$, da $I^-$ y $Al$", "$I^-$ con $Al^{3+}$, da $I_2$ y $Al$", "$I_2$ con $Al$, da $Al^{3+}$ e $I^-$"],
    answer: 3,
    steps: [
      { say: "Se reduce el par de mayor potencial y se oxida el otro:", tex: r`\text{I}_2 \to \text{I}^{-};\quad \text{Al} \to \text{Al}^{3+}` },
      { say: "El potencial sale positivo:", tex: r`E^\circ = 0{,}54 + 1{,}66 = 2{,}20\,\text{V}` },
    ],
  },
  {
    id: "qca9-pb-na",
    lesson: "potencial-y-constante",
    q: "$E^\\circ(Pb^{2+}/Pb) = -0{,}13$ V y $E^\\circ(Na^+/Na) = -2{,}71$ V. ¿Cuál es $E^\\circ$ de $Pb^{2+} + 2Na \\to Pb + 2Na^+$?",
    options: ["$2{,}58$ V", "$5{,}29$ V", "$-2{,}84$ V", "$-2{,}58$ V"],
    answer: 0,
    steps: [
      { say: "Cátodo menos ánodo, sin coeficientes:", tex: r`E^\circ = -0{,}13 - (-2{,}71)` },
      { say: "El resultado es positivo:", tex: r`E^\circ = 2{,}58\,\text{V}` },
    ],
  },
  {
    id: "qca9-signos",
    lesson: "potencial-y-constante",
    q: "Una reacción redox tiene $E^\\circ < 0$. En condiciones estándar:",
    options: ["$\\Delta G^\\circ < 0$ y $K > 1$", "$\\Delta G^\\circ > 0$ y $K < 1$", "$\\Delta G^\\circ > 0$ y $K > 1$", "$\\Delta G^\\circ < 0$ y $K < 1$"],
    answer: 1,
    steps: [
      { say: "La energía libre lleva el signo contrario:", tex: r`\Delta G^\circ = -nFE^\circ > 0` },
      { say: "Y la constante queda por debajo de uno:", tex: r`\ln K = \dfrac{nFE^\circ}{RT} < 0` },
    ],
  },
  {
    id: "qca9-nernst-sentido",
    lesson: "ecuacion-de-nernst",
    q: "En una pila en funcionamiento, al disminuir la concentración del ion que se reduce:",
    options: ["$E$ aumenta", "$E$ no cambia", "$E$ disminuye", "$E^\\circ$ disminuye"],
    answer: 2,
    steps: [
      { say: "Ese ion está en el denominador de Q:", tex: r`Q \uparrow` },
      { say: "Se resta un término mayor:", tex: r`E = E^\circ - \dfrac{0{,}0592}{n}\log Q` },
    ],
  },
  {
    id: "qca9-nernst-q",
    lesson: "ecuacion-de-nernst",
    q: "¿Cuál es $Q$ para $Zn(s) + 2H^+ \\to Zn^{2+} + H_2(g)$?",
    options: ["$\\dfrac{[Zn^{2+}]\\,p_{H_2}}{[H^+]^2}$", "$\\dfrac{[Zn^{2+}]\\,p_{H_2}}{[H^+]\\,[Zn]}$", "$\\dfrac{[H^+]^2}{[Zn^{2+}]\\,p_{H_2}}$", "$\\dfrac{[Zn^{2+}]}{[H^+]}$"],
    answer: 0,
    steps: [
      { say: "Productos entre reactivos, sin el sólido:", tex: r`Q = \dfrac{[\text{Zn}^{2+}]\,p_{H_2}}{[\text{H}^{+}]^2}` },
      { say: "El coeficiente del protón es su exponente.", tex: r`2\,\text{H}^{+}` },
    ],
  },
  {
    id: "qca9-electrolisis",
    lesson: "electrolisis-y-corrosion",
    q: "En una electrólisis, ¿qué es correcto?",
    options: ["El ánodo es negativo y atrae cationes", "El ánodo es positivo y atrae aniones", "El cátodo es positivo y atrae aniones", "El ánodo es positivo y atrae cationes"],
    answer: 1,
    steps: [
      { say: "La fuente hace positivo al electrodo donde se oxida.", tex: r`\text{ánodo}: (+)` },
      { say: "A un polo positivo van los iones negativos.", tex: r`\text{aniones} \to \text{ánodo}` },
    ],
  },
  {
    id: "qca9-salmuera",
    lesson: "electrolisis-y-corrosion",
    q: "En la electrólisis de $NaCl$ disuelto en agua se obtiene:",
    options: ["$Na$ en el ánodo y $Cl_2$ en el cátodo", "$Na$ en el cátodo y $Cl_2$ en el ánodo", "$H_2$ en el ánodo y $O_2$ en el cátodo", "$Cl_2$ en el ánodo y $H_2$ en el cátodo"],
    answer: 3,
    steps: [
      { say: "En el ánodo se oxida el cloruro:", tex: r`2\,\text{Cl}^{-} \to \text{Cl}_2 + 2\,e^-` },
      { say: "En el cátodo se reduce el agua, no el sodio:", tex: r`2\,\text{H}_2\text{O} + 2\,e^- \to \text{H}_2 + 2\,\text{OH}^{-}` },
    ],
  },
  {
    id: "qca9-sacrificio",
    lesson: "electrolisis-y-corrosion",
    q: "Para proteger el hierro como metal de sacrificio se usa un metal:",
    options: ["con $E^\\circ$ mayor que el del hierro", "que no se oxide nunca", "con $E^\\circ$ menor que el del hierro", "con el mismo $E^\\circ$ que el hierro"],
    answer: 2,
    steps: [
      { say: "Debe oxidarse antes que el hierro:", tex: r`E^\circ_{M} < E^\circ_{Fe}` },
      { say: "Así el hierro actúa de cátodo.", tex: r`\text{M} \to \text{M}^{n+} + n\,e^-` },
    ],
  },
];
