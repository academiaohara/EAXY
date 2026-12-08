"use client";

import { DraggablePoint, Formula, Note, type Plot } from "../primitives";
import { C } from "../kit";
import { FnLesson, Graph } from "./FuncionesLessons";
import { VHandle } from "./FuncionesLessons2";
import { BLUE, RED, Svg, T, clamp } from "./ProbabilidadLessons";
import { Axis, BarChart, DotPlot } from "./EstadisticaLessons";
import { MARG_X, TABLE111, checkCorrelacion, checkDispersion, checkIndependiente, checkIntervalo95, checkMarginal, checkRegresion, es, mean, pearson, variance } from "./est1b";

const ints = (raw: unknown, len: number, fb: number[], lo: number, hi: number) => Array.from({ length: len }, (_, i) => clamp(Array.isArray(raw) ? raw[i] : undefined, fb[i]!, lo, hi));
const Dots = ({ plot, pts, color = BLUE }: { plot: Plot; pts: [number, number][]; color?: string }) => (
  <g pointerEvents="none">
    {pts.map(([x, y], i) => (
      <circle key={i} cx={plot.x(x)} cy={plot.y(y)} r={6} fill={`${color}99`} stroke={color} strokeWidth={1.6} />
    ))}
  </g>
);

/* ── n1b-109 · Rango, varianza y desviación típica ── */
const CLASE_A = [4, 3, 5, 6, 4, 5, 5, 7, 5, 6];
const CLASE_B = [1, 4, 3, 5, 6, 8, 2, 7, 5, 9];
const SX = (v: number) => 50 + v * 40;
type S109 = { xs: number[]; checked: boolean };
export function E109Dispersion() {
  return (
    <FnLesson<S109>
      id="n1b-109"
      title="Rango, varianza y desviación típica"
      initial={{ xs: [4, 5, 5, 6], checked: false }}
      validate={(raw) => ({ xs: ints((raw as Partial<S109>)?.xs, 4, [4, 5, 5, 6], 0, 10), checked: (raw as Partial<S109>)?.checked === true })}
      check={(s) => checkDispersion(s.xs)}
      theory={[
        {
          eyebrow: "Explicar · dispersión",
          title: "La media no lo cuenta todo",
          say: "Dos clases con media 5: en A las notas están juntas y en B repartidas. Hace falta medir cuánto se separan de la media.",
          doubt: ["¿Qué es el rango?", "Máximo menos mínimo: 7 − 3 = 4 en A y 9 − 1 = 8 en B."],
          text: [<p key="0">Clase A: 4, 3, 5, 6, 4, 5, 5, 7, 5, 6.</p>, <p key="1">Clase B: 1, 4, 3, 5, 6, 8, 2, 7, 5, 9.</p>, <Formula key="2" tex="R_A = 4 \qquad R_B = 8" />],
          draw: (beat) => (
            <Svg label="Notas de dos clases con la misma media">
              <DotPlot data={CLASE_A} min={0} max={10} ticks={[0, 2, 4, 6, 8, 10]} y={130} step={0.8} />
              {beat >= 1 && <DotPlot data={CLASE_B} min={0} max={10} ticks={[0, 2, 4, 6, 8, 10]} y={270} step={0.8} color={RED} />}
              <T x={30} y={110} anchor="start" bold color={BLUE}>A</T>
              {beat >= 1 && <T x={30} y={250} anchor="start" bold color={RED}>B</T>}
              {beat >= 2 && [130, 270].map((y, i) => <line key={y} x1={SX(i ? 1 : 3)} x2={SX(i ? 9 : 7)} y1={y + 28} y2={y + 28} stroke={i ? RED : BLUE} strokeWidth={3} pointerEvents="none" />)}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · varianza",
          title: "Varianza y desviación típica",
          say: "La varianza es la media de los cuadrados de las desviaciones a la media. Su raíz, la desviación típica, tiene las mismas unidades que los datos.",
          doubt: ["¿Por qué al cuadrado?", "Porque las desviaciones sin elevar suman siempre 0: las de un lado anulan las del otro."],
          text: [<Formula key="0" tex="s^2 = \dfrac{\sum (x_i - \bar x)^2}{n}" />, <Formula key="1" tex="s_A^2 = \tfrac{12}{10} = 1{,}2 \quad s_B^2 = \tfrac{60}{10} = 6" />, <Formula key="2" tex="s_A \approx 1{,}10 \quad s_B \approx 2{,}45" />],
          draw: (beat) => (
            <Svg label="Desviaciones de la clase B a su media">
              {CLASE_B.map((v, i) => (
                <g key={i} pointerEvents="none">
                  <circle cx={SX(v)} cy={70 + i * 20} r={6} fill={`${RED}99`} stroke={RED} />
                  {beat >= 1 && <line x1={SX(5)} x2={SX(v)} y1={70 + i * 20} y2={70 + i * 20} stroke={C.point} strokeWidth={2.4} />}
                </g>
              ))}
              <line x1={SX(5)} x2={SX(5)} y1={50} y2={280} stroke={C.ink} strokeDasharray="5 4" pointerEvents="none" />
              <Axis x0={50} x1={450} y={290} min={0} max={10} ticks={[0, 2, 4, 6, 8, 10]} />
              {beat >= 2 && <T x={SX(5)} y={42} bold color={C.point}>Σ d² = 60</T>}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · fórmula práctica",
          title: "Otra forma de calcularla",
          say: "Desarrollando el cuadrado sale una fórmula más cómoda: media de los cuadrados menos el cuadrado de la media.",
          doubt: ["¿Entre n o entre n − 1?", "En este curso, entre n. La varianza muestral divide entre n − 1."],
          text: [<Formula key="0" tex="s^2 = \dfrac{\sum x_i^2 n_i}{n} - \bar x^{\,2}" />, <p key="1">Clase A: Σx² = 262.</p>, <Formula key="2" tex="s_A^2 = 26{,}2 - 25 = 1{,}2" />],
          draw: () => (
            <Svg label="Notas de la clase A">
              <DotPlot data={CLASE_A} min={0} max={10} ticks={[0, 2, 4, 6, 8, 10]} y={200} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "media 5 y desviación típica 2",
        say: "Mueve las cuatro notas hasta que su media sea 5 y su desviación típica, 2.",
        hint: "Con media 5, s = 2 pide Σ(xᵢ − 5)² = 4 · 4 = 16.",
        lead: (
          <>
            Arrastra las <strong>cuatro notas</strong> hasta que <strong>x̄ = 5</strong> y <strong>s = 2</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const m = mean(s.xs);
          const sd = Math.sqrt(variance(s.xs));
          return (
            <Svg label="Reto: media y desviación típica" group>
              <Axis x0={50} x1={450} y={250} min={0} max={10} ticks={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]} />
              <g pointerEvents="none">
                <line x1={SX(m)} x2={SX(m)} y1={50} y2={250} stroke={C.point} strokeDasharray="5 4" strokeWidth={2} />
                <rect x={SX(m - sd)} y={226} width={SX(m + sd) - SX(m - sd)} height={14} fill={`${C.secant}44`} stroke={C.secant} />
                <T x={240} y={300} size={13} bold color={ink}>{`x̄ = ${es(m)} · s = ${es(sd)}`}</T>
              </g>
              {s.xs.map((v, i) => (
                <DraggablePoint key={i} x={SX(v)} y={80 + i * 40} label={`Nota ${i + 1}`} color={ink} step={40} onMove={(mx) => set((q) => ({ ...q, xs: q.xs.map((w, k) => (k === i ? clamp((mx - 50) / 40, w, 0, 10) : w)) }))} />
              ))}
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── Campana de Gauss ── */
const erf = (x: number) => {
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return x >= 0 ? y : -y;
};
const Phi = (z: number) => 0.5 * (1 + erf(z / Math.SQRT2));
const BX = (v: number) => 40 + ((v - 40) / 120) * 400;
const BY = (v: number) => 250 - 170 * Math.exp(-(((v - 100) / 15) ** 2) / 2);
function Bell({ lo, hi, color = C.point }: { lo?: number; hi?: number; color?: string }) {
  const pts = Array.from({ length: 121 }, (_, i) => 40 + i);
  const fill = lo !== undefined && hi !== undefined && hi > lo ? pts.filter((v) => v >= lo && v <= hi) : [];
  return (
    <g pointerEvents="none">
      {fill.length > 1 && <path d={`M${BX(fill[0]!)},250 ${fill.map((v) => `L${BX(v)},${BY(v)}`).join(" ")} L${BX(fill[fill.length - 1]!)},250 Z`} fill={`${color}33`} stroke="none" />}
      <path d={pts.map((v, i) => `${i ? "L" : "M"}${BX(v)},${BY(v)}`).join(" ")} fill="none" stroke={BLUE} strokeWidth={2.6} />
      <Axis x0={40} x1={440} y={250} min={40} max={160} ticks={[40, 55, 70, 85, 100, 115, 130, 145, 160]} />
    </g>
  );
}

/* ── n1b-110 · Coeficiente de variación y regla 68-95-99 ── */
type S110 = { lo: number; hi: number; checked: boolean };
const STEP110 = (5 / 120) * 400;
export function E110Variacion() {
  return (
    <FnLesson<S110>
      id="n1b-110"
      title="Coeficiente de variación y regla 68-95-99"
      initial={{ lo: 90, hi: 110, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S110>;
        const lo = clamp(r.lo, 90, 40, 160);
        return { lo: lo - (lo % 5), hi: clamp(r.hi, 110, 40, 160) - (clamp(r.hi, 110, 40, 160) % 5), checked: r.checked === true };
      }}
      check={(s) => checkIntervalo95(s.lo, s.hi)}
      theory={[
        {
          eyebrow: "Explicar · CV",
          title: "Comparar la dispersión",
          say: "El coeficiente de variación divide la desviación típica entre la media: es un porcentaje sin unidades.",
          doubt: ["¿Para qué sirve?", "Para comparar dispersiones de datos con medias o unidades distintas, como peso y estatura."],
          text: [<Formula key="0" tex="CV = \dfrac{s}{|\bar x|}\cdot 100\ \%" />, <Formula key="1" tex="CV_A = \tfrac{1{,}10}{5} \approx 21{,}9\ \%" />, <Formula key="2" tex="CV_B = \tfrac{2{,}45}{5} \approx 49{,}0\ \%" />],
          draw: (beat) => (
            <Svg label="Coeficiente de variación de dos clases">
              <BarChart labels={["Clase A", "Clase B"]} values={[21.9, beat >= 2 ? 49 : 0]} u={4} x0={140} w={80} gap={140} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · campana",
          title: "La regla 68-95-99",
          say: "En una distribución en forma de campana, a una desviación típica de la media está el 68 % de los datos; a dos, el 95 %; a tres, más del 99 %.",
          doubt: ["¿Vale siempre?", "Solo para distribuciones con forma de campana, simétricas."],
          text: [<p key="0">[x̄ − s, x̄ + s]: ≈ 68 %.</p>, <p key="1">[x̄ − 2s, x̄ + 2s]: ≈ 95 %.</p>, <p key="2">[x̄ − 3s, x̄ + 3s]: &gt; 99 %.</p>],
          draw: (beat) => (
            <Svg label="Campana con media 100 y desviación 15">
              <Bell lo={100 - 15 * (beat + 1)} hi={100 + 15 * (beat + 1)} />
              <T x={240} y={50} bold color={C.point}>{["≈ 68 %", "≈ 95 %", "> 99 %"][Math.min(beat, 2)]}</T>
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · cambio de variable",
          title: "Sumar y multiplicar los datos",
          say: "Si yᵢ = a + b·xᵢ, la media se transforma igual, pero la desviación solo se multiplica por |b|: sumar no dispersa.",
          doubt: ["¿Y el CV?", "Cambia si cambia la media, aunque la dispersión sea la misma."],
          text: [<Formula key="0" tex="\bar y = a + b\,\bar x" />, <Formula key="1" tex="s_y = |b|\, s_x" />, <p key="2">Sumar 20 mueve la campana sin ensancharla.</p>],
          draw: (beat) => (
            <Svg label="Campana desplazada">
              <Bell />
              {beat >= 2 && <path d={Array.from({ length: 101 }, (_, i) => 40 + i).map((v, i) => `${i ? "L" : "M"}${BX(v + 20)},${BY(v)}`).join(" ")} fill="none" stroke={C.secant} strokeWidth={2.4} strokeDasharray="6 4" pointerEvents="none" />}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el 95 % central",
        say: "La campana tiene media 100 y desviación típica 15. Mueve los extremos hasta encerrar el 95 % central de los datos.",
        hint: "Dos desviaciones típicas a cada lado.",
        lead: (
          <>
            Media <strong>100</strong>, desviación típica <strong>15</strong>. Arrastra los dos extremos hasta el intervalo con el <strong>95 %</strong> central.
          </>
        ),
        draw: (s, set, ink) => {
          const pct = Math.max(0, Phi((s.hi - 100) / 15) - Phi((s.lo - 100) / 15)) * 100;
          const mv = (k: "lo" | "hi") => (mx: number) => set((q) => ({ ...q, [k]: Math.round(clamp(40 + ((mx - 40) / 400) * 120, q[k], 40, 160) / 5) * 5 }));
          return (
            <Svg label="Reto: el 95 % central" group>
              <Bell lo={s.lo} hi={s.hi} color={ink} />
              <T x={240} y={50} bold color={ink}>{`[${s.lo}, ${s.hi}] · ≈ ${es(pct, 1)} % de los datos`}</T>
              <DraggablePoint x={BX(s.lo)} y={250} label="Extremo izquierdo" color={ink} step={STEP110} onMove={mv("lo")} />
              <DraggablePoint x={BX(s.hi)} y={250} label="Extremo derecho" color={ink} step={STEP110} onMove={mv("hi")} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── Tabla de doble entrada 3 × 3 con márgenes ── */
function CrossTable({ y = 40, lit, margins = true }: { y?: number; lit?: (r: number, c: number) => boolean; margins?: boolean }) {
  const cw = 64,
    ch = 30,
    x0 = 110;
  const rows = [...TABLE111.map((r, i) => [...r, MARG_X[i]!]), [0, 1, 2].map((c) => TABLE111.reduce((a, r) => a + r[c]!, 0)).concat(25)];
  return (
    <g pointerEvents="none">
      <T x={x0 - 40} y={y + 20} size={12} bold color={C.muted}>X \ Y</T>
      {["0", "1", "2", "Total"].map((h, c) => (
        <T key={h} x={x0 + c * cw + cw / 2} y={y + 20} size={13} bold>
          {h}
        </T>
      ))}
      {rows.map((row, r) => (
        <g key={r}>
          <T x={x0 - 40} y={y + 30 + r * ch + 20} size={13} bold>
            {["2", "3", "4", "Total"][r]}
          </T>
          {row.map((v, c) => {
            const on = lit?.(r, c) ?? false;
            const margin = r === 3 || c === 3;
            return (
              <g key={c}>
                <rect x={x0 + c * cw} y={y + 30 + r * ch} width={cw} height={ch} fill={on ? `${C.point}2a` : margin ? "#f3f6fb" : "#fffef7"} stroke={on ? C.point : "#c9d3e0"} strokeWidth={on ? 2 : 1} />
                <T x={x0 + c * cw + cw / 2} y={y + 30 + r * ch + 20} size={13} bold={margin || on} color={on ? C.point : C.ink}>
                  {margin && !margins ? "" : v}
                </T>
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
}

/* ── n1b-111 · Frecuencias conjuntas, marginales y condicionadas ── */
type S111 = { bars: number[]; checked: boolean };
const U111 = 9;
export function E111DobleEntrada() {
  return (
    <FnLesson<S111>
      id="n1b-111"
      title="Dos variables: frecuencias conjuntas, marginales y condicionadas"
      initial={{ bars: [2, 2, 2], checked: false }}
      validate={(raw) => ({ bars: ints((raw as Partial<S111>)?.bars, 3, [2, 2, 2], 0, 15), checked: (raw as Partial<S111>)?.checked === true })}
      check={(s) => checkMarginal(s.bars)}
      theory={[
        {
          eyebrow: "Explicar · conjunta",
          title: "Una tabla de doble entrada",
          say: "Se anotan dos variables a la vez: impresoras vendidas del modelo A (X) y del B (Y) en 25 días. Cada casilla cuenta los días con ese par.",
          doubt: ["¿Qué es la frecuencia conjunta?", "La de un par (xᵢ, yⱼ): nᵢⱼ, o fᵢⱼ = nᵢⱼ/n."],
          text: [<p key="0">Filas: X = 2, 3, 4. Columnas: Y = 0, 1, 2.</p>, <p key="1">8 días con x = 3 e y = 1.</p>, <Formula key="2" tex="f_{32} = \tfrac{8}{25} = 0{,}32" />],
          draw: (beat) => (
            <Svg label="Tabla de doble entrada de 25 días">
              <CrossTable y={70} lit={(r, c) => beat >= 1 && r === 1 && c === 1} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · marginales",
          title: "Distribuciones marginales",
          say: "Sumando cada fila se obtiene la distribución de X sola; sumando cada columna, la de Y.",
          doubt: ["¿Por qué «marginal»?", "Porque se escribe en el margen de la tabla."],
          text: [<p key="0">Marginal de X: totales de las filas.</p>, <p key="1">Marginal de Y: totales de las columnas.</p>, <Note key="2" tone="blue">Las dos suman 25.</Note>],
          draw: (beat) => (
            <Svg label="Márgenes de la tabla">
              <CrossTable y={70} lit={(r, c) => (beat === 0 ? c === 3 && r < 3 : beat === 1 ? r === 3 && c < 3 : r === 3 || c === 3)} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · condicionadas",
          title: "Distribuciones condicionadas",
          say: "Si se fija un valor de Y y se mira cómo se reparte X solo en esos días, se tiene la distribución de X condicionada a ese valor.",
          doubt: ["¿Entre qué se divide?", "Entre el total de la columna fijada, no entre 25."],
          text: [<p key="0">Días con y = 1: 3 + 8 + 2 = 13.</p>, <Formula key="1" tex="f(x = 3 \mid y = 1) = \tfrac{8}{13} \approx 0{,}62" />, <p key="2">Condicionada: 0,23; 0,62; 0,15.</p>],
          draw: (beat) => (
            <Svg label="Columna de y = 1">
              <CrossTable y={70} lit={(r, c) => c === 1 && (beat >= 1 || r === 3)} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "la distribución marginal de X",
        say: "Con la tabla de 25 días, sube cada barra hasta el número de días con esas ventas del modelo A, sin mirar el modelo B.",
        hint: "Suma cada fila de la tabla.",
        lead: (
          <>
            Arrastra las barras hasta la <strong>distribución marginal de X</strong>: días con 2, 3 y 4 impresoras del modelo A.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: distribución marginal" group>
            <CrossTable y={0} margins={false} />
            <BarChart labels={["x = 2", "x = 3", "x = 4"]} values={s.bars} u={U111} base={300} x0={130} w={56} gap={90} color={ink}>
              {s.bars.map((v, i) => (
                <DraggablePoint key={i} x={158 + i * 90} y={300 - v * U111} label={`Barra de x = ${i + 2}`} color={ink} step={U111} onMove={(_, my) => set((q) => ({ ...q, bars: q.bars.map((w, k) => (k === i ? clamp((300 - my) / U111, w, 0, 15) : w)) }))} />
              ))}
            </BarChart>
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-112 · Independencia estadística y nube de puntos ── */
type S112 = { n11: number; checked: boolean };
const SL = { x: 90, w: 300, y: 270 };
export function E112Independencia() {
  const cloud = (kind: number): [number, number][] =>
    [0.6, 1.4, 2.1, 2.9, 3.6, 4.4, 5.1, 5.9].map((x, i) => {
      const noise = [0.6, -0.5, 0.3, -0.7, 0.5, -0.2, 0.7, -0.4][i]!;
      return [x, kind === 0 ? 0.8 + 0.8 * x + noise : kind === 1 ? 5.8 - 0.8 * x + noise : 3 + noise * 2.6];
    });
  return (
    <FnLesson<S112>
      id="n1b-112"
      title="Independencia estadística y nube de puntos"
      initial={{ n11: 25, checked: false }}
      validate={(raw) => ({ n11: clamp((raw as Partial<S112>)?.n11, 25, 0, 30), checked: (raw as Partial<S112>)?.checked === true })}
      check={(s) => checkIndependiente(s.n11)}
      theory={[
        {
          eyebrow: "Explicar · independencia",
          title: "Variables independientes",
          say: "X e Y son independientes si en todas las casillas la frecuencia conjunta es el producto de las marginales.",
          doubt: ["¿Hay que mirar todas?", "Para ser independientes, sí. Para ser dependientes basta una que falle."],
          text: [<Formula key="0" tex="f_{ij} = f_{i\cdot}\cdot f_{\cdot j}" />, <p key="1">Impresoras: f(3, 1) = 0,32.</p>, <p key="2">0,48 · 0,52 ≈ 0,25 ≠ 0,32: dependientes.</p>],
          draw: (beat) => (
            <Svg label="Casilla que no cumple la igualdad">
              <CrossTable y={70} lit={(r, c) => (r === 1 && c === 1) || (beat >= 1 && ((r === 1 && c === 3) || (r === 3 && c === 1)))} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · nube",
          title: "Diagrama de dispersión",
          say: "Cada par (xᵢ, yᵢ) es un punto. La forma de la nube dice si la relación es directa, inversa o si no hay.",
          doubt: ["¿Ejemplos?", "Estatura y peso: directa. Distancia a la canasta y aciertos: inversa. Talla de zapato y nota: ninguna."],
          text: [<p key="0">Directa: si x crece, y crece.</p>, <p key="1">Inversa: si x crece, y decrece.</p>, <p key="2">Ninguna: nube sin dirección.</p>],
          draw: (beat) => (
            <Graph label="Nube de puntos" x0={0} x1={6.5} y0={0} y1={7}>
              {(plot) => <Dots plot={plot} pts={cloud(Math.min(beat, 2))} color={[C.tangent, RED, C.muted][Math.min(beat, 2)]} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · funcional",
          title: "Funcional o estadística",
          say: "Una relación funcional es exacta: cada x da una y. Una estadística es aproximada: los puntos se reúnen alrededor de una curva.",
          doubt: ["¿El peso según la estatura?", "Estadística: dos personas con la misma estatura pesan distinto."],
          text: [<p key="0">Funcional: altura de una piedra lanzada.</p>, <p key="1">Estadística: peso y estatura.</p>, <Note key="2" tone="green">La nube se concentra alrededor de una recta.</Note>],
          draw: (beat) => (
            <Graph label="Relación funcional y estadística" x0={0} x1={6.5} y0={0} y1={7}>
              {(plot) => <Dots plot={plot} pts={beat >= 1 ? cloud(0) : [0.6, 1.4, 2.1, 2.9, 3.6, 4.4, 5.1, 5.9].map((x) => [x, 0.8 + 0.8 * x])} color={beat >= 1 ? C.tangent : BLUE} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "una tabla independiente",
        say: "Los márgenes están fijos: filas 40 y 60, columnas 30 y 70, total 100. Mueve el control hasta que las dos variables sean independientes.",
        hint: "f₁₁ = f₁· · f·₁ = 0,4 · 0,3.",
        lead: (
          <>
            Márgenes fijos. Arrastra el control de la casilla <strong>(A, C)</strong>; las otras tres se ajustan solas. Haz que las variables sean <strong>independientes</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const n = [
            [s.n11, 40 - s.n11],
            [30 - s.n11, 30 + s.n11],
          ];
          const u = SL.w / 30;
          return (
            <Svg label="Reto: tabla independiente" group>
              <g pointerEvents="none">
                {["C", "D", "Total"].map((h, c) => (
                  <T key={h} x={170 + c * 90} y={50} bold>{h}</T>
                ))}
                {[...n, [30, 70]].map((row, r) => (
                  <g key={r}>
                    <T x={100} y={84 + r * 46} bold>{["A", "B", "Total"][r]}</T>
                    {[...row, r === 2 ? 100 : [40, 60][r]!].map((v, c) => (
                      <g key={c}>
                        <rect x={125 + c * 90} y={60 + r * 46} width={90} height={46} fill={r === 0 && c === 0 ? `${ink}22` : r === 2 || c === 2 ? "#f3f6fb" : "#fffef7"} stroke={r === 0 && c === 0 ? ink : "#c9d3e0"} strokeWidth={r === 0 && c === 0 ? 2 : 1} />
                        <T x={170 + c * 90} y={89 + r * 46} size={16} bold={r === 2 || c === 2}>{v}</T>
                      </g>
                    ))}
                  </g>
                ))}
                <line x1={SL.x} x2={SL.x + SL.w} y1={SL.y} y2={SL.y} stroke={C.muted} strokeWidth={4} strokeLinecap="round" />
                <T x={240} y={228} size={13} bold color={ink}>{`f₁₁ = ${es(s.n11 / 100)} · f₁· · f·₁ = 0,4 · 0,3 = 0,12`}</T>
              </g>
              <DraggablePoint x={SL.x + s.n11 * u} y={SL.y} label="Casilla A y C" color={ink} step={u} onMove={(mx) => set((q) => ({ ...q, n11: clamp((mx - SL.x) / u, q.n11, 0, 30) }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n1b-113 · Covarianza y correlación ── */
type S113 = { ys: number[]; checked: boolean };
const XS = [1, 2, 3, 4, 5, 6];
export function E113Correlacion() {
  const notas: [number, number][] = [
    [2, 2],
    [3, 4],
    [4, 3],
    [5, 6],
    [6, 5],
    [7, 7],
    [8, 6],
    [2, 3],
    [6, 7],
  ];
  return (
    <FnLesson<S113>
      id="n1b-113"
      title="Covarianza y coeficiente de correlación"
      initial={{ ys: [2, 4, 3, 5, 4, 6], checked: false }}
      validate={(raw) => ({ ys: ints((raw as Partial<S113>)?.ys, 6, [2, 4, 3, 5, 4, 6], 0, 7), checked: (raw as Partial<S113>)?.checked === true })}
      check={(s) => checkCorrelacion(s.ys)}
      theory={[
        {
          eyebrow: "Explicar · covarianza",
          title: "Covarianza",
          say: "Se parte el plano por el punto medio (x̄, ȳ). Los puntos de los cuadrantes 1.º y 3.º suman a la covarianza; los del 2.º y 4.º, restan.",
          doubt: ["¿Por qué no basta la covarianza?", "Porque depende de las unidades: en centímetros sale 100 veces mayor que en metros."],
          text: [<Formula key="0" tex="S_{xy} = \dfrac{\sum (x_i - \bar x)(y_i - \bar y)}{n}" />, <p key="1">Positiva: tendencia directa.</p>, <p key="2">Negativa: tendencia inversa.</p>],
          draw: (beat) => (
            <Graph label="Cuadrantes respecto al punto medio" x0={0} x1={9} y0={0} y1={8}>
              {(plot) => (
                <>
                  {beat >= 1 && (
                    <g pointerEvents="none">
                      <rect x={plot.x(4.78)} y={plot.top} width={plot.right - plot.x(4.78)} height={plot.y(4.67) - plot.top} fill={`${C.tangent}18`} />
                      <rect x={plot.left} y={plot.y(4.67)} width={plot.x(4.78) - plot.left} height={plot.bottom - plot.y(4.67)} fill={`${C.tangent}18`} />
                      <line x1={plot.x(4.78)} x2={plot.x(4.78)} y1={plot.top} y2={plot.bottom} stroke={C.point} strokeDasharray="5 4" />
                      <line x1={plot.left} x2={plot.right} y1={plot.y(4.67)} y2={plot.y(4.67)} stroke={C.point} strokeDasharray="5 4" />
                    </g>
                  )}
                  <Dots plot={plot} pts={notas} />
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · r",
          title: "Coeficiente de correlación lineal",
          say: "Dividiendo la covarianza entre las dos desviaciones típicas sale r, entre −1 y 1 y sin unidades.",
          doubt: ["¿r = 0 significa que no hay relación?", "Que no hay relación lineal. Puede haber una curva."],
          text: [<Formula key="0" tex="r = \dfrac{S_{xy}}{s_x\, s_y}" />, <p key="1">r ≈ 1: directa fuerte. r ≈ −1: inversa fuerte.</p>, <p key="2">r ≈ 0: sin relación lineal.</p>],
          draw: (beat) => {
            const pts: [number, number][][] = [
              XS.map((x) => [x, x]),
              XS.map((x) => [x, 7 - x]),
              XS.map((x, i) => [x, [3, 5, 2, 4, 2, 5][i]!]),
            ];
            return (
              <Graph label="Tres valores de r" x0={0} x1={7} y0={0} y1={7}>
                {(plot) => <Dots plot={plot} pts={pts[Math.min(beat, 2)]!} color={[C.tangent, RED, C.muted][Math.min(beat, 2)]} />}
              </Graph>
            );
          },
        },
        {
          eyebrow: "Explicar · interpretar",
          title: "Notas de teoría y práctica",
          say: "Con las notas de nueve alumnos sale r ≈ 0,76: correlación positiva fuerte, pero no perfecta.",
          doubt: ["¿Cuándo es fuerte?", "Como orientación, |r| por encima de 0,7."],
          text: [<Formula key="0" tex="S_{xy} \approx 4{,}04" />, <Formula key="1" tex="r = \dfrac{4{,}04}{2{,}39 \cdot 2{,}21} \approx 0{,}76" />, <Note key="2" tone="green">La nube sube, con algo de dispersión.</Note>],
          draw: () => (
            <Graph label="Notas de teoría y práctica" x0={0} x1={9} y0={0} y1={8}>
              {(plot) => <Dots plot={plot} pts={notas} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "una correlación inversa fuerte",
        say: "Sube y baja los seis puntos hasta que la correlación sea inversa y fuerte: r ≤ −0,9.",
        hint: "Que los puntos bajen de izquierda a derecha, casi en línea recta.",
        lead: (
          <>
            Arrastra los <strong>seis puntos</strong> hasta que <strong>r ≤ −0,9</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: correlación inversa" x0={0} x1={7} y0={0} y1={7}>
            {(plot) => (
              <>
                <text x={plot.right - 6} y={plot.top + 20} textAnchor="end" fontSize={15} fontWeight={700} fill={ink} pointerEvents="none">
                  {`r ≈ ${es(pearson(XS, s.ys), 3)}`}
                </text>
                {s.ys.map((y, i) => (
                  <VHandle key={i} plot={plot} x={XS[i]!} y={y} label={`Punto ${i + 1}`} color={ink} lo={0} hi={7} onChange={(v) => set((q) => ({ ...q, ys: q.ys.map((w, k) => (k === i ? v : w)) }))} />
                ))}
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-114 · Rectas de regresión y predicción ── */
type S114 = { y0: number; y6: number; checked: boolean };
const PTS114: [number, number][] = [
  [1, 2],
  [2, 4],
  [3, 3],
  [4, 4],
  [5, 7],
];
export function E114Regresion() {
  const muelle: [number, number][] = [
    [0.5, 0.5],
    [1, 1.1],
    [1.5, 1.5],
    [2, 2.1],
    [2.5, 2.5],
  ];
  return (
    <FnLesson<S114>
      id="n1b-114"
      title="Rectas de regresión, predicción y causalidad"
      initial={{ y0: 5, y6: 5, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S114>;
        return { y0: clamp(r.y0, 5, 0, 10), y6: clamp(r.y6, 5, 0, 10), checked: r.checked === true };
      }}
      check={(s) => checkRegresion(s.y0, s.y6)}
      theory={[
        {
          eyebrow: "Explicar · recta",
          title: "La recta de regresión de Y sobre X",
          say: "Es la recta que mejor se ajusta a la nube para predecir y a partir de x. Pasa por el punto medio (x̄, ȳ).",
          doubt: ["¿Y la de X sobre Y?", "Sirve para predecir x a partir de y: b' = Sxy/sy². Las dos se cortan en (x̄, ȳ)."],
          text: [<Formula key="0" tex="y = a + b\,x" />, <Formula key="1" tex="b = \dfrac{S_{xy}}{s_x^2}" />, <Formula key="2" tex="a = \bar y - b\,\bar x" />],
          draw: (beat) => (
            <Graph label="Nube y recta de regresión" x0={0} x1={7} y0={0} y1={9} fns={beat >= 1 ? [{ f: (x) => 1 + x, color: C.secant }] : []}>
              {(plot) => (
                <>
                  <Dots plot={plot} pts={PTS114} />
                  {beat >= 2 && <circle cx={plot.x(3)} cy={plot.y(4)} r={8} fill="none" stroke={C.point} strokeWidth={2.6} pointerEvents="none" />}
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · predicción",
          title: "Interpolar y extrapolar",
          say: "Para predecir se sustituye x en la recta. Es más fiable cuanto mayor es |r| y cuanto más dentro del rango de los datos está x.",
          doubt: ["¿Por qué extrapolar es peligroso?", "Supone que la relación sigue siendo lineal donde no hay datos: un muelle acaba deformándose."],
          text: [<p key="0">Muelle: pesos de 50 a 250 g, r ≈ 0,998.</p>, <p key="1">100 g: interpolación, fiable.</p>, <p key="2">500 g: extrapolación, dudosa.</p>],
          draw: (beat) => (
            <Graph label="Alargamiento de un muelle según el peso (centenas de gramos)" x0={0} x1={5.5} y0={0} y1={6} fns={[{ f: (x) => x, color: C.secant, dashed: beat >= 2 }]}>
              {(plot) => (
                <>
                  <Dots plot={plot} pts={muelle} />
                  {beat >= 1 && <circle cx={plot.x(1)} cy={plot.y(1)} r={7} fill={C.tangent} pointerEvents="none" />}
                  {beat >= 2 && <circle cx={plot.x(5)} cy={plot.y(5)} r={7} fill={RED} pointerEvents="none" />}
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · causalidad",
          title: "Correlación no es causalidad",
          say: "Que dos variables estén muy correladas no prueba que una cause la otra: puede haber una tercera detrás.",
          doubt: ["¿Un ejemplo?", "Las ventas de helados y los ahogamientos crecen juntos: los dos dependen del calor."],
          text: [<p key="0">Helados vendidos y ahogamientos: r alto.</p>, <p key="1">¿Los helados ahogan? No.</p>, <Note key="2" tone="red">La causa común es el verano.</Note>],
          draw: () => (
            <Graph label="Helados y ahogamientos" x0={0} x1={7} y0={0} y1={7}>
              {(plot) => <Dots plot={plot} pts={[[1, 1.3], [2, 1.8], [3, 3.4], [4, 3.8], [5, 5.2], [6, 5.6]]} color={C.secant} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "la recta de regresión",
        say: "Mueve los dos extremos de la recta hasta que sea la recta de regresión de Y sobre X de los cinco puntos.",
        hint: "x̄ = 3, ȳ = 4. Sxy = 2 y sx² = 2.",
        lead: (
          <>
            Puntos: (1, 2), (2, 4), (3, 3), (4, 4), (5, 7). Mueve los extremos de la recta hasta la <strong>recta de regresión de Y sobre X</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: recta de regresión" x0={0} x1={7} y0={0} y1={10} fns={[{ f: (x) => s.y0 + ((s.y6 - s.y0) / 6) * x, color: ink }]}>
            {(plot) => (
              <>
                <Dots plot={plot} pts={PTS114} />
                <circle cx={plot.x(3)} cy={plot.y(4)} r={8} fill="none" stroke={C.muted} strokeDasharray="3 3" pointerEvents="none" />
                <VHandle plot={plot} x={0} y={s.y0} label="Recta en x = 0" color={ink} lo={0} hi={10} onChange={(y0) => set((q) => ({ ...q, y0 }))} />
                <VHandle plot={plot} x={6} y={s.y6} label="Recta en x = 6" color={ink} lo={0} hi={10} onChange={(y6) => set((q) => ({ ...q, y6 }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}
