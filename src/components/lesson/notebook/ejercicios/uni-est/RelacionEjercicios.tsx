"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_EST } from "../../uni-extra/ej-est";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { Hoja } from "../../uni-alg/matriz";
import { CAL } from "../../uni-calc/dibujo";
import { Grafica, Rotulo } from "../../uni-calc/grafica";
import { T } from "../../uni-inf/dibujo";
import { TablaContingencia } from "../../uni-est/contingencia";
import { zonasPorPaso } from "../../uni-est/distribucion";
import { chi2 } from "../../uni-est/distribuciones";
import { Nube } from "../../uni-est/nube";
import { AVERIAS, ASISTENTES, ASISTENTES_UNIDOS, EMBUDO, HOGARES, MATRIZ_RED, MATRIZ_VUELTA, QQ, SEGUROS, SEGUROS_UNIDOS } from "../../uni-est/tema6";
import { MatrizR, PvsAlfa } from "../../uni-est/tema6-piezas";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
const desde = (from: number, step: ExerciseStep): ExerciseStep => ({ ...step, fig: { from } });

const ENUNCIADO_AVERIAS = "Se anotan 200 fallos eléctricos en las subestaciones de tres empresas, E1, E2 y E3; cada fallo es un corte total o una desconexión temporal.";

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Fallos en tres empresas", level: "basico", lesson: 1, kind: "Tablas y frecuencias esperadas", source: "Examen final",
    statement: `${ENUNCIADO_AVERIAS} 100 fallos son de E1 y 65 de E2; hubo 46 desconexiones temporales en total; E1 tuvo 77 cortes totales y E3, 8 desconexiones temporales. Indica las variables, construye la tabla observada y la esperada si no hubiera relación.`,
    datos: true,
    steps: [
      s(r`\text{empresa (E1, E2, E3)}; \quad \text{tipo de fallo (total, temporal)}`, "Las dos son cualitativas nominales: sus valores son nombres sin orden.", "a) Variables"),
      desde(0, s(r`n_{E3} = 200 - 100 - 65 = 35; \quad 100 - 77 = 23`, "Sacamos por resta el total de E3 y las temporales de E1.", "b) Observada")),
      s(r`46 - 23 - 8 = 15; \quad 65 - 15 = 50; \quad 35 - 8 = 27`, "Completamos E2 y E3. Cortes totales: 154."),
      desde(3, s(r`E_{11} = \dfrac{n_{1\cdot} \, n_{\cdot 1}}{n} = \dfrac{100 \cdot 154}{200} = 77; \quad E_{12} = \dfrac{100 \cdot 46}{200} = 23`, "Cada esperada es fila por columna entre el total.", "c) Esperada")),
      s(r`E_{21} = \dfrac{65 \cdot 154}{200} = 50{,}05; \quad E_{22} = 14{,}95; \quad E_{31} = 26{,}95; \quad E_{32} = 8{,}05`, "Las esperadas casi coinciden con las observadas: no se ve relación."),
    ],
    answer: "Esperadas: E1: 77 y 23; E2: 50,05 y 14,95; E3: 26,95 y 8,05",
  },
  {
    title: "Esperadas de tres asistentes", level: "basico", lesson: 1, kind: "Tablas y frecuencias esperadas", source: "Examen final",
    statement: "200 usuarios valoran uno de tres asistentes de inteligencia artificial como muy malo, malo, bueno o muy bueno. La tabla recoge los recuentos. Calcula las frecuencias esperadas si la valoración no dependiera del asistente.",
    datos: true,
    steps: [
      s(r`n_{1\cdot} = 62; \quad n_{2\cdot} = 75; \quad n_{3\cdot} = 63`, "Sumamos cada fila."),
      s(r`n_{\cdot 1} = 10; \quad n_{\cdot 2} = 85; \quad n_{\cdot 3} = 65; \quad n_{\cdot 4} = 40`, "Sumamos cada columna: en total, 200."),
      desde(2, s(r`E_{1j} = \dfrac{62 \, n_{\cdot j}}{200}: \ 3{,}1; \ 26{,}35; \ 20{,}15; \ 12{,}4`, "Primera fila: un 31 % de cada columna.")),
      desde(3, s(r`E_{2j} = \dfrac{75 \, n_{\cdot j}}{200}: \ 3{,}75; \ 31{,}875; \ 24{,}375; \ 15`, "Segunda fila: un 37,5 % de cada columna.")),
      desde(4, s(r`E_{3j} = \dfrac{63 \, n_{\cdot j}}{200}: \ 3{,}15; \ 26{,}775; \ 20{,}475; \ 12{,}6`, "Tercera fila. Cada columna esperada suma lo mismo que la observada.")),
    ],
    answer: "3,1; 26,35; 20,15; 12,4 / 3,75; 31,875; 24,375; 15 / 3,15; 26,775; 20,475; 12,6",
  },
  {
    title: "¿Influye la empresa en el fallo?", level: "medio", lesson: 2, kind: "Chi cuadrado y coeficiente de contingencia", source: "Examen final",
    statement: "Con 200 fallos de tres empresas se tienen las tablas observada y esperada del dibujo. Calcula el coeficiente de contingencia y di si apoya la idea de que la empresa influye en el tipo de fallo.",
    datos: true,
    steps: [
      desde(0, s(r`\chi^2 = \sum \dfrac{(O - E)^2}{E} = 0 + 0 + \dfrac{0{,}05^2}{50{,}05} + \dfrac{0{,}05^2}{14{,}95} + \dfrac{0{,}05^2}{26{,}95} + \dfrac{0{,}05^2}{8{,}05}`, "Cada casilla aporta su diferencia al cuadrado entre la esperada.")),
      s(r`\chi^2 \approx 0{,}00062`, "Sumamos: es prácticamente cero."),
      s(r`C = \sqrt{\dfrac{\chi^2}{\chi^2 + n}} = \sqrt{\dfrac{0{,}00062}{200{,}00062}} \approx 0{,}0018`, "Pasamos a la escala de 0 a 1."),
      s(r`C \approx 0 \Rightarrow \text{no hay relación apreciable}`, "Conclusión: en estos datos la empresa no influye en el tipo de fallo."),
    ],
    answer: "C ≈ 0,0018: la empresa no influye",
    answerTex: r`C \approx 0{,}0018 \Rightarrow \text{la empresa no influye}`,
  },
  {
    title: "Contraste empresa y tipo de fallo", level: "basico", lesson: 3, kind: "Test de independencia", source: "Examen final",
    statement: "Para saber si en la población hay relación entre la empresa (3) y el tipo de fallo (2) se hace un contraste con 200 fallos. La menor frecuencia esperada es 8,05 y el p-valor, 0,9997. Di qué test es, plantea las hipótesis, revisa las condiciones y concluye con α = 0,05.",
    datos: true,
    steps: [
      s(r`\chi^2 \text{ de independencia}`, "Son dos variables cualitativas en una tabla de contingencia."),
      s(r`H_0: \text{son independientes}; \quad H_1: \text{están relacionadas}`, "Planteamos la independencia como hipótesis nula."),
      s(r`E_{min} = 8{,}05 > 5; \quad gl = (3 - 1)(2 - 1) = 2`, "Todas las esperadas pasan de 5: el test es válido."),
      desde(0, s(r`p = 0{,}9997 > \alpha = 0{,}05`, "El p-valor es enorme: no rechazamos H_0.")),
      s(r`\text{no se rechaza } H_0`, "Conclusión: no hay evidencia de que la empresa esté relacionada con el tipo de fallo."),
    ],
    answer: "No se rechaza la independencia",
  },
  {
    title: "¿Son igual de buenos los asistentes?", level: "reto", lesson: 3, kind: "Test de independencia", source: "Examen final",
    statement: "Tres asistentes de inteligencia artificial reciben 200 valoraciones (tabla del dibujo). ¿Son igual de buenos? Usa α = 0,05 y, si hace falta, el coeficiente de contingencia para medir la relación. Datos: $P(\\chi^2_4 < 9{,}488) = 0{,}95$; $P(\\chi^2_6 < 12{,}592) = 0{,}95$.",
    datos: true,
    steps: [
      s(r`H_0: \text{la valoración no depende del asistente}; \quad H_1: \text{depende}`, "Preguntar si son igual de buenos es preguntar por la independencia.", "a) Contraste"),
      s(r`E: \ 3{,}1; \ 3{,}75; \ 3{,}15 < 5 \quad (3 \text{ de } 12 = 25 \%)`, "Más del 20 % de las esperadas no llega a 5."),
      desde(0, s(r`\text{muy mala} + \text{mala}: \ E = 29{,}45; \ 35{,}625; \ 29{,}925`, "Unimos las dos primeras columnas sumando observadas y esperadas.")),
      s(r`\chi^2 = \sum \dfrac{(O - E)^2}{E} \approx 46{,}02`, "Sumamos las nueve aportaciones de la tabla 3×3."),
      desde(3, s(r`gl = (3 - 1)(3 - 1) = 4; \quad 46{,}02 > 9{,}488`, "Con 4 grados de libertad, el estadístico cae en la región de rechazo.")),
      s(r`\text{se rechaza } H_0`, "Conclusión: la valoración depende del asistente; no son igual de buenos."),
      s(r`C = \sqrt{\dfrac{\chi^2}{\chi^2 + n}} = \sqrt{\dfrac{46{,}02}{246{,}02}} \approx 0{,}4325`, "El máximo en 3×3 es 0,816: la relación es intermedia.", "b) Intensidad"),
    ],
    answer: "χ² ≈ 46,02; se rechaza; C ≈ 0,4325",
    answerTex: r`\chi^2 \approx 46{,}02; \ \text{se rechaza}; \ C \approx 0{,}4325`,
  },
  {
    title: "Estudios y accidentes", level: "reto", lesson: 3, kind: "Test de independencia", source: "Hoja de problemas",
    statement: "Una aseguradora clasifica a 250 personas por sus estudios y por el número de accidentes graves en cinco años (tabla del dibujo). ¿Están relacionadas las dos variables? Dato: $P(\\chi^2_4 < 9{,}488) = 0{,}95$.",
    datos: true,
    steps: [
      s(r`E_{1j} = \dfrac{9 \, n_{\cdot j}}{250}: \ 1{,}728; \ 3{,}348; \ 3{,}924`, "Calculamos las esperadas de Primarios, la fila más pequeña (9 personas)."),
      desde(0, s(r`3 \text{ de } 12 \ (25 \%) \text{ con } E < 5 \Rightarrow \text{primarios} + \text{secundarios}`, "Unimos Primarios con Secundarios, el nivel contiguo.")),
      s(r`E_{1j} = \dfrac{99 \, n_{\cdot j}}{250}: \ 19{,}008; \ 36{,}828; \ 43{,}164`, "Recalculamos la fila unida."),
      s(r`E_{2j}: \ 15{,}552; \ 30{,}132; \ 35{,}316; \quad E_{3j}: \ 13{,}44; \ 26{,}04; \ 30{,}52`, "Calculamos las otras dos filas."),
      s(r`\chi^2 = \sum \dfrac{(O - E)^2}{E} \approx 29{,}45`, "Sumamos las nueve casillas."),
      desde(5, s(r`gl = (3 - 1)(3 - 1) = 4; \quad 29{,}45 > 9{,}488`, "El estadístico supera el valor crítico.")),
      s(r`\text{se rechaza } H_0`, "Conclusión: el número de accidentes está relacionado con los estudios."),
    ],
    answer: "χ² ≈ 29,45; hay relación",
    answerTex: r`\chi^2 \approx 29{,}45; \ \text{hay relación}`,
  },
  {
    title: "La variable que mejor explica", level: "basico", lesson: 4, kind: "Correlación", source: "Examen final",
    statement: "La matriz recoge las correlaciones entre el tiempo entre oscilaciones de una red (t), la potencia nuclear (N), los coches eléctricos (C) y la temperatura (T). ¿Qué variable está más relacionada con t? ¿Qué porcentaje de su variabilidad explica la regresión simple con ella?",
    datos: true,
    steps: [
      desde(0, s(r`|r| : \ N \ 0{,}78; \quad C \ 0{,}23; \quad T \ 0{,}62`, "Miramos la fila de t en valor absoluto.", "a) Variable")),
      desde(1, s(r`|-0{,}78| > |0{,}62| > |0{,}23|`, "Es la potencia nuclear; el signo negativo solo dice que t baja al subir N.")),
      s(r`R^2 = r^2 = (-0{,}78)^2 = 0{,}6084`, "Con una sola predictora, el cuadrado de r.", "b) Variabilidad"),
      s(r`R^2 = 60{,}84 \%`, "Conclusión: la potencia nuclear explica el 60,84 % de la variabilidad de t."),
    ],
    answer: "Potencia nuclear; 60,84 %",
  },
  {
    title: "Sectores de un circuito: independencia", level: "basico", lesson: 5, kind: "Test de correlación de Pearson", source: "Examen final",
    statement: "En 20 pilotos se miden los tiempos del sector 1 y del sector 2. El test de Pearson da un p-valor de $1{,}367 \\cdot 10^{-5}$. Plantea las hipótesis, concluye sobre la independencia lineal e indica las condiciones.",
    datos: true,
    steps: [
      s(r`H_0: \rho = 0; \quad H_1: \rho \ne 0`, "Contrastamos la correlación de la población.", "a) Hipótesis"),
      desde(0, s(r`p = 1{,}367 \cdot 10^{-5} < \alpha = 0{,}05`, "El p-valor es muy pequeño: rechazamos H_0.", "b) Conclusión")),
      s(r`\rho \ne 0`, "Conclusión: los tiempos de los sectores 1 y 2 están relacionados linealmente; no son independientes."),
      s(r`(X, Y) \sim \text{normal bivariante}`, "En la práctica se comprueba que las dos variables sean normales.", "c) Condiciones"),
    ],
    answer: "Se rechaza: no son independientes",
  },
  {
    title: "Potencia nuclear y oscilaciones", level: "medio", lesson: 5, kind: "Test de correlación de Pearson", source: "Examen final",
    statement: "Supuesta la normalidad, se quiere saber si hay relación lineal entre la potencia nuclear y el tiempo entre oscilaciones. La muestra da r = −0,78 y el contraste, un p-valor de 0,23. Di qué test es, sus hipótesis y la conclusión con α = 0,05.",
    datos: true,
    steps: [
      s(r`\text{test de correlación de Pearson}`, "Dos variables numéricas y normales: relación lineal."),
      s(r`H_0: \rho = 0; \quad H_1: \rho \ne 0`, "Planteamos que no hay correlación en la población."),
      desde(0, s(r`p = 0{,}23 > 0{,}05`, "No rechazamos H_0.")),
      s(r`\text{no se rechaza } H_0`, "Conclusión: no hay evidencia de relación lineal. Con pocos datos, un r alto puede salir por azar."),
    ],
    answer: "Pearson: no hay evidencia de relación lineal",
  },
  {
    title: "El sector que predice la vuelta", level: "medio", lesson: 6, kind: "Regresión", source: "Examen final",
    statement: "La matriz da las correlaciones entre los tiempos de tres sectores y el de la vuelta completa (V). ¿Con qué sector se hará el mejor modelo lineal de la vuelta? Si ese modelo tiene $\\beta_0 = 2{,}634$ y $\\beta_1 = 2{,}601$, predice la vuelta de un piloto que hace ese sector en 28 s.",
    datos: true,
    steps: [
      desde(0, s(r`r_{S1} = 0{,}844; \quad r_{S2} = 0{,}986; \quad r_{S3} = 0{,}975`, "Miramos la fila de la vuelta.", "a) Sector")),
      desde(1, s(r`R^2 = 0{,}986^2 \approx 0{,}972`, "Elegimos el sector 2: explica cerca del 97 % de la variabilidad.")),
      s(r`\hat y = \beta_0 + \beta_1 x = 2{,}634 + 2{,}601 \cdot 28 \approx 75{,}46`, "Sustituimos el tiempo del sector.", "b) Predicción"),
      s(r`\hat y \approx 75{,}46 \text{ s}`, "Conclusión: se prevé una vuelta de unos 75,46 segundos."),
    ],
    answer: "Sector 2; 75,46 s",
  },
  {
    title: "Ingresos y gastos de diez hogares", level: "reto", lesson: 6, kind: "Regresión", source: "Hoja de problemas",
    statement: "En diez hogares se miden los ingresos (X) y un gasto (Y). Resumen: $\\bar x = 2470$, $\\bar y = 68{,}8$, $S_X^2 = 1973444$, $S_{XY} = 34993{,}3$, $S_Y^2 = 1020{,}6$. Halla la recta de Y sobre X, el R² y el R² ajustado. Di cuánto explica el modelo y qué falta mirar para darlo por adecuado.",
    datos: true,
    steps: [
      s(r`\beta_1 = \dfrac{S_{XY}}{S_X^2} = \dfrac{34993{,}3}{1973444} \approx 0{,}0177`, "Empezamos por la pendiente.", "a) Recta"),
      desde(0, s(r`\beta_0 = \bar y - \beta_1 \bar x = 68{,}8 - 0{,}017732 \cdot 2470 \approx 25`, "La recta pasa por el punto de las medias: y = 25 + 0,0177 x.")),
      s(r`R^2 = \dfrac{S_{XY}^2}{S_X^2 \, S_Y^2} = \dfrac{34993{,}3^2}{1973444 \cdot 1020{,}6} \approx 0{,}608`, "Es el cuadrado de la correlación.", "b) Ajuste"),
      s(r`R_a^2 = 1 - (1 - R^2)\dfrac{n - 1}{n - 2} = 1 - 0{,}392 \cdot \dfrac{9}{8} \approx 0{,}559`, "Penalizamos un poco por la muestra pequeña."),
      s(r`R^2 \approx 60{,}8 \%`, "Conclusión: explica solo el 60,8 % de la variabilidad; es un ajuste moderado, y falta mirar los residuos."),
    ],
    answer: "y = 25 + 0,0177x; R² ≈ 0,608; ajustado ≈ 0,559",
    answerTex: r`y = 25 + 0{,}0177 x; \ R^2 \approx 0{,}608; \ R_a^2 \approx 0{,}559`,
  },
  {
    title: "Qué es la regresión", level: "basico", lesson: 6, kind: "Regresión", source: "Examen final",
    statement: "Explica en qué consiste el análisis de regresión, para qué sirve y qué requisitos deben cumplir las variables y los errores.",
    steps: [
      s(r`Y = \beta_0 + \beta_1 X + \varepsilon`, "Ajusta un modelo que expresa una respuesta Y a partir de una predictora X, más un error.", "a) En qué consiste"),
      s(r`\min \sum (y_i - \beta_0 - \beta_1 x_i)^2`, "Los coeficientes se estiman por mínimos cuadrados."),
      s(r`\hat y = \beta_0 + \beta_1 x`, "Sirve para explicar cómo cambia Y con X y para predecir Y.", "b) Para qué"),
      s(r`X, \ Y \text{ numéricas}; \quad \text{relación lineal}`, "Las dos variables son cuantitativas y la nube sigue una recta.", "c) Requisitos"),
      s(r`\varepsilon \sim N(0, \sigma); \quad \text{independientes}`, "Los errores son normales, de media 0, varianza constante e independientes."),
    ],
    answer: "Modelo lineal por mínimos cuadrados; explica y predice; errores normales, constantes e independientes",
  },
  {
    title: "Normalidad en un gráfico Q-Q", level: "basico", lesson: 7, kind: "Residuos", source: "Examen final",
    statement: "El gráfico Q-Q muestra los 20 residuos estandarizados de un modelo de regresión. ¿Se puede suponer que son normales?",
    datos: true,
    steps: [
      desde(0, s(r`\text{puntos} \approx \text{recta}`, "Casi todos los puntos siguen la recta discontinua.")),
      desde(1, s(r`\text{un residuo} \approx -2{,}5`, "Vemos un punto algo apartado abajo a la izquierda: posible atípico.")),
      s(r`e_i \sim N`, "Conclusión: se puede suponer normalidad, porque los puntos quedan cerca de la recta salvo uno."),
    ],
    answer: "Sí, es razonable suponer normalidad",
  },
  {
    title: "Residuos en forma de embudo", level: "medio", lesson: 7, kind: "Residuos", source: "Examen final",
    statement: "El gráfico muestra los residuos de un modelo frente a los valores predichos. ¿Es adecuado el modelo?",
    datos: true,
    steps: [
      desde(0, s(r`E[e_i] \approx 0`, "Los puntos se reparten a los dos lados de 0, sin arco.")),
      desde(1, s(r`\text{la anchura disminuye}`, "Vemos que la dispersión es grande a la izquierda y casi nula a la derecha.")),
      s(r`\sigma \ne \text{constante}`, "Conclusión: el modelo no es adecuado, la varianza de los errores no es constante."),
    ],
    answer: "No: la varianza no es constante",
  },
  ...delLibro(EJ_EST, "est6-ejercicios"),
];

const AV = { filas: ["E1", "E2", "E3"], columnas: ["Corte", "Temporal"] } as const;

function AveriasFigure({ beat }: { beat: number }) {
  const obs = beat >= 3 ? AVERIAS : beat >= 2 ? [[77, 23], ["?", "?"], ["?", "?"]] : [[77, "?"], ["?", "?"], ["?", 8]];
  return (
    <Hoja label="Tabla observada y esperada de los fallos">
      <TablaContingencia x={100} y={34} labelW={80} cw={90} rh={28} titulo="Observadas" {...AV} valores={obs}
        totalFila={[100, 65, beat >= 2 ? 35 : "?"]} totalColumna={[beat >= 3 ? 154 : "?", 46]} total={200} />
      {beat >= 4 && (
        <TablaContingencia x={145} y={200} labelW={80} cw={90} rh={27} titulo="Esperadas" {...AV}
          valores={[[77, 23], beat >= 5 ? [50.05, 14.95] : ["", ""], beat >= 5 ? [26.95, 8.05] : ["", ""]]} />
      )}
    </Hoja>
  );
}

const IA = { filas: ["IA 1", "IA 2", "IA 3"], columnas: ["Muy mala", "Mala", "Buena", "Muy buena"] } as const;
const E_IA = [[3.1, 26.35, 20.15, 12.4], [3.75, 31.875, 24.375, 15], [3.15, 26.775, 20.475, 12.6]];

function EsperadasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Valoraciones observadas y esperadas de tres asistentes">
      <TablaContingencia x={10} y={30} labelW={48} cw={82} rh={28} size={14} titulo="Observadas" {...IA} valores={ASISTENTES}
        totalFila={beat >= 1 ? [62, 75, 63] : undefined} totalColumna={beat >= 2 ? [10, 85, 65, 40] : undefined} total={200} />
      {beat >= 3 && (
        <TablaContingencia x={10} y={196} labelW={48} cw={82} rh={27} size={14} titulo="Esperadas" {...IA}
          valores={E_IA.map((f, i) => (beat >= 3 + i ? f : ["", "", "", ""]))} />
      )}
    </Hoja>
  );
}

function ContrasteIaFigure({ beat }: { beat: number }) {
  if (beat >= 3) {
    return (
      <Hoja label="Tabla con las dos primeras columnas unidas">
        <TablaContingencia x={42} y={70} labelW={60} cw={112} rh={36} titulo="Observadas (tabla 3×3)" filas={IA.filas} columnas={["Mala o peor", "Buena", "Muy buena"]} size={15}
          valores={ASISTENTES_UNIDOS} totalFila={undefined} />
        {beat >= 5 && <T x={240} y={260} size={19} bold color={CAL.bad}>χ² ≈ 46,02 &gt; 9,488: se rechaza</T>}
        {beat >= 7 && <T x={240} y={292} size={19} bold color={CAL.p}>C ≈ 0,4325</T>}
      </Hoja>
    );
  }
  return (
    <Hoja label="Valoraciones observadas de tres asistentes">
      <TablaContingencia x={30} y={80} labelW={60} cw={90} rh={34} size={15} titulo="Observadas" {...IA} valores={ASISTENTES}
        tono={(_, j) => (beat >= 2 && j === 0 ? { fill: CAL.badTint, color: CAL.bad } : undefined)} />
    </Hoja>
  );
}

const NIVEL = ["Sin accid.", "Uno", "Dos o más"];
function SegurosFigure({ beat }: { beat: number }) {
  const unida = beat >= 2;
  return (
    <Hoja label="Accidentes graves según el nivel de estudios">
      <TablaContingencia x={17} y={70} labelW={150} cw={74} rh={36} titulo="Observadas" columnas={["0", "1", "2 o más"]}
        filas={unida ? ["Prim. + secund.", "Téc. superior", "Graduado"] : ["Primarios", "Secundarios", "Téc. superior", "Graduado"]}
        valores={unida ? SEGUROS_UNIDOS : SEGUROS} totalFila={unida ? [99, 81, 70] : [9, 90, 81, 70]} />
      <T x={240} y={280} size={16} color={CAL.muted}>{`columnas: nº de accidentes; ${NIVEL.length} niveles; n = 250`}</T>
      {beat >= 6 && <T x={240} y={312} size={18} bold color={CAL.bad}>χ² ≈ 29,45 &gt; 9,488</T>}
    </Hoja>
  );
}

function ChiAveriasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tablas observada y esperada de los fallos">
      <TablaContingencia x={100} y={30} labelW={80} cw={90} rh={27} titulo="Observadas" {...AV} valores={AVERIAS} />
      <TablaContingencia x={100} y={170} labelW={80} cw={90} rh={27} titulo="Esperadas" {...AV} valores={[[77, 23], [50.05, 14.95], [26.95, 8.05]]} />
      {beat >= 3 && <T x={240} y={306} size={19} bold color={CAL.p}>C ≈ 0,0018</T>}
    </Hoja>
  );
}

const ContrasteAveriasFigure = zonasPorPaso(
  { label: "Chi cuadrado con 2 grados de libertad", dist: chi2(2), variable: "χ²", lectura: false },
  [{ desde: 0, texto: "χ² con 2 grados de libertad" }, { desde: 4, zona: { tipo: "derecha", x: 0.00062 }, texto: "p ≈ 0,9997: casi toda el área" }],
);

function MatrizRedFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Matriz de correlaciones de las cuatro variables">
      <MatrizR nombres={["t", "N", "C", "T"]} m={MATRIZ_RED} y={70} fila={beat >= 1 ? 0 : undefined} marca={beat >= 2 ? [0, 1] : undefined} />
      {beat >= 3 && <T x={240} y={280} size={19} bold color={CAL.ok}>R² = 0,6084</T>}
    </Hoja>
  );
}

function VueltaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Matriz de correlaciones de los sectores y la vuelta">
      <MatrizR nombres={["S1", "S2", "S3", "V"]} m={MATRIZ_VUELTA} y={70} fila={beat >= 1 ? 3 : undefined} marca={beat >= 2 ? [3, 1] : undefined} />
      {beat >= 3 && <T x={240} y={280} size={19} bold color={CAL.ok}>vuelta prevista ≈ 75,46 s</T>}
    </Hoja>
  );
}

function PilotosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="p-valor del test entre los sectores 1 y 2 frente a alfa">
      <PvsAlfa p={0.000013} texto="p = 0,0000137" decide={beat >= 2 ? "se rechaza ρ = 0" : undefined} />
    </Hoja>
  );
}

function NuclearFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="p-valor del test de Pearson frente a alfa">
      <PvsAlfa p={0.23} texto="p = 0,23" decide={beat >= 3 ? "no se rechaza ρ = 0" : undefined} />
    </Hoja>
  );
}

function HogaresFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Nube de ingresos y gastos de diez hogares" vista={{ xMin: 0, xMax: 5000, yMin: 0, yMax: 150 }} area={{ left: 50, right: 452, top: 20, bottom: 290 }}
      xLabel="ingresos X" yLabel="gasto Y">
      {(e) => (
        <>
          <Nube e={e} puntos={HOGARES} recta={beat >= 2 ? { b0: 25.002, b1: 0.017732, desde: 500, hasta: 4800 } : undefined} />
          {beat >= 2 && <Rotulo e={e} x={1600} y={132} size={19} bold color={CAL.g}>y = 25 + 0,0177x</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

function QQFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Gráfico Q-Q de 20 residuos estandarizados" vista={{ xMin: -2.6, xMax: 2.6, yMin: -3, yMax: 3 }} xLabel="teóricos" yLabel="residuos">
      {(e) => <Nube e={e} puntos={QQ} recta={{ b0: 0, b1: 1, desde: -2.3, hasta: 2.3, dashed: true }} color={(i) => (beat >= 2 && i === 0 ? CAL.bad : CAL.f)} />}
    </Grafica>
  );
}

function EmbudoFigure() {
  return (
    <Grafica label="Residuos frente a valores predichos" vista={{ xMin: 0, xMax: 10, yMin: -3.5, yMax: 3.5 }} xLabel="predicho" yLabel="residuo">
      {(e) => <Nube e={e} puntos={EMBUDO} recta={{ b0: 0, b1: 0, desde: 0, hasta: 10, color: CAL.muted, dashed: true }} />}
    </Grafica>
  );
}

const DIBUJOS: Record<string, ExerciseFigure> = {
  "Fallos en tres empresas": AveriasFigure,
  "Esperadas de tres asistentes": EsperadasFigure,
  "¿Influye la empresa en el fallo?": ChiAveriasFigure,
  "Contraste empresa y tipo de fallo": ContrasteAveriasFigure,
  "¿Son igual de buenos los asistentes?": ContrasteIaFigure,
  "Estudios y accidentes": SegurosFigure,
  "La variable que mejor explica": MatrizRedFigure,
  "Sectores de un circuito: independencia": PilotosFigure,
  "Potencia nuclear y oscilaciones": NuclearFigure,
  "El sector que predice la vuelta": VueltaFigure,
  "Ingresos y gastos de diez hogares": HogaresFigure,
  "Normalidad en un gráfico Q-Q": QQFigure,
  "Residuos en forma de embudo": EmbudoFigure,
};
export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function RelacionEjercicios() {
  return <ExerciseNotebook id="est6-ejercicios" title="Relación entre variables" level="Estadística; Tema 6" exercises={EXERCISES} figures={FIGURES} />;
}
