"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_EST } from "../../uni-extra/ej-est";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { StatementTable } from "../statement-table";
import { CAL, Lectura } from "../../uni-calc/dibujo";
import { Rotulo, Segmento } from "../../uni-calc/grafica";
import { Hoja } from "../../uni-alg/matriz";
import { T } from "../../uni-myt/dibujo";
import { ArbolContraste } from "../../uni-est/arbol";
import { CurvaDist } from "../../uni-est/distribucion";
import { normal, tStudent, type Zona } from "../../uni-est/distribuciones";
import { SalidaR } from "../../uni-est/salida-r";
import { ORDEN_SHAPIRO, SALIDA_T, SALIDA_W, SHAPIRO } from "../../uni-est/tema5-piezas";

/** Estadística; Tema 5: ejercicios resueltos. */

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
const F_SALIDA = ["F test to compare two variances", "F = 0.43416, num df = 4999, denom df = 9999,", "p-value < 2.2e-16", "ratio of variances", "0.4341595"];

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Gasto de dos aficiones", level: "basico", lesson: 1, kind: "Plantear el contraste", source: "Examen final",
    statement: "Se quiere saber si el gasto medio de los aficionados del país A es inferior al de los del país B. Se toma una muestra en cada país y los dos gastos son normales. ¿Qué contraste harías y con qué hipótesis?",
    steps: [
      { ...s(r`\text{dos promedios; muestras independientes; normales}`, "Identificamos qué se compara: el gasto medio de dos grupos de personas distintas.", "a) Contraste"), fig: { from: 0 } },
      s(r`F \text{ de varianzas} \Rightarrow t \text{ común o } t \text{ de Welch}`, "Al ser normales, el test F decide qué t usamos."),
      s(r`H_0 : \mu_A \ge \mu_B; \quad H_1 : \mu_A < \mu_B`, "Lo que queremos probar, que A gasta menos, va en la alternativa.", "b) Hipótesis"),
    ],
    answer: "t de muestras independientes; la alternativa es que A gasta menos que B",
  },
  {
    title: "Consumos y normalidad", level: "basico", lesson: 2, kind: "Normalidad: Shapiro-Wilk", source: "Examen final",
    statement: "Con 22 datos de consumo se obtiene la salida de la figura. ¿Es adecuado suponer que la variable es normal? Usa α = 0,05.",
    datos: true,
    steps: [
      s(r`H_0 : \text{el consumo es normal}; \quad H_1 : \text{no es normal}`, "En Shapiro-Wilk la normalidad va en la nula."),
      { ...s(r`p = 0{,}443 \ge \alpha = 0{,}05`, "Comparamos el p-value de la salida con el nivel."), fig: { from: 0 } },
      s(r`\text{no se rechaza } H_0`, "Concluimos que es adecuado suponer normalidad: no hay evidencia en contra."),
    ],
    answer: "Sí; no se rechaza la normalidad",
  },
  {
    title: "Tiempos en dos regiones", level: "medio", lesson: 3, kind: "Una media: t o Wilcoxon", source: "Examen final",
    statement: "Se miden los tiempos (en horas) de 50 municipios de cada una de dos regiones. Región A: media 3,86 y S = 3,41, distribución asimétrica y con atípicos. Región B: media 3,00 y S = 0,92, distribución simétrica. Se quiere probar en cada región que el tiempo promedio es menor que 4. Las salidas 1 y 2 son de las dos pruebas. a) ¿Qué contraste corresponde a cada región? b) Resuelve el de B. c) Resuelve el de A. d) Para saber si las dos regiones tienen un promedio distinto se obtiene un p-valor de 0,8388: indica el contraste y la conclusión.",
    datos: true,
    steps: [
      s(r`\text{B: simétrica} \Rightarrow t; \quad \text{A: asimétrica y con atípicos} \Rightarrow \text{Wilcoxon}`, "Elegimos según la forma de cada muestra.", "a) Elección"),
      { ...s(r`H_0 : \mu_B \ge 4; \quad H_1 : \mu_B < 4; \quad p \approx 0{,}0000000003 < 0{,}05`, "Leemos la salida de la t, que corresponde a B.", "b) Región B"), fig: { from: 0 } },
      s(r`\text{se rechaza } H_0`, "Concluimos que hay evidencia de que el tiempo medio en B es menor que 4 horas."),
      { ...s(r`H_0 : \text{Me}_A \ge 4; \quad H_1 : \text{Me}_A < 4; \quad p = 0{,}05893 \ge 0{,}05`, "Leemos la salida de Wilcoxon, que habla de la mediana.", "c) Región A"), fig: { from: 3 } },
      s(r`\text{no se rechaza } H_0`, "No hay evidencia suficiente de que el tiempo típico en A sea menor que 4 horas."),
      s(r`H_0 : \text{Me}_A = \text{Me}_B; \quad p = 0{,}8388 \ge 0{,}05`, "Son muestras independientes y A no es normal: usamos Wilcoxon de dos muestras. No hay evidencia de que los tiempos sean distintos.", "d) A frente a B"),
    ],
    answer: "B: menor que 4; A: no se puede afirmar; entre regiones no se ven diferencias",
  },
  {
    title: "Gasto de la temporada", level: "basico", lesson: 4, kind: "Una media a mano",
    statement: "En una muestra de 121 aficionados, el gasto medio es de 400 € y la desviación de la muestra, 110 €. El gasto es normal. ¿Se puede afirmar, con α = 0,05, que el gasto medio es inferior a 435 €? Datos: $P(t_{120} < 1{,}6577) = 0{,}95$; $P(t_{120} < 1{,}9799) = 0{,}975$.",
    steps: [
      s(r`H_0 : \mu \ge 435; \quad H_1 : \mu < 435`, "Ponemos en la alternativa lo que se quiere afirmar."),
      { ...s(r`T = \dfrac{\bar x - m_0}{S / \sqrt{n}} = \dfrac{400 - 435}{110 / \sqrt{121}} = \dfrac{-35}{10} = -3{,}5`, "Calculamos el estadístico con la t, porque no conocemos σ."), fig: { from: 0 } },
      { ...s(r`\text{región: } T < -t_{120;\,0{,}05} = -1{,}6577`, "Tomamos una sola cola, la izquierda, con área 0,05."), fig: { from: 2 } },
      s(r`-3{,}5 < -1{,}6577 \Rightarrow \text{se rechaza } H_0`, "Concluimos que hay evidencia de que el gasto medio es inferior a 435 €."),
    ],
    answer: "Sí: el gasto medio es inferior a 435 euros",
  },
  {
    title: "Platos de ciertos días", level: "medio", lesson: 4, kind: "Una media a mano", source: "Hoja de problemas",
    statement: "El peso medio habitual de un plato es de 208 g. Una clienta cree que ciertos días los sirven más grandes y pesa cinco: 224,37; 235,46; 221,12; 198,47 y 216,45 g. El peso es normal. Contrasta su afirmación con α = 0,1. Datos: $P(t_4 < 1{,}5332) = 0{,}90$; $P(t_4 < 2{,}1318) = 0{,}95$; $P(t_5 < 1{,}4759) = 0{,}90$.",
    steps: [
      s(r`H_0 : \mu \le 208; \quad H_1 : \mu > 208`, "Ponemos en la alternativa que los platos son mayores."),
      s(r`\bar x = \dfrac{\sum x_i}{n} = \dfrac{1095{,}87}{5} = 219{,}174`, "Calculamos la media de los cinco pesos."),
      s(r`S = \sqrt{\dfrac{\sum (x_i - \bar x)^2}{n - 1}} = \sqrt{\dfrac{732{,}095}{4}} \approx 13{,}5286`, "Calculamos la desviación muestral, dividiendo entre n − 1."),
      { ...s(r`T = \dfrac{\bar x - m_0}{S / \sqrt{n}} = \dfrac{219{,}174 - 208}{13{,}5286 / \sqrt{5}} \approx 1{,}8469`, "Formamos el estadístico."), fig: { from: 0 } },
      { ...s(r`1{,}8469 > t_{4;\,0{,}1} = 1{,}5332 \Rightarrow \text{se rechaza } H_0`, "Cae en la región de rechazo: hay evidencia de que esos días los platos pesan más."), fig: { from: 4 } },
    ],
    answer: "Se rechaza H0: esos días los platos son mayores",
  },
  {
    title: "Consumo diario de calorías", level: "basico", lesson: 5, kind: "Proporciones", source: "Examen final",
    statement: "¿La proporción de habitantes de una ciudad que consume menos de 3000 kcal al día es mayor que 0,8? El p-valor del contraste es 0,032. Plantea las hipótesis y concluye con α = 0,05.",
    steps: [
      s(r`p = \text{proporción que consume menos de 3000 kcal}`, "Definimos el parámetro: nos preguntan por un porcentaje de la población."),
      s(r`H_0 : p \le 0{,}8; \quad H_1 : p > 0{,}8`, "Usamos el contraste de una proporción, con la pregunta en la alternativa."),
      s(r`0{,}032 < 0{,}05 \Rightarrow \text{se rechaza } H_0`, "Concluimos que hay evidencia de que la proporción es mayor que 0,8."),
    ],
    answer: "Se rechaza H0: la proporción es mayor que 0,8",
  },
  {
    title: "Seguidores de una cadena", level: "medio", lesson: 5, kind: "Proporciones", source: "Examen final",
    statement: "De 700 personas encuestadas, 497 siguen los partidos por televisión. La cadena afirma que los siguen más del 75 %. ¿Se le puede dar la razón con α = 0,07? Datos: $P(Z < 1{,}4758) = 0{,}93$; $P(Z < 1{,}8119) = 0{,}965$.",
    steps: [
      s(r`H_0 : p \le 0{,}75; \quad H_1 : p > 0{,}75`, "Ponemos en la alternativa lo que afirma la cadena."),
      s(r`\hat p = \dfrac{497}{700} = 0{,}71`, "Calculamos la proporción de la muestra."),
      { ...s(r`Z = \dfrac{\hat p - p_0}{\sqrt{p_0 (1 - p_0) / n}} = \dfrac{0{,}71 - 0{,}75}{\sqrt{0{,}75 \cdot 0{,}25 / 700}} \approx -2{,}44`, "Formamos el estadístico con la proporción de la nula en el denominador."), fig: { from: 0 } },
      { ...s(r`\text{región: } Z > z_{0{,}07} = 1{,}4758`, "Situamos la región de rechazo en la cola derecha."), fig: { from: 3 } },
      s(r`-2{,}44 < 1{,}4758 \Rightarrow \text{no se rechaza } H_0`, "No podemos darle la razón: la muestra ni siquiera llega al 75 %."),
    ],
    answer: "No se le puede dar la razón",
  },
  {
    title: "Regularidad de dos pilotos", level: "medio", lesson: 6, kind: "Dos varianzas: F o Levene", source: "Examen final",
    statement: (
      <div>
        <p>Dos pilotos repiten seis vueltas en un circuito. Sus desviaciones muestrales son distintas. ¿Se puede afirmar que la dispersión de sus velocidades es distinta? El p-valor del contraste de varianzas es 0,1427. Usa α = 0,05.</p>
        <StatementTable corner="Shapiro-Wilk" head={["p-valor"]} rows={[{ label: "Piloto 1", cells: ["0,0040"] }, { label: "Piloto 2", cells: ["0,8864"] }]} />
      </div>
    ),
    steps: [
      s(r`p_1 = 0{,}0040 < 0{,}05; \quad p_2 = 0{,}8864 \ge 0{,}05`, "Miramos la normalidad: la del piloto 1 se rechaza.", "a) Contraste"),
      s(r`\text{una no es normal} \Rightarrow \text{Levene}`, "Descartamos la F porque exige las dos normales."),
      s(r`H_0 : \sigma_1^2 = \sigma_2^2; \quad H_1 : \sigma_1^2 \ne \sigma_2^2`, "Planteamos el contraste sobre las varianzas de la población."),
      s(r`0{,}1427 \ge 0{,}05 \Rightarrow \text{no se rechaza } H_0`, "No hay evidencia de que la dispersión sea distinta.", "b) Conclusión"),
      s(r`S_1 \ne S_2 \text{ no implica } \sigma_1 \ne \sigma_2`, "No hay contradicción: nos están hablando de las muestras, y la diferencia puede deberse al azar."),
    ],
    answer: "Levene; no se puede afirmar que la dispersión sea distinta",
  },
  {
    title: "Un piloto en dos circuitos", level: "medio", lesson: 7, kind: "Dos promedios", source: "Examen final",
    statement: (
      <div>
        <p>Un piloto da seis vueltas en el circuito A y seis en el B, emparejadas por número de vuelta. La normalidad de la diferencia da p = 0,07526, y el contraste de los promedios, p = 0,0340. ¿La velocidad promedio difiere entre circuitos? Usa α = 0,1.</p>
        <StatementTable corner="Vuelta" head={["1", "2", "3", "4", "5", "6"]} rows={[{ label: "A", cells: ["304", "305", "305", "304", "304", "309"] }, { label: "B", cells: ["278", "279", "278", "284", "278", "280"] }]} />
      </div>
    ),
    steps: [
      s(r`d = A - B : \; 26; \; 26; \; 27; \; 20; \; 26; \; 29`, "Al ser el mismo piloto vuelta a vuelta, los datos están relacionados y restamos."),
      s(r`0{,}07526 < 0{,}1 \Rightarrow d \text{ no es normal}`, "Comparamos con 0,1, que es el nivel que nos piden."),
      s(r`H_0 : \text{Me}(d) = 0; \quad H_1 : \text{Me}(d) \ne 0`, "Usamos Wilcoxon para datos relacionados."),
      s(r`0{,}0340 < 0{,}1 \Rightarrow \text{se rechaza } H_0`, "Concluimos que hay evidencia de que la velocidad típica difiere entre los dos circuitos."),
    ],
    answer: "Wilcoxon pareado; la velocidad difiere entre circuitos",
  },
  {
    title: "Consumo en dos ciudades", level: "reto", lesson: 7, kind: "Dos promedios", source: "Examen final",
    statement: "Se quiere saber si el consumo medio en la ciudad A es menor que en la B. Las muestras son independientes. Shapiro-Wilk da p = 0,1602 en A y p = 0,7753 en B; el test de varianzas es el de la figura y el p-valor del contraste final es 0,138. Indica el contraste, las hipótesis y la conclusión (α = 0,05).",
    datos: true,
    steps: [
      s(r`0{,}1602 \ge 0{,}05; \quad 0{,}7753 \ge 0{,}05`, "Podemos suponer que las dos son normales: no se rechaza.", "a) Contraste"),
      { ...s(r`p < 2{,}2 \cdot 10^{-16} < 0{,}05 \Rightarrow \sigma_A^2 \ne \sigma_B^2`, "Miramos el test F: rechazamos que las varianzas sean iguales."), fig: { from: 0 } },
      s(r`\text{independientes, normales, varianzas distintas} \Rightarrow t \text{ de Welch}`, "Reunimos las tres respuestas y elegimos el contraste."),
      s(r`H_0 : \mu_A \ge \mu_B; \quad H_1 : \mu_A < \mu_B`, "Escribimos en la alternativa que A consume menos.", "b) Decisión"),
      s(r`0{,}138 \ge 0{,}05 \Rightarrow \text{no se rechaza } H_0`, "No tenemos evidencia suficiente de que el consumo medio en A sea menor."),
    ],
    answer: "t de Welch; no se puede afirmar que A consuma menos",
  },
  {
    title: "Temperatura en dos máquinas", level: "medio", lesson: 7, kind: "Dos promedios", source: "Hoja de problemas",
    statement: "Se mide la temperatura de 250 productos de cada una de dos máquinas. a) Si son normales y con varianzas iguales y el p-valor es 0,234, ¿se diferencian las temperaturas medias? b) Si no fueran normales y el p-valor fuera 0,234, ¿qué contraste sería? c) En otras dos máquinas, normales y con varianzas iguales, se pregunta si la temperatura media de la 1 es mayor que la de la 2. El p-valor es 0,003: ¿qué concluyes? Usa α = 0,05.",
    steps: [
      s(r`t \text{ independientes}; \quad H_0 : \mu_1 = \mu_2; \quad H_1 : \mu_1 \ne \mu_2`, "Son productos distintos, sin parejas, y nos preguntan si hay diferencia.", "a) Normales"),
      s(r`0{,}234 \ge 0{,}05 \Rightarrow \text{no se rechaza } H_0`, "No vemos diferencia entre las temperaturas medias."),
      s(r`\text{Wilcoxon de dos muestras}; \quad H_0 : \text{Me}_1 = \text{Me}_2`, "Sin normalidad cambiamos de contraste y hablamos de medianas; tampoco se rechaza.", "b) No normales"),
      s(r`H_0 : \mu_1 \le \mu_2; \quad H_1 : \mu_1 > \mu_2`, "Son otras dos máquinas y la pregunta es de un solo lado.", "c) ¿Mayor?"),
      s(r`0{,}003 < 0{,}05 \Rightarrow \text{se rechaza } H_0`, "Concluimos que hay evidencia de que la temperatura media de la máquina 1 es mayor."),
    ],
    answer: "a) no se aprecia diferencia; b) Wilcoxon, tampoco se aprecia; c) la media de la 1 es mayor",
  },
  {
    title: "Dos procesos contra la corrosión", level: "reto", lesson: 8, kind: "Elegir el contraste", source: "Hoja de problemas",
    statement: "Se mide el tiempo hasta la corrosión con dos procesos, en 20 y 25 piezas distintas, con α = 0,01. a) Shapiro-Wilk da p = 0,248 y p = 0,0014: ¿qué concluyes? b) ¿Qué contraste compara los promedios? c) Su p-valor es 0,002: ¿conclusión? d) Si Shapiro-Wilk hubiera dado 0,091 y 0,329 y las varianzas fueran distintas, ¿qué contraste usarías?",
    steps: [
      s(r`0{,}248 \ge 0{,}01; \quad 0{,}0014 < 0{,}01`, "Comparamos con 0,01: el primer grupo se puede suponer normal y el segundo no.", "a) Normalidad"),
      { ...s(r`\text{independientes y una no normal} \Rightarrow \text{Wilcoxon de dos muestras}`, "Elegimos el contraste que no pide normalidad.", "b) Contraste"), fig: { from: 0 } },
      s(r`H_0 : \text{Me}_1 = \text{Me}_2; \quad 0{,}002 < 0{,}01 \Rightarrow \text{se rechaza } H_0`, "Concluimos que los tiempos típicos de los dos procesos son distintos.", "c) Decisión"),
      { ...s(r`\text{normales y } \sigma_1^2 \ne \sigma_2^2 \Rightarrow t \text{ de Welch}`, "Con 0,091 y 0,329 no rechazamos ninguna normalidad.", "d) Otro caso"), fig: { from: 3 } },
    ],
    answer: "Wilcoxon, con diferencia entre procesos; en el caso d, t de Welch",
  },
  ...delLibro(EJ_EST, "est5-ejercicios"),
];

function PaisesFigure({ beat }: { beat: number }) {
  return <ArbolContraste label="Árbol del contraste para dos aficiones" camino={beat >= 1 ? ["dos promedios", "independientes", "sí"] : []} />;
}

function NormalidadFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Salida de R de Shapiro-Wilk para los consumos">
      <SalidaR x={10} y={90} w={460} orden={ORDEN_SHAPIRO} lineas={SHAPIRO} marca={beat >= 2 ? [2] : []} />
    </Hoja>
  );
}

function RegionesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Las dos salidas de R: una t y un Wilcoxon">
      <T x={14} y={40} size={17} bold anchor="start">Salida 1</T>
      <SalidaR x={10} y={50} w={460} lineas={SALIDA_T} marca={beat === 2 || beat === 3 ? [1] : []} />
      <T x={14} y={180} size={17} bold anchor="start">Salida 2</T>
      <SalidaR x={10} y={190} w={460} lineas={SALIDA_W} marca={beat >= 4 ? [1] : []} />
    </Hoja>
  );
}

/** Curva con la región de rechazo y la línea del estadístico. */
function Region({ label, dist, variable, zona, valor, nombre }: { label: string; dist: ReturnType<typeof normal>; variable: string; zona?: Zona; valor: number; nombre: string }) {
  return (
    <CurvaDist label={label} dist={dist} variable={variable} zona={zona} texto={zona ? "región de rechazo" : nombre} desde={-4} hasta={4}>
      {(e) => (
        <>
          <Segmento e={e} a={[valor, 0]} b={[valor, 0.27]} color={CAL.p} dashed />
          {/* Encima de la línea para no pisar la curva; al lado si cae en el borde. */}
          <Rotulo e={e} x={valor} y={valor < -3 ? 0.22 : 0.285} dx={valor < -3 ? 8 : 0} size={19} bold anchor={valor < -3 ? "start" : "middle"} color={CAL.p}>{nombre}</Rotulo>
        </>
      )}
    </CurvaDist>
  );
}

function AficionadosFigure({ beat }: { beat: number }) {
  return <Region label="Estadístico del gasto frente a la región de rechazo" dist={tStudent(120)} variable="T" zona={beat >= 3 ? { tipo: "izquierda", x: -1.6577 } : undefined} valor={-3.5} nombre="T = −3,5" />;
}

function PlatosFigure({ beat }: { beat: number }) {
  return <Region label="Estadístico de los platos frente a la región de rechazo" dist={tStudent(4)} variable="T" zona={beat >= 5 ? { tipo: "derecha", x: 1.5332 } : undefined} valor={1.8469} nombre="T = 1,85" />;
}

function AudienciaFigure({ beat }: { beat: number }) {
  return <Region label="Estadístico de la proporción frente a la región de rechazo" dist={normal()} variable="Z" zona={beat >= 4 ? { tipo: "derecha", x: 1.4758 } : undefined} valor={-2.44} nombre="Z = −2,44" />;
}

function CiudadesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Salida de R del test de varianzas de las dos ciudades">
      <SalidaR x={10} y={70} w={460} lineas={F_SALIDA} marca={beat >= 2 ? [2] : []} />
      {beat >= 3 && <Lectura x={60} y={230} w={360} tone="ok" lines={["varianzas distintas: t de Welch"]} />}
    </Hoja>
  );
}

function CorrosionFigure({ beat }: { beat: number }) {
  return <ArbolContraste label="Árbol del contraste para los dos procesos" camino={beat >= 4 ? ["dos promedios", "independientes", "sí", "no"] : beat >= 2 ? ["dos promedios", "independientes", "no"] : []} />;
}

const DIBUJOS: Record<string, ExerciseFigure> = {
  "Gasto de dos aficiones": PaisesFigure,
  "Consumos y normalidad": NormalidadFigure,
  "Tiempos en dos regiones": RegionesFigure,
  "Gasto de la temporada": AficionadosFigure,
  "Platos de ciertos días": PlatosFigure,
  "Seguidores de una cadena": AudienciaFigure,
  "Consumo en dos ciudades": CiudadesFigure,
  "Dos procesos contra la corrosión": CorrosionFigure,
};
export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function ContrastesEjercicios() {
  return <ExerciseNotebook id="est5-ejercicios" title="Contrastes de hipótesis" level="Estadística; Tema 5" exercises={EXERCISES} figures={FIGURES} />;
}
