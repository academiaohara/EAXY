"use client";

import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_EST } from "../../uni-extra/ej-est";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { StatementTable } from "../statement-table";
import { Hoja } from "../../uni-alg/matriz";
import { CAL } from "../../uni-calc/dibujo";
import { T, Tabla } from "../../uni-inf/dibujo";
import { Caja, EjeY, escalaY } from "../../uni-est/caja";
import { SalidaR } from "../../uni-est/salida-r";
import { Barras, EjeX, Puntos, escalaX } from "../../uni-est/tema1-piezas";

/** Ejercicios de Estadística; Tema 1. */

const r = String.raw;
const s = (tex: string, say: string, part?: string, fig?: number): ExerciseStep => ({ tex, say, ...(part ? { part } : {}), ...(fig === undefined ? {} : { fig: { from: fig } }) });

const CABECERA = "       mean       sd      IQR     0%      25%     50%      75%    100%  n";
const PILOTOS = [
  CABECERA,
  "P1 86.79873 10.96437 17.71775 67.012  77.5385 86.1165 95.25625 108.922 22",
  "P2 87.75841 10.89331 17.69975 69.108 78.68125 87.1805   96.381 110.938 22",
];
const CONSUMO = ["    mean       sd      0%      25%      50%      75%     100%  n", "743.2007 0.991454 740.818 742.5071 743.3275 743.9483 744.7086 22"];
const PARADA = ["mean       sd 0%  25% 50%  75% 100%  n", "   6 2.581989  2 4.25   6 7.75   10 10"];
const POS = { x: [2, 4, 5, 6, 7, 8, 9, 10, 13, 19], n: [4, 3, 2, 1, 3, 2, 3, 2, 1, 1] } as const;

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Qué piloto es menos regular", level: "basico", lesson: 5, kind: "Comparar dispersiones", source: "Examen final",
    statement: "Velocidades máximas (km/h) de dos pilotos en seis pasadas por el mismo circuito. Piloto 1: 304, 305, 305, 304, 304, 309. Piloto 2: 300, 297, 306, 305, 301, 303. ¿Cuál tiene más dispersión? Justifícalo con al menos dos medidas.",
    datos: true,
    steps: [
      s(r`R_1 = 309 - 304 = 5 ; \quad R_2 = 306 - 297 = 9`, "Primera medida: el rango.", "a) Rango", 0),
      s(r`\bar x_1 = \dfrac{1831}{6} \approx 305{,}17 ; \quad \bar x_2 = \dfrac{1812}{6} = 302`, "Para la segunda medida hacen falta las medias.", "b) Desviación y CV", 1),
      s(r`S_1^2 = \dfrac{\sum (x_i - \bar x)^2}{n - 1} \approx \dfrac{18{,}8333}{5} \approx 3{,}7667 ; \quad S_2^2 = \dfrac{56}{5} = 11{,}2`, "Varianza de cada piloto."),
      s(r`S_1 = \sqrt{3{,}7667} \approx 1{,}9408 ; \quad S_2 = \sqrt{11{,}2} \approx 3{,}3466`, "Desviaciones típicas."),
      s(r`CV_1 = \dfrac{S_1}{\bar x_1} = \dfrac{1{,}9408}{305{,}17} \approx 0{,}64\% ; \quad CV_2 = \dfrac{3{,}3466}{302} \approx 1{,}11\%`, "Coeficiente de variación."),
      s(r`R_2 > R_1 , \; S_2 > S_1 , \; CV_2 > CV_1`, "Conclusión: el piloto 2 tiene más dispersión, es menos regular; todas las medidas lo indican."),
    ],
    answer: "El piloto 2",
  },
  {
    title: "Varianza y RIC desde la salida de R", level: "basico", lesson: 5, kind: "Comparar dispersiones", source: "Examen final",
    statement: "Se anota el consumo eléctrico (MWh) de una ciudad durante 22 partidos de fútbol y el programa devuelve este resumen. Obtén la varianza y el rango intercuartílico.",
    datos: true,
    steps: [
      s(r`S = sd = 0{,}991454`, "La desviación típica está en la columna sd.", "a) Varianza", 0),
      s(r`S^2 = 0{,}991454^2 \approx 0{,}9830 \; \text{MWh}^2`, "La varianza es su cuadrado."),
      s(r`RIC = q_3 - q_1 = 743{,}9483 - 742{,}5071`, "Los cuartiles son las columnas 25% y 75%.", "b) Rango intercuartílico", 2),
      s(r`RIC = 1{,}4412 \; \text{MWh}`, "La mitad central de los partidos cabe en un intervalo de 1,4412 MWh."),
    ],
    answer: "S² = 0,9830; RIC = 1,4412",
    answerTex: r`S^2 \approx 0{,}9830 ; \quad RIC = 1{,}4412`,
  },
  {
    title: "Fallos y horas de parada", level: "medio", lesson: 5, kind: "Comparar dispersiones", source: "Examen final",
    statement: (
      <div>
        <p>En 136 pruebas de un equipo se han contado los fallos:</p>
        <StatementTable head={["0", "1", "2", "3"]} corner="fallos" rows={[{ label: "veces", cells: ["34", "42", "27", "33"] }]} />
        <p>También se han medido las horas de parada, con el resumen que se muestra. ¿Cuál de las dos variables tiene menos dispersión?</p>
      </div>
    ),
    datos: true,
    steps: [
      s(r`\bar x = \dfrac{\sum x_i n_i}{n} = \dfrac{195}{136} \approx 1{,}4338`, "Media del número de fallos.", "a) Número de fallos", 0),
      s(r`S^2 = \dfrac{\sum n_i x_i^2 - n \bar x^2}{n - 1} = \dfrac{447 - 136 \cdot 1{,}43382^2}{135} \approx 1{,}2400`, "Varianza desde la tabla."),
      s(r`S = \sqrt{1{,}2400} \approx 1{,}1136 ; \quad CV = \dfrac{1{,}1136}{1{,}4338} \approx 77{,}66\%`, "Se usa la desviación, no la varianza."),
      s(r`CV = \dfrac{sd}{mean} = \dfrac{2{,}581989}{6} \approx 43{,}03\%`, "Horas de parada, con la salida del programa.", "b) Horas de parada", 3),
      s(r`43{,}03\% < 77{,}66\%`, "Conclusión: las horas de parada tienen menos dispersión. Se comparan los CV porque las unidades son distintas."),
    ],
    answer: "Las horas de parada",
  },
  {
    title: "Un sueldo en el percentil 36", level: "medio", lesson: 4, kind: "Comparar dispersiones", source: "Examen final",
    statement: "El salario mensual de 200 empleados tiene media 1150 € y coeficiente de variación del 24 %. Un salario de 1037 € ocupa el percentil 36. a) ¿Es representativa la media? b) Calcula la dispersión absoluta. c) Interpreta el percentil.",
    steps: [
      s(r`CV = \dfrac{S}{\bar x} = 0{,}24`, "La desviación es cerca de la cuarta parte de la media: dispersión moderada, la media es bastante representativa.", "a) Representatividad"),
      s(r`S = CV \cdot \bar x = 0{,}24 \cdot 1150 = 276 \; \text{€}`, "Dispersión absoluta: la desviación típica.", "b) Dispersión absoluta"),
      s(r`P_{36} = 1037 \; \text{€}`, "El 36 % de los empleados cobra 1037 € o menos.", "c) Percentil"),
      s(r`0{,}36 \cdot 200 = 72 ; \quad 200 - 72 = 128`, "Conclusión: unos 72 empleados cobran 1037 € o menos y unos 128 cobran más."),
    ],
    answer: "CV del 24 %; S = 276 €; el 36 % cobra 1037 € o menos",
    answerTex: r`S = 276 \; \text{€} ; \quad P_{36} = 1037 \; \text{€}`,
  },
  {
    title: "Cómo se construye cada caja", level: "basico", lesson: 6, kind: "Diagrama de caja", source: "Examen final",
    statement: "Con los 15 mejores tiempos (s) de dos pilotos se han dibujado estas cajas. La mediana del piloto A es menor que la del piloto B. a) ¿De dónde sale cada línea? b) ¿Qué caja es de cada piloto? c) ¿Hay datos atípicos?",
    datos: true,
    steps: [
      s(r`q_1 , \; Me , \; q_3`, "Lado inferior, línea gruesa y lado superior de la caja: primer cuartil, mediana y tercer cuartil.", "a) Partes", 0),
      s(r`\text{altura} = q_3 - q_1 = RIC`, "La altura de la caja es el rango intercuartílico; los bigotes llegan a los datos extremos no atípicos."),
      s(r`Me_{\text{izq}} \approx 81 < Me_{\text{der}} \approx 82`, "La de la izquierda tiene la mediana menor: es A, y la de la derecha, B.", "b) Pilotos", 2),
      s(r`\text{sin puntos fuera de los bigotes}`, "Conclusión: ninguna de las dos muestras tiene atípicos.", "c) Atípicos"),
    ],
    answer: "Izquierda A, derecha B; sin atípicos",
  },
  {
    title: "Vueltas rápidas y un tiempo de 51 s", level: "medio", lesson: 6, kind: "Diagrama de caja", source: "Examen final",
    statement: "Se resumen las vueltas rápidas (s) de dos pilotos, P1 y P2, en 22 carreras. El piloto A consigue vueltas más rápidas que el B. a) ¿Qué datos son de cada uno? b) Sobre un tiempo de 51 s del piloto B, ¿sería un dato atípico?",
    datos: true,
    steps: [
      s(r`Me_1 = 86{,}1165 < Me_2 = 87{,}1805 ; \quad \bar x_1 < \bar x_2`, "Ir más rápido es tardar menos: A es P1 y B es P2.", "a) Pilotos", 0),
      s(r`RIC_2 = IQR = 17{,}69975`, "Para B, el rango intercuartílico está en la salida.", "b) Tiempo de 51 s"),
      s(r`q_1 - 1{,}5 \cdot RIC = 78{,}68125 - 1{,}5 \cdot 17{,}69975 \approx 52{,}1316`, "Valla inferior de B.", undefined, 2),
      s(r`q_3 + 1{,}5 \cdot RIC = 96{,}381 + 1{,}5 \cdot 17{,}69975 \approx 122{,}9306`, "Valla superior de B."),
      s(r`51 < 52{,}1316`, "Conclusión: 51 s queda fuera de las vallas, sería un dato atípico para B.", undefined, 4),
    ],
    answer: "A es P1 y B es P2; 51 s es atípico para B",
  },
  {
    title: "Dos regiones y dos cajas", level: "medio", lesson: 6, kind: "Diagrama de caja", source: "Examen final",
    statement: "Se mide el tiempo (h) hasta recuperar el suministro en 50 pueblos de dos regiones. Región A: media 3,86 y desviación 3,41. Región B: media 3,00 y desviación 0,92. ¿Qué caja es de cada región? Razónalo.",
    datos: true,
    steps: [
      s(r`S_A = 3{,}41 > S_B = 0{,}92`, "La región A está mucho más dispersa.", undefined, 0),
      s(r`CV_A = \dfrac{3{,}41}{3{,}86} \approx 88{,}34\% ; \quad CV_B = \dfrac{0{,}92}{3} \approx 30{,}67\%`, "También en términos relativos."),
      s(r`\text{caja 1: más alta, bigotes largos y atípicos hasta 15 h}`, "La caja 1 es la que tiene más dispersión."),
      s(r`\text{caja 1} \to A ; \quad \text{caja 2} \to B`, "Conclusión: la caja 1 es de la región A y la caja 2 de la B; además, los atípicos altos suben la media de A.", undefined, 3),
    ],
    answer: "Caja 1, región A; caja 2, región B",
  },
  {
    title: "La variable de las vueltas rápidas", level: "basico", lesson: 1, kind: "Variable, medida y gráfico", source: "Examen final",
    statement: "El programa resume las vueltas rápidas (s) de dos pilotos, P1 y P2, en 22 carreras. Para P1: indica la variable y su tipo, una medida de posición central y una no central.",
    datos: true,
    steps: [
      s(r`X = \text{tiempo de la vuelta rápida (s)}`, "La variable es lo que se anota en cada carrera.", "a) Variable", 0),
      s(r`\text{cuantitativa continua}`, "Es un tiempo: se mide y entre dos valores siempre cabe otro."),
      s(r`Me = 50\% = 86{,}1165 \; \text{s}`, "Posición central: la mediana (también vale la media, 86,79873 s).", "b) Posición", 2),
      s(r`q_1 = 25\% = 77{,}5385 \; \text{s}`, "Conclusión: como posición no central, q1; una de cada cuatro vueltas tarda 77,5385 s o menos."),
    ],
    answer: "Cuantitativa continua; mediana 86,1165 s; q1 = 77,5385 s",
    answerTex: r`Me = 86{,}1165 \; \text{s} ; \quad q_1 = 77{,}5385 \; \text{s}`,
  },
  {
    title: "Posiciones de salida", level: "basico", lesson: 1, kind: "Variable, medida y gráfico", source: "Examen final",
    statement: (
      <div>
        <p>Puesto de salida de un piloto en las carreras de una temporada (1 es el mejor):</p>
        <StatementTable head={POS.x.map(String)} corner="puesto" rows={[{ label: "veces", cells: POS.n.map(String) }]} />
        <p>Indica la variable y su tipo, da una medida central y elige un gráfico.</p>
      </div>
    ),
    steps: [
      s(r`X = \text{puesto de salida: cualitativa ordinal}`, "Es un orden. También se admite como cuantitativa discreta si se justifica.", "a) Variable"),
      s(r`Mo = 2 \quad (n_i = 4)`, "El puesto que más se repite es el segundo.", "b) Medida central"),
      s(r`n = 22 ; \quad \dfrac{n}{2} = 11 ; \quad N_5 = 13 > 11 \Rightarrow Me = 7`, "Como hay orden, también vale la mediana."),
      s(r`\text{diagrama de barras}`, "Conclusión: barras, porque son pocos valores sueltos y ordenados; los sectores valen, pero pierden el orden.", "c) Gráfico", 3),
    ],
    answer: "Ordinal; moda 2.º y mediana 7.º; barras",
  },
  {
    title: "Cuatro gráficos para los fallos", level: "basico", lesson: 1, kind: "Variable, medida y gráfico", source: "Examen final",
    statement: "Se cuentan los fallos (de 0 a 3) en cada una de 136 pruebas. De estos cuatro gráficos, ¿cuál es el adecuado y por qué?",
    datos: true,
    steps: [
      s(r`X = \text{número de fallos: cuantitativa discreta}`, "Se cuenta y solo toma cuatro valores.", undefined, 0),
      s(r`\text{histograma (c) y caja (d): para continuas}`, "Se descartan: agrupan valores como si hubiera intermedios."),
      s(r`\text{sectores (a): comparan mal}`, "Con sectores no se aprecia el orden ni la forma de la distribución."),
      s(r`\text{barras (b)}`, "Conclusión: el adecuado es el diagrama de barras, una barra separada por cada número de fallos.", undefined, 3),
    ],
    answer: "El diagrama de barras (b)",
  },
  {
    title: "Completar la tabla de fallos", level: "medio", lesson: 2, kind: "Tabla de frecuencias y posición", source: "Examen final",
    statement: "Un equipo se prueba 136 veces y en cada una falla 3 veces como mucho. El 25 % de las veces no falló; 102 veces tuvo al menos un fallo; 76 veces, como mucho uno; y las veces con 3 fallos superan en 6 a las de 2. Indica el tipo de variable y completa la tabla de frecuencias.",
    datos: true,
    steps: [
      s(r`X = \text{número de fallos: cuantitativa discreta}`, "Se cuentan.", "a) Variable", 0),
      s(r`n_0 = 0{,}25 \cdot 136 = 34 = 136 - 102`, "Sin fallos: el 25 % de 136; cuadra con las 102 que sí fallaron.", "b) Tabla", 1),
      s(r`n_1 = 76 - n_0 = 76 - 34 = 42`, "Como mucho un fallo son los de 0 más los de 1.", undefined, 2),
      s(r`n_2 + n_3 = 136 - 76 = 60 ; \quad n_3 = n_2 + 6 \Rightarrow n_2 = 27 , \; n_3 = 33`, "Lo que queda se reparte entre 2 y 3.", undefined, 3),
      s(r`f_i = \dfrac{n_i}{136} : \quad 0{,}25 ; \quad 0{,}3088 ; \quad 0{,}1985 ; \quad 0{,}2426`, "Frecuencias relativas.", undefined, 4),
      s(r`N_i : \; 34 , \; 76 , \; 103 , \; 136 ; \quad F_i : \; 0{,}25 ; \; 0{,}5588 ; \; 0{,}7574 ; \; 1`, "Conclusión: la tabla está completa; las absolutas suman 136 y la última acumulada relativa es 1.", undefined, 5),
    ],
    answer: "34, 42, 27 y 33",
  },
  {
    title: "Media, mediana y moda de los fallos", level: "basico", lesson: 3, kind: "Tabla de frecuencias y posición", source: "Examen final",
    statement: (
      <div>
        <p>Fallos en 136 pruebas de un equipo:</p>
        <StatementTable head={["0", "1", "2", "3"]} corner="fallos" rows={[{ label: "veces", cells: ["34", "42", "27", "33"] }]} />
        <p>Calcula, si se puede, la media, la mediana y la moda, e interprétalas.</p>
      </div>
    ),
    datos: true,
    steps: [
      s(r`\bar x = \dfrac{0 \cdot 34 + 1 \cdot 42 + 2 \cdot 27 + 3 \cdot 33}{136} = \dfrac{195}{136} \approx 1{,}4338`, "De media, 1,4338 fallos por prueba.", "a) Media", 0),
      s(r`\dfrac{n}{2} = 68 ; \quad N_0 = 34 , \; N_1 = 76 > 68 \Rightarrow Me = 1`, "Al menos la mitad de las pruebas tiene un fallo como mucho.", "b) Mediana", 1),
      s(r`Mo = 1 \quad (n_1 = 42)`, "Conclusión: lo más frecuente es que haya un fallo; las tres medidas se pueden calcular porque es cuantitativa.", "c) Moda", 2),
    ],
    answer: "Media 1,4338; mediana 1; moda 1",
    answerTex: r`\bar x \approx 1{,}4338 ; \quad Me = Mo = 1`,
  },
  ...delLibro(EJ_EST, "est1-ejercicios"),
];

function PilotosFigure({ beat }: { beat: number }) {
  const X = escalaX(297, 309, 70, 450);
  return (
    <Hoja label="Las seis velocidades de cada piloto sobre el mismo eje">
      {[{ n: "P1", y: 120, d: [304, 305, 305, 304, 304, 309], m: 1831 / 6, color: CAL.f }, { n: "P2", y: 250, d: [300, 297, 306, 305, 301, 303], m: 302, color: CAL.p }].map((p) => (
        <g key={p.n}>
          <T x={28} y={p.y - 10} size={20} bold color={p.color}>{p.n}</T>
          <Puntos y={p.y} X={X} datos={p.d} color={p.color} r={8} />
          <EjeX y={p.y} X={X} min={297} max={309} cada={2} />
          {beat >= 2 && <path d={`M ${X(p.m)} ${p.y - 74} V ${p.y}`} stroke={CAL.ink} strokeWidth={2} strokeDasharray="5 4" />}
          {beat >= 2 && <T x={X(p.m)} y={p.y - 82} size={15} bold>media</T>}
        </g>
      ))}
      <T x={450} y={305} size={15} anchor="end" color={CAL.muted}>km/h</T>
    </Hoja>
  );
}

function ConsumoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Resumen del consumo de 22 partidos">
      <SalidaR x={6} y={90} w={468} lineas={CONSUMO} marca={beat >= 1 ? [1] : []} />
      {beat >= 1 && beat < 3 && <T x={240} y={190} size={19} bold color={CAL.p}>sd = 0,991454</T>}
      {beat >= 3 && <T x={240} y={190} size={19} bold color={CAL.p}>25% = 742,5071; 75% = 743,9483</T>}
    </Hoja>
  );
}

function ParadaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Resumen de las horas de parada en diez pruebas">
      <T x={240} y={70} size={19} bold>horas de parada</T>
      <SalidaR x={20} y={90} w={440} lineas={PARADA} marca={beat >= 4 ? [1] : []} />
      {beat >= 3 && <T x={240} y={200} size={20} bold color={CAL.f}>fallos: CV = 77,66 %</T>}
      {beat >= 4 && <T x={240} y={236} size={20} bold color={CAL.ok}>parada: CV = 43,03 %</T>}
    </Hoja>
  );
}

const MEJORES = [{ q1: 76, me: 81, q3: 86, lo: 68, hi: 90 }, { q1: 76, me: 82, q3: 87, lo: 69, hi: 90 }] as const;
function MejoresFigure({ beat }: { beat: number }) {
  const Y = escalaY(65, 95);
  return (
    <Hoja label="Dos diagramas de caja de tiempos en segundos">
      <EjeY x={70} Y={Y} marcas={[65, 70, 75, 80, 85, 90, 95]} rotulo="s" />
      <Caja cx={180} Y={Y} r={MEJORES[0]} />
      <Caja cx={330} Y={Y} r={MEJORES[1]} color={CAL.p} tint={CAL.pTint} />
      <T x={180} y={310} size={18} bold color={CAL.f}>{beat >= 3 ? "piloto A" : "izquierda"}</T>
      <T x={330} y={310} size={18} bold color={CAL.p}>{beat >= 3 ? "piloto B" : "derecha"}</T>
      {beat >= 1 && (
        <g>
          <T x={374} y={Y(87) + 4} size={16} anchor="start">q3</T>
          <T x={374} y={Y(82) + 5} size={16} anchor="start">mediana</T>
          <T x={374} y={Y(76) + 6} size={16} anchor="start">q1</T>
        </g>
      )}
    </Hoja>
  );
}

const VUELTAS = [{ q1: 77.5385, me: 86.1165, q3: 95.25625, lo: 67.012, hi: 108.922 }, { q1: 78.68125, me: 87.1805, q3: 96.381, lo: 69.108, hi: 110.938 }] as const;
function VueltasFigure({ beat }: { beat: number }) {
  const Y = escalaY(45, 115, 154, 300);
  return (
    <Hoja label="Resumen de las vueltas de los dos pilotos y sus diagramas de caja">
      <SalidaR x={4} y={6} w={472} lineas={PILOTOS} marca={beat >= 2 ? [2] : []} />
      <EjeY x={70} Y={Y} marcas={[50, 70, 90, 110]} rotulo="" />
      <Caja cx={160} w={60} Y={Y} r={VUELTAS[0]} />
      <Caja cx={290} w={60} Y={Y} r={VUELTAS[1]} color={CAL.p} tint={CAL.pTint} />
      <T x={160} y={316} size={17} bold color={CAL.f}>{beat >= 1 ? "A = P1" : "P1"}</T>
      <T x={290} y={316} size={17} bold color={CAL.p}>{beat >= 1 ? "B = P2" : "P2"}</T>
      {beat >= 3 && (
        <g>
          <path d={`M 250 ${Y(52.1316)} H 334`} stroke={CAL.bad} strokeWidth={2} strokeDasharray="7 5" />
          <T x={344} y={Y(52.1316) - 6} size={16} bold anchor="start" color={CAL.bad}>valla 52,13</T>
        </g>
      )}
      {beat >= 5 && (
        <g>
          <circle cx={290} cy={Y(51)} r={4.5} fill={CAL.bad} />
          <T x={344} y={Y(51) + 20} size={16} bold anchor="start" color={CAL.bad}>51 s: atípico</T>
        </g>
      )}
    </Hoja>
  );
}

const REGIONES = [{ q1: 1.5, me: 2.6, q3: 5, lo: 0.1, hi: 9, atipicos: [13.5, 14.2, 15] }, { q1: 2.4, me: 3.1, q3: 3.6, lo: 1.2, hi: 4.5, atipicos: [0.3] }] as const;
function RegionesFigure({ beat }: { beat: number }) {
  const Y = escalaY(0, 16, 24, 280);
  return (
    <Hoja label="Diagramas de caja 1 y 2 del tiempo de recuperación en horas">
      <EjeY x={80} Y={Y} marcas={[0, 5, 10, 15]} rotulo="h" />
      <Caja cx={180} Y={Y} r={REGIONES[0]} />
      <Caja cx={330} Y={Y} r={REGIONES[1]} color={CAL.p} tint={CAL.pTint} />
      <T x={180} y={308} size={18} bold color={CAL.f}>{beat >= 4 ? "1: región A" : "caja 1"}</T>
      <T x={330} y={308} size={18} bold color={CAL.p}>{beat >= 4 ? "2: región B" : "caja 2"}</T>
    </Hoja>
  );
}

function PuestosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Diagrama de barras de los puestos de salida">
      {beat >= 4 ? (
        <g>
          <Barras x={24} base={260} paso={44} ancho={24} alto={180} datos={POS.n} rotulos={POS.x.map(String)} />
          <T x={240} y={306} size={16} color={CAL.muted}>puesto de salida</T>
        </g>
      ) : (
        <T x={240} y={160} size={18} color={CAL.muted}>el gráfico se dibuja al elegirlo</T>
      )}
    </Hoja>
  );
}

function CuatroFigure({ beat }: { beat: number }) {
  const elegido = beat >= 4;
  return (
    <Hoja label="Cuatro gráficos: sectores, barras, histograma y caja">
      {[0, 1, 2, 3].map((k) => (
        <rect key={k} x={8 + (k % 2) * 236} y={6 + Math.floor(k / 2) * 156} width={228} height={150} rx={8}
          fill={elegido && k === 1 ? CAL.okTint : "#fff"} stroke={elegido && k === 1 ? CAL.ok : CAL.cardBorder} strokeWidth={elegido && k === 1 ? 2.5 : 1.3} />
      ))}
      <T x={30} y={30} size={18} bold>a</T>
      <circle cx={122} cy={81} r={56} fill={CAL.fTint} stroke={CAL.ink} strokeWidth={1.5} />
      <path d="M 122 81 V 25 M 122 81 H 178 M 122 81 L 102 133 M 122 81 L 66 78" stroke={CAL.ink} strokeWidth={1.5} />
      <T x={148} y={61} size={15}>0</T>
      <T x={145} y={115} size={15}>1</T>
      <T x={92} y={108} size={15}>2</T>
      <T x={98} y={55} size={15}>3</T>
      <T x={266} y={30} size={18} bold>b</T>
      <Barras x={282} base={130} paso={42} ancho={22} alto={80} datos={[34, 42, 27, 33]} rotulos={["0", "1", "2", "3"]} />
      <T x={30} y={186} size={18} bold>c</T>
      <Barras x={56} base={286} paso={46} ancho={46} alto={80} datos={[76, 27, 33]} rotulos={["0–1", "1–2", "2–3"]} valores={false} />
      <T x={266} y={186} size={18} bold>d</T>
      <path d="M 290 244 H 330 M 290 232 v 24 M 450 244 H 397 M 450 232 v 24" stroke={CAL.f} strokeWidth={2} fill="none" />
      <rect x={330} y={220} width={67} height={48} fill={CAL.fTint} stroke={CAL.f} strokeWidth={2} />
      <path d="M 343 220 v 48" stroke={CAL.f} strokeWidth={4} />
      <T x={290} y={292} size={15}>0</T>
      <T x={450} y={292} size={15}>3</T>
    </Hoja>
  );
}

const N_FALLOS = ["34", "42", "27", "33"];
function TablaFallosFigure({ beat }: { beat: number }) {
  const ver = (k: number, v: string) => (beat >= k ? v : "");
  const f = ["0,25", "0,3088", "0,1985", "0,2426"];
  const na = ["34", "76", "103", "136"];
  const fa = ["0,25", "0,5588", "0,7574", "1"];
  const paso = [2, 3, 4, 4];
  return (
    <Hoja label="Tabla de frecuencias del número de fallos, que se va completando">
      <Tabla x={18} y={50} rh={46} size={20} headSize={18}
        cols={[{ w: 76, head: "fallos" }, { w: 66, head: "n" }, { w: 102, head: "f" }, { w: 92, head: "N" }, { w: 108, head: "F" }]}
        filas={N_FALLOS.map((v, k) => [String(k), ver(paso[k]!, v), ver(5, f[k]!), ver(6, na[k]!), ver(6, fa[k]!)])} />
      <T x={240} y={300} size={18} color={CAL.muted}>136 pruebas</T>
    </Hoja>
  );
}

function CentroFallosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tabla de fallos con el producto de cada valor por su frecuencia y la acumulada">
      <Tabla x={40} y={50} rh={46} size={20} headSize={18}
        cols={[{ w: 90, head: "fallos" }, { w: 80, head: "n" }, { w: 120, head: "x · n" }, { w: 110, head: "N" }]}
        filas={N_FALLOS.map((v, k) => [String(k), v, beat >= 1 ? String(k * Number(v)) : "", beat >= 2 ? ["34", "76", "103", "136"][k]! : ""])}
        tono={(i) => (i === 1 && beat >= 2 ? { fill: CAL.okTint, color: CAL.ok } : { fill: "#fff", color: CAL.ink })} />
      {beat >= 1 && <T x={240} y={300} size={19} bold color={CAL.f}>suma de x · n = 195</T>}
    </Hoja>
  );
}

const DIBUJOS: Record<string, ExerciseFigure> = {
  "Qué piloto es menos regular": PilotosFigure,
  "Varianza y RIC desde la salida de R": ConsumoFigure,
  "Fallos y horas de parada": ParadaFigure,
  "Cómo se construye cada caja": MejoresFigure,
  "Vueltas rápidas y un tiempo de 51 s": VueltasFigure,
  "Dos regiones y dos cajas": RegionesFigure,
  "La variable de las vueltas rápidas": function VariableFigure({ beat }) {
    return (
      <Hoja label="Resumen de las vueltas rápidas de los dos pilotos">
        <SalidaR x={4} y={110} w={472} lineas={PILOTOS} marca={beat >= 3 ? [1] : []} />
      </Hoja>
    );
  },
  "Posiciones de salida": PuestosFigure,
  "Cuatro gráficos para los fallos": CuatroFigure,
  "Completar la tabla de fallos": TablaFallosFigure,
  "Media, mediana y moda de los fallos": CentroFallosFigure,
};
export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function DescriptivaEjercicios() {
  return <ExerciseNotebook id="est1-ejercicios" title="Estadística descriptiva" level="Estadística; Tema 1" exercises={EXERCISES} figures={FIGURES} />;
}
