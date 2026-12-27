"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_QUI } from "../../uni-extra/ej-qui";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { DIBUJOS } from "./FuerzasFasesFiguras";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
const f = (step: ExerciseStep, from: number): ExerciseStep => ({ ...step, fig: { from } });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Fuerzas en cuatro sustancias", level: "basico", lesson: 1, kind: "Identificar fuerzas", source: "Examen parcial",
    statement: "Indica las fuerzas intermoleculares que hay en el bromo (Br₂), la fosfina (PH₃), el fluoruro de hidrógeno (HF) y el tetrafluoruro de carbono (CF₄).",
    steps: [
      s(r`\mathrm{Br_2}: \text{apolar} \Rightarrow \text{London}`, "Los dos átomos son iguales: no hay dipolo.", "a) Br₂"),
      s(r`\mathrm{PH_3}: \text{piramidal} \Rightarrow \text{polar}`, "El par libre del fósforo da forma de pirámide: es polar.", "b) PH₃"),
      s(r`\mathrm{PH_3}: \text{London} + \text{dipolo-dipolo}`, "No hay puentes de H: el H está unido a P."),
      s(r`\mathrm{HF}: \text{London} + \text{dipolo} + \text{puente de H}`, "El H está unido a F: hay puentes de hidrógeno.", "c) HF"),
      s(r`\mathrm{CF_4}: \text{tetraédrica} \Rightarrow \text{London}`, "Los cuatro dipolos C-F se anulan.", "d) CF₄"),
    ],
    answer: "Br₂ y CF₄: London. PH₃: London y dipolo. HF: además, puentes de H",
    answerTex: String.raw`\mathrm{Br_2, CF_4}: \text{London}; \quad \mathrm{PH_3}: \text{+ dipolo}; \quad \mathrm{HF}: \text{+ puente de H}`,
  },
  {
    title: "Quién forma puentes de hidrógeno", level: "basico", lesson: 1, kind: "Identificar fuerzas",
    statement: "¿En cuáles de estas sustancias puras hay puentes de hidrógeno: metanol (CH₃OH), éter dimetílico (CH₃OCH₃), amoniaco (NH₃) y metano (CH₄)?",
    steps: [
      s(r`\text{requisito}: \text{H unido a F, O o N}`, "Miramos a qué átomo está unido cada hidrógeno."),
      s(r`\mathrm{CH_3OH}: \text{O-H} \Rightarrow \text{sí}`, "El metanol tiene un H unido al O."),
      s(r`\mathrm{CH_3OCH_3}: \text{H solo en C} \Rightarrow \text{no}`, "El éter tiene oxígeno, pero ningún H unido a él."),
      s(r`\mathrm{NH_3}: \text{N-H} \Rightarrow \text{sí}`, "En el amoniaco los H están unidos al N."),
      s(r`\mathrm{CH_4}: \text{C-H} \Rightarrow \text{no}`, "El carbono no permite puentes de hidrógeno."),
    ],
    answer: "Hay puentes de H en el metanol y en el amoniaco",
  },
  {
    title: "Halógenos, agua y metano", level: "basico", lesson: 2, kind: "Puntos de ebullición", source: "Examen parcial",
    statement: "Los puntos de ebullición a 1 atm son: Cl₂, 239 K; I₂, 457 K; CH₄, 111 K; H₂O, 373 K. Justifica la diferencia entre Cl₂ e I₂ y entre H₂O y CH₄.",
    datos: true,
    steps: [
      s(r`\mathrm{Cl_2, I_2}: \text{apolares} \Rightarrow \text{London}`, "Las dos moléculas tienen átomos iguales.", "a) Cl₂ e I₂"),
      s(r`\text{electrones}: \; 34 < 106`, "El yodo tiene una nube mucho más grande y deformable."),
      s(r`T_{eb}(\mathrm{I_2}) = 457 > 239\ \text{K}`, "Más polarizable, London más intensas: hierve más alto."),
      s(r`\mathrm{CH_4}: \text{London}; \quad \mathrm{H_2O}: \text{puente de H}`, "Las dos tienen 10 electrones, así que London es parecida.", "b) H₂O y CH₄"),
      s(r`T_{eb}(\mathrm{H_2O}) = 373 > 111\ \text{K}`, "Los puentes de H del agua cuestan mucho más de vencer."),
    ],
    answer: "I₂ es más polarizable que Cl₂; el agua tiene puentes de H y el metano no",
    answerTex: String.raw`\mathrm{I_2} \text{ es más polarizable; } \mathrm{H_2O} \text{ tiene puentes de H}`,
  },
  {
    title: "El agua y los hidruros de su grupo", level: "medio", lesson: 2, kind: "Puntos de ebullición", source: "Examen final",
    statement: "Ordena por punto de ebullición, de mayor a menor, H₂O, H₂S, H₂Se, H₂Te y H₂, y justifica el orden.",
    steps: [
      f(s(r`\mathrm{H_2O}: \text{puentes de H}`, "El agua es la única que los forma: irá la primera."), 0),
      f(s(r`\mathrm{H_2Te} > \mathrm{H_2Se} > \mathrm{H_2S}`, "En las otras crecen las fuerzas de London con el número de electrones."), 1),
      f(s(r`\mathrm{H_2}: \text{apolar, 2 electrones}`, "El hidrógeno tiene las fuerzas más débiles: es el último."), 2),
      f(s(r`100 > -2 > -41 > -60 > -253`, "Comprobamos con los valores en grados Celsius."), 3),
    ],
    answer: "H₂O > H₂Te > H₂Se > H₂S > H₂",
    answerTex: String.raw`\mathrm{H_2O > H_2Te > H_2Se > H_2S > H_2}`,
  },
  {
    title: "Tres parejas", level: "medio", lesson: 2, kind: "Puntos de ebullición", source: "Examen final",
    statement: "Ordena cada pareja por punto de ebullición creciente y justifica: CH₄ y SiH₄; HCl y HF; NCl₃ y BeF₂.",
    steps: [
      s(r`\mathrm{CH_4, SiH_4}: \text{apolares}`, "Las dos son tetraédricas: solo London.", "a) CH₄ y SiH₄"),
      s(r`\mathrm{CH_4} < \mathrm{SiH_4}`, "SiH₄ tiene 18 electrones y CH₄, 10."),
      s(r`\mathrm{HCl} < \mathrm{HF}`, "HF forma puentes de H; HCl no, aunque sea más grande.", "b) HCl y HF"),
      s(r`\mathrm{NCl_3}: \text{molecular}; \quad \mathrm{BeF_2}: \text{red iónica}`, "Be es un metal y F muy electronegativo: tratamos BeF₂ como iónico.", "c) NCl₃ y BeF₂"),
      s(r`\mathrm{NCl_3} < \mathrm{BeF_2}`, "Vencer enlaces de una red cuesta mucho más que separar moléculas."),
    ],
    answer: "CH₄ < SiH₄; HCl < HF; NCl₃ < BeF₂",
    answerTex: String.raw`\mathrm{CH_4 < SiH_4}; \quad \mathrm{HCl < HF}; \quad \mathrm{NCl_3 < BeF_2}`,
  },
  {
    title: "Cuatro sólidos con nombre", level: "basico", lesson: 3, kind: "Sólidos y celdas",
    statement: "Clasifica SiO₂, KBr, I₂ y Cu según el tipo de sólido y di cuáles conducen la corriente en estado sólido y cuáles solo fundidos.",
    steps: [
      s(r`\mathrm{SiO_2}: \text{red covalente}`, "Átomos unidos en red: muy duro y no conduce.", "a) Tipo"),
      s(r`\mathrm{KBr}: \text{iónico}`, "Metal con no metal: iones K⁺ y Br⁻."),
      s(r`\mathrm{I_2}: \text{molecular}`, "Moléculas unidas por London: blando y funde pronto."),
      s(r`\mathrm{Cu}: \text{metálico}`, "Cationes con electrones libres."),
      s(r`\mathrm{Cu}: \text{sólido}; \quad \mathrm{KBr}: \text{solo fundido}`, "Solo conducen los que tienen cargas que se mueven.", "b) Conducción"),
    ],
    answer: "Cu conduce sólido; KBr solo fundido o disuelto; SiO₂ e I₂ no conducen",
    answerTex: String.raw`\mathrm{Cu}: \text{sólido}; \; \mathrm{KBr}: \text{fundido}; \; \mathrm{SiO_2, I_2}: \text{no}`,
  },
  {
    title: "Átomos de tres celdas cúbicas", level: "basico", lesson: 3, kind: "Sólidos y celdas",
    statement: "¿Cuántos átomos pertenecen a una celda cúbica simple, a una centrada en el cuerpo y a una centrada en las caras?",
    datos: true,
    steps: [
      f(s(r`N = 8 \cdot \dfrac{1}{8} = 1`, "Solo vértices, cada uno repartido entre 8 celdas.", "a) Simple"), 0),
      f(s(r`N = 8 \cdot \dfrac{1}{8} + 1 = 2`, "Al átomo de los vértices sumamos el del centro, que es entero.", "b) Cuerpo"), 1),
      f(s(r`N = 8 \cdot \dfrac{1}{8} + 6 \cdot \dfrac{1}{2} = 4`, "Cada átomo de cara se comparte entre 2 celdas.", "c) Caras"), 2),
    ],
    answer: "1, 2 y 4 átomos",
  },
  {
    title: "Éter, etanol y agua", level: "basico", lesson: 4, kind: "Líquidos",
    statement: "A 20 °C las presiones de vapor son: éter, 442 mmHg; etanol, 44 mmHg; agua, 17,5 mmHg. a) ¿Qué líquido tiene las fuerzas intermoleculares más débiles? b) ¿En qué orden hierven a 1 atm? c) ¿Qué presión de vapor tiene cada uno al hervir a 1 atm?",
    datos: true,
    steps: [
      s(r`p_v: \; 442 > 44 > 17{,}5`, "Cuanto más vapor, más fácil escapan las moléculas.", "a) Fuerzas"),
      s(r`\text{fuerzas más débiles}: \text{éter}`, "El éter no forma puentes de H entre sus moléculas."),
      s(r`T_{eb}: \text{éter} < \text{etanol} < \text{agua}`, "Hierve antes el que antes llega a la presión exterior.", "b) Ebullición"),
      s(r`p_v = p_{ext} = 1\,\text{atm} = 760\,\text{mmHg}`, "Al hervir, los tres tienen la misma presión de vapor.", "c) Al hervir"),
    ],
    answer: "Éter; hierven éter, etanol, agua; los tres, 760 mmHg",
  },
  {
    title: "Diagrama de la hidracina", level: "medio", lesson: 5, kind: "Diagrama de fases", source: "Examen parcial",
    statement: "Hidracina (N₂H₄): punto triple a 2 °C y 3,4 mmHg; ebullición normal a 113,5 °C; punto crítico a 380 °C y 145 atm. El líquido es menos denso que el sólido. Dibuja el diagrama de fases p-T y nombra sus puntos y líneas.",
    steps: [
      f(s(r`p_t = 3{,}4\,\text{mmHg} < 760\,\text{mmHg}`, "Colocamos el punto triple, por debajo de 1 atm."), 0),
      f(s(r`E: (113{,}5\,^\circ\text{C}, 1\,\text{atm}); \quad C: (380\,^\circ\text{C}, 145\,\text{atm})`, "Situamos la ebullición normal y el punto crítico."), 1),
      f(s(r`\text{sólido-gas}: \text{hasta el punto triple}`, "Trazamos la curva de sublimación."), 2),
      f(s(r`\rho_s > \rho_l \Rightarrow \text{pendiente positiva}`, "La curva de fusión sube inclinada a la derecha."), 3),
      f(s(r`\text{líquido-gas}: \text{triple} \to E \to C`, "La curva de vaporización acaba en el punto crítico."), 4),
      f(s(r`\text{sólido, líquido, gas, supercrítico}`, "Rotulamos las zonas. El punto triple reúne las tres fases."), 5),
    ],
    answer: "Tres curvas desde el punto triple; la de fusión hacia la derecha; la de vaporización termina en C",
  },
  {
    title: "Recorridos por el diagrama", level: "medio", lesson: 5, kind: "Diagrama de fases", source: "Examen parcial",
    statement: "Hidracina: punto triple 2 °C y 3,4 mmHg; ebullición normal 113,5 °C; punto crítico 380 °C y 145 atm; curva de fusión hacia la derecha. a) ¿En qué fase está a −70 °C y 40 atm (punto A)? b) ¿Qué ocurre al calentar desde A a presión constante? c) ¿Cómo pasar de A a vapor sin cambiar la temperatura? d) ¿Qué fase hay a 50 °C y 100 atm? e) ¿Dónde coexisten líquido y vapor?",
    steps: [
      f(s(r`T_A = -70 < 2\,^\circ\text{C} \Rightarrow \text{sólido}`, "A queda a la izquierda de la curva de fusión.", "a) Punto A"), 0),
      f(s(r`\text{sólido} \to \text{líquido} \to \text{gas}`, "Vamos en horizontal: funde y después hierve, porque 40 atm está entre p del triple y la crítica.", "b) Calentar"), 1),
      f(s(r`p < p_{\text{sólido-gas}}(-70\,^\circ\text{C})`, "Bajamos la presión por debajo de la curva sólido-gas: sublima.", "c) A vapor"), 2),
      f(s(r`50\,^\circ\text{C}, 100\,\text{atm}: \text{líquido}`, "Estamos entre la curva de fusión y la de vaporización.", "d) Punto B"), 3),
      f(s(r`\text{curva líquido-gas}: \; 2 \le T \le 380\,^\circ\text{C}`, "Coexisten en cualquier punto de la curva, del triple al crítico.", "e) Equilibrio"), 4),
    ],
    answer: "Sólido; funde y hierve; bajar p; líquido; sobre la curva líquido-gas",
  },
  {
    title: "Diagrama del dióxido de carbono", level: "medio", lesson: 5, kind: "Diagrama de fases", source: "Examen parcial",
    statement: "CO₂: punto triple a −56,7 °C y 5,11 atm; a 1 atm sublima a −78,5 °C; a 67 atm hierve a 25 °C; punto crítico a 31 °C y 72,9 atm. El sólido es más denso que el líquido. Dibuja un diagrama de fases aproximado y di qué le pasa al hielo seco al calentarlo a 1 atm.",
    steps: [
      f(s(r`p_t = 5{,}11\,\text{atm} > 1\,\text{atm}`, "Colocamos el punto triple: queda por encima de 1 atm."), 0),
      f(s(r`(-78{,}5\,^\circ\text{C}, 1\,\text{atm}); \quad (31\,^\circ\text{C}, 72{,}9\,\text{atm})`, "Añadimos la sublimación normal y el punto crítico."), 1),
      f(s(r`\text{sólido-gas}: \text{pasa por 1 atm}`, "Trazamos la curva de sublimación hasta el punto triple."), 2),
      f(s(r`\rho_s > \rho_l \Rightarrow \text{fusión a la derecha}`, "Trazamos la fusión y la vaporización, que pasa por 67 atm y 25 °C."), 3),
      f(s(r`\text{sólido, líquido, gas, supercrítico}`, "Rotulamos las zonas."), 4),
      f(s(r`1\,\text{atm} < p_t \Rightarrow \text{sólido} \to \text{gas}`, "A 1 atm no cruzamos la zona líquida: sublima."), 5),
    ],
    answer: "A 1 atm el CO₂ sólido sublima: nunca se ve líquido",
    answerTex: String.raw`\text{A 1 atm el } \mathrm{CO_2} \text{ sublima}`,
  },
  {
    title: "El hielo bajo presión", level: "reto", lesson: 5, kind: "Diagrama de fases",
    statement: "Agua: punto triple a 0,01 °C y 4,6 mmHg; ebullición normal a 100 °C; punto crítico a 374 °C y 218 atm; el hielo es menos denso que el agua líquida. Dibuja el diagrama y di qué pasa: a) si a hielo a −1 °C y 1 atm se le aumenta mucho la presión; b) si a agua líquida a 25 °C y 1 atm se le baja mucho la presión.",
    steps: [
      f(s(r`p_t = 4{,}6\,\text{mmHg} < 1\,\text{atm}`, "Colocamos los tres puntos con sus datos."), 0),
      f(s(r`\rho_s < \rho_l \Rightarrow \text{fusión a la izquierda}`, "Trazamos las curvas: la de fusión se inclina hacia atrás."), 1),
      f(s(r`-1\,^\circ\text{C}, \; p \uparrow: \; \text{sólido} \to \text{líquido}`, "Subimos en vertical y cruzamos la curva de fusión.", "a) Comprimir"), 2),
      f(s(r`25\,^\circ\text{C}, \; p \downarrow: \; \text{líquido} \to \text{gas}`, "Bajamos en vertical hasta cruzar la curva líquido-gas: hierve.", "b) Vaciar"), 3),
    ],
    answer: "a) El hielo funde. b) El agua hierve a 25 °C",
  },
  ...delLibro(EJ_QUI, "qca3-ejercicios"),
];

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function FuerzasFasesEjercicios() {
  return <ExerciseNotebook id="qca3-ejercicios" title="Fuerzas, sólidos y cambios de fase" level="Química; Tema 3" exercises={EXERCISES} figures={FIGURES} />;
}
