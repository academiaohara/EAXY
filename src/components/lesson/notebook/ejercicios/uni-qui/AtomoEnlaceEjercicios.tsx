"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_QUI } from "../../uni-extra/ej-qui";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { FigCuatro, FigIones, FigNH2Cl, FigNH3SF4, FigNOCl, FigPH3SF6, FigSF4, FigSulfato, FigTabla } from "./AtomoEnlaceFiguras";

const r = String.raw;
const s = (tex: string, say: string, part?: string, from?: number): ExerciseStep => ({ tex, say, ...(part ? { part } : {}), ...(from === undefined ? {} : { fig: { from } }) });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Partículas de un ion y una subcapa", level: "basico", lesson: 1, kind: "Partículas y números cuánticos",
    statement: "Un ion se escribe $^{50}_{24}X^{2+}$. a) ¿Cuántos protones, neutrones y electrones tiene? b) ¿Cómo se llama la subcapa con $n = 5$ y $l = 1$, cuántos orbitales tiene y cuántos electrones admite? c) ¿Existe una subcapa con $n = 2$ y $l = 2$?",
    steps: [
      s(r`p = Z = 24`, "El número de abajo es Z: los protones.", "a) Partículas"),
      s(r`N = A - Z = 50 - 24 = 26`, "Restamos los protones al número másico."),
      s(r`N_{e} = Z - q = 24 - 2 = 22`, "La carga 2+ indica dos electrones de menos."),
      s(r`5p: \; 2l+1 = 3 \text{ orbitales}; \quad 3 \cdot 2 = 6 \text{ electrones}`, "l = 1 es una subcapa p, y m vale −1, 0 y 1.", "b) Subcapa"),
      s(r`l \le n-1 = 1 \Rightarrow l = 2 \text{ no existe}`, "l no puede llegar a valer n.", "c) ¿Existe?"),
    ],
    answer: "24 protones, 26 neutrones y 22 electrones; 5p con 3 orbitales y 6 electrones; no existe",
  },
  {
    title: "Tres especies con los mismos electrones", level: "basico", lesson: 2, kind: "Configuración electrónica", source: "Examen parcial",
    statement: "Demuestra que $Mg^{2+}$, $Na^{+}$ y $Ne$ son isoelectrónicos. Datos: Z del Mg = 12, del Na = 11 y del Ne = 10.",
    steps: [
      s(r`Mg^{2+}: \; N_{e} = Z - q = 12 - 2 = 10`, "Quitamos dos electrones al magnesio."),
      s(r`Na^{+}: \; N_{e} = Z - q = 11 - 1 = 10`, "Quitamos uno al sodio."),
      s(r`Ne: \; N_{e} = Z = 10`, "El neón es neutro."),
      s(r`Mg^{2+}, Na^{+}, Ne: \; 1s^{2}\,2s^{2}\,2p^{6}`, "Los diez electrones se colocan igual: son isoelectrónicos."),
    ],
    answer: "Las tres tienen 10 electrones",
  },
  {
    title: "Electrones de valencia del estaño", level: "medio", lesson: 2, kind: "Configuración electrónica",
    statement: "El estaño tiene Z = 50. Escribe su configuración electrónica, di cuáles son sus orbitales y electrones de valencia y da la configuración de $Sn^{2+}$.",
    steps: [
      s(r`Sn: \; [Kr]\,4d^{10}\,5s^{2}\,5p^{2}`, "El gas noble anterior es el Kr, con 36 electrones; faltan 14.", "a) Átomo"),
      s(r`n_{val} = 2 + 2 = 4`, "Valencia: la capa 5, con los orbitales 5s y 5p.", "b) Valencia"),
      s(r`Sn^{2+}: \; [Kr]\,4d^{10}\,5s^{2}`, "Salen primero los dos electrones 5p.", "c) Ion"),
    ],
    answer: "4 electrones de valencia, en 5s y 5p",
  },
  {
    title: "Ordenar cuatro átomos", level: "medio", lesson: 3, kind: "Propiedades periódicas", source: "Examen final",
    statement: "Para C (Z = 6), Si (Z = 14), Ca (Z = 20) y Sr (Z = 38), ordena de menor a mayor, según las tendencias generales de la tabla: a) la primera energía de ionización; b) la afinidad electrónica en valor absoluto; c) el radio atómico.",
    datos: true,
    steps: [
      s(r`C\,(2.º, 14); \quad Si\,(3.º, 14); \quad Ca\,(4.º, 2); \quad Sr\,(5.º, 2)`, "Situamos cada átomo: periodo y grupo.", undefined, 0),
      s(r`Sr < Ca < Si < C`, "La ionización crece hacia arriba y hacia la derecha.", "a) Ionización", 1),
      s(r`Sr < Ca < Si < C`, "La tendencia general de la afinidad es la misma.", "b) Afinidad", 2),
      s(r`C < Si < Ca < Sr`, "El radio crece hacia abajo y hacia la izquierda.", "c) Radio", 3),
    ],
    answer: "Ionización y afinidad: Sr, Ca, Si, C; radio: C, Si, Ca, Sr (de menor a mayor)",
  },
  {
    title: "Cinco iones por tamaño", level: "medio", lesson: 3, kind: "Propiedades periódicas", source: "Examen final",
    statement: "Ordena por tamaño creciente los iones $K^{+}$, $Se^{2-}$, $Cl^{-}$, $Na^{+}$ y $S^{2-}$. Datos: Z del Na = 11, S = 16, Cl = 17, K = 19 y Se = 34.",
    datos: true,
    steps: [
      s(r`Na^{+}: 10; \quad K^{+}, Cl^{-}, S^{2-}: 18; \quad Se^{2-}: 36`, "Contamos los electrones de cada ion."),
      s(r`Na^{+}: 2 \text{ capas}; \quad K^{+}, Cl^{-}, S^{2-}: 3; \quad Se^{2-}: 4`, "Más capas, más tamaño."),
      s(r`Z: 19 > 17 > 16 \Rightarrow K^{+} < Cl^{-} < S^{2-}`, "Entre isoelectrónicos, más protones tiran más."),
      s(r`Na^{+} < K^{+} < Cl^{-} < S^{2-} < Se^{2-}`, "Juntamos los dos criterios.", undefined, 3),
    ],
    answer: "Na⁺, K⁺, Cl⁻, S²⁻, Se²⁻",
    answerTex: r`Na^{+} < K^{+} < Cl^{-} < S^{2-} < Se^{2-}`,
  },
  {
    title: "Dos moléculas y una sal de bromo", level: "medio", lesson: 4, kind: "Enlace y fuerzas", source: "Examen parcial",
    statement: "Para $PH_{3}$, $SF_{6}$ y $KBr$: a) escribe las estructuras de Lewis; b) di cuáles son moléculas; c) indica la geometría de las moléculas; d) indica su polaridad. Z: H 1, F 9, P 15, S 16, K 19, Br 35.",
    steps: [
      s(r`PH_{3}: \; N = 5 + 3 \cdot 1 = 8`, "Tres enlaces P−H y un par libre en el P.", "a) Lewis", 0),
      s(r`SF_{6}: \; N = 6 + 6 \cdot 7 = 48`, "Seis enlaces S−F y tres pares en cada F: el S amplía el octeto.", undefined, 1),
      s(r`KBr: \; [K]^{+}\,[Br]^{-}`, "Metal y no metal: el K cede su electrón.", undefined, 2),
      s(r`PH_{3}, SF_{6}: \text{moléculas}; \quad KBr: \text{red iónica}`, "Solo hay moléculas con enlaces covalentes.", "b) Moléculas"),
      s(r`PH_{3}: AB_{3}E; \quad SF_{6}: AB_{6}`, "PH₃ es una pirámide trigonal y SF₆, un octaedro.", "c) Geometría", 4),
      s(r`PH_{3}: \vec{\mu} \ne 0; \quad SF_{6}: \vec{\mu} = 0`, "El par libre rompe la simetría del PH₃; en el octaedro todo se anula.", "d) Polaridad", 5),
    ],
    answer: "PH₃ piramidal y polar; SF₆ octaédrica y apolar; KBr es iónico",
    answerTex: r`PH_{3}: \text{piramidal, polar}; \; SF_{6}: \text{octaédrica, apolar}; \; KBr: \text{iónico}`,
  },
  {
    title: "Amoniaco, tetrafluoruro de azufre y cloruro potásico", level: "reto", lesson: 4, kind: "Enlace y fuerzas", source: "Examen final",
    statement: "Para $NH_{3}$, $SF_{4}$ y $KCl$: a) escribe las estructuras de Lewis; b) di cuáles son moléculas; c) indica geometría y polaridad; d) indica enlaces y fuerzas intermoleculares y cuál tiene mayor punto de fusión. Z: H 1, N 7, F 9, S 16, Cl 17, K 19.",
    steps: [
      s(r`NH_{3}: \; N = 5 + 3 \cdot 1 = 8`, "Tres enlaces N−H y un par libre en el N.", "a) Lewis", 0),
      s(r`SF_{4}: \; N = 6 + 4 \cdot 7 = 34`, "Cuatro enlaces y un par libre en el S, que queda con 10 electrones.", undefined, 1),
      s(r`KCl: \; [K]^{+}\,[Cl]^{-}`, "Es un compuesto iónico.", undefined, 2),
      s(r`NH_{3}, SF_{4}: \text{moléculas}; \quad KCl: \text{red iónica}`, "El KCl no forma moléculas.", "b) Moléculas"),
      s(r`NH_{3}: AB_{3}E \Rightarrow \vec{\mu} \ne 0`, "Pirámide trigonal, polar.", "c) Geometría", 4),
      s(r`SF_{4}: AB_{4}E \Rightarrow \vec{\mu} \ne 0`, "Balancín: el par libre va en posición ecuatorial y la molécula es polar.", undefined, 5),
      s(r`NH_{3}: \text{H, dipolo, London}; \quad SF_{4}: \text{dipolo, London}`, "Dentro, enlaces covalentes. Solo el NH₃ tiene puentes de hidrógeno.", "d) Fuerzas"),
      s(r`T_{f}(KCl) > T_{f}(NH_{3}), \; T_{f}(SF_{4})`, "Fundir el KCl exige romper la red iónica."),
    ],
    answer: "NH₃ piramidal y SF₄ balancín, polares; funde más alto el KCl",
    answerTex: r`NH_{3}, SF_{4} \text{ polares}; \; T_{f} \text{ mayor: } KCl`,
  },
  {
    title: "Lewis y forma de cuatro moléculas", level: "basico", lesson: 5, kind: "Lewis y geometría", source: "Examen parcial",
    statement: "Escribe la estructura de Lewis y la geometría de $Br_{2}$, $PH_{3}$, $HF$ y $CF_{4}$.",
    steps: [
      s(r`Br_{2}: \; N = 2 \cdot 7 = 14`, "Un enlace y tres pares en cada Br. Dos átomos: lineal.", undefined, 0),
      s(r`PH_{3}: \; N = 5 + 3 \cdot 1 = 8`, "Tres enlaces y un par en el P: pirámide trigonal.", undefined, 1),
      s(r`HF: \; N = 1 + 7 = 8`, "Un enlace y tres pares en el F: lineal.", undefined, 2),
      s(r`CF_{4}: \; N = 4 + 4 \cdot 7 = 32`, "Cuatro enlaces, tres pares en cada F y ninguno en el C: tetraédrica.", undefined, 3),
    ],
    answer: "Br₂ y HF lineales; PH₃ piramidal; CF₄ tetraédrica",
    answerTex: r`Br_{2}, HF: \text{lineales}; \; PH_{3}: \text{piramidal}; \; CF_{4}: \text{tetraédrica}`,
  },
  {
    title: "Cloruro de nitrosilo", level: "medio", lesson: 5, kind: "Lewis y geometría", source: "Examen final",
    statement: "Para el cloruro de nitrosilo, $NOCl$ (el N es el átomo central): a) escribe su estructura de Lewis; b) indica su geometría por RPECV; c) razona su polaridad y sus fuerzas intermoleculares.",
    steps: [
      s(r`N = 5 + 6 + 7 = 18`, "Sumamos los electrones de valencia del N, el O y el Cl.", "a) Lewis"),
      s(r`CF(O) = 6 - 4 - 2 = 0`, "Con O=N−Cl, el O tiene dos pares libres y un doble enlace.", undefined, 1),
      s(r`CF(N) = 5 - 2 - 3 = 0; \quad CF(Cl) = 7 - 6 - 1 = 0`, "Todas las cargas formales son cero: es la buena."),
      s(r`AB_{2}E \Rightarrow \text{angular}`, "Tres zonas alrededor del N; el ángulo es algo menor de 120°.", "b) Geometría", 3),
      s(r`\vec{\mu} \ne 0`, "Forma angular y átomos distintos: los dipolos no se anulan.", "c) Polaridad", 4),
      s(r`\text{dipolo-dipolo y London}`, "No hay H unido a F, O o N: no hay puentes de hidrógeno."),
    ],
    answer: "O=N−Cl; angular; polar; dipolo-dipolo y London",
    answerTex: r`O{=}N{-}Cl; \; \text{angular, polar; dipolo-dipolo y London}`,
  },
  {
    title: "Sulfato, dióxido de azufre y agua", level: "medio", lesson: 6, kind: "Lewis, geometría y polaridad", source: "Examen final",
    statement: "Escribe la estructura de Lewis y la geometría del ion sulfato ($SO_{4}^{2-}$), del dióxido de azufre ($SO_{2}$) y del agua. Para las moléculas, razona además polaridad y fuerzas intermoleculares.",
    steps: [
      s(r`SO_{4}^{2-}: \; N = 6 + 4 \cdot 6 + 2 = 32`, "La carga 2− añade dos electrones.", "a) Sulfato", 0),
      s(r`CF(S) = 6 - 0 - 6 = 0; \quad CF(O^{-}) = 6 - 6 - 1 = -1`, "Dos enlaces dobles y dos simples: el S amplía el octeto."),
      s(r`AB_{4} \Rightarrow \text{tetraédrica}`, "Cuatro zonas y ningún par libre en el S."),
      s(r`SO_{2}: \; N = 6 + 2 \cdot 6 = 18`, "Dos dobles enlaces y un par libre en el S.", "b) Dióxido de azufre", 3),
      s(r`SO_{2}: AB_{2}E \Rightarrow \text{angular}`, "Tres zonas en el S: dos átomos y un par libre.", undefined, 4),
      s(r`H_{2}O: \; N = 2 \cdot 1 + 6 = 8`, "Dos enlaces y dos pares libres en el O.", "c) Agua", 5),
      s(r`H_{2}O: AB_{2}E_{2} \Rightarrow \text{angular}`, "Cuatro zonas, dos visibles.", undefined, 6),
      s(r`SO_{2}: \text{dipolo, London}; \quad H_{2}O: \text{puentes de H, dipolo, London}`, "Las dos son angulares y polares; solo el agua tiene H unido a O.", "d) Fuerzas"),
    ],
    answer: "SO₄²⁻ tetraédrico; SO₂ y H₂O angulares y polares; puentes de hidrógeno solo en el agua",
    answerTex: r`SO_{4}^{2-}: \text{tetraédrico}; \; SO_{2}, H_{2}O: \text{angulares y polares; puentes de H solo en el agua}`,
  },
  {
    title: "Tetrafluoruro de azufre: composición y forma", level: "medio", lesson: 6, kind: "Lewis, geometría y polaridad", source: "Examen final",
    statement: "Calcula la composición porcentual en masa del $SF_{4}$, escribe su estructura de Lewis e indica su geometría. Masas atómicas: S = 32,0 y F = 19,0.",
    steps: [
      s(r`M = 32{,}0 + 4 \cdot 19{,}0 = 108{,}0 \; \text{g/mol}`, "Masa molar del compuesto.", "a) Composición"),
      s(r`\%S = \dfrac{32{,}0}{108{,}0} \cdot 100 \approx 29{,}6\,\%; \quad \%F = \dfrac{76{,}0}{108{,}0} \cdot 100 \approx 70{,}4\,\%`, "Parte entre total; las dos suman 100."),
      s(r`N = 6 + 4 \cdot 7 = 34`, "Cuatro enlaces, tres pares en cada F y un par en el S.", "b) Lewis", 2),
      s(r`AB_{4}E \Rightarrow \text{balancín}`, "Cinco zonas: bipirámide trigonal con el par libre ecuatorial.", "c) Geometría", 3),
    ],
    answer: "29,6 % de S y 70,4 % de F; forma de balancín",
  },
  {
    title: "Un compuesto de nitrógeno, hidrógeno y cloro", level: "reto", lesson: 6, kind: "Lewis, geometría y polaridad", source: "Examen final",
    statement: "Un compuesto de N, H y Cl contiene un 27,22 % de N y un 3,92 % de H, y su masa molar es 51,58 g/mol. a) Halla su fórmula molecular. b) Escribe su estructura de Lewis. c) Indica geometría y polaridad. d) Indica el tipo de enlace y las fuerzas intermoleculares. Masas atómicas: N = 14,0; H = 1,0; Cl = 35,5.",
    datos: true,
    steps: [
      s(r`\%Cl = 100 - 27{,}22 - 3{,}92 = 68{,}86\,\%`, "El cloro es lo que falta hasta 100.", "a) Fórmula"),
      s(r`n_{N} = \dfrac{27{,}22}{14{,}0} \approx 1{,}94; \quad n_{H} = \dfrac{3{,}92}{1{,}0} = 3{,}92; \quad n_{Cl} = \dfrac{68{,}86}{35{,}5} \approx 1{,}94`, "Moles de cada átomo en 100 g."),
      s(r`N : H : Cl \approx 1 : 2 : 1 \Rightarrow NH_{2}Cl`, "Su masa, 51,5 g/mol, coincide con la dada."),
      s(r`N = 5 + 2 \cdot 1 + 7 = 14`, "Tres enlaces, un par libre en el N y tres en el Cl.", "b) Lewis", 3),
      s(r`AB_{3}E`, "Cuatro zonas en el N: disposición tetraédrica.", "c) Geometría"),
      s(r`\text{pirámide trigonal}`, "Se nombra solo con los tres átomos.", undefined, 5),
      s(r`\vec{\mu} \ne 0`, "Pirámide con átomos distintos: los dipolos no se anulan.", undefined, 6),
      s(r`\text{covalente}; \quad \text{puentes de H, dipolo-dipolo, London}`, "Tiene H unido a N, y el N tiene un par libre.", "d) Enlace y fuerzas"),
    ],
    answer: "NH₂Cl; pirámide trigonal, polar; puentes de hidrógeno",
    answerTex: r`NH_{2}Cl: \text{pirámide trigonal, polar; puentes de H}`,
  },
  ...delLibro(EJ_QUI, "qca2-ejercicios"),
];

const DIBUJOS: Record<string, ExerciseFigure> = {
  "Ordenar cuatro átomos": FigTabla,
  "Cinco iones por tamaño": FigIones,
  "Dos moléculas y una sal de bromo": FigPH3SF6,
  "Amoniaco, tetrafluoruro de azufre y cloruro potásico": FigNH3SF4,
  "Lewis y forma de cuatro moléculas": FigCuatro,
  "Cloruro de nitrosilo": FigNOCl,
  "Sulfato, dióxido de azufre y agua": FigSulfato,
  "Tetrafluoruro de azufre: composición y forma": FigSF4,
  "Un compuesto de nitrógeno, hidrógeno y cloro": FigNH2Cl,
};
export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function AtomoEnlaceEjercicios() {
  return <ExerciseNotebook id="qca2-ejercicios" title="Átomo, tabla periódica y enlace" level="Química; Tema 2" exercises={EXERCISES} figures={FIGURES} />;
}
