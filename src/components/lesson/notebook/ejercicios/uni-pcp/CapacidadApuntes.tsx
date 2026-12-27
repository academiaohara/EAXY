import type { ExerciseFigure, ExerciseSpec } from "../ExerciseSheet";
import { loadChartsFigure } from "./capacidad-figuras";
import { capacityLists, cpof } from "../../uni-pcp/cap";

/**
 * Problemas del Tema 5 (Capacidad) de Planificación y Control de la Producción. Son problemas de examen de la
 * asignatura con el enunciado redactado de nuevo («Problemas de repaso; N»); los números se han comprobado con
 * `uni-pcp/cap.ts`. Van ordenados por tipo de problema (`kind`); cada paso escribe primero la regla en símbolos y
 * después con los datos.
 */

const r = String.raw;
const CAPAC = "Capacidad disponible";
const CPOF = "CPOF";
const BOL = "Bill of Labor";
const LISTAS = "Listas de capacidad";

// Datos con figura
const CPOF_DATA = cpof(
  [0.25, 0.5],
  [
    [140, 160, 152, 0, 168, 200, 256, 112],
    [110, 120, 144, 166, 76, 110, 0, 118],
  ],
  [
    [240, 260, 0, 0, 255, 235, 240, 270, 260, 225, 235, 240],
    [310, 370, 360, 400, 380, 350, 305, 370, 355, 380, 125, 340],
    [120, 70, 85, 115, 0, 140, 110, 95, 105, 89, 103, 0],
  ],
);
const CELULAS = capacityLists(
  [
    [1.15, 0.7],
    [2.05, 0],
  ],
  [
    [10000, 0, 30000, 20000],
    [15000, 5000, 10000, 25000],
  ],
).map((row) => row.map((v) => v / 5400));
const XY = capacityLists(
  [
    [0.5 / 30 + 0.5, 2 * (2 / 100 + 0.7), 1 / 50 + 0.3],
    [0.5 / 20 + 1.1, 2 / 100 + 0.7 + 2 * (1 / 40 + 0.8), 2 * (0.7 / 40 + 0.9)],
  ],
  [
    [10, 10, 15, 15, 15],
    [25, 25, 20, 20, 25],
  ],
);
const SKU_LOAD = capacityLists(
  [
    [1.5, 1.5, 0.5, 1],
    [1, 0, 0, 1.5],
    [0.5, 0, 1, 0],
  ],
  [
    [15, 0, 35, 15, 0],
    [15, 5, 10, 10, 15],
    [0, 0, 20, 0, 15],
  ],
);
const SKU_CAP = [
  [33.6, 48, 48, 48, 48],
  [32, 44, 44, 35.2, 44],
  [32, 44, 44, 44, 44],
  [32, 44, 44, 44, 44],
];

export const CAPACIDAD_EXERCISES: ExerciseSpec[] = [
  // ── Capacidad disponible ───────────────────────────────────────────────
  {
    title: "Capacidad estándar con mantenimiento y eficiencia",
    level: "basico",
    lesson: 1,
    source: "Problemas de repaso; 1",
    kind: CAPAC,
    statement: (
      <>
        <p>
          Un taller con cuatro máquinas (M1 a M4) trabaja 8 h de lunes a viernes y 4 h el sábado. La semana 1 tiene festivos y solo se trabajan 4 días de 8 h.
        </p>
        <p>
          M1 para 4 h cada semana por mantenimiento y la llevan operarios expertos con E = 1,2. En la semana 4, M2 la lleva personal en formación con E = 0,8.
          En lo demás, E = 1.
        </p>
        <p>a) Calcula el tiempo de utilización Tu de cada máquina en las semanas 1 a 5. b) Calcula la capacidad estándar disponible C (h*).</p>
      </>
    ),
    steps: [
      {
        part: "a) Tiempo de utilización",
        tex: r`T = \text{días} \cdot \text{horas}:\ T_1 = 4 \cdot 8 = 32;\ T_{2..5} = 5 \cdot 8 + 4 = 44 \text{ h}`,
        say: "Tiempo de reloj de cada semana con el calendario.",
      },
      {
        tex: r`T_u = T - \text{paradas}:\ M_1\ 32 - 4 = 28;\ 44 - 4 = 40`,
        say: "A M₁ se le quitan las 4 h de mantenimiento; las demás máquinas tienen Tu = T.",
      },
      {
        part: "b) Capacidad estándar",
        tex: r`C = T_u \cdot E:\ M_1\ 28 \cdot 1{,}2 = 33{,}6;\ 40 \cdot 1{,}2 = 48`,
        say: "La eficiencia de M₁ pasa sus horas a horas estándar.",
      },
      {
        tex: r`M_2:\ C_4 = 44 \cdot 0{,}8 = 35{,}2;\quad \text{resto } C = T_u`,
        say: "En la semana 4, M₂ rinde menos; el resto de casos tiene E = 1.",
      },
    ],
    answer: "C de M1: 33,6; 48; 48; 48; 48 h*. M2: 32; 44; 44; 35,2; 44 h*. M3 y M4: 32; 44; 44; 44; 44 h*",
    answerTex: r`M_1:\ 33{,}6;\ 48 \quad M_2:\ 35{,}2 \text{ en la semana } 4`,
  },

  // ── CPOF ───────────────────────────────────────────────────────────────
  {
    title: "CPOF con el histórico de tres máquinas",
    level: "medio",
    lesson: 2,
    source: "Problemas de repaso; 2",
    kind: CPOF,
    statement: (
      <>
        <p>Horas de funcionamiento de tres máquinas el año pasado, de enero a diciembre:</p>
        <p>
          WC1: 240; 260; 0; 0; 255; 235; 240; 270; 260; 225; 235; 240.
          <br />
          WC2: 310; 370; 360; 400; 380; 350; 305; 370; 355; 380; 125; 340.
          <br />
          WC3: 120; 70; 85; 115; 0; 140; 110; 95; 105; 89; 103; 0.
        </p>
        <p>
          MPS de las semanas 1 a 8. PROD-A: 140; 160; 152; 0; 168; 200; 256; 112. PROD-B: 110; 120; 144; 166; 76; 110; 0; 118. Una unidad de A necesita 15
          min* y una de B, 30 min* en todo el taller. Las capacidades son 34; 60 y 25 h*/semana. Comprueba el MPS con CPOF.
        </p>
      </>
    ),
    steps: [
      {
        tex: r`\text{carga}_t = \tfrac{1}{4}\,A_t + \tfrac{1}{2}\,B_t`,
        say: "Pasamos los minutos estándar a horas: A necesita un cuarto de hora y B, media.",
      },
      {
        tex: r`\text{carga} = 90;\ 100;\ 110;\ 83;\ 80;\ 105;\ 64;\ 87 \text{ h}^*`,
        say: "Carga total del taller en cada semana.",
      },
      {
        tex: r`\%_c = \tfrac{H_c}{\sum H}:\ \tfrac{2460}{7537} = 0{,}326;\ \tfrac{4045}{7537} = 0{,}537;\ \tfrac{1032}{7537} = 0{,}137`,
        say: "Sumamos el año de cada máquina y lo dividimos entre el total.",
      },
      {
        tex: r`WC_1 = 0{,}326 \cdot \text{carga}:\ 29{,}4;\ 32{,}6;\ 35{,}9;\ 27{,}1;\ 26{,}1;\ 34{,}3;\ 20{,}9;\ 28{,}4`,
        say: "La carga de cada máquina es la total por su porcentaje.",
        fig: { from: 3 },
      },
      {
        tex: r`WC_2:\ 48{,}3;\ 53{,}7;\ 59{,}0;\ 44{,}5;\ 42{,}9;\ 56{,}4;\ 34{,}3;\ 46{,}7`,
        say: "Lo mismo para WC₂.",
      },
      {
        tex: r`WC_3:\ 12{,}3;\ 13{,}7;\ 15{,}1;\ 11{,}4;\ 11{,}0;\ 14{,}4;\ 8{,}8;\ 11{,}9`,
        say: "Y para WC₃.",
      },
      {
        tex: r`WC_1:\ 35{,}9 > 34;\ 34{,}3 > 34`,
        say: "Solo WC₁ se pasa, en las semanas 3 y 6. WC₂ roza su capacidad en la 3 y WC₃ va muy holgada.",
      },
    ],
    answer: "WC1 se pasa en las semanas 3 (35,9 h*) y 6 (34,3 h*); WC2 y WC3 caben",
    answerTex: r`WC_1:\ 35{,}9 > 34;\ 34{,}3 > 34`,
  },

  // ── Bill of Labor ──────────────────────────────────────────────────────
  {
    title: "Bill of Labor con una máquina visitada dos veces",
    level: "medio",
    lesson: 3,
    source: "Problemas de repaso; 3",
    kind: BOL,
    statement: (
      <>
        <p>SKU1 se monta con 1 COMP1 y 3 COMP2. Rutas, con minutos de preparación y por unidad:</p>
        <p>
          COMP1 (lote 5): MAQ1 15; 10, después MAQ2 0; 5,5, y otra vez MAQ1 10; 15.
          <br />
          COMP2 (lote 10): MAQ2 0; 15.
          <br />
          SKU1 (lote 10): MAQ2 0; 1,5, después MAQ1 5; 2,5.
        </p>
        <p>
          a) Calcula la BoL de SKU1. b) La BoL de SKU2 es MAQ1 5 y MAQ2 0, y la de SKU3, 25 y 10 (min*). Con el MPS SKU1: 20; 0; 20; 0. SKU2: 50; 50; 50;
          50. SKU3: 17; 0; 25; 22, calcula la carga con listas de capacidad.
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Bill of Labor de SKU1",
        tex: r`\tfrac{s}{Q} + t:\ \text{COMP}_1\ \tfrac{15}{5} + 10 = 13;\ 5{,}5;\ \tfrac{10}{5} + 15 = 17`,
        say: "Minutos por unidad de cada operación de COMP₁: MAQ₁, MAQ₂ y otra vez MAQ₁.",
      },
      {
        tex: r`\text{COMP}_2\ 0 + 15 = 15;\quad \text{SKU}_1\ 1{,}5;\ \tfrac{5}{10} + 2{,}5 = 3`,
        say: "COMP₂ solo pasa por MAQ₂; el montaje de SKU₁, por MAQ₂ y MAQ₁.",
      },
      {
        tex: r`MAQ_1 = 13 + 17 + 3 \cdot 0 + 3 = 33 \text{ min}`,
        say: "En MAQ₁ se suman las dos visitas de COMP₁ y el montaje.",
      },
      {
        tex: r`MAQ_2 = 5{,}5 + 3 \cdot 15 + 1{,}5 = 52 \text{ min}`,
        say: "En MAQ₂ cuentan tres COMP₂ por cada SKU₁.",
      },
      {
        part: "b) Listas de capacidad",
        tex: r`\text{carga} = \text{BoL}^{T} \cdot \text{MPS}`,
        say: "Máquinas en filas por productos en filas.",
      },
      {
        tex: r`MAQ_1 = 33 \cdot 20 + 5 \cdot 50 + 25 \cdot 17 = 1335`,
        say: "Por ejemplo, la carga de MAQ₁ en el periodo 1.",
      },
      {
        tex: r`MAQ_1:\ 1335;\ 250;\ 1535;\ 800 \quad MAQ_2:\ 1210;\ 0;\ 1290;\ 220 \text{ min}^*`,
        say: "Repetimos para cada máquina y periodo.",
      },
    ],
    answer: "BoL de SKU1: MAQ1 33 y MAQ2 52 min*. Carga MAQ1: 1335; 250; 1535; 800. MAQ2: 1210; 0; 1290; 220 min*",
    answerTex: r`MAQ_1\ 33;\ MAQ_2\ 52 \text{ min}^*`,
  },

  // ── Listas de capacidad ────────────────────────────────────────────────
  {
    title: "Listas de capacidad en horas por día",
    level: "medio",
    lesson: 4,
    source: "Problemas de repaso; 4",
    kind: LISTAS,
    statement: (
      <>
        <p>
          FP1 lleva 1 C1 y 3 C2; FP2 lleva 5 C2. Minutos de preparación y por unidad. En CEL1: FP1 30; 0,10. FP2 25; 0,30. C2 30; 0,20. En CEL2: FP1 10; 0,05.
          C1 20; 0,05.
        </p>
        <p>
          Lotes: FP1 100; FP2 50; C1 40; C2 600. MPS por trimestres. FP1: 10000; 0; 30000; 20000. FP2: 15000; 5000; 10000; 25000. Los talleres trabajan 8 h al
          día y cada mes tiene 30 días.
        </p>
        <p>a) Calcula la Bill of Labor. b) Calcula la carga media diaria de cada célula y trimestre, y di cuándo pasa de 8 h.</p>
      </>
    ),
    steps: [
      {
        part: "a) Bill of Labor",
        tex: r`\tfrac{s}{Q} + t:\ FP_1\ \tfrac{30}{100} + 0{,}1 = 0{,}4 \mid \tfrac{10}{100} + 0{,}05 = 0{,}15`,
        say: "Minutos por unidad de FP₁ en CEL₁ y en CEL₂.",
      },
      {
        tex: r`FP_2\ \tfrac{25}{50} + 0{,}3 = 0{,}8;\ C_1\ \tfrac{20}{40} + 0{,}05 = 0{,}55;\ C_2\ \tfrac{30}{600} + 0{,}2 = 0{,}25`,
        say: "Lo mismo con FP₂, C₁ y C₂, cada uno con su lote.",
      },
      {
        tex: r`FP_1:\ 0{,}4 + 3 \cdot 0{,}25 = 1{,}15 \mid 0{,}15 + 0{,}55 = 0{,}7`,
        say: "BoL de FP₁: suma su montaje, un C₁ y tres C₂ en cada célula.",
      },
      {
        tex: r`FP_2:\ 0{,}8 + 5 \cdot 0{,}25 = 2{,}05 \mid 0`,
        say: "FP₂ y sus cinco C₂ solo pasan por CEL₁.",
      },
      {
        part: "b) Carga diaria",
        tex: r`CEL_1 = 1{,}15\,FP_1 + 2{,}05\,FP_2:\ 42250;\ 10250;\ 55000;\ 74250`,
        say: "Carga en minutos por trimestre con las listas de capacidad.",
      },
      {
        tex: r`CEL_2 = 0{,}7\,FP_1:\ 7000;\ 0;\ 21000;\ 14000`,
        say: "Lo mismo en CEL₂.",
      },
      {
        tex: r`\tfrac{\text{min}}{3 \cdot 30 \cdot 60}:\ CEL_1\ 7{,}82;\ 1{,}90;\ 10{,}19;\ 13{,}75`,
        say: "Pasamos a horas por día: 3 meses de 30 días y 60 minutos por hora.",
        fig: { from: 6 },
      },
      {
        tex: r`CEL_2:\ 1{,}30;\ 0;\ 3{,}89;\ 2{,}59 \text{ h/día}`,
        say: "CEL₁ pasa de 8 h en los trimestres 3 y 4; CEL₂ va muy holgada.",
      },
    ],
    answer: "BoL FP1: 1,15 y 0,7 min; FP2: 2,05 y 0. CEL1 pasa de 8 h/día en el 3.º (10,19) y 4.º trimestre (13,75)",
    answerTex: r`CEL_1:\ 10{,}19;\ 13{,}75 > 8`,
  },
  {
    title: "Listas de capacidad con tres centros y recomendaciones",
    level: "reto",
    lesson: 4,
    source: "Problemas de repaso; 5",
    kind: LISTAS,
    statement: (
      <>
        <p>
          X lleva 2 A y 1 B; Y lleva 1 A y 2 C. Lote; centro; horas de preparación; horas por unidad. X: 30; WC100; 0,5; 0,5. Y: 20; WC100; 0,5; 1,1. A: 100;
          WC200; 2; 0,7. B: 50; WC300; 1; 0,3. C: 40; WC200; 1; 0,8, y después WC300; 0,7; 0,9.
        </p>
        <p>
          Cada centro trabaja un turno de 8 h, 5 días por semana, salvo WC200, que hace dos turnos. MPS de 5 semanas: X 10; 10; 15; 15; 15. Y 25; 25; 20; 20;
          25.
        </p>
        <p>a) Analiza la capacidad con listas de capacidad. b) ¿Qué recomiendas para cada centro?</p>
      </>
    ),
    steps: [
      {
        part: "a) Bill of Labor",
        tex: r`\tfrac{s}{Q} + t:\ X\ 0{,}517;\ Y\ 1{,}125;\ A\ 0{,}72;\ B\ 0{,}32;\ C\ 0{,}825 \mid 0{,}9175`,
        say: "Horas por unidad de cada artículo; C tiene una en WC200 y otra en WC300.",
      },
      {
        tex: r`X:\ 0{,}517 \mid 2 \cdot 0{,}72 = 1{,}44 \mid 0{,}32`,
        say: "BoL de X en WC100, WC200 y WC300.",
      },
      {
        tex: r`Y:\ 1{,}125 \mid 0{,}72 + 2 \cdot 0{,}825 = 2{,}37 \mid 2 \cdot 0{,}9175 = 1{,}835`,
        say: "BoL de Y, con sus dos C.",
      },
      {
        tex: r`C = 40;\ 80;\ 40 \text{ h}`,
        say: "Capacidad semanal: 5 días de 8 h, y el doble en WC200.",
      },
      {
        tex: r`\text{BoL}^{T} \cdot \text{MPS}:\ WC_{100}\ 33{,}3;\ 33{,}3;\ 30{,}3;\ 30{,}3;\ 35{,}9`,
        say: "Carga de WC100 por semana.",
        fig: { from: 4 },
      },
      {
        tex: r`WC_{200}\ 73{,}7;\ 73{,}7;\ 69;\ 69;\ 80{,}9 \quad WC_{300}\ 49{,}1;\ 49{,}1;\ 41{,}5;\ 41{,}5;\ 50{,}7`,
        say: "Carga de WC200 y WC300.",
      },
      {
        part: "b) Recomendaciones",
        tex: r`WC_{300}:\ \tfrac{50{,}7}{40} = 1{,}27`,
        say: "WC300 se pasa todas las semanas, y en la 5 un 27 %: necesita horas extra o un segundo turno parcial.",
      },
      {
        tex: r`WC_{200}:\ 80{,}9 \approx 80;\quad WC_{100}:\ 35{,}9 < 40`,
        say: "WC200 solo roza su capacidad en la semana 5, que se cubre con algo de horas extra; WC100 va bien.",
      },
    ],
    answer: "WC100 cabe; WC200 roza en la semana 5 (80,9 h); WC300 se pasa todas las semanas, hasta 50,7 h frente a 40",
    answerTex: r`WC_{300}:\ 50{,}7 > 40`,
  },
  {
    title: "RCCP con capacidad que cambia cada semana",
    level: "reto",
    lesson: 4,
    source: "Problemas de repaso; 6",
    kind: LISTAS,
    statement: (
      <>
        <p>
          Para el taller del problema 1, la BoL (h* por unidad) en M1; M2; M3; M4 es: SKU1 1,5; 1,5; 0,5; 1. SKU2 1; 0; 0; 1,5. SKU3 0,5; 0; 1; 0.
        </p>
        <p>MPS de las semanas 1 a 5. SKU1: 15; 0; 35; 15; 0. SKU2: 15; 5; 10; 10; 15. SKU3: 0; 0; 20; 0; 15.</p>
        <p>a) Calcula la carga con listas de capacidad. b) Compárala con la capacidad del problema 1 y comenta los problemas.</p>
      </>
    ),
    steps: [
      {
        part: "a) Carga",
        tex: r`\text{carga} = \text{BoL}^{T} \cdot \text{MPS}`,
        say: "Máquinas en filas por SKU en filas.",
      },
      {
        tex: r`M_1 = 1{,}5 \cdot 35 + 1 \cdot 10 + 0{,}5 \cdot 20 = 72{,}5`,
        say: "Por ejemplo, M₁ en la semana 3.",
      },
      {
        tex: r`M_1:\ 37{,}5;\ 5;\ 72{,}5;\ 32{,}5;\ 22{,}5 \quad M_2:\ 22{,}5;\ 0;\ 52{,}5;\ 22{,}5;\ 0`,
        say: "Carga de M₁ y M₂.",
        fig: { from: 2 },
      },
      {
        tex: r`M_3:\ 7{,}5;\ 0;\ 37{,}5;\ 7{,}5;\ 15 \quad M_4:\ 37{,}5;\ 7{,}5;\ 50;\ 30;\ 22{,}5`,
        say: "Carga de M₃ y M₄.",
      },
      {
        part: "b) Comparación",
        tex: r`M_1:\ 72{,}5 > 48;\quad 37{,}5 > 33{,}6`,
        say: "M₁ se pasa mucho en la semana 3 (un 51 %) y algo en la 1.",
      },
      {
        tex: r`M_2:\ 52{,}5 > 44;\quad M_4:\ 50 > 44;\ 37{,}5 > 32`,
        say: "M₂ y M₄ también se pasan en la semana 3, y M₄ en la 1, pero menos.",
      },
      {
        tex: r`\text{semana } 2:\ 5;\ 0;\ 0;\ 7{,}5`,
        say: "La semana 2 está casi vacía: adelantar a ella parte de la semana 3 resuelve casi todo.",
      },
    ],
    answer: "El problema grave es M1 en la semana 3 (72,5 frente a 48 h*); M2 y M4 se pasan poco en la 3 y M1 y M4, en la 1",
    answerTex: r`M_1:\ 72{,}5 > 48`,
  },
];

const WEEKS5 = ["1", "2", "3", "4", "5"];

export const CAPACIDAD_FIGURES: (ExerciseFigure | null)[] = [
  null,
  loadChartsFigure({
    label: "Carga CPOF de tres máquinas frente a su capacidad",
    max: 64,
    charts: CPOF_DATA.load.map((loads, c) => ({ title: `WC${c + 1}; ${[34, 60, 25][c]} h*`, loads, cap: [34, 60, 25][c]! })),
  }),
  null,
  loadChartsFigure({
    label: "Carga diaria de dos células frente a 8 horas",
    max: 15,
    charts: CELULAS.map((loads, c) => ({ title: `CEL${c + 1}; h/día`, loads, cap: 8, labels: ["T1", "T2", "T3", "T4"] })),
  }),
  loadChartsFigure({
    label: "Carga de tres centros frente a su capacidad",
    max: 90,
    charts: XY.map((loads, c) => ({ title: `WC${c + 1}00; ${[40, 80, 40][c]} h`, loads, cap: [40, 80, 40][c]!, labels: WEEKS5 })),
  }),
  loadChartsFigure({
    label: "Carga de cuatro máquinas frente a su capacidad semanal",
    max: 76,
    charts: SKU_LOAD.map((loads, c) => ({ title: `M${c + 1}`, loads, cap: SKU_CAP[c]!, labels: WEEKS5 })),
  }),
];
