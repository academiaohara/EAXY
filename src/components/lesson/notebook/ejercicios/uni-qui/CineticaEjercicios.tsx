"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_QUI } from "../../uni-extra/ej-qui";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { StatementTable } from "../statement-table";
import { DosMecanismos, NoHidrogeno, PerfilYodo, RelojYodato } from "./CineticaFiguras";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });

const VEL = "Velocidad y ecuación de velocidad";
const ORD = "Órdenes con datos";
const ARR = "Energía de activación";
const MEC = "Mecanismos";
const PRE = "Equilibrio previo";

const tabla = (texto: string, head: string[], filas: string[][]) => (
  <div>
    <p>{texto}</p>
    <StatementTable corner="ensayo" head={head} rows={filas.map((cells, i) => ({ label: String(i + 1), cells }))} />
  </div>
);

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Cuánto se gasta de cada uno", level: "basico", lesson: 1, kind: VEL,
    statement: "En la reacción N₂ + 3 H₂ → 2 NH₃, el H₂ desaparece a 0,060 mol/(L·s). Halla: a) la velocidad de la reacción; b) a qué ritmo desaparece el N₂ y aparece el NH₃.",
    steps: [
      s(r`v = \dfrac{1}{3}\left|\dfrac{\Delta[H_2]}{\Delta t}\right| = \dfrac{0{,}060}{3} = 0{,}020\;\text{mol}\,\text{L}^{-1}\,\text{s}^{-1}`, "Dividimos entre el coeficiente del H₂.", "a) Velocidad de reacción"),
      s(r`\left|\dfrac{\Delta[N_2]}{\Delta t}\right| = 1 \cdot v = 0{,}020\;\text{mol}\,\text{L}^{-1}\,\text{s}^{-1}`, "El N₂ tiene coeficiente 1.", "b) N₂ y NH₃"),
      s(r`\dfrac{\Delta[NH_3]}{\Delta t} = 2 \cdot v = 2 \cdot 0{,}020 = 0{,}040\;\text{mol}\,\text{L}^{-1}\,\text{s}^{-1}`, "El NH₃ se forma, con coeficiente 2."),
    ],
    answer: "v = 0,020; N₂: 0,020; NH₃: 0,040 mol/(L·s)",
    answerTex: r`v = 0{,}020;\; N_2\text{: }0{,}020;\; NH_3\text{: }0{,}040\;\text{mol}\,\text{L}^{-1}\,\text{s}^{-1}`,
  },
  {
    title: "Duplicar y comprimir", level: "basico", lesson: 1, kind: VEL,
    statement: "Para 2 NO + O₂ → 2 NO₂ se ha medido v = k [NO]² [O₂]. Indica: a) las unidades de k; b) cómo cambia v si se duplica solo [NO]; c) cómo cambia si el volumen se reduce a la mitad a la misma temperatura.",
    steps: [
      s(r`k = \dfrac{v}{[NO]^2\,[O_2]} \;\Rightarrow\; \dfrac{\text{mol}\,\text{L}^{-1}\,\text{s}^{-1}}{\text{mol}^{3}\,\text{L}^{-3}} = \text{L}^{2}\,\text{mol}^{-2}\,\text{s}^{-1}`, "Despejamos k y operamos las unidades.", "a) Unidades"),
      s(r`\dfrac{v_2}{v_1} = \dfrac{k\,(2[NO])^2[O_2]}{k\,[NO]^2[O_2]} = 2^2 = 4`, "Solo cambia NO, que va al cuadrado.", "b) Duplicar NO"),
      s(r`\dfrac{v_2}{v_1} = \dfrac{k\,(2[NO])^2\,(2[O_2])}{k\,[NO]^2\,[O_2]} = 2^2 \cdot 2 = 8`, "A mitad de volumen, las dos concentraciones se duplican.", "c) Mitad de volumen"),
    ],
    answer: "k en L²/(mol²·s); v se multiplica por 4 y por 8",
  },
  {
    title: "Constante a partir de tres ensayos", level: "basico", lesson: 2, kind: ORD, source: "Examen final",
    statement: tabla("Para A + B → C se miden las velocidades iniciales. Concentraciones en mol/L y v en mol/(L·s). Halla los órdenes y la constante de velocidad.",
      ["[A]", "[B]", "v"], [["0,030", "0,060", "2,5·10⁻⁵"], ["0,030", "0,020", "2,5·10⁻⁵"], ["0,060", "0,060", "1,0·10⁻⁴"]]),
    steps: [
      s(r`\dfrac{v_1}{v_2} = \left(\dfrac{0{,}060}{0{,}020}\right)^{n} \;\Rightarrow\; 1 = 3^{n} \;\Rightarrow\; n = 0`, "En 1 y 2 solo cambia B y la velocidad no se mueve."),
      s(r`\dfrac{v_3}{v_1} = \left(\dfrac{0{,}060}{0{,}030}\right)^{m} \;\Rightarrow\; 4 = 2^{m} \;\Rightarrow\; m = 2`, "En 1 y 3 solo cambia A."),
      s(r`k = \dfrac{v}{[A]^2} = \dfrac{2{,}5 \cdot 10^{-5}}{0{,}030^2} \approx 2{,}8 \cdot 10^{-2}\;\text{L}\,\text{mol}^{-1}\,\text{s}^{-1}`, "Despejamos k con el primer ensayo; B no aparece."),
    ],
    answer: "orden 2 en A y 0 en B; k ≈ 2,8·10⁻² L/(mol·s)",
    answerTex: r`v = k[A]^2;\; k \approx 2{,}8 \cdot 10^{-2}\;\text{L}\,\text{mol}^{-1}\,\text{s}^{-1}`,
  },
  {
    title: "Órdenes parciales y total", level: "medio", lesson: 2, kind: ORD, source: "Examen final",
    statement: tabla("A 25 °C se estudia A + 2 B → C. Concentraciones en mol/L y v en mol/(L·s). Halla los órdenes parciales, el orden total y k con sus unidades.",
      ["[A]", "[B]", "v"], [["0,10", "0,10", "5,5·10⁻⁶"], ["0,20", "0,10", "2,2·10⁻⁵"], ["0,10", "0,30", "1,65·10⁻⁵"]]),
    steps: [
      s(r`\dfrac{v_2}{v_1} = 2^{m} \;\Rightarrow\; \dfrac{2{,}2 \cdot 10^{-5}}{5{,}5 \cdot 10^{-6}} = 4 = 2^{m} \;\Rightarrow\; m = 2`, "Entre 1 y 2 solo se duplica A."),
      s(r`\dfrac{v_3}{v_1} = 3^{n} \;\Rightarrow\; \dfrac{1{,}65 \cdot 10^{-5}}{5{,}5 \cdot 10^{-6}} = 3 = 3^{n} \;\Rightarrow\; n = 1`, "Entre 1 y 3 solo se triplica B."),
      s(r`v = k\,[A]^2\,[B]; \quad m + n = 2 + 1 = 3`, "Escribimos la ecuación y sumamos los órdenes."),
      s(r`k = \dfrac{v}{[A]^2[B]} = \dfrac{5{,}5 \cdot 10^{-6}}{0{,}10^2 \cdot 0{,}10} = 5{,}5 \cdot 10^{-3}\;\text{L}^{2}\,\text{mol}^{-2}\,\text{s}^{-1}`, "Despejamos k con el primer ensayo."),
    ],
    answer: "v = k[A]²[B]; orden 3; k = 5,5·10⁻³ L²/(mol²·s)",
    answerTex: r`v = k[A]^2[B];\; \text{orden }3;\; k = 5{,}5 \cdot 10^{-3}\;\text{L}^{2}\,\text{mol}^{-2}\,\text{s}^{-1}`,
  },
  {
    title: "El reloj de yodato", level: "reto", lesson: 2, kind: ORD,
    statement: tabla("En una reacción reloj, el yodato oxida al bisulfito: IO₃⁻ + 3 HSO₃⁻ → productos. Siempre hay [HSO₃⁻] = 0,00238 mol/L y se mide el tiempo t hasta que se gasta. Con v = [HSO₃⁻] / (3t), halla las velocidades, el orden respecto al yodato y la constante.",
      ["[IO₃⁻] (mol/L)", "t (s)"], [["0,006", "6,75"], ["0,005", "7,53"], ["0,004", "9,91"], ["0,003", "12,53"], ["0,002", "18,24"]]),
    steps: [
      { ...s(r`v_1 = \dfrac{[HSO_3^-]}{3t} = \dfrac{0{,}00238}{3 \cdot 6{,}75} \approx 1{,}18 \cdot 10^{-4}; \quad v_2 \approx 1{,}05 \cdot 10^{-4}`, "Aplicamos la fórmula a cada tiempo.", "a) Velocidades"), fig: { from: 0 } },
      s(r`v_3 \approx 8{,}01 \cdot 10^{-5}; \quad v_4 \approx 6{,}33 \cdot 10^{-5}; \quad v_5 \approx 4{,}35 \cdot 10^{-5}`, "Igual con los otros tres, en mol por litro y segundo."),
      s(r`m = \dfrac{\ln(v_1/v_5)}{\ln(0{,}006/0{,}002)} = \dfrac{\ln 2{,}70}{\ln 3} \approx 0{,}90 \approx 1`, "Comparamos los extremos con logaritmos.", "b) Orden"),
      { ...s(r`k = \dfrac{v}{[IO_3^-]} \approx 0{,}0196;\; 0{,}0211;\; 0{,}0200;\; 0{,}0211;\; 0{,}0217`, "Calculamos k en cada ensayo, con orden 1.", "c) Constante"), fig: { from: 3 } },
      s(r`\bar{k} \approx 0{,}021\;\text{s}^{-1}`, "Hacemos la media. El bisulfito, fijo, va dentro de esta k."),
    ],
    answer: "orden 1 en yodato; k ≈ 0,021 s⁻¹",
    answerTex: r`v = k[IO_3^-];\; k \approx 0{,}021\;\text{s}^{-1}`,
  },
  {
    title: "Diez grados más", level: "basico", lesson: 3, kind: ARR,
    statement: "Una reacción tiene Ea = 52,9 kJ/mol. ¿Por cuánto se multiplica su velocidad al pasar de 300 K a 310 K con las mismas concentraciones? R = 8,314 J/(mol·K).",
    steps: [
      s(r`\ln\dfrac{k_2}{k_1} = \dfrac{E_a}{R}\left(\dfrac{1}{T_1} - \dfrac{1}{T_2}\right) = \dfrac{52\,900}{8{,}314}\left(\dfrac{1}{300} - \dfrac{1}{310}\right)`, "Escribimos Arrhenius para las dos temperaturas, con Ea en J/mol."),
      s(r`\ln\dfrac{k_2}{k_1} \approx 6363 \cdot 1{,}075 \cdot 10^{-4} \approx 0{,}684`, "Operamos."),
      s(r`\dfrac{v_2}{v_1} = \dfrac{k_2}{k_1} = e^{0{,}684} \approx 1{,}98`, "Quitamos el logaritmo: casi el doble."),
    ],
    answer: "la velocidad se multiplica por 1,98, casi el doble",
  },
  {
    title: "Yoduro de hidrógeno con platino", level: "medio", lesson: 3, kind: ARR, source: "Examen final",
    statement: "H₂(g) + I₂(g) → HI(g) tiene Ea = 184 kJ/mol; con platino, 59 kJ/mol. Entalpías de formación: HI(g), 25,9 kJ/mol; I₂(g), 62,44 kJ/mol. R = 8,31 J/(mol·K) y el factor de frecuencia no cambia. a) Ajusta la reacción. b) ¿Cuánto aumenta la velocidad a 600 K con el catalizador? c) Dibuja el perfil con y sin catalizador, con Ea y ΔH.",
    datos: true,
    steps: [
      s(r`H_2 + I_2 \rightarrow 2\,HI`, "Ajustamos: salen dos moléculas de HI.", "a) Ajuste"),
      s(r`\ln\dfrac{k_{cat}}{k} = \dfrac{E_a - E_{a,cat}}{RT} = \dfrac{(184 - 59)\cdot 10^{3}}{8{,}31 \cdot 600} \approx 25{,}07`, "Dividimos las dos ecuaciones de Arrhenius: el factor A se va.", "b) Aumento de velocidad"),
      s(r`\dfrac{v_{cat}}{v} = \dfrac{k_{cat}}{k} = e^{25{,}07} \approx 7{,}7 \cdot 10^{10}`, "Con las mismas concentraciones, v cambia como k."),
      { ...s(r`\Delta H = 2\,\Delta H_f(HI) - \Delta H_f(I_2) = 2 \cdot 25{,}9 - 62{,}44 = -10{,}64\;\text{kJ}`, "Productos menos reactivos; el H₂ tiene entalpía de formación cero.", "c) Perfil"), fig: { from: 3 } },
      { ...s(r`E_{a} = 184 \;\text{kJ}; \quad E_{a,cat} = 59\;\text{kJ}`, "Dibujamos dos cimas sobre el nivel de los reactivos."), fig: { from: 4 } },
      { ...s(r`\Delta H = 51{,}8 - 62{,}44 \approx -10{,}6\;\text{kJ}`, "Los dos caminos acaban en el mismo nivel: ΔH no cambia."), fig: { from: 5 } },
    ],
    answer: "velocidad multiplicada por 7,7·10¹⁰; ΔH = −10,6 kJ",
    answerTex: r`\dfrac{v_{cat}}{v} \approx 7{,}7 \cdot 10^{10};\; \Delta H \approx -10{,}6\;\text{kJ}`,
  },
  {
    title: "Dos mecanismos según la temperatura", level: "medio", lesson: 4, kind: MEC, source: "Examen final",
    statement: "Para NO₂ + CO → CO₂ + NO se mide v = k[NO₂]² por debajo de 500 K y v = k[NO₂][CO] por encima. Se proponen dos mecanismos: a) una sola etapa, NO₂ + CO → CO₂ + NO; b) NO₂ + NO₂ → NO₃ + NO (lenta) y NO₃ + CO ⇌ NO₂ + CO₂ (rápida). ¿Cuál actúa en cada intervalo? Justifícalo.",
    datos: true,
    steps: [
      { ...s(r`v_a = k\,[NO_2]\,[CO]`, "En a) la etapa es elemental: los exponentes son sus coeficientes.", "Mecanismo a)"), fig: { from: 0 } },
      { ...s(r`v_b = v_{lenta} = k\,[NO_2]^2`, "En b) manda la etapa lenta, donde chocan dos NO₂.", "Mecanismo b)"), fig: { from: 1 } },
      s(r`NO_2 + NO_2 + NO_3 + CO \rightarrow NO_3 + NO + NO_2 + CO_2 \;\Rightarrow\; NO_2 + CO \rightarrow NO + CO_2`, "Comprobamos que b) suma la reacción global."),
      { ...s(r`T < 500\,\text{K}\text{: mecanismo b}; \quad T > 500\,\text{K}\text{: mecanismo a}`, "Asignamos a cada intervalo el que predice lo medido.", "Conclusión"), fig: { from: 3 } },
    ],
    answer: "por debajo de 500 K actúa b); por encima, a)",
  },
  {
    title: "Cloruro de nitrosilo", level: "medio", lesson: 5, kind: PRE,
    statement: "Para 2 NO + Cl₂ → 2 NOCl se propone: NO + Cl₂ ⇌ NOCl₂ (rápida) y NOCl₂ + NO → 2 NOCl (lenta). Deduce la ecuación de velocidad y el orden total.",
    steps: [
      s(r`v = k_2\,[NOCl_2]\,[NO]`, "Escribimos la velocidad de la etapa lenta."),
      s(r`k_1[NO][Cl_2] = k_{-1}[NOCl_2] \;\Rightarrow\; [NOCl_2] = K\,[NO][Cl_2]`, "La primera etapa está en equilibrio: despejamos el intermedio."),
      s(r`v = k_2 K\,[NO]^2[Cl_2] = k\,[NO]^2[Cl_2]`, "Sustituimos y juntamos las constantes."),
      s(r`2 + 1 = 3`, "Sumamos los exponentes."),
    ],
    answer: "v = k[NO]²[Cl₂]; orden total 3",
    answerTex: r`v = k\,[NO]^2[Cl_2];\; \text{orden }3`,
  },
  {
    title: "Reducción del NO con hidrógeno", level: "medio", lesson: 5, kind: PRE, source: "Examen final",
    statement: "El H₂ reduce al NO a N₂ y agua por este mecanismo: 1) 2 NO ⇌ N₂O₂ (equilibrio rápido); 2) N₂O₂ + H₂ → N₂O + H₂O; 3) N₂O + H₂ → N₂ + H₂O. La energía de activación de la etapa 2 es mayor que la de la 3. a) Indica la molecularidad de cada etapa. b) Escribe la reacción global y la ecuación de velocidad.",
    datos: true,
    steps: [
      { ...s(r`1\text{: }2\,NO; \quad 2\text{: }N_2O_2 + H_2; \quad 3\text{: }N_2O + H_2`, "En cada etapa chocan dos moléculas: las tres son bimoleculares.", "a) Molecularidad"), fig: { from: 0 } },
      { ...s(r`2\,NO + 2\,H_2 \rightarrow N_2 + 2\,H_2O`, "Sumamos las etapas y tachamos N₂O₂ y N₂O.", "b) Global y velocidad"), fig: { from: 1 } },
      { ...s(r`E_a(2) > E_a(3) \;\Rightarrow\; v = k_2\,[N_2O_2]\,[H_2]`, "La etapa con más energía de activación es la lenta."), fig: { from: 2 } },
      s(r`k_1[NO]^2 = k_{-1}[N_2O_2] \;\Rightarrow\; [N_2O_2] = \dfrac{k_1}{k_{-1}}[NO]^2`, "La etapa 1 está en equilibrio: despejamos el intermedio."),
      { ...s(r`v = k_2\dfrac{k_1}{k_{-1}}[NO]^2[H_2] = k\,[NO]^2[H_2]`, "Sustituimos."), fig: { from: 4 } },
    ],
    answer: "bimoleculares; 2 NO + 2 H₂ → N₂ + 2 H₂O; v = k[NO]²[H₂]",
    answerTex: r`2\,NO + 2\,H_2 \rightarrow N_2 + 2\,H_2O;\; v = k\,[NO]^2[H_2]`,
  },
  {
    title: "Hidrógeno y yodo: orden un medio", level: "reto", lesson: 5, kind: PRE, source: "Examen final",
    statement: tabla("Para la reacción en fase gas entre H₂ e I₂ se mide (mol/L y mol/(L·s)) la tabla. a) Halla los órdenes. b) Escribe la ecuación y calcula k. c) Halla v con [H₂] = 0,2 M y [I₂] = 0,03 M. d) Comprueba el mecanismo: I₂ ⇌ 2 I (rápida); I + H₂ → HI + H (lenta); I + H → HI (rápida).",
      ["[H₂]", "[I₂]", "v"], [["1,2·10⁻³", "2,6·10⁻⁴", "6,2·10⁻⁶"], ["2,9·10⁻³", "2,6·10⁻⁴", "1,50·10⁻⁵"], ["1,2·10⁻³", "5,9·10⁻⁴", "9,3·10⁻⁶"]]),
    steps: [
      s(r`m = \dfrac{\ln(15{,}0/6{,}2)}{\ln(2{,}9/1{,}2)} \approx 1`, "En 1 y 2 solo cambia H₂.", "a) Órdenes"),
      s(r`n = \dfrac{\ln(9{,}3/6{,}2)}{\ln(5{,}9/2{,}6)} = \dfrac{0{,}405}{0{,}819} \approx 0{,}5`, "En 1 y 3 solo cambia I₂."),
      s(r`v = k\,[H_2]\,[I_2]^{1/2}`, "Escribimos la ecuación.", "b) Ecuación y k"),
      s(r`k = \dfrac{6{,}2 \cdot 10^{-6}}{1{,}2 \cdot 10^{-3} \cdot \sqrt{2{,}6 \cdot 10^{-4}}} \approx 0{,}32\;\text{L}^{1/2}\,\text{mol}^{-1/2}\,\text{s}^{-1}`, "Despejamos k con el primer ensayo."),
      s(r`v = 0{,}32 \cdot 0{,}2 \cdot \sqrt{0{,}03} \approx 1{,}1 \cdot 10^{-2}\;\text{mol}\,\text{L}^{-1}\,\text{s}^{-1}`, "Sustituimos las concentraciones.", "c) Velocidad"),
      s(r`v = k_2\,[I]\,[H_2]`, "Velocidad de la etapa lenta.", "d) Mecanismo"),
      s(r`K = \dfrac{[I]^2}{[I_2]} \;\Rightarrow\; [I] = \sqrt{K\,[I_2]}`, "Despejamos el intermedio del equilibrio."),
      s(r`v = k_2\sqrt{K}\,[H_2]\,[I_2]^{1/2}`, "Coincide con la medida: el mecanismo es coherente."),
    ],
    answer: "v = k[H₂]√[I₂]; k ≈ 0,32; v ≈ 1,1·10⁻² mol/(L·s)",
    answerTex: r`v = k[H_2][I_2]^{1/2};\; k \approx 0{,}32;\; v \approx 1{,}1 \cdot 10^{-2}\;\text{mol}\,\text{L}^{-1}\,\text{s}^{-1}`,
  },
  ...delLibro(EJ_QUI, "qca6-ejercicios"),
];

const DIBUJOS: Record<string, ExerciseFigure> = {
  "El reloj de yodato": RelojYodato,
  "Yoduro de hidrógeno con platino": PerfilYodo,
  "Dos mecanismos según la temperatura": DosMecanismos,
  "Reducción del NO con hidrógeno": NoHidrogeno,
};
export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function CineticaEjercicios() {
  return <ExerciseNotebook id="qca6-ejercicios" title="Cinética" level="Química; Tema 6" exercises={EXERCISES} figures={FIGURES} />;
}
