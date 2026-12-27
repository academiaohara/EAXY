"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { CAL, q } from "../../uni-calc/dibujo";
import { Lienzo, T } from "../../uni-myt/dibujo";
import { TablaEq } from "../../uni-qui/equilibrio";
import { FUERTE, type Valoracion } from "../../uni-qui/tema8";
import { ACIDO, BASE, CurvaV, ReglaPH, VasoQ } from "../../uni-qui/tema8-piezas";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
const f = (step: ExerciseStep, from: number): ExerciseStep => ({ ...step, fig: { from } });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Tres afirmaciones sobre ácidos y bases", level: "basico", lesson: 1, kind: "Conceptos de ácido y base", source: "Examen final",
    statement: "Di si es verdadera o falsa cada afirmación y justifícalo. a) En $\\text{HCN} + \\text{OH}^- \\rightleftharpoons \\text{H}_2\\text{O} + \\text{CN}^-$, el OH⁻ es un ácido y el agua su base conjugada. b) El ion HCO₃⁻ es anfótero. c) Una disolución de Na₂CO₃ es básica porque su catión viene de una base fuerte.",
    steps: [
      s(r`\text{OH}^- + \text{H}^+ \rightarrow \text{H}_2\text{O}`, "a) Falsa: el OH⁻ capta un H⁺. Es la base y el agua es su ácido conjugado.", "a) El ion OH⁻"),
      s(r`\text{HCO}_3^- + \text{H}^+ \rightarrow \text{H}_2\text{CO}_3`, "b) El HCO₃⁻ puede captar un H⁺ y actuar de base.", "b) El ion HCO₃⁻"),
      s(r`\text{HCO}_3^- \rightarrow \text{CO}_3^{2-} + \text{H}^+`, "También puede cederlo y actuar de ácido: es anfótero. Verdadera."),
      s(r`\text{CO}_3^{2-} + \text{H}_2\text{O} \rightleftharpoons \text{HCO}_3^- + \text{OH}^-`, "c) Falsa: es básica porque el CO₃²⁻, anión de un ácido débil, se hidroliza. El Na⁺ no hace nada.", "c) El carbonato de sodio"),
    ],
    answer: "a) falsa; b) verdadera; c) falsa",
  },
  {
    title: "Una base con dos OH y un ácido muy diluido", level: "medio", lesson: 2, kind: "pH de ácidos y bases fuertes", source: "Examen final",
    statement: "Calcula el pH a 25 °C de: a) una disolución de Ca(OH)₂ 0,001 M; b) una disolución de HCl 10⁻⁸ M.",
    datos: true,
    steps: [
      s(r`[\text{OH}^-] = 2c = 2 \cdot 0{,}001 = 0{,}002\ \text{M}`, "La base es fuerte y cada fórmula suelta dos OH⁻.", "a) Hidróxido de calcio"),
      f(s(r`\text{pH} = 14 - \text{pOH} = 14 + \log 0{,}002 \approx 11{,}30`, "Del pOH pasamos al pH."), 0),
      s(r`[\text{H}^+] = c + \dfrac{K_w}{[\text{H}^+]} = 10^{-8} + \dfrac{10^{-14}}{[\text{H}^+]}`, "El ácido está tan diluido que hay que contar los H⁺ del agua.", "b) Ácido clorhídrico"),
      s(r`[\text{H}^+] = \dfrac{c + \sqrt{c^2 + 4K_w}}{2} = \dfrac{10^{-8} + \sqrt{10^{-16} + 4 \cdot 10^{-14}}}{2} \approx 1{,}05 \cdot 10^{-7}`, "Resolvemos la ecuación de segundo grado."),
      f(s(r`\text{pH} = -\log (1{,}05 \cdot 10^{-7}) \approx 6{,}98`, "Sale ligeramente ácida, como tiene que ser."), 4),
    ],
    answer: "a) 11,30; b) 6,98",
  },
  {
    title: "Sosa y vinagre a la misma concentración", level: "basico", lesson: 3, kind: "Ácidos y bases débiles",
    statement: "Calcula el pH de: a) NaOH 0,1 M; b) CH₃COOH 0,1 M, con $K_a = 1{,}8 \\cdot 10^{-5}$.",
    steps: [
      s(r`\text{pH} = 14 + \log [\text{OH}^-] = 14 + \log 0{,}1 = 13`, "La sosa es fuerte: [OH⁻] es su concentración.", "a) Base fuerte"),
      s(r`x \approx \sqrt{K_a\, c} = \sqrt{1{,}8 \cdot 10^{-5} \cdot 0{,}1} \approx 1{,}34 \cdot 10^{-3}\ \text{M}`, "El acético es débil: solo se ioniza x.", "b) Ácido débil"),
      s(r`\dfrac{x}{c} = \dfrac{1{,}34 \cdot 10^{-3}}{0{,}1} \approx 0{,}013`, "Es un 1,3 %, menos del 5 %: la aproximación vale."),
      s(r`\text{pH} = -\log x = -\log (1{,}34 \cdot 10^{-3}) \approx 2{,}87`, "Con la x calculada sacamos el pH."),
    ],
    answer: "13; 2,87", answerTex: r`13 \quad \text{y} \quad \approx 2{,}87`,
  },
  {
    title: "Una tableta de aspirina", level: "medio", lesson: 3, kind: "Ácidos y bases débiles", source: "Examen final",
    statement: "La aspirina es un ácido monoprótico débil HA, C₉H₈O₄ (M = 180 g/mol), con $K_a = 2{,}64 \\cdot 10^{-5}$. Se disuelve una tableta de 0,5 g hasta 100 mL. Calcula el pH y el grado de disociación.",
    datos: true,
    steps: [
      s(r`c = \dfrac{m}{M\,V} = \dfrac{0{,}5}{180 \cdot 0{,}100} \approx 0{,}0278\ \text{M}`, "Primero, la concentración."),
      f(s(r`K_a = \dfrac{x^2}{c - x} \Rightarrow 2{,}64 \cdot 10^{-5} = \dfrac{x^2}{0{,}0278 - x}`, "Planteamos la tabla del ácido débil."), 1),
      s(r`x = \dfrac{-K_a + \sqrt{K_a^2 + 4K_a c}}{2} \approx 8{,}43 \cdot 10^{-4}\ \text{M}`, "Resolvemos la ecuación de segundo grado."),
      s(r`\text{pH} = -\log x = -\log (8{,}43 \cdot 10^{-4}) \approx 3{,}07`, "La x es la concentración de H⁺."),
      f(s(r`\alpha = \dfrac{x}{c} = \dfrac{8{,}43 \cdot 10^{-4}}{0{,}0278} \approx 0{,}030`, "Fracción ionizada: un 3,0 %."), 5),
    ],
    answer: "pH 3,07; α ≈ 3,0 %", answerTex: r`\text{pH} \approx 3{,}07 ; \quad \alpha \approx 3{,}0\ \%`,
  },
  {
    title: "Amoniaco diluido veinte veces", level: "medio", lesson: 3, kind: "Ácidos y bases débiles", source: "Examen final",
    statement: "Se toman 25 mL de NH₃ 0,20 M y se diluyen con agua hasta 500 mL a 25 °C. Calcula la concentración final y el pH. $K_b = 1{,}8 \\cdot 10^{-5}$.",
    datos: true,
    steps: [
      f(s(r`c_2 = \dfrac{c_1 V_1}{V_2} = \dfrac{0{,}20 \cdot 25}{500} = 0{,}010\ \text{M}`, "Al diluir no cambian los moles.", "a) Concentración"), 1),
      s(r`x = [\text{OH}^-] \approx \sqrt{K_b\, c} = \sqrt{1{,}8 \cdot 10^{-5} \cdot 0{,}010} \approx 4{,}2 \cdot 10^{-4}`, "Es una base débil: x es la concentración de OH⁻.", "b) pH"),
      s(r`\text{pOH} = -\log (4{,}2 \cdot 10^{-4}) \approx 3{,}37`, "x/c es un 4,2 %, así que la aproximación vale."),
      f(s(r`\text{pH} = 14 - \text{pOH} = 14 - 3{,}37 \approx 10{,}6`, "Pasamos al pH."), 4),
    ],
    answer: "0,010 M; pH 10,6", answerTex: r`0{,}010\ \text{M} ; \quad \text{pH} \approx 10{,}6`,
  },
  {
    title: "Amoniaco comercial diluido", level: "reto", lesson: 3, kind: "Ácidos y bases débiles", source: "Examen final",
    statement: "Se toman 10 mL de amoniaco al 10 % en masa (densidad 0,98 g/mL) y se diluyen hasta 1 L. Calcula el pH y el grado de disociación. $K_b = 1{,}8 \\cdot 10^{-5}$; N = 14; H = 1.",
    datos: true,
    steps: [
      s(r`m = V d \cdot 0{,}10 = 10 \cdot 0{,}98 \cdot 0{,}10 = 0{,}98\ \text{g}`, "Masa de NH₃ que hay en los 10 mL."),
      f(s(r`c = \dfrac{m}{M\,V} = \dfrac{0{,}98}{17 \cdot 1} \approx 0{,}0576\ \text{M}`, "Concentración tras diluir a 1 L."), 2),
      s(r`x = [\text{OH}^-] \approx \sqrt{K_b\, c} = \sqrt{1{,}8 \cdot 10^{-5} \cdot 0{,}0576} \approx 1{,}02 \cdot 10^{-3}`, "Base débil con tabla y aproximación."),
      f(s(r`\text{pH} = 14 + \log (1{,}02 \cdot 10^{-3}) \approx 11{,}0`, "Del pOH, 2,99, pasamos al pH."), 4),
      s(r`\alpha = \dfrac{x}{c} = \dfrac{1{,}02 \cdot 10^{-3}}{0{,}0576} \approx 0{,}018`, "Se ioniza un 1,8 %: la aproximación era buena."),
    ],
    answer: "pH 11,0; α ≈ 1,8 %", answerTex: r`\text{pH} \approx 11{,}0 ; \quad \alpha \approx 1{,}8\ \%`,
  },
  {
    title: "Una sal para llegar a pH 9,23", level: "reto", lesson: 4, kind: "Hidrólisis de sales", source: "Examen final",
    statement: "Se quiere preparar una disolución de pH 9,23 con una de estas sales: KCl, NH₄Cl o CH₃COOK. ¿Cuál sirve y con qué concentración? Escribe la hidrólisis. $K_a(\\text{CH}_3\\text{COOH}) = 1{,}8 \\cdot 10^{-5}$.",
    datos: true,
    steps: [
      s(r`\text{NH}_4^+ + \text{H}_2\text{O} \rightleftharpoons \text{NH}_3 + \text{H}_3\text{O}^+`, "KCl da disolución neutra y NH₄Cl ácida: ninguna sirve.", "a) Qué sal"),
      f(s(r`\text{CH}_3\text{COO}^- + \text{H}_2\text{O} \rightleftharpoons \text{CH}_3\text{COOH} + \text{OH}^-`, "El acetato de potasio da disolución básica: es la sal que buscamos."), 2),
      s(r`[\text{OH}^-] = 10^{-(14 - 9{,}23)} = 10^{-4{,}77} \approx 1{,}70 \cdot 10^{-5}\ \text{M}`, "Del pH que queremos sacamos x.", "b) Concentración"),
      s(r`K_b = \dfrac{K_w}{K_a} = \dfrac{10^{-14}}{1{,}8 \cdot 10^{-5}} \approx 5{,}56 \cdot 10^{-10}`, "Constante del ion acetato."),
      f(s(r`c = \dfrac{x^2}{K_b} + x = \dfrac{(1{,}70 \cdot 10^{-5})^2}{5{,}56 \cdot 10^{-10}} + 1{,}70 \cdot 10^{-5} \approx 0{,}52\ \text{M}`, "Despejamos la concentración de sal."), 5),
    ],
    answer: "CH₃COOK 0,52 M", answerTex: r`\text{CH}_3\text{COOK} ; \quad 0{,}52\ \text{M}`,
  },
  {
    title: "Cuánto ácido había en el matraz", level: "basico", lesson: 5, kind: "Neutralización y equivalencia",
    statement: "Se valoran 10 mL de HCl de concentración desconocida con NaOH 0,1 M usando fenolftaleína. El color cambia al añadir 10 mL. a) Calcula la concentración del ácido. b) ¿Qué color se ve antes y después?",
    datos: true,
    steps: [
      s(r`n_b = M_b V_b = 0{,}1 \cdot 10 = 1\ \text{mmol}`, "Moles de base gastados.", "a) Concentración"),
      f(s(r`M_a = \dfrac{n_b}{V_a} = \dfrac{1}{10} = 0{,}1\ \text{M}`, "Ácido y base reaccionan mol a mol."), 2),
      f(s(r`\text{HCl} + \text{NaOH} \rightarrow \text{NaCl} + \text{H}_2\text{O}`, "La fenolftaleína es incolora en medio ácido y se vuelve rosa al sobrar la primera gota de base.", "b) Color"), 3),
    ],
    answer: "0,1 M; de incoloro a rosa",
  },
  {
    title: "Neutralizar ácido cianhídrico con potasa", level: "medio", lesson: 5, kind: "Neutralización y equivalencia", source: "Examen final",
    statement: "Se neutralizan 400 mL de HCN 0,10 M con KOH sólido, sin que cambie el volumen. $K_a = 4{,}6 \\cdot 10^{-10}$; K = 39,1; O = 16; C = 12; N = 14; H = 1. Calcula: a) el pH inicial; b) la masa de KOH; c) la masa de KCN formada; d) el pH en la equivalencia.",
    datos: true,
    steps: [
      s(r`\text{pH} = -\log \sqrt{K_a\, c} = -\log \sqrt{4{,}6 \cdot 10^{-10} \cdot 0{,}10} \approx 5{,}17`, "Al principio solo hay el ácido débil.", "a) pH inicial"),
      f(s(r`m = cVM = 0{,}10 \cdot 0{,}400 \cdot 56{,}1 \approx 2{,}24\ \text{g}`, "Hacen falta tantos moles de KOH como de HCN: 0,040.", "b) Masa de KOH"), 2),
      s(r`m = nM = 0{,}040 \cdot 65{,}1 \approx 2{,}60\ \text{g}`, "Se forman 0,040 mol de KCN.", "c) Masa de KCN"),
      s(r`K_b = \dfrac{K_w}{K_a} = \dfrac{10^{-14}}{4{,}6 \cdot 10^{-10}} \approx 2{,}17 \cdot 10^{-5}`, "Queda CN⁻ 0,10 M, que se hidroliza.", "d) pH en la equivalencia"),
      s(r`[\text{OH}^-] \approx \sqrt{K_b\, c} = \sqrt{2{,}17 \cdot 10^{-5} \cdot 0{,}10} \approx 1{,}47 \cdot 10^{-3}`, "Base débil con la concentración de la sal."),
      f(s(r`\text{pH} = 14 + \log (1{,}47 \cdot 10^{-3}) \approx 11{,}17`, "La disolución final es claramente básica."), 6),
    ],
    answer: "5,17; 2,24 g; 2,60 g; 11,17",
  },
  {
    title: "Del pH al ácido acético y a su neutralización", level: "reto", lesson: 5, kind: "Neutralización y equivalencia", source: "Examen final",
    statement: "Se diluye ácido acético hasta un pH de 3,0 y un volumen de 0,400 L. $K_a = 1{,}8 \\cdot 10^{-5}$; M = 60 g/mol. Calcula: a) la concentración y la masa de ácido; b) el grado de disociación; c) el volumen de NaOH 1,00 M que lo neutraliza; d) el pH en ese punto.",
    datos: true,
    steps: [
      f(s(r`c = \dfrac{x^2}{K_a} + x = \dfrac{(10^{-3})^2}{1{,}8 \cdot 10^{-5}} + 10^{-3} \approx 0{,}0566\ \text{M}`, "El pH da x = 10⁻³; despejamos la concentración inicial.", "a) Concentración y masa"), 1),
      s(r`m = cVM = 0{,}0566 \cdot 0{,}400 \cdot 60 \approx 1{,}36\ \text{g}`, "Masa de ácido disuelta."),
      s(r`\alpha = \dfrac{x}{c} = \dfrac{10^{-3}}{0{,}0566} \approx 0{,}0177`, "Se ioniza un 1,77 %.", "b) Grado de disociación"),
      f(s(r`V_b = \dfrac{cV}{M_b} = \dfrac{0{,}0566 \cdot 400}{1{,}00} \approx 22{,}6\ \text{mL}`, "La base neutraliza todo el ácido, ionizado o no.", "c) Volumen de NaOH"), 4),
      s(r`c_s = \dfrac{n}{V_t} = \dfrac{22{,}6}{400 + 22{,}6} \approx 0{,}0535\ \text{M}`, "El acetato queda en el volumen total.", "d) pH en la equivalencia"),
      s(r`[\text{OH}^-] \approx \sqrt{\dfrac{K_w}{K_a}\, c_s} = \sqrt{5{,}56 \cdot 10^{-10} \cdot 0{,}0535} \approx 5{,}45 \cdot 10^{-6}`, "Hidrólisis del acetato."),
      f(s(r`\text{pH} = 14 + \log (5{,}45 \cdot 10^{-6}) \approx 8{,}74`, "Básico, como toda sal de ácido débil y base fuerte."), 7),
    ],
    answer: "0,0566 M; 1,36 g; 1,77 %; 22,6 mL; pH 8,74",
  },
  {
    title: "Dos indicadores para un punto final en pH 5", level: "basico", lesson: 6, kind: "Valoración e indicadores", source: "Examen final",
    statement: "En una valoración el punto final está hacia pH 5. Se afirma que sirve el verde de bromocresol (vira de 3,8 a 5,4) pero no el rojo de metilo (vira de 4,2 a 6,3). ¿Es cierto?",
    datos: true,
    steps: [
      f(s(r`3{,}8 < 5 < 5{,}4`, "El pH 5 cae dentro del viraje del verde de bromocresol."), 1),
      f(s(r`4{,}2 < 5 < 6{,}3`, "También cae dentro del viraje del rojo de metilo. La afirmación es falsa: sirven los dos."), 2),
    ],
    answer: "Falsa: sirven los dos",
  },
  {
    title: "Antes y después de la equivalencia", level: "medio", lesson: 6, kind: "Valoración e indicadores", source: "Examen final",
    statement: "Se valoran 25 mL de HCl 0,10 M con NaOH 0,10 M. Calcula el pH después de añadir: a) 20 mL de base; b) 30 mL de base.",
    datos: true,
    steps: [
      s(r`n_a - n_b = 0{,}10 \cdot 25 - 0{,}10 \cdot 20 = 0{,}5\ \text{mmol}`, "Con 20 mL todavía sobra ácido.", "a) 20 mL"),
      f(s(r`\text{pH} = -\log \dfrac{n_a - n_b}{V_a + V_b} = -\log \dfrac{0{,}5}{45} \approx 1{,}95`, "Lo repartimos en el volumen total."), 2),
      s(r`n_b - n_a = 0{,}10 \cdot 30 - 0{,}10 \cdot 25 = 0{,}5\ \text{mmol}`, "Con 30 mL ya sobra base.", "b) 30 mL"),
      s(r`[\text{OH}^-] = \dfrac{0{,}5}{55} \approx 9{,}09 \cdot 10^{-3}\ \text{M}`, "Ahora el volumen total es 55 mL."),
      f(s(r`\text{pH} = 14 + \log (9{,}09 \cdot 10^{-3}) \approx 11{,}96`, "Es prácticamente pH 12."), 5),
    ],
    answer: "a) 1,95; b) 11,96",
  },
  {
    title: "Una reguladora de acético y acetato", level: "basico", lesson: 7, kind: "Disoluciones reguladoras",
    statement: "Un litro de disolución contiene $0{,}20$ mol de ácido acético y $0{,}30$ mol de acetato de sodio; $K_a = 1{,}8 \\cdot 10^{-5}$. a) Calcula el pH. b) Calcula el pH tras añadir $0{,}050$ mol de NaOH sin cambiar el volumen.",
    steps: [
      { tex: String.raw`\text{p}K_a = -\log (1{,}8 \cdot 10^{-5}) = 4{,}74`, say: "Pasamos la constante a pKa.", part: "a) pH inicial" },
      { tex: String.raw`\text{pH} = 4{,}74 + \log \dfrac{0{,}30}{0{,}20} = 4{,}92`, say: "Henderson y Hasselbalch con los moles." },
      { tex: String.raw`\text{HA} + \text{OH}^- \rightarrow \text{A}^- + \text{H}_2\text{O}: \quad n_a = 0{,}15; \ n_b = 0{,}35`, say: "La sosa gasta ácido y crea acetato.", part: "b) Con NaOH" },
      { tex: String.raw`\text{pH} = 4{,}74 + \log \dfrac{0{,}35}{0{,}15} = 5{,}11`, say: "El pH apenas sube 0,19 unidades." },
    ],
    answer: "a) 4,92; b) 5,11", answerTex: String.raw`\text{pH} = 4{,}92; \quad \text{pH}' = 5{,}11`,
  },
  {
    title: "Preparar una reguladora de pH 9", level: "medio", lesson: 7, kind: "Disoluciones reguladoras",
    statement: "¿Qué masa de $\\text{NH}_4\\text{Cl}$ hay que añadir a $500$ mL de $\\text{NH}_3$ $0{,}10$ M para tener pH $9{,}00$? $K_b = 1{,}8 \\cdot 10^{-5}$; $M = 53{,}5$ g/mol. No cambia el volumen.",
    steps: [
      { tex: String.raw`\text{p}K_a = 14 - 4{,}74 = 9{,}26`, say: "El pKa del par amonio y amoniaco." },
      { tex: String.raw`9{,}00 = 9{,}26 + \log \dfrac{n_b}{n_a}`, say: "Planteamos el pH pedido." },
      { tex: String.raw`\dfrac{n_b}{n_a} = 10^{-0{,}26} \approx 0{,}556`, say: "Tiene que haber más ácido que base." },
      { tex: String.raw`n_a = \dfrac{0{,}500 \cdot 0{,}10}{0{,}556} = 0{,}090`, say: "Los moles de amoniaco son 0,050." },
      { tex: String.raw`m = 0{,}090 \cdot 53{,}5 = 4{,}8 \ \text{g}`, say: "Pasamos a gramos." },
    ],
    answer: "≈ 4,8 g de NH₄Cl", answerTex: String.raw`m \approx 4{,}8 \ \text{g}`,
  },
];

const Rev = ({ beat, lineas, y, paso = 30 }: { beat: number; lineas: readonly (readonly [number, string])[]; y: number; paso?: number }) => (
  <g>{lineas.map(([k, t], i) => (beat >= k ? <T key={t} x={240} y={y + i * paso} size={19} bold>{t}</T> : null))}</g>
);

function dilucion(de: [string, string], a: [string, string], lineas: readonly (readonly [number, string])[]): ExerciseFigure {
  return function Dilucion({ beat }) {
    return (
      <Lienzo label="Dilución con agua">
        <VasoQ x={80} y={40} w={80} h={90} nivel={0.5} color="#93c5fd" t={de[0]} sub={de[1]} />
        <line x1={190} x2={270} y1={88} y2={88} stroke={CAL.ink} strokeWidth={3} />
        <path d="M 284 88 l -16 -9 v 18 Z" fill={CAL.ink} />
        <T x={234} y={70} size={17}>+ agua</T>
        <VasoQ x={310} y={40} w={110} h={90} nivel={0.85} color="#dbeafe" t={a[0]} sub={a[1]} />
        <Rev beat={beat} lineas={lineas} y={232} />
      </Lienzo>
    );
  };
}

function tabla(titulo: string, especies: string[], inicio: string[], cambio: string[], equilibrio: string[], desde: number, lineas: readonly (readonly [number, string])[]): ExerciseFigure {
  return function Tabla({ beat }) {
    return (
      <Lienzo label="Tabla de equilibrio del ejercicio">
        <T x={240} y={30} size={20} bold>{titulo}</T>
        <TablaEq y={46} unidad="mol/L" especies={especies} inicio={inicio} cambio={cambio} equilibrio={equilibrio} filas={beat >= desde ? 3 : 1} />
        <Rev beat={beat} lineas={lineas} y={244} />
      </Lienzo>
    );
  };
}

function ReglaBases({ beat }: { beat: number }) {
  return (
    <Lienzo label="pH de las dos disoluciones">
      <T x={240} y={50} size={20} bold>a) Ca(OH)₂ 0,001 M; b) HCl 10⁻⁸ M</T>
      <ReglaPH y={150} marcas={[...(beat >= 2 ? [{ pH: 11.3, t: "a) 11,30", color: BASE }] : []), ...(beat >= 5 ? [{ pH: 6.98, t: "b) 6,98", color: ACIDO, abajo: true }] : [])]} />
    </Lienzo>
  );
}

function ReglaSal({ beat }: { beat: number }) {
  return (
    <Lienzo label="El pH que se busca">
      <T x={240} y={50} size={20} bold>KCl; NH₄Cl; CH₃COOK</T>
      <ReglaPH y={140} marcas={[{ pH: 9.23, t: "meta 9,23", color: CAL.p }]} />
      <Rev beat={beat} y={236} lineas={[[1, "KCl neutra; NH₄Cl ácida"], [2, "CH₃COOK: básica"], [5, "CH₃COOK 0,52 M"]]} />
    </Lienzo>
  );
}

function Bureta({ beat }: { beat: number }) {
  const rosa = beat >= 3;
  return (
    <Lienzo label="Bureta con sosa sobre el matraz con ácido">
      <rect x={106} y={20} width={28} height={150} fill="#dbeafe" stroke={CAL.ink} strokeWidth={2} />
      <path d="M 112 170 L 118 196 H 122 L 128 170 Z" fill="#dbeafe" stroke={CAL.ink} strokeWidth={2} />
      <path d="M 104 206 V 232 L 70 300 H 170 L 136 232 V 206" fill="none" stroke={CAL.ink} strokeWidth={2.4} />
      <path d="M 90 262 L 72 298 H 168 L 150 262 Z" fill={rosa ? "#f9a8d4" : "#f4f4f5"} />
      <T x={250} y={70} size={19} anchor="start" bold color={BASE}>NaOH 0,1 M</T>
      <T x={250} y={96} size={18} anchor="start">gastados 10 mL</T>
      <T x={250} y={246} size={19} anchor="start" bold color={ACIDO}>HCl; 10 mL</T>
      <T x={250} y={272} size={18} anchor="start">{beat >= 2 ? "0,1 M" : "¿concentración?"}</T>
      {rosa && <T x={250} y={298} size={18} anchor="start" bold color="#be185d">rosa: fin</T>}
    </Lienzo>
  );
}

function Cianhidrico({ beat }: { beat: number }) {
  return (
    <Lienzo label="Ácido cianhídrico neutralizado con potasa">
      <VasoQ x={40} y={50} w={110} h={130} nivel={0.7} color="#fecaca" t="HCN 0,10 M" sub="400 mL" />
      <T x={240} y={100} size={18} bold>+ KOH sólido</T>
      <line x1={188} x2={282} y1={120} y2={120} stroke={CAL.ink} strokeWidth={3} />
      <path d="M 296 120 l -16 -9 v 18 Z" fill={CAL.ink} />
      <VasoQ x={320} y={50} w={110} h={130} nivel={0.7} color={beat >= 2 ? "#bfdbfe" : "#f4f4f5"} t={beat >= 3 ? "KCN 0,10 M" : "final"} sub="400 mL" />
      <Rev beat={beat} y={262} lineas={[[1, "pH inicial 5,17"], [6, "pH en la equivalencia 11,17"]]} />
    </Lienzo>
  );
}

function Indicadores({ beat }: { beat: number }) {
  const x = (pH: number) => q(40 + ((pH - 3) / 4) * 400);
  const banda = (a: number, b: number, y: number, t: string, color: string, lado: "izq" | "der") => (
    <g>
      <rect x={x(a)} y={y} width={q(x(b) - x(a))} height={40} rx={8} fill={color} stroke={CAL.ink} strokeWidth={1.6} />
      <T x={lado === "izq" ? q(x(a) - 8) : q(x(b) + 8)} y={y + 26} size={16} bold anchor={lado === "izq" ? "end" : "start"}>{t}</T>
    </g>
  );
  return (
    <Lienzo label="Intervalos de viraje y punto final">
      {banda(3.8, 5.4, 60, "verde de bromocresol", "#bbf7d0", "der")}
      {banda(4.2, 6.3, 130, "rojo de metilo", "#fecaca", "izq")}
      <line x1={x(5)} x2={x(5)} y1={40} y2={224} stroke={CAL.p} strokeWidth={3} strokeDasharray="7 5" />
      <T x={x(5)} y={30} size={18} bold color={CAL.p}>punto final: pH 5</T>
      <line x1={40} x2={440} y1={230} y2={230} stroke={CAL.axis} strokeWidth={3} />
      {[3, 4, 5, 6, 7].map((v) => <T key={v} x={x(v)} y={254} size={16}>{String(v)}</T>)}
      <Rev beat={beat} y={294} lineas={[[2, "los dos contienen el pH 5"]]} />
    </Lienzo>
  );
}

const V25: Valoracion = { ...FUERTE, va: 25 };
function CurvaFuerte({ beat }: { beat: number }) {
  return <CurvaV v={V25} punto={beat >= 5 ? 30 : beat >= 2 ? 20 : undefined} decimales={2} etiqueta="Valoración de 25 mL de HCl 0,10 M" />;
}

function Acetico({ beat }: { beat: number }) {
  return (
    <Lienzo label="Datos y resultados del ácido acético">
      <VasoQ x={40} y={50} w={110} h={150} nivel={0.7} color="#fecaca" t="CH₃COOH" sub="0,400 L" />
      <T x={300} y={70} size={20} bold>pH = 3,0</T>
      {([[1, "c = 0,0566 M"], [2, "1,36 g"], [3, "α = 1,77 %"], [4, "22,6 mL de NaOH"], [7, "pH final 8,74"]] as const).map(([k, t], i) =>
        beat >= k ? <T key={t} x={300} y={112 + i * 36} size={19}>{t}</T> : null)}
    </Lienzo>
  );
}

const DIBUJOS: Record<string, ExerciseFigure> = {
  "Una base con dos OH y un ácido muy diluido": ReglaBases,
  "Una tableta de aspirina": tabla("HA ⇌ H⁺ + A⁻", ["HA", "H⁺", "A⁻"], ["0,0278", "0", "0"], ["−x", "+x", "+x"], ["0,0278 − x", "x", "x"], 2, [[4, "pH = 3,07"], [5, "α = 3,0 %"]]),
  "Amoniaco diluido veinte veces": dilucion(["0,20 M", "25 mL"], ["NH₃", "500 mL"], [[1, "c = 0,010 M"], [4, "pH = 10,6"]]),
  "Amoniaco comercial diluido": dilucion(["10 % en masa", "10 mL"], ["NH₃", "1 L"], [[2, "c = 0,0576 M"], [4, "pH = 11,0"]]),
  "Una sal para llegar a pH 9,23": ReglaSal,
  "Cuánto ácido había en el matraz": Bureta,
  "Neutralizar ácido cianhídrico con potasa": Cianhidrico,
  "Del pH al ácido acético y a su neutralización": Acetico,
  "Dos indicadores para un punto final en pH 5": Indicadores,
  "Antes y después de la equivalencia": CurvaFuerte,
};

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function AcidosBasesEjercicios() {
  return <ExerciseNotebook id="qca8-ejercicios" title="Ácidos y bases" level="Química; Tema 8" exercises={EXERCISES} figures={FIGURES} />;
}
