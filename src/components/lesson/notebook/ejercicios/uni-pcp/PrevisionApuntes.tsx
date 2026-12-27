import type { ExerciseFigure, ExerciseSpec } from "../ExerciseSheet";
import { seriesFigure, signalFigure } from "./prevision-figuras";
import { errors, expSmoothing, runningMad, seasonalFit, theilU, trackingSignal, unBoxCox } from "../../uni-pcp/prevision";
import { P } from "../../uni-pcp/dibujo";

/**
 * Problemas del Tema 2 (Previsión de la demanda) de Planificación y Control de la Producción. Son problemas de examen
 * de la asignatura con el enunciado redactado de nuevo («Problemas de repaso; N»); los números se han comprobado con
 * `uni-pcp/prevision.ts`. Van ordenados por tipo de problema (`kind`); cada paso escribe primero la regla en símbolos y
 * después con los datos.
 */

const r = String.raw;
const SENAL = "Alisado y señal de seguimiento";
const THEIL = "U de Theil";
const BOXCOX = "Regresión con Box-Cox";
const LOG = "Modelo logarítmico";

/** Número con coma decimal y `d` decimales fijos. */
const n = (v: number, d = 2) => v.toFixed(d).replace(".", "{,}");
/** Lo mismo para texto (sin llaves de TeX). */
const t = (v: number, d = 2) => v.toFixed(d).replace(".", ",");

// Problema 1: alisado exponencial con α = 0,3 y señal de seguimiento con límite 3,5.
const P1_Y = [19500, 17100, 19166, 21230, 18659, 20563, 23888, 23932];
const P1_F = expSmoothing(P1_Y, 0.3, 19131);
const P1_E = errors(P1_Y, P1_F).map((v) => Math.round(v * 100) / 100);
const P1_M = runningMad(P1_E);
const P1_ST = trackingSignal(P1_E);
const P1_CUM = P1_E.map((_, k) => P1_E.slice(0, k + 1).reduce((a, b) => a + b, 0));
const st = (k: number) => r`ST_${k + 1} = \tfrac{${n(P1_CUM[k]!)}}{${n(P1_M[k]!)}} = ${n(P1_ST[k]!, 3)}`;

// Problema 2: U de Theil de un modelo con siete periodos.
const P2_Y = [110, 107, 111, 112, 110, 109, 113];
const P2_F = [106, 110, 108, 110, 113, 110, 110];
const P2 = theilU(P2_Y, P2_F);

// Problema 3: regresión trimestral con y* = y^0,4.
const P3_Y = [182, 127, 175, 196, 147, 123, 165, 175, 126, 116, 130, 150, 114, 109, 125, 130];
const P3_B = [8.5102, -0.6675, -1.0621, -0.3544, -0.0865];
const P3_STAR = P3_B[0]! + P3_B[3]! + P3_B[4]! * 19;
const P3_Y19 = unBoxCox(P3_STAR, 0.4);
const P3_FIT = Array.from({ length: 19 }, (_, k) => unBoxCox(seasonalFit(P3_B, k + 1), 0.4));

export const PREVISION_EXERCISES: ExerciseSpec[] = [
  // ── Alisado y señal de seguimiento ─────────────────────────────────────
  {
    title: "Señal de seguimiento de un alisado exponencial",
    level: "medio",
    lesson: 3,
    source: "Problemas de repaso; 1",
    kind: SENAL,
    statement: (
      <>
        <p>
          Una empresa prevé sus ventas con alisado exponencial y α = 0,3, en una hoja de cálculo. Desde la fila 4 tiene: en la columna C las ventas; en
          la D la previsión; en la E el error Y − Ŷ; en la F su valor absoluto; y en la G la DMA de los periodos 1 a n.
        </p>
        <p>
          Ventas de los periodos 1 a 8: 19 500; 17 100; 19 166; 21 230; 18 659; 20 563; 23 888; 23 932. La previsión del periodo 1 fue 19 131. Para
          ver si hay que cambiar α se usa la señal de seguimiento, con un límite de 3,5.
        </p>
        <p>
          a) Qué fórmula se pone en la celda H4 para que, al arrastrarla hacia abajo, dé la señal de cada periodo. b) Calcula la señal de los periodos
          1 a 8. c) ¿Había que haber cambiado α antes? ¿Qué hay que hacer ahora?
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Fórmula de la señal",
        tex: r`\hat{Y}_{t+1} = \hat{Y}_t + \alpha\,(Y_t - \hat{Y}_t) \Rightarrow \hat{Y}_2 = 19\,131 + 0{,}3 \cdot 369 = ${n(P1_F[1]!).replace(/^(\d{2})/, "$1\\,")}`,
        say: "Primero, la columna D: cada previsión corrige la anterior con el 30 % de su error.",
      },
      {
        tex: r`ST_n = \tfrac{\sum_{t \le n} e_t}{\text{DMA}_n}`,
        say: "La señal suma los errores con signo hasta n y divide entre la DMA hasta n.",
      },
      {
        tex: r`H4:\ \text{=SUMA(\$E\$4:E4)/G4}`,
        say: "El rango empieza fijo en E4 y su final baja al arrastrar; la DMA de esa fila ya está en la columna G.",
      },
      {
        part: "b) Señal de cada periodo",
        tex: r`${st(0)};\ ${st(1)}`,
        say: "Suma de errores hasta cada periodo entre la DMA de ese periodo.",
      },
      { tex: r`${st(2)};\ ${st(3)}`, say: "Los errores se compensan y la señal se queda cerca de 0." },
      { tex: r`${st(4)};\ ${st(5)}`, say: "Sigue dentro de los límites." },
      {
        tex: r`${st(6)};\ ${st(7)}`,
        say: "En los dos últimos periodos los errores son grandes y positivos: la señal sube deprisa.",
        fig: { from: 0 },
      },
      {
        part: "c) Cambiar α",
        tex: r`|ST_7| = ${n(P1_ST[6]!, 3)} < 3{,}5;\quad |ST_8| = ${n(P1_ST[7]!, 3)} > 3{,}5`,
        say: "Hasta el periodo 7 la señal no pasa del límite: no había motivo para cambiar α. En el 8 sí lo pasa.",
      },
    ],
    answer: `ST = ${P1_ST.map((v) => t(v, 3)).join("; ")}. Hasta el periodo 7 no había que cambiar α; tras el 8 la señal pasa de 3,5 y para prever el periodo 9 hay que cambiarlo.`,
  },
  // ── U de Theil ─────────────────────────────────────────────────────────
  {
    title: "U de Theil de un modelo de ventas",
    level: "medio",
    lesson: 3,
    source: "Problemas de repaso; 2",
    kind: THEIL,
    statement: (
      <>
        <p>
          Para valorar un modelo de previsión se calcula la U de Theil en una hoja de cálculo. En las filas 2 a 8 están: en la columna B las ventas
          110; 107; 111; 112; 110; 109; 113; en la C las previsiones del modelo 106; 110; 108; 110; 113; 110; 110; y en la D, desde la fila 3, las ventas
          del periodo anterior.
        </p>
        <p>
          La celda G2 tiene el ECM del modelo, la G3 el denominador de la U (el ECM de la previsión ingenua) y la G4 la U. La función SUMAXMENOS2(a;b)
          da la suma de los cuadrados de las diferencias entre dos rangos.
        </p>
        <p>a) Qué fórmulas hay en G2, G3 y G4, y qué valen. b) Interpreta la U obtenida.</p>
      </>
    ),
    steps: [
      {
        part: "a) Fórmulas",
        tex: r`\text{ECM} = \tfrac{1}{n}\textstyle\sum (Y_t - \hat{Y}_t)^2`,
        say: "El numerador es el ECM del modelo con sus siete periodos.",
      },
      {
        tex: r`G2:\ \text{=SUMAXMENOS2(B2:B8;C2:C8)/7} = \tfrac{57}{7} = ${n(P2.mse, 4)}`,
        say: "Errores 4; −3; 3; 2; −3; −1; 3, que al cuadrado suman 57.",
      },
      {
        tex: r`\text{ECM}_{\text{ingenua}} = \tfrac{\sum_{t \ge 2} (Y_t - Y_{t-1})^2}{n - 1}`,
        say: "El denominador es el error que se habría tenido repitiendo el dato anterior; solo hay seis cambios.",
      },
      {
        tex: r`G3:\ \text{=SUMAXMENOS2(B3:B8;D3:D8)/6} = \tfrac{47}{6} = ${n(P2.naive, 4)}`,
        say: "Cambios −3; 4; 1; −2; −1; 4, que al cuadrado suman 47.",
      },
      {
        tex: r`G4:\ \text{=RAIZ(G2/G3)} = \sqrt{\tfrac{${n(P2.mse, 4)}}{${n(P2.naive, 4)}}} = ${n(P2.u, 4)}`,
        say: "La U es la raíz del cociente.",
        fig: { from: 0 },
      },
      {
        part: "b) Interpretación",
        tex: r`U = ${n(P2.u, 2)} > 1`,
        say: "El modelo se equivoca algo más que repetir el último dato: no mejora a la previsión ingenua y no merece la pena.",
      },
    ],
    answer: `G2 = SUMAXMENOS2(B2:B8;C2:C8)/7 = ${t(P2.mse, 4)}; G3 = SUMAXMENOS2(B3:B8;D3:D8)/6 = ${t(P2.naive, 4)}; G4 = RAIZ(G2/G3) = ${t(P2.u, 4)}. Como U > 1, el modelo no mejora a la previsión ingenua.`,
  },
  // ── Regresión con Box-Cox ──────────────────────────────────────────────
  {
    title: "Previsión trimestral con la serie elevada a 0,4",
    level: "reto",
    lesson: 7,
    source: "Problemas de repaso; 3",
    kind: BOXCOX,
    statement: (
      <>
        <p>
          Ventas trimestrales de cuatro años. Año 1: 182; 127; 175; 196. Año 2: 147; 123; 165; 175. Año 3: 126; 116; 130; 150. Año 4: 114;
          109; 125; 130. Tienen tendencia y estacionalidad, y para ajustarlas mejor se transforma la variable: y* es y elevado a 0,4.
        </p>
        <p>
          La regresión y* = b₀ + b₁T₁ + b₂T₂ + b₃T₃ + b₄t (T₁, T₂ y T₃ son las variables de los trimestres 1 a 3 y t el periodo) da: b₀ = 8,5102; b₁ =
          −0,6675; b₂ = −1,0621; b₃ = −0,3544; b₄ = −0,0865. Todas sus probabilidades son menores que 0,05 (la mayor, 0,0249) y R² = 0,909.
        </p>
        <p>Calcula la previsión de ventas del trimestre 3 del año 5, con cuatro decimales en los cálculos.</p>
      </>
    ),
    steps: [
      {
        tex: r`p < 0{,}05;\quad R^2 = 0{,}909`,
        say: "Todos los regresores son significativos y el ajuste es bueno: se puede usar el modelo.",
      },
      {
        tex: r`t = 4 \cdot 4 + 3 = 19;\quad T_1 = 0;\ T_2 = 0;\ T_3 = 1`,
        say: "El periodo sigue contando desde el primer trimestre: el trimestre 3 del año 5 es el 19.",
      },
      {
        tex: r`\hat{y}^* = b_0 + b_3 + b_4\,t`,
        say: "Con T₁ = T₂ = 0 solo quedan la intercepción, el coeficiente del trimestre 3 y la tendencia.",
      },
      {
        tex: r`\hat{y}^* = 8{,}5102 - 0{,}3544 - 0{,}0865 \cdot 19 = ${n(P3_STAR, 4)}`,
        say: "Previsión de la serie transformada.",
      },
      {
        tex: r`\hat{y} = (\hat{y}^*)^{1/\lambda} = ${n(P3_STAR, 4)}^{1/0{,}4} = ${n(P3_STAR, 4)}^{2{,}5} = ${n(P3_Y19, 4)}`,
        say: "Se deshace la transformación elevando a 1/0,4 = 2,5.",
        fig: { from: 0 },
      },
    ],
    answer: `Unas ${t(P3_Y19, 2)} unidades (${t(P3_Y19, 4)} con cuatro decimales).`,
    answerTex: r`\hat{y}_{19} = ${n(P3_STAR, 4)}^{2{,}5} \approx ${n(P3_Y19, 2)}`,
  },
  // ── Modelo logarítmico ─────────────────────────────────────────────────
  {
    title: "Cuánto suben las ventas con más publicidad",
    level: "basico",
    lesson: 7,
    source: "Problemas de repaso; 4",
    kind: LOG,
    statement: (
      <>
        <p>Una previsión de ventas por regresión múltiple necesitó la transformación logarítmica de las ventas. El modelo es:</p>
        <p>ln(ventas) = b₀ + b₁ · inversión en publicidad + b₂ · número de vendedores + b₃ · renta per cápita</p>
        <p>
          con b₀ = 95; b₁ = 0,031; b₂ = 850; b₃ = 0,001, todos significativos. ¿En qué tanto por ciento se espera que aumenten las ventas si la
          inversión en publicidad sube una unidad? Pista: para x pequeño, ln(1 + x) ≈ x.
        </p>
      </>
    ),
    steps: [
      {
        tex: r`\ln v = C + b_1\,x;\quad \ln v' = C + b_1\,(x + 1)`,
        say: "Solo cambia la publicidad x; el resto del modelo se agrupa en una constante C.",
      },
      {
        tex: r`\ln v' - \ln v = b_1`,
        say: "Restando, la constante desaparece.",
      },
      {
        tex: r`\tfrac{v' - v}{v} \approx \ln(1 + \tfrac{v' - v}{v}) = \ln \tfrac{v'}{v} = \ln v' - \ln v = b_1`,
        say: "El aumento relativo es pequeño, así que vale la pista: es casi igual a su logaritmo.",
      },
      {
        tex: r`100 \cdot b_1 = 100 \cdot 0{,}031 = 3{,}1\ \%`,
        say: "En tanto por ciento.",
      },
      {
        tex: r`e^{0{,}031} - 1 = ${n(Math.exp(0.031) - 1, 4)}`,
        say: "El valor exacto es un 3,15 %: casi lo mismo, porque el coeficiente es pequeño.",
      },
    ],
    answer: "Aproximadamente un 3,1 % (exacto, un 3,15 %).",
  },
];

export const PREVISION_FIGURES: (ExerciseFigure | null)[] = [
  signalFigure({ label: "Señal de seguimiento de los ocho periodos con límites de más y menos 3,5", values: P1_ST, limit: 3.5, max: 6 }),
  seriesFigure({
    label: "Ventas, previsión del modelo y previsión ingenua",
    data: P2_Y,
    lo: 100,
    hi: 120,
    ticks: [100, 105, 110, 115, 120],
    lines: [
      { values: P2_F, color: P.orange, label: "modelo", dots: true },
      { values: P2_Y.slice(0, -1), from: 2, color: P.muted, label: "ingenua", dashed: true },
    ],
  }),
  seriesFigure({
    label: "Ventas de cuatro años, modelo deshecho y previsión del periodo 19",
    data: P3_Y,
    periods: 19,
    lo: 80,
    hi: 200,
    ticks: [80, 110, 140, 170, 200],
    every: 2,
    lines: [
      { values: P3_FIT.slice(0, 16), color: P.orange, label: "modelo" },
      { values: P3_FIT.slice(15), from: 16, color: P.orange, dashed: true, dots: true },
    ],
  }),
  null,
];
