"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_OYE } from "../../uni-extra/ej-oye";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import {
  BarraFigura, BobinaFigura, CasosFigura, CuadranteFigura, CuboFigura, DosFigura, EspiraBFigura, ImanesFigura,
  IonesFigura, PlacasFigura, SemiFigura, TresCuartosFigura,
} from "./FuerzaMagneticaFiguras";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
const f = (step: ExerciseStep): ExerciseStep => ({ ...step, fig: { from: 0 } });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Cinco partículas: cuál baja", level: "basico", lesson: 1, kind: "Sentido de la fuerza", source: "Examen final",
    statement: "En los cinco casos del dibujo entra una carga en un campo magnético uniforme. ¿En cuál se desvía, al principio, hacia abajo?",
    datos: true,
    steps: [
      s(r`\vec{F} = q\,\vec{v}\times\vec{B}`, "Calculamos v × B en cada caso y, si q es negativa, le damos la vuelta."),
      s(r`1:\; q>0;\;\; \vec i\times(-\vec k) = \vec j`, "Caso 1: sube."),
      s(r`2:\; (-\vec i)\times\vec j = -\vec k; \quad 5:\; (-\vec i)\times\vec i = 0`, "El 2 entra en el papel y el 5 no sufre fuerza."),
      s(r`4:\; q<0;\;\; \vec j\times(\vec i+\vec j) = -\vec k \;\Rightarrow\; \vec{F}\parallel +\vec k`, "El 4 sale del papel."),
      f(s(r`3:\; q<0;\;\; (-\vec i)\times\vec k = \vec j \;\Rightarrow\; \vec{F}\parallel -\vec j`, "El 3 baja: la carga negativa invierte v × B.")),
    ],
    answer: "En el caso 3",
  },
  {
    title: "Protón y electrón a la vez", level: "basico", lesson: 2, kind: "Trayectoria circular", source: "Examen final",
    statement: "Un protón y un electrón entran por el mismo punto, con la misma velocidad hacia la izquierda, en un campo magnético uniforme que entra en el papel. Indica qué trayectoria de las dibujadas sigue cada uno y en qué sentido gira.",
    datos: true,
    steps: [
      s(r`|q|\,v\,B = \dfrac{m v^2}{R} \;\Rightarrow\; R = \dfrac{m v}{|q| B}`, "La fuerza magnética curva la trayectoria."),
      s(r`\dfrac{R_p}{R_e} = \dfrac{m_p}{m_e} \gg 1`, "Misma v, misma B y la misma carga en valor absoluto: manda la masa."),
      f(s(r`\text{protón: } (-\vec i)\times(-\vec k) = -\vec j`, "Al protón lo empuja hacia abajo: círculo grande, antihorario.")),
      f(s(r`\text{electrón: } \vec{F}\parallel +\vec j`, "Al electrón, al revés: círculo pequeño hacia arriba, horario.")),
    ],
    answer: "Protón: círculo grande, antihorario. Electrón: pequeño, horario",
  },
  {
    title: "Media vuelta entre A y C", level: "basico", lesson: 2, kind: "Trayectoria circular", source: "Examen final",
    statement: "Una partícula de carga −q y masa m entra por A con velocidad v₀ hacia la derecha en un campo uniforme que entra en el papel. Describe media circunferencia y sale por C, a una distancia d de A. a) Razona el sentido de giro. b) Halla el módulo de B.",
    datos: true,
    steps: [
      f(s(r`\vec{F} = -q\,(v_0\vec i)\times(-B\,\vec k) = -q\,v_0 B\,\vec j`, "En A la fuerza apunta hacia abajo: gira en sentido horario.", "a) Sentido")),
      f(s(r`R = \dfrac{d}{2}`, "Tras media vuelta, C está a un diámetro de A.", "b) Campo")),
      s(r`q\,v_0 B = \dfrac{m v_0^2}{R}`, "La fuerza magnética hace de centrípeta."),
      s(r`B = \dfrac{m v_0}{q R} = \dfrac{2 m v_0}{q d}`, "Despejamos B."),
    ],
    answer: "Giro horario; B = 2mv₀/(qd)", answerTex: r`B = \dfrac{2 m v_0}{q d}`,
  },
  {
    title: "Electrones de una barra que avanza", level: "basico", lesson: 3, kind: "Campos E y B", source: "Examen final",
    statement: "La barra vertical AB se mueve hacia la derecha a 20 m/s en un campo de 0,5 T que entra en el papel. a) Halla la fuerza sobre un electrón de la barra, de carga −e. b) Halla el campo eléctrico que la equilibra.",
    datos: true,
    steps: [
      s(r`\vec{v}\times\vec{B} = 20\,\vec i\times(-0{,}5\,\vec k) = 10\,\vec j`, "Calculamos primero v × B.", "a) Fuerza"),
      f(s(r`\vec{F} = -e\,\vec{v}\times\vec{B} = -10\,e\,\vec j\;\text{N}`, "El electrón es negativo: la fuerza va hacia abajo, al extremo B.")),
      s(r`-e\,\vec{E} + \vec{F} = 0`, "En equilibrio las dos fuerzas se anulan.", "b) Campo eléctrico"),
      f(s(r`\vec{E} = -\vec{v}\times\vec{B} = -10\,\vec j\;\text{V/m}`, "E apunta de A hacia B.")),
    ],
    answer: "F = 10e N hacia el extremo B; E = 10 V/m, de A a B",
  },
  {
    title: "Iones que no se desvían", level: "medio", lesson: 3, kind: "Campos E y B", source: "Examen parcial",
    statement: "Unos iones Cl⁻ viajan con velocidad 6·10⁵ m/s según +x en un campo eléctrico de 3·10² V/m según −y. ¿Qué campo magnético evita que se desvíen?",
    datos: true,
    steps: [
      s(r`q\,(\vec{E} + \vec{v}\times\vec{B}) = 0`, "La fuerza total debe ser nula, sea cual sea la carga."),
      f(s(r`\vec{v}\times\vec{B} = -\vec{E} = 3\cdot 10^2\,\vec j`, "v × B tiene que apuntar según +y.")),
      s(r`6\cdot 10^5\,\vec i\times B_z\,\vec k = -6\cdot 10^5 B_z\,\vec j`, "Probamos B según z, porque i × k = −j."),
      f(s(r`B_z = -\dfrac{3\cdot 10^2}{6\cdot 10^5} = -5\cdot 10^{-4}\;\text{T}`, "El signo menos dice que B entra en el papel.")),
    ],
    answer: "B = −5·10⁻⁴ k T", answerTex: r`\vec{B} = -5\cdot 10^{-4}\,\vec k\;\text{T}`,
  },
  {
    title: "Protón entre dos placas", level: "medio", lesson: 3, kind: "Campos E y B", source: "Examen final",
    statement: "Un protón se mueve a 1,35·10⁶ m/s según +x entre dos placas separadas 35 mm: la superior está a 200 V y la inferior a 0 V. Halla el módulo y la dirección del campo magnético para que siga recto.",
    datos: true,
    steps: [
      f(s(r`E = \dfrac{\Delta V}{d} = \dfrac{200}{0{,}035} \approx 5714\;\text{V/m}`, "E va de la placa de más potencial a la de menos: hacia abajo.")),
      f(s(r`\vec{v}\times\vec{B} = -\vec{E} \parallel +\vec j`, "La fuerza magnética sobre el protón debe subir: B entra en el papel.")),
      s(r`e\,v\,B = e\,E \;\Rightarrow\; B = \dfrac{E}{v}`, "Igualamos los módulos; la carga se cancela."),
      s(r`B = \dfrac{5714}{1{,}35\cdot 10^6} \approx 4{,}23\cdot 10^{-3}\;\text{T}`, "Sustituimos."),
    ],
    answer: "B ≈ 4,23·10⁻³ T, entrante", answerTex: r`B \approx 4{,}23\cdot 10^{-3}\;\text{T, según } -\vec k`,
  },
  {
    title: "Un alambre entre dos imanes", level: "basico", lesson: 4, kind: "Fuerza sobre conductores", source: "Examen final",
    statement: "Un alambre perpendicular al papel, con la corriente entrando, está entre los dos imanes del dibujo. ¿Hacia dónde va la fuerza sobre él?",
    datos: true,
    steps: [
      f(s(r`\vec{B} = B\,\vec i`, "Entre los imanes, el campo va del polo N al polo S: hacia la derecha.")),
      s(r`\vec{L} = -L\,\vec k`, "La corriente entra en el papel."),
      f(s(r`\vec{F} = I\,\vec{L}\times\vec{B} = I L B\,(-\vec k)\times\vec i = -I L B\,\vec j`, "Con k × i = j, la fuerza sale hacia abajo.")),
    ],
    answer: "Hacia abajo",
  },
  {
    title: "Cable entre vértices de un cubo", level: "medio", lesson: 4, kind: "Fuerza sobre conductores", source: "Examen final",
    statement: "En un cubo de 1,5 m de arista, un cable recorre A, C, D, E y F con 2,5 A. El campo es de 1 T según +y. A = (1,5; 0; 0) y F = (0; 1,5; 0), en metros. Halla la fuerza total.",
    datos: true,
    steps: [
      f(s(r`\vec{F} = I\,\overrightarrow{AF}\times\vec{B}`, "Campo uniforme: solo importan el primer y el último punto.")),
      f(s(r`\overrightarrow{AF} = F - A = -1{,}5\,\vec i + 1{,}5\,\vec j`, "Restamos las coordenadas.")),
      s(r`\vec{F} = 2{,}5\,(-1{,}5\,\vec i + 1{,}5\,\vec j)\times \vec j`, "Sustituimos I y B = 1 j."),
      f(s(r`\vec{F} = 2{,}5\cdot(-1{,}5)\,\vec k = -3{,}75\,\vec k\;\text{N}`, "Como j × j = 0 e i × j = k, queda solo la parte en x.")),
    ],
    answer: "F = −3,75 k N", answerTex: r`\vec{F} = -3{,}75\,\vec k\;\text{N}`,
  },
  {
    title: "Espira de tres cuartos de círculo", level: "medio", lesson: 5, kind: "Espiras: fuerza y momento", source: "Examen parcial",
    statement: "La espira del plano xy es un arco de radio R de 270° cerrado por dos radios y lleva una corriente I en sentido antihorario. El campo uniforme B está en el plano yz y forma 30° con el eje z negativo, hacia −y. Halla: a) la fuerza total; b) el momento.",
    datos: true,
    steps: [
      s(r`\vec{F} = I\left(\oint d\vec{l}\right)\times\vec{B} = 0`, "Espira cerrada en campo uniforme.", "a) Fuerza"),
      f(s(r`\vec{m} = I S\,\vec k = \dfrac{3}{4}\pi R^2 I\,\vec k`, "Corriente antihoraria: m sale del papel.", "b) Momento")),
      f(s(r`\vec{B} = -B\,(\sin 30^\circ\,\vec j + \cos 30^\circ\,\vec k)`, "Descomponemos B.")),
      f(s(r`\vec{M} = \vec{m}\times\vec{B} = \dfrac{3}{4}\pi R^2 I B\,\sin 30^\circ\,\vec i = \dfrac{3}{8}\pi R^2 I B\,\vec i`, "Solo cuenta la parte en y, porque −k × j = i.")),
    ],
    answer: "F = 0; M = (3/8)πR²IB i", answerTex: r`\vec{F}=0;\;\; \vec{M} = \dfrac{3}{8}\pi R^2 I B\,\vec i`,
  },
  {
    title: "Cuarto de círculo en un campo", level: "medio", lesson: 5, kind: "Espiras: fuerza y momento", source: "Examen final",
    statement: "La espira del primer cuadrante es un cuarto de circunferencia de 20 cm de radio y sus dos radios. Lleva 1 A en sentido antihorario en un campo de 0,3 T según +x. Halla: a) la fuerza sobre el arco; b) el momento sobre la espira.",
    datos: true,
    steps: [
      f(s(r`\overrightarrow{L} = -R\,\vec i + R\,\vec j`, "El arco va de (R, 0) a (0, R): usamos el vector que une sus extremos.", "a) Fuerza en el arco")),
      f(s(r`\vec{F} = I\,\vec{L}\times\vec{B} = I R B\,\vec j\times\vec i = -0{,}06\,\vec k\;\text{N}`, "La parte en x es paralela a B; 1 · 0,2 · 0,3 = 0,06.")),
      f(s(r`\vec{m} = I\,\dfrac{\pi R^2}{4}\,\vec k = 0{,}01\,\pi\,\vec k`, "Área de un cuarto de círculo.", "b) Momento")),
      f(s(r`\vec{M} = \vec{m}\times\vec{B} = 0{,}01\,\pi\cdot 0{,}3\,\vec j = 3\pi\cdot 10^{-3}\,\vec j\;\text{N·m}`, "Con k × i = j.")),
    ],
    answer: "F = −0,06 k N; M = 3π j mN·m", answerTex: r`\vec{F}=-0{,}06\,\vec k\;\text{N};\;\; \vec{M}=3\pi\,\vec j\;\text{mN·m}`,
  },
  {
    title: "Problema completo de una espira", level: "reto", lesson: 5, kind: "Espiras: fuerza y momento", source: "Examen final",
    statement: "Una espira plana tiene dos tramos rectos, AO y OB, y un arco de radio R de 270° de B a A. A = (−R, 0), O es el origen y B = (0, R). La corriente I va de A a O, de O a B y vuelve por el arco. El campo B = (Bx, By, Bz) es uniforme. Halla: a) la fuerza en cada tramo; b) la fuerza y el momento totales; c) el flujo, con la normal según +z.",
    datos: true,
    steps: [
      f(s(r`\vec{F}_{AO} = I R\,\vec i\times\vec{B} = I R\,(B_y\vec k - B_z\vec j)`, "Con i × j = k e i × k = −j.", "a) Cada tramo")),
      f(s(r`\vec{F}_{OB} = I R\,\vec j\times\vec{B} = I R\,(B_z\vec i - B_x\vec k)`, "Con j × i = −k y j × k = i.")),
      f(s(r`\vec{F}_{BA} = I R\,(-\vec i - \vec j)\times\vec{B} = I R\,(-B_z\vec i + B_z\vec j + (B_x - B_y)\vec k)`, "El arco equivale al vector que va de B a A.")),
      s(r`\vec{F}_{AO} + \vec{F}_{OB} + \vec{F}_{BA} = 0`, "Comprobamos: circuito cerrado en campo uniforme.", "b) Totales"),
      f(s(r`\vec{m} = -\dfrac{3}{4}\pi R^2 I\,\vec k`, "La corriente gira en sentido horario: m entra en el papel.")),
      s(r`\vec{M} = \vec{m}\times\vec{B} = \dfrac{3}{4}\pi R^2 I\,(B_y\vec i - B_x\vec j)`, "La componente Bz es paralela a m y no aporta."),
      s(r`\Phi = \vec{B}\cdot S\,\vec k = \dfrac{3}{4}\pi R^2 B_z`, "Con la normal según +z solo cuenta Bz.", "c) Flujo"),
    ],
    answer: "F = 0; M = (3/4)πR²I (By i − Bx j); Φ = (3/4)πR²Bz",
    answerTex: r`\vec{F}=0;\;\; \vec{M}=\dfrac{3}{4}\pi R^2 I (B_y\vec i - B_x\vec j);\;\; \Phi=\dfrac{3}{4}\pi R^2 B_z`,
  },
  {
    title: "Momento sobre una bobina inclinada", level: "medio", lesson: 5, kind: "Momento sobre una bobina", source: "Examen final",
    statement: "Una bobina de 8 cm de radio y 100 vueltas lleva 4 A. Su momento magnético está en el plano xy y forma 30° con el eje x. El campo es de 0,8 T según +x. Halla el momento de fuerzas.",
    datos: true,
    steps: [
      s(r`m = N I \pi R^2 = 100\cdot 4\cdot\pi\cdot 0{,}08^2 = 2{,}56\,\pi \approx 8{,}04\;\text{A·m}^2`, "Módulo del momento magnético."),
      f(s(r`\vec{m} = m\,(\cos 30^\circ\,\vec i + \sin 30^\circ\,\vec j)`, "Lo descomponemos en el plano xy.")),
      s(r`\vec{M} = \vec{m}\times\vec{B} = -\,m\,B\,\sin 30^\circ\,\vec k`, "Solo cuenta la parte en y, y j × i = −k."),
      f(s(r`\vec{M} = -8{,}04\cdot 0{,}8\cdot 0{,}5\,\vec k \approx -3{,}22\,\vec k\;\text{N·m}`, "La bobina tiende a alinear m con el eje x.")),
    ],
    answer: "M ≈ −3,22 k N·m", answerTex: r`\vec{M}\approx -3{,}22\,\vec k\;\text{N·m}`,
  },
  ...delLibro(EJ_OYE, "oye4-ejercicios"),
];

const DIBUJOS: Record<string, ExerciseFigure> = {
  "Cinco partículas: cuál baja": CasosFigura,
  "Protón y electrón a la vez": DosFigura,
  "Media vuelta entre A y C": SemiFigura,
  "Electrones de una barra que avanza": BarraFigura,
  "Iones que no se desvían": IonesFigura,
  "Protón entre dos placas": PlacasFigura,
  "Un alambre entre dos imanes": ImanesFigura,
  "Cable entre vértices de un cubo": CuboFigura,
  "Espira de tres cuartos de círculo": TresCuartosFigura,
  "Cuarto de círculo en un campo": CuadranteFigura,
  "Problema completo de una espira": EspiraBFigura,
  "Momento sobre una bobina inclinada": BobinaFigura,
};

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function FuerzaMagneticaEjercicios() {
  return <ExerciseNotebook id="oye4-ejercicios" title="Fuerza magnética" level="Ondas y Electromagnetismo; Tema 4" exercises={EXERCISES} figures={FIGURES} />;
}
