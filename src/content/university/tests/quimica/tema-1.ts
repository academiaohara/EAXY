import type { TestQuestion } from "../types";

const r = String.raw;

export const TEMA_1: TestQuestion[] = [
  {
    id: "qca1-formula-sal", lesson: "formular",
    q: "¿Cuál es la fórmula del sulfato de aluminio?",
    options: ["$\\mathrm{AlSO_4}$", "$\\mathrm{Al_2(SO_4)_3}$", "$\\mathrm{Al_3(SO_4)_2}$", "$\\mathrm{Al_2S_3}$"], answer: 1,
    steps: [
      { say: "Los iones son el aluminio 3+ y el sulfato 2−:", tex: r`\mathrm{Al^{3+}}; \quad \mathrm{SO_4^{2-}}` },
      { say: "Para que sea neutro, igualamos las cargas:", tex: r`2 \cdot 3 = 3 \cdot 2` },
    ],
  },
  {
    id: "qca1-moles-atomos", lesson: "mol-y-composicion",
    q: "¿Cuántos moles de átomos de oxígeno hay en 49 g de $\\mathrm{H_2SO_4}$ (M = 98 g/mol)?",
    options: ["0,5", "4", "2", "1"], answer: 2,
    steps: [
      { say: "Moles de ácido:", tex: r`n = \dfrac{49}{98} = 0{,}5` },
      { say: "Cada molécula tiene 4 átomos de O:", tex: r`4 \cdot 0{,}5 = 2` },
    ],
  },
  {
    id: "qca1-porcentaje", lesson: "mol-y-composicion",
    q: "¿Qué porcentaje en masa de nitrógeno tiene el $\\mathrm{NH_3}$? (N 14; H 1)",
    options: ["25 %", "75 %", "17,6 %", "82,4 %"], answer: 3,
    steps: [
      { say: "La masa molar es:", tex: r`M = 14 + 3 = 17` },
      { say: "El nitrógeno aporta 14 de esos 17 g:", tex: r`\dfrac{14}{17} \cdot 100 = 82{,}4\ \%` },
    ],
  },
  {
    id: "qca1-empirica", lesson: "formula-empirica",
    q: "Un compuesto tiene fórmula empírica $\\mathrm{CH_2O}$ y masa molar 180 g/mol. ¿Cuál es su fórmula molecular?",
    options: ["$\\mathrm{C_6H_{12}O_6}$", "$\\mathrm{C_3H_6O_3}$", "$\\mathrm{CH_2O}$", "$\\mathrm{C_6H_6O_6}$"], answer: 0,
    steps: [
      { say: "Masa de la fórmula empírica:", tex: r`12 + 2 + 16 = 30` },
      { say: "Veces que cabe en la molecular:", tex: r`k = \dfrac{180}{30} = 6` },
    ],
  },
  {
    id: "qca1-combustion", lesson: "formula-empirica",
    q: "Al quemar un hidrocarburo se obtienen 0,3 mol de $\\mathrm{CO_2}$ y 0,4 mol de $\\mathrm{H_2O}$. ¿Cuál es su fórmula empírica?",
    options: ["$\\mathrm{C_3H_4}$", "$\\mathrm{CH_2}$", "$\\mathrm{C_3H_8}$", "$\\mathrm{C_4H_3}$"], answer: 2,
    steps: [
      { say: "Cada mol de agua lleva dos de hidrógeno:", tex: r`n_C = 0{,}3; \quad n_H = 2 \cdot 0{,}4 = 0{,}8` },
      { say: "Buscamos enteros:", tex: r`C : H = 0{,}3 : 0{,}8 = 3 : 8` },
    ],
  },
  {
    id: "qca1-propano", lesson: "ajustar-y-calcular",
    q: "La combustión completa de 3,65 mol de propano ($\\mathrm{C_3H_8}$) puede dar como máximo 263 g de agua. ¿Es cierto?",
    options: ["Sí: cada mol de propano da 4 mol de agua", "No: da 65,7 g, un mol de agua por mol", "No: da 197 g, tres mol de agua por mol", "No: da 526 g, ocho mol de agua por mol"], answer: 0,
    steps: [
      { say: "Se ajusta la combustión:", tex: r`\mathrm{C_3H_8} + 5\,\mathrm{O_2} \rightarrow 3\,\mathrm{CO_2} + 4\,\mathrm{H_2O}` },
      { say: "Cuatro aguas por cada propano:", tex: r`3{,}65 \cdot 4 \cdot 18 = 263\ \mathrm{g}` },
    ],
  },
  {
    id: "qca1-riqueza", lesson: "ajustar-y-calcular",
    q: "¿Cuántos moles de CaO salen al descomponer 125 g de caliza con un 80 % de $\\mathrm{CaCO_3}$ (M = 100 g/mol)? $\\mathrm{CaCO_3 \\rightarrow CaO + CO_2}$.",
    options: ["1,25", "1,00", "0,25", "1,56"], answer: 1,
    steps: [
      { say: "Solo reacciona la parte pura:", tex: r`125 \cdot 0{,}80 = 100\ \mathrm{g}` },
      { say: "Un mol de carbonato da uno de óxido:", tex: r`n = \dfrac{100}{100} = 1{,}00` },
    ],
  },
  {
    id: "qca1-limitante", lesson: "limitante-y-rendimiento",
    q: "Se mezclan 4 mol de $\\mathrm{N_2}$ y 9 mol de $\\mathrm{H_2}$ para dar $\\mathrm{NH_3}$. ¿Cuál es el limitante y cuánto $\\mathrm{NH_3}$ sale como máximo?",
    options: ["$\\mathrm{N_2}$; 8 mol", "$\\mathrm{N_2}$; 4 mol", "$\\mathrm{H_2}$; 9 mol", "$\\mathrm{H_2}$; 6 mol"], answer: 3,
    steps: [
      { say: "La ecuación y los cocientes:", tex: r`\mathrm{N_2} + 3\,\mathrm{H_2} \rightarrow 2\,\mathrm{NH_3}; \quad \dfrac{9}{3} < \dfrac{4}{1}` },
      { say: "El producto sale del hidrógeno:", tex: r`9 \cdot \dfrac{2}{3} = 6` },
    ],
  },
  {
    id: "qca1-claus", lesson: "limitante-y-rendimiento",
    q: "$\\mathrm{8\\,H_2S + 4\\,O_2 \\rightarrow S_8 + 8\\,H_2O}$ con 30,0 g de $\\mathrm{H_2S}$, 50,0 g de $\\mathrm{O_2}$ y 98 % de rendimiento. ¿Qué masas de $\\mathrm{S_8}$ y de reactivo sobrante salen? (H 1; O 16; S 32)",
    options: ["27,7 g de $\\mathrm{S_8}$ y 14,1 g de $\\mathrm{O_2}$", "0,39 g de $\\mathrm{S_8}$ y 35,9 g de $\\mathrm{O_2}$", "27,7 g de $\\mathrm{S_8}$ y 35,9 g de $\\mathrm{O_2}$", "27,7 g de $\\mathrm{S_8}$ y 35,9 g de $\\mathrm{H_2S}$"], answer: 2,
    steps: [
      { say: "El limitante es el $\\mathrm{H_2S}$:", tex: r`\dfrac{30/34}{8} = 0{,}110 < \dfrac{50/32}{4} = 0{,}391` },
      { say: "Azufre obtenido:", tex: r`0{,}110 \cdot 256 \cdot 0{,}98 = 27{,}7\ \mathrm{g}` },
      { say: "Oxígeno que sobra:", tex: r`50 - 0{,}441 \cdot 32 = 35{,}9\ \mathrm{g}` },
    ],
  },
  {
    id: "qca1-hierro", lesson: "limitante-y-rendimiento",
    q: "150 g de Fe y 100 g de $\\mathrm{O_2}$ dan 80 g de $\\mathrm{Fe_2O_3}$ (Fe 56; O 16). ¿Qué limita, cuánto sobra y cuál es el rendimiento?",
    options: ["Fe; sobran 35,7 g de $\\mathrm{O_2}$; 37 %", "$\\mathrm{O_2}$; sobran 35,7 g de Fe; 24 %", "Fe; sobran 83,3 g de $\\mathrm{O_2}$; 37 %", "Fe; sobran 35,7 g de $\\mathrm{O_2}$; 24 %"], answer: 0,
    steps: [
      { say: "Se comparan los cocientes:", tex: r`4\,\mathrm{Fe} + 3\,\mathrm{O_2} \rightarrow 2\,\mathrm{Fe_2O_3}; \quad \dfrac{2{,}679}{4} < \dfrac{3{,}125}{3}` },
      { say: "Oxígeno sobrante:", tex: r`100 - 2{,}009 \cdot 32 = 35{,}7\ \mathrm{g}` },
      { say: "Rendimiento:", tex: r`\dfrac{80}{214{,}3} \cdot 100 = 37\ \%` },
    ],
  },
  {
    id: "qca1-saturada", lesson: "disoluciones",
    q: "«Una disolución saturada no admite más soluto aunque se aumente la temperatura». ¿Es cierto?",
    options: ["Sí: saturada significa llena para siempre", "No: al calentar suele aumentar la solubilidad", "Sí: la solubilidad solo depende del soluto", "No: basta con agitar más tiempo"], answer: 1,
    steps: [
      { say: "Saturada quiere decir llena a una temperatura concreta." },
      { say: "En la mayoría de los sólidos, al calentar la solubilidad aumenta y se disuelve más." },
    ],
  },
  {
    id: "qca1-diluir", lesson: "disoluciones",
    q: "¿Qué volumen de HCl 12 M hace falta para preparar 500 mL de HCl 0,3 M?",
    options: ["1,25 mL", "20 mL", "12,5 mL", "125 mL"], answer: 2,
    steps: [
      { say: "Los moles no cambian al diluir:", tex: r`c_1 V_1 = c_2 V_2` },
      { say: "Se despeja:", tex: r`V_1 = \dfrac{0{,}3 \cdot 500}{12} = 12{,}5\ \mathrm{mL}` },
    ],
  },
  {
    id: "qca1-comercial", lesson: "disoluciones",
    q: "Un HCl del 37 % en masa tiene densidad 1,19 g/mL (M = 36,46 g/mol). ¿Cuál es su molaridad?",
    options: ["10,1 M", "1,19 M", "32,6 M", "12,1 M"], answer: 3,
    steps: [
      { say: "En un litro hay esta masa de HCl:", tex: r`1190 \cdot 0{,}37 = 440{,}3\ \mathrm{g}` },
      { say: "En moles:", tex: r`\dfrac{440{,}3}{36{,}46} = 12{,}1` },
    ],
  },
];
