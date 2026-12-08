"use client";

import type { ReactNode } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { C } from "../kit";
import { Tap, toggle } from "../eso4a/probabilidad-dibujo";
import { FnLesson } from "./FuncionesLessons";
import { BLUE, RED, Svg, T, clamp } from "./ProbabilidadLessons";
import { DATA107, N104, POP_BLUE, PRICES, checkAbsolutas, checkCaja, checkCentrales, checkHistograma, checkMuestra, checkSectores, es } from "./est1b";

const ints = (raw: unknown, len: number, fb: number, lo: number, hi: number) => Array.from({ length: len }, (_, i) => clamp(Array.isArray(raw) ? raw[i] : undefined, fb, lo, hi));

/* ── Eje horizontal con marcas ── */
export function Axis({ x0, x1, y, min, max, ticks, fmt = (v: number) => es(v) }: { x0: number; x1: number; y: number; min: number; max: number; ticks: number[]; fmt?: (v: number) => string }) {
  const sx = (v: number) => x0 + ((v - min) / (max - min)) * (x1 - x0);
  return (
    <g pointerEvents="none">
      <line x1={x0} x2={x1} y1={y} y2={y} stroke={C.muted} strokeWidth={1.6} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={sx(t)} x2={sx(t)} y1={y - 4} y2={y + 4} stroke={C.muted} />
          <T x={sx(t)} y={y + 18} size={11} color={C.muted}>
            {fmt(t)}
          </T>
        </g>
      ))}
    </g>
  );
}

/* ── Diagrama de barras: valores en eje x, alturas con escala `u` px por unidad ── */
export function BarChart({ labels, values, u, base = 260, x0 = 70, w = 52, gap = 72, color = BLUE, lit = [], children }: { labels: string[]; values: number[]; u: number; base?: number; x0?: number; w?: number; gap?: number; color?: string; lit?: number[]; children?: ReactNode }) {
  return (
    <g>
      <g pointerEvents="none">
        <line x1={x0 - 20} x2={x0 + gap * labels.length} y1={base} y2={base} stroke={C.muted} strokeWidth={1.6} />
        {values.map((v, i) => {
          const c = lit.includes(i) ? C.point : color;
          return (
            <g key={i}>
              <rect x={x0 + i * gap} y={base - v * u} width={w} height={v * u} fill={`${c}55`} stroke={c} strokeWidth={2} />
              <T x={x0 + i * gap + w / 2} y={base - v * u - 6} size={12} bold color={c}>
                {es(v)}
              </T>
              <T x={x0 + i * gap + w / 2} y={base + 18} size={13} bold>
                {labels[i]}
              </T>
            </g>
          );
        })}
      </g>
      {children}
    </g>
  );
}

/* ── Diagrama de sectores ── */
function Pie({ cx, cy, r, parts }: { cx: number; cy: number; r: number; parts: { v: number; color: string; label: string }[] }) {
  const total = parts.reduce((a, p) => a + p.v, 0) || 1;
  const starts = parts.map((_, i) => -Math.PI / 2 + (parts.slice(0, i).reduce((a, p) => a + p.v, 0) / total) * 2 * Math.PI);
  return (
    <g pointerEvents="none">
      {parts.map((p, i) => {
        const a0 = starts[i]!;
        const a1 = a0 + (p.v / total) * 2 * Math.PI;
        const large = a1 - a0 > Math.PI ? 1 : 0;
        const path = p.v >= total ? null : `M${cx},${cy} L${cx + r * Math.cos(a0)},${cy + r * Math.sin(a0)} A${r},${r} 0 ${large} 1 ${cx + r * Math.cos(a1)},${cy + r * Math.sin(a1)} Z`;
        const mid = (a0 + a1) / 2;
        const el = (
          <g key={i}>
            {path ? <path d={path} fill={`${p.color}66`} stroke={p.color} strokeWidth={2} /> : <circle cx={cx} cy={cy} r={r} fill={`${p.color}66`} stroke={p.color} strokeWidth={2} />}
            {p.v > 0 && (
              <T x={cx + r * 0.62 * Math.cos(mid)} y={cy + r * 0.62 * Math.sin(mid) + 5} size={12} bold>
                {p.label}
              </T>
            )}
          </g>
        );
        return el;
      })}
    </g>
  );
}

/* ── Persona dibujada ── */
const Person = ({ x, y, color, on }: { x: number; y: number; color: string; on: boolean }) => (
  <g>
    {on && <rect x={x - 16} y={y - 22} width={32} height={46} rx={8} fill={`${C.point}22`} stroke={C.point} strokeWidth={2.2} />}
    <circle cx={x} cy={y - 10} r={7} fill={`${color}88`} stroke={color} strokeWidth={1.6} />
    <path d={`M${x - 10},${y + 18} Q${x - 10},${y} ${x},${y} Q${x + 10},${y} ${x + 10},${y + 18} Z`} fill={`${color}88`} stroke={color} strokeWidth={1.6} />
  </g>
);
const PERSON_XY = (i: number) => [52 + (i % 10) * 42, 70 + Math.floor(i / 10) * 56] as const;

/* ── n1b-103 · Población, muestra y variables ── */
type S103 = { sel: number[]; checked: boolean };
export function E103Conceptos() {
  return (
    <FnLesson<S103>
      id="n1b-103"
      title="Población, muestra y variables"
      initial={{ sel: [], checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S103>;
        return { sel: Array.isArray(r.sel) ? [...new Set(r.sel.filter((x): x is number => Number.isInteger(x) && x >= 0 && x < 40))] : [], checked: r.checked === true };
      }}
      check={(s) => checkMuestra(s.sel)}
      theory={[
        {
          eyebrow: "Explicar · población y muestra",
          title: "Población y muestra",
          say: "La población es todo el conjunto que se quiere estudiar. Como no se puede preguntar a todos, se toman datos de una parte: la muestra.",
          doubt: ["¿Qué es n?", "El tamaño muestral: cuántas observaciones tiene la muestra."],
          text: [<p key="0">¿Ha bajado el número de hijos por familia?</p>, <p key="1">Población: todas las familias. Muestra: 50 entrevistadas.</p>, <Formula key="2" tex="n = 50" />],
          draw: (beat) => (
            <Svg label="Población y una muestra">
              {Array.from({ length: 40 }, (_, i) => {
                const [x, y] = PERSON_XY(i);
                return <Person key={i} x={x} y={y} color={C.muted} on={beat >= 1 && i % 4 === 1} />;
              })}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · variables",
          title: "Tipos de variables",
          say: "La variable es lo que se mide. Si no es un número, es cualitativa; si lo es, cuantitativa: discreta si toma valores sueltos, continua si puede tomar cualquiera de un intervalo.",
          doubt: ["¿La edad es continua?", "Medida con precisión, sí; contada en años cumplidos, se trata como discreta."],
          text: [<p key="0">Cualitativa: intención de voto, marca.</p>, <p key="1">Discreta: número de hijos, de correos.</p>, <p key="2">Continua: altura, temperatura.</p>],
          draw: (beat) => (
            <Svg label="Tres tipos de variables">
              {[
                ["Cualitativa", "voto · marca", C.secant],
                ["Discreta", "hijos · correos", BLUE],
                ["Continua", "altura · temperatura", C.tangent],
              ].map(([t, e, c], i) => (
                <g key={t} opacity={beat >= i ? 1 : 0.15} pointerEvents="none">
                  <rect x={30 + i * 148} y={110} width={130} height={100} rx={12} fill={`${c}22`} stroke={c} strokeWidth={2} />
                  <T x={95 + i * 148} y={150} bold color={c}>
                    {t}
                  </T>
                  <T x={95 + i * 148} y={180} size={12}>
                    {e}
                  </T>
                </g>
              ))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · método",
          title: "El método estadístico",
          say: "Se plantea el problema, se recogen datos con un muestreo, se organizan y resumen, se elige un modelo y se sacan conclusiones.",
          doubt: ["¿Qué parte es este tema?", "La estadística descriptiva: organizar y resumir los datos."],
          text: [<p key="0">1. Plantear. 2. Recoger datos.</p>, <p key="1">3. Organizar y resumir.</p>, <p key="2">4. Modelo. 5. Conclusiones.</p>],
          draw: (beat) => (
            <Svg label="Fases del método estadístico">
              {["Plantear", "Recoger", "Resumir", "Modelo", "Concluir"].map((t, i) => {
                const show = beat >= [0, 0, 1, 2, 2][i]!;
                return (
                  <g key={t} opacity={show ? 1 : 0.15} pointerEvents="none">
                    <rect x={20 + i * 92} y={140} width={80} height={44} rx={10} fill={i === 2 ? `${C.point}22` : "#fffef7"} stroke={i === 2 ? C.point : C.ink} strokeWidth={1.6} />
                    <T x={60 + i * 92} y={167} size={13} bold>
                      {t}
                    </T>
                    {i < 4 && <path d={`M${102 + i * 92},162 l8,0`} stroke={C.muted} strokeWidth={2} />}
                  </g>
                );
              })}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "una muestra representativa",
        say: "En la población hay 24 personas azules y 16 rojas. Elige una muestra de 10 que mantenga la proporción.",
        hint: "24 de 40 son azules: un 60 %. ¿Cuántos son el 60 % de 10?",
        lead: (
          <>
            Toca personas para formar una <strong>muestra de n = 10</strong> que respete la proporción de azules y rojos de la población.
          </>
        ),
        draw: (s, set, ink) => {
          const blue = s.sel.filter((i) => i < POP_BLUE).length;
          return (
            <Svg label="Reto: elegir una muestra" group>
              {Array.from({ length: 40 }, (_, i) => {
                const [x, y] = PERSON_XY(i);
                const on = s.sel.includes(i);
                return (
                  <Tap key={i} label={`Persona ${i + 1}, ${i < POP_BLUE ? "azul" : "roja"}`} pressed={on} onTap={() => set((q) => ({ ...q, sel: toggle(q.sel, i) }))}>
                    <rect x={x - 18} y={y - 24} width={36} height={50} fill="transparent" />
                    <Person x={x} y={y} color={i < POP_BLUE ? BLUE : RED} on={on} />
                  </Tap>
                );
              })}
              <T x={240} y={312} size={13} bold color={ink}>
                {`Muestra: n = ${s.sel.length} · azules ${blue} · rojos ${s.sel.length - blue}`}
              </T>
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n1b-104 · Tablas de frecuencias ── */
const HIJOS = [2, 4, 21, 15, 6, 1, 1];
const HIJOS_N = HIJOS.map((_, i) => HIJOS.slice(0, i + 1).reduce((a, b) => a + b, 0));
const U104 = 7;
type S104 = { n: number[]; checked: boolean };
export function E104Frecuencias() {
  return (
    <FnLesson<S104>
      id="n1b-104"
      title="Tablas de frecuencias"
      initial={{ n: [1, 1, 1, 1, 1], checked: false }}
      validate={(raw) => ({ n: ints((raw as Partial<S104>)?.n, 5, 1, 0, 15), checked: (raw as Partial<S104>)?.checked === true })}
      check={(s) => checkAbsolutas(s.n)}
      theory={[
        {
          eyebrow: "Explicar · frecuencias",
          title: "Cuatro tipos de frecuencia",
          say: "La absoluta nᵢ cuenta las veces que sale cada valor; la relativa fᵢ la divide entre n. Las acumuladas suman todas las anteriores.",
          doubt: ["¿Cuánto suman las relativas?", "Siempre 1. Y la última acumulada vale n (o 1, la relativa)."],
          text: [<Formula key="0" tex="f_i = \dfrac{n_i}{n}" />, <Formula key="1" tex="N_i = n_1 + n_2 + \cdots + n_i" />, <Formula key="2" tex="F_i = \dfrac{N_i}{n}" />],
          draw: () => (
            <Svg label="Número de hijos de 50 familias">
              <BarChart labels={["0", "1", "2", "3", "4", "5", "6"]} values={HIJOS} u={9} x0={46} w={44} gap={60} />
              <T x={240} y={300} size={12} color={C.muted}>
                número de hijos · 50 familias
              </T>
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · tabla",
          title: "La tabla de los 50 hogares",
          say: "En la tabla se leen a la vez los valores, sus frecuencias y las acumuladas.",
          doubt: ["¿Para qué la acumulada?", "Para responder «como máximo» sin sumar cada vez."],
          text: [<p key="0">xᵢ y nᵢ son los datos.</p>, <p key="1">Nᵢ va sumando.</p>, <p key="2">Fᵢ = Nᵢ/50.</p>],
          draw: (beat) => (
            <Svg label="Tabla de frecuencias del número de hijos">
              {[
                ["xᵢ", ["0", "1", "2", "3", "4", "5", "6"]],
                ["nᵢ", HIJOS.map(String)],
                ["Nᵢ", HIJOS_N.map(String)],
                ["Fᵢ", HIJOS_N.map((v) => es(v / 50))],
              ].map(([h, row], r) => (
                <g key={h as string} opacity={r <= beat + 1 ? 1 : 0.12} pointerEvents="none">
                  <T x={40} y={100 + r * 44} bold>
                    {h as string}
                  </T>
                  {(row as string[]).map((v, c) => (
                    <g key={c}>
                      <rect x={66 + c * 56} y={78 + r * 44} width={56} height={40} fill={r === 0 ? "#f3f6fb" : "#fffef7"} stroke="#c9d3e0" />
                      <T x={94 + c * 56} y={103 + r * 44} size={13} bold={r === 0}>
                        {v}
                      </T>
                    </g>
                  ))}
                </g>
              ))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · leer",
          title: "Leer con las acumuladas",
          say: "«Como máximo 2 hijos» es N de 2. «Más de 3» es el total menos N de 3.",
          doubt: ["¿Y «más de 1 y como máximo 3»?", "N(3) − N(1) = 42 − 6 = 36."],
          text: [<p key="0">Como máximo 2: N = 27 familias.</p>, <p key="1">Más de 3: 50 − 42 = 8.</p>, <Formula key="2" tex="1 - F_3 = 1 - 0{,}84 = 0{,}16" />],
          draw: (beat) => (
            <Svg label="Familias con como máximo 2 hijos y con más de 3">
              <BarChart labels={["0", "1", "2", "3", "4", "5", "6"]} values={HIJOS} u={9} x0={46} w={44} gap={60} lit={beat >= 1 ? [4, 5, 6] : [0, 1, 2]} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "de las acumuladas a las absolutas",
        say: "Los círculos vacíos son las frecuencias acumuladas de 30 datos. Sube cada barra (frecuencia absoluta) hasta que la línea acumulada pase por los círculos.",
        hint: "Cada barra es la diferencia entre una acumulada y la anterior.",
        lead: (
          <>
            Los <strong>círculos</strong> son las acumuladas Nᵢ: 3, 10, 22, 27, 30. Arrastra las <strong>barras nᵢ</strong> hasta que la línea pase por ellos.
          </>
        ),
        draw: (s, set, ink) => {
          const acc = s.n.map((_, i) => s.n.slice(0, i + 1).reduce((a, b) => a + b, 0));
          const cx = (i: number) => 96 + i * 80;
          return (
            <Svg label="Reto: frecuencias absolutas a partir de las acumuladas" group>
              <BarChart labels={["0", "1", "2", "3", "4"]} values={s.n} u={U104} x0={70} w={52} gap={80} color={ink}>
                <g pointerEvents="none">
                  {[10, 20, 30].map((v) => (
                    <T key={v} x={44} y={264 - v * U104} anchor="end" size={11} color={C.muted}>
                      {v}
                    </T>
                  ))}
                  <polyline points={acc.map((v, i) => `${cx(i)},${260 - v * U104}`).join(" ")} fill="none" stroke={C.secant} strokeWidth={2.4} />
                  {acc.map((v, i) => (
                    <circle key={`a${i}`} cx={cx(i)} cy={260 - v * U104} r={4} fill={C.secant} />
                  ))}
                  {N104.map((v, i) => (
                    <circle key={`t${i}`} cx={cx(i)} cy={260 - v * U104} r={9} fill="none" stroke={C.ink} strokeWidth={2} />
                  ))}
                </g>
                {s.n.map((v, i) => (
                  <DraggablePoint key={i} x={cx(i)} y={260 - v * U104} label={`Barra de x = ${i}`} color={ink} step={U104} onMove={(_, my) => set((q) => ({ ...q, n: q.n.map((w, k) => (k === i ? clamp((260 - my) / U104, 0, 0, 15) : w)) }))} />
                ))}
              </BarChart>
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n1b-105 · Datos agrupados ── */
const HOTEL = [3, 8, 14, 6, 4, 5];
const PX105 = (v: number) => 50 + (v - 30) * 10;
type S105 = { h: number[]; checked: boolean };
export function E105Agrupados() {
  return (
    <FnLesson<S105>
      id="n1b-105"
      title="Datos agrupados en intervalos"
      initial={{ h: [0, 0, 0, 0], checked: false }}
      validate={(raw) => ({ h: ints((raw as Partial<S105>)?.h, 4, 0, 0, 10), checked: (raw as Partial<S105>)?.checked === true })}
      check={(s) => checkHistograma(s.h)}
      theory={[
        {
          eyebrow: "Explicar · intervalos",
          title: "Cuando hay muchos valores distintos",
          say: "Con una variable continua casi no se repiten valores. Se agrupan en intervalos de clase [l, L[ que no se solapan.",
          doubt: ["¿Por qué [l, L[?", "Para que un dato que cae justo en un borde vaya a una sola clase."],
          text: [<Formula key="0" tex="c_i = \dfrac{l_i + L_i}{2}" />, <Formula key="1" tex="a_i = L_i - l_i" />, <Formula key="2" tex="R_e = x_{\max} - x_{\min}" />],
          draw: (beat) => (
            <Svg label="Precios sobre una recta con sus clases">
              <Axis x0={50} x1={450} y={200} min={30} max={70} ticks={[30, 40, 50, 60, 70]} />
              {PRICES.map((p, i) => {
                const k = PRICES.slice(0, i).filter((q) => q === p).length;
                return <circle key={i} cx={PX105(p)} cy={188 - k * 12} r={5} fill={BLUE} pointerEvents="none" />;
              })}
              {beat >= 1 && [40, 50, 60].map((b) => <line key={b} x1={PX105(b)} x2={PX105(b)} y1={110} y2={200} stroke={C.secant} strokeDasharray="5 4" strokeWidth={2} pointerEvents="none" />)}
              {beat >= 2 && [35, 45, 55, 65].map((c) => <T key={c} x={PX105(c)} y={100} size={12} bold color={C.point}>{`c = ${c}`}</T>)}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · cuántas clases",
          title: "El precio de 40 habitaciones",
          say: "Se suelen tomar unas √n clases. Con 40 hoteles, 6 clases; recorrido 28, así que amplitud 5.",
          doubt: ["¿Y si sale 4,67?", "Se redondea a un número cómodo y se ajustan los extremos."],
          text: [<Formula key="0" tex="\sqrt{40} \approx 6" />, <Formula key="1" tex="R_e = 61 - 33 = 28" />, <p key="2">Clases de amplitud 5 desde 32,5.</p>],
          draw: () => (
            <Svg label="Histograma de los precios de 40 hoteles">
              <BarChart labels={["35", "40", "45", "50", "55", "60"]} values={HOTEL} u={13} x0={60} w={60} gap={60} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · leer",
          title: "Leer la tabla agrupada",
          say: "Al agrupar se pierde el dato exacto: solo se sabe en qué clase cae.",
          doubt: ["¿Y si el corte cae dentro de una clase?", "Hay que suponer cómo se reparten los datos dentro: se estima."],
          text: [<p key="0">Más de 47,5 €: 6 + 4 + 5 = 15.</p>, <p key="1">Como mucho 42,5 €: 3 + 8 = 11.</p>, <Formula key="2" tex="\tfrac{11}{40} = 27{,}5\ \%" />],
          draw: (beat) => (
            <Svg label="Clases caras y baratas">
              <BarChart labels={["35", "40", "45", "50", "55", "60"]} values={HOTEL} u={13} x0={60} w={60} gap={60} lit={beat >= 1 ? [0, 1] : [3, 4, 5]} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el histograma de 20 precios",
        say: "Los puntos son 20 precios. Sube cada barra del histograma hasta el número de precios de su clase.",
        hint: "Cuenta los puntos entre dos líneas. Un punto en 40 va a la clase [40, 50[.",
        lead: (
          <>
            Arrastra cada <strong>barra</strong> hasta el número de precios de su clase: [30, 40[, [40, 50[, [50, 60[ y [60, 70[.
          </>
        ),
        draw: (s, set, ink) => {
          const base = 280;
          const u = 14;
          return (
            <Svg label="Reto: construir un histograma" group>
              <g pointerEvents="none">
                {s.h.map((v, i) => (
                  <g key={i}>
                    <rect x={PX105(30 + i * 10)} y={base - v * u} width={100} height={v * u} fill={`${ink}33`} stroke={ink} strokeWidth={2} />
                    <T x={PX105(35 + i * 10)} y={base - v * u - 6} size={12} bold color={ink}>
                      {es(v)}
                    </T>
                  </g>
                ))}
                <Axis x0={50} x1={450} y={base} min={30} max={70} ticks={[30, 40, 50, 60, 70]} />
                {PRICES.map((p, i) => {
                  const k = PRICES.slice(0, i).filter((q) => q === p).length;
                  return <circle key={i} cx={PX105(p)} cy={60 - k * 10} r={4.5} fill={BLUE} />;
                })}
                {[40, 50, 60].map((b) => (
                  <line key={b} x1={PX105(b)} x2={PX105(b)} y1={40} y2={base} stroke="#c9d3e0" strokeDasharray="4 4" />
                ))}
              </g>
              {s.h.map((v, i) => (
                <DraggablePoint key={i} x={PX105(35 + i * 10)} y={base - v * u} label={`Barra de [${30 + i * 10}, ${40 + i * 10}[`} color={ink} step={u} onMove={(_, my) => set((q) => ({ ...q, h: q.h.map((w, k) => (k === i ? clamp((base - my) / u, 0, 0, 10) : w)) }))} />
              ))}
            </Svg>
          );
        },
      }}
    />
  );
}


/* ── n1b-106 · Gráficos estadísticos ── */
type S106 = { c1: number; c2: number; checked: boolean };
const TAPE = { x: 40, w: 400, y: 250 };
const VOTE = TAPE.w / 50;
export function E106Graficos() {
  return (
    <FnLesson<S106>
      id="n1b-106"
      title="Gráficos estadísticos"
      initial={{ c1: 10, c2: 20, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S106>;
        const c1 = clamp(r.c1, 10, 0, 50);
        return { c1, c2: clamp(r.c2, 20, c1, 50), checked: r.checked === true };
      }}
      check={(s) => checkSectores(s.c1, s.c2)}
      theory={[
        {
          eyebrow: "Explicar · barras",
          title: "Diagrama de barras",
          say: "Para variables cuantitativas sin agrupar o cualitativas: una barra por valor, separadas, de altura su frecuencia.",
          doubt: ["¿Por qué separadas?", "Porque entre 1 y 2 hijos no hay valores intermedios."],
          text: [<p key="0">Número de hijos de 50 familias.</p>, <p key="1">Una barra por valor.</p>, <Note key="2" tone="blue">Altura = frecuencia.</Note>],
          draw: () => (
            <Svg label="Diagrama de barras">
              <BarChart labels={["0", "1", "2", "3", "4", "5", "6"]} values={HIJOS} u={9} x0={46} w={30} gap={60} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · sectores",
          title: "Diagrama de sectores",
          say: "Para variables cualitativas: cada sector tiene un ángulo proporcional a su frecuencia, fᵢ · 360°.",
          doubt: ["¿Por qué 360?", "Porque la circunferencia completa representa el 100 % de los datos."],
          text: [<p key="0">50 vecinos: 25 a favor, 15 en contra, 10 abstenciones.</p>, <Formula key="1" tex="\tfrac{25}{50}\cdot 360^\circ = 180^\circ" />, <p key="2">En contra 108°, abstención 72°.</p>],
          draw: (beat) => (
            <Svg label="Diagrama de sectores de una votación">
              <Pie
                cx={240}
                cy={165}
                r={110}
                parts={[
                  { v: 25, color: C.tangent, label: "180°" },
                  { v: beat >= 2 ? 15 : 25, color: beat >= 2 ? RED : "#c9d3e0", label: beat >= 2 ? "108°" : "" },
                  { v: beat >= 2 ? 10 : 0, color: C.muted, label: "72°" },
                ]}
              />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · histograma",
          title: "Histograma y polígono",
          say: "Para datos agrupados: rectángulos unidos, uno por clase. El polígono de frecuencias une los puntos (marca de clase, frecuencia).",
          doubt: ["¿Y si las clases tienen distinta anchura?", "Entonces lo proporcional a la frecuencia es el área, no la altura."],
          text: [<p key="0">Precios de 40 hoteles.</p>, <p key="1">Barras unidas: la variable es continua.</p>, <p key="2">Polígono: une los centros de las barras.</p>],
          draw: (beat) => (
            <Svg label="Histograma y polígono de frecuencias">
              <BarChart labels={["35", "40", "45", "50", "55", "60"]} values={HOTEL} u={13} x0={60} w={60} gap={60} />
              {beat >= 2 && <polyline points={HOTEL.map((v, i) => `${90 + i * 60},${260 - v * 13}`).join(" ")} fill="none" stroke={C.secant} strokeWidth={2.6} pointerEvents="none" />}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el diagrama de sectores de la votación",
        say: "La tira representa los 50 votos. Mueve los dos cortes hasta que cada tramo tenga sus votos: 25 a favor, 15 en contra y 10 abstenciones. El diagrama de sectores se dibuja solo.",
        hint: "El primer corte va tras 25 votos; el segundo, 15 votos después.",
        lead: (
          <>
            Mueve los dos <strong>cortes</strong> de la tira de 50 votos: <strong>25 a favor</strong>, <strong>15 en contra</strong> y <strong>10 abstenciones</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const parts = [s.c1, s.c2 - s.c1, 50 - s.c2];
          const colors = [C.tangent, RED, C.muted];
          const starts = [0, s.c1, s.c2];
          return (
            <Svg label="Reto: diagrama de sectores" group>
              <Pie cx={240} cy={120} r={90} parts={parts.map((v, i) => ({ v, color: colors[i]!, label: `${es((v / 50) * 360)}°` }))} />
              <g pointerEvents="none">
                {parts.map((v, i) => (
                  <rect key={i} x={TAPE.x + starts[i]! * VOTE} y={TAPE.y - 18} width={v * VOTE} height={36} fill={`${colors[i]}55`} stroke={colors[i]} strokeWidth={1.6} />
                ))}
                {[0, 10, 20, 30, 40, 50].map((v) => (
                  <T key={v} x={TAPE.x + v * VOTE} y={TAPE.y + 36} size={11} color={C.muted}>
                    {v}
                  </T>
                ))}
              </g>
              <DraggablePoint x={TAPE.x + s.c1 * VOTE} y={TAPE.y} label="Corte a favor | en contra" color={ink} step={VOTE} onMove={(mx) => set((q) => ({ ...q, c1: clamp((mx - TAPE.x) / VOTE, 0, 0, q.c2) }))} />
              <DraggablePoint x={TAPE.x + s.c2 * VOTE} y={TAPE.y} label="Corte en contra | abstención" color={ink} step={VOTE} onMove={(mx) => set((q) => ({ ...q, c2: clamp((mx - TAPE.x) / VOTE, 50, q.c1, 50) }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── Regla con puntos apilados (diagrama de puntos) ── */
export function DotPlot({ data, min, max, x0 = 50, x1 = 450, y = 200, step = 1, ticks, color = BLUE }: { data: number[]; min: number; max: number; x0?: number; x1?: number; y?: number; step?: number; ticks: number[]; color?: string }) {
  const sx = (v: number) => x0 + ((v - min) / (max - min)) * (x1 - x0);
  const seen: Record<number, number> = {};
  return (
    <g pointerEvents="none">
      <Axis x0={x0} x1={x1} y={y} min={min} max={max} ticks={ticks} />
      {data.map((v, i) => {
        const k = (seen[v] = (seen[v] ?? 0) + 1) - 1;
        return <circle key={i} cx={sx(v)} cy={y - 12 - k * 16 * step} r={7} fill={`${color}88`} stroke={color} strokeWidth={1.6} />;
      })}
    </g>
  );
}

/* ── n1b-107 · Media, mediana y moda ── */
const SX107 = (v: number) => 50 + v * 40;
type S107 = { media: number; mediana: number; moda: number; checked: boolean };
export function E107Centrales() {
  return (
    <FnLesson<S107>
      id="n1b-107"
      title="Media, mediana y moda"
      initial={{ media: 8, mediana: 8, moda: 8, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S107>;
        return { media: clamp(r.media, 8, 0, 10), mediana: clamp(r.mediana, 8, 0, 10), moda: clamp(r.moda, 8, 0, 10), checked: r.checked === true };
      }}
      check={(s) => checkCentrales(s.media, s.mediana, s.moda)}
      theory={[
        {
          eyebrow: "Explicar · media",
          title: "La media, punto de equilibrio",
          say: "La media es la suma de los datos entre cuántos hay. Si los datos fueran pesos sobre una regla, sería el punto donde se equilibra.",
          doubt: ["¿Y con tabla de frecuencias?", "Se multiplica cada valor por su frecuencia: Σ xᵢ nᵢ / n."],
          text: [<p key="0">Datos: 2, 3, 3, 4, 8.</p>, <Formula key="1" tex="\bar x = \dfrac{20}{5} = 4" />, <Formula key="2" tex="\bar x = \dfrac{\sum x_i n_i}{n}" />],
          draw: (beat) => (
            <Svg label="La media como punto de equilibrio">
              <DotPlot data={[2, 3, 3, 4, 8]} min={0} max={10} ticks={[0, 2, 4, 6, 8, 10]} x0={50} x1={450} />
              {beat >= 1 && <path d={`M${SX107(4)},204 l-14,26 l28,0 Z`} fill={`${C.point}66`} stroke={C.point} strokeWidth={2} pointerEvents="none" />}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · mediana y moda",
          title: "Mediana y moda",
          say: "La mediana es el dato central con los datos ordenados; si n es par, la media de los dos centrales. La moda es el valor más repetido.",
          doubt: ["¿Puede haber dos modas?", "Sí: la distribución es bimodal."],
          text: [<p key="0">2, 3, 3, 4, 8: el central es el 3.º.</p>, <p key="1">Me = 3.</p>, <p key="2">Mo = 3 (sale dos veces).</p>],
          draw: (beat) => (
            <Svg label="Mediana y moda">
              <DotPlot data={[2, 3, 3, 4, 8]} min={0} max={10} ticks={[0, 2, 4, 6, 8, 10]} />
              {beat >= 1 && <line x1={SX107(3)} x2={SX107(3)} y1={110} y2={210} stroke={C.tangent} strokeWidth={3} pointerEvents="none" />}
              {beat >= 2 && <T x={SX107(3)} y={100} bold color={C.tangent}>Me = Mo = 3</T>}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · extremos",
          title: "Un valor extremo",
          say: "Si el 8 pasa a 18, la media sube a 6, pero la mediana sigue en 3: no depende de cuánto valen los extremos, solo del orden.",
          doubt: ["¿Cuál uso entonces?", "Con valores extremos, la mediana representa mejor el centro."],
          text: [<p key="0">Datos: 2, 3, 3, 4, 18.</p>, <Formula key="1" tex="\bar x = \dfrac{30}{5} = 6" />, <p key="2">Me = 3: no se mueve.</p>],
          draw: (beat) => (
            <Svg label="Un dato extremo mueve la media">
              <DotPlot data={[2, 3, 3, 4, 18]} min={0} max={20} ticks={[0, 5, 10, 15, 20]} />
              {beat >= 1 && <path d={`M${50 + 6 * 20},204 l-14,26 l28,0 Z`} fill={`${C.point}66`} stroke={C.point} strokeWidth={2} pointerEvents="none" />}
              {beat >= 2 && <line x1={50 + 3 * 20} x2={50 + 3 * 20} y1={110} y2={210} stroke={C.tangent} strokeWidth={3} pointerEvents="none" />}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "las tres medidas de centralización",
        say: "Coloca la media (triángulo), la mediana (línea verde) y la moda (bandera) de los siete datos.",
        hint: "Suma 28 y hay 7 datos. Ordenados, el central es el 4.º.",
        lead: (
          <>
            Datos: 1, 2, 2, 3, 4, 6, 10. Arrastra la <strong>media</strong> (triángulo), la <strong>mediana</strong> (línea) y la <strong>moda</strong> (bandera).
          </>
        ),
        draw: (s, set, ink) => {
          const step = 40;
          const mv = (k: "media" | "mediana" | "moda") => (mx: number) => set((q) => ({ ...q, [k]: clamp((mx - 50) / step, 8, 0, 10) }));
          return (
            <Svg label="Reto: media, mediana y moda" group>
              <DotPlot data={DATA107} min={0} max={10} ticks={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]} y={180} />
              <g pointerEvents="none">
                <path d={`M${SX107(s.media)},184 l-14,26 l28,0 Z`} fill={`${C.point}66`} stroke={C.point} strokeWidth={2} />
                <line x1={SX107(s.mediana)} x2={SX107(s.mediana)} y1={90} y2={190} stroke={C.tangent} strokeWidth={3} />
                <path d={`M${SX107(s.moda)},60 l0,-34 l24,8 l-24,8`} fill={`${C.secant}66`} stroke={C.secant} strokeWidth={2} />
              </g>
              <DraggablePoint x={SX107(s.media)} y={226} label="Media" color={C.point} step={step} onMove={mv("media")} />
              <DraggablePoint x={SX107(s.mediana)} y={90} label="Mediana" color={C.tangent} step={step} onMove={mv("mediana")} />
              <DraggablePoint x={SX107(s.moda)} y={60} label="Moda" color={C.secant} step={step} onMove={mv("moda")} />
              <T x={240} y={290} size={13} bold color={ink}>
                {`Media ${s.media} · Mediana ${s.mediana} · Moda ${s.moda}`}
              </T>
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n1b-108 · Percentiles, cuartiles y caja ── */
const DATA108 = [5, 5, 5, 10, 10, 10, 10, 10, 10, 10, 15, 15, 15, 15, 15, 20, 20, 20, 25, 25];
const SX108 = (v: number) => 50 + v * (400 / 30);
const Q = 2.5 * (400 / 30);
function BoxPlot({ y, q1, me, q3, lo = 5, hi = 25, color = C.point }: { y: number; q1: number; me: number; q3: number; lo?: number; hi?: number; color?: string }) {
  return (
    <g pointerEvents="none">
      <line x1={SX108(lo)} x2={SX108(q1)} y1={y} y2={y} stroke={color} strokeWidth={2} />
      <line x1={SX108(q3)} x2={SX108(hi)} y1={y} y2={y} stroke={color} strokeWidth={2} />
      <line x1={SX108(lo)} x2={SX108(lo)} y1={y - 12} y2={y + 12} stroke={color} strokeWidth={2} />
      <line x1={SX108(hi)} x2={SX108(hi)} y1={y - 12} y2={y + 12} stroke={color} strokeWidth={2} />
      <rect x={SX108(Math.min(q1, q3))} y={y - 24} width={Math.abs(SX108(q3) - SX108(q1))} height={48} fill={`${color}22`} stroke={color} strokeWidth={2.4} />
      <line x1={SX108(me)} x2={SX108(me)} y1={y - 24} y2={y + 24} stroke={C.tangent} strokeWidth={3} />
    </g>
  );
}
type S108 = { q1: number; me: number; q3: number; checked: boolean };
export function E108Cuartiles() {
  return (
    <FnLesson<S108>
      id="n1b-108"
      title="Percentiles, cuartiles y diagrama de caja"
      initial={{ q1: 2, me: 8, q3: 10, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S108>;
        return { q1: clamp(r.q1, 2, 0, 12), me: clamp(r.me, 8, 0, 12), q3: clamp(r.q3, 10, 0, 12), checked: r.checked === true };
      }}
      check={(s) => checkCaja(s.q1, s.me, s.q3)}
      theory={[
        {
          eyebrow: "Explicar · percentil",
          title: "El percentil p",
          say: "El percentil p es un valor que deja a su izquierda el p % de los datos ordenados.",
          doubt: ["¿Y si la posición no es entera?", "Se toma el lugar siguiente: 4,5 → el 5.º dato."],
          text: [<p key="0">30 pesos ordenados.</p>, <p key="1">P₃₀: 30 · 0,30 = 9 → el 9.º dato.</p>, <p key="2">P₁₅: 30 · 0,15 = 4,5 → el 5.º dato.</p>],
          draw: (beat) => (
            <Svg label="Treinta datos ordenados">
              {Array.from({ length: 30 }, (_, i) => {
                const on = (beat === 1 && i < 9) || (beat >= 2 && i < 5);
                const mark = (beat === 1 && i === 8) || (beat >= 2 && i === 4);
                return <circle key={i} cx={40 + i * 13.8} cy={160} r={5.5} fill={mark ? C.point : on ? `${C.point}66` : `${BLUE}55`} stroke={mark ? C.point : BLUE} strokeWidth={1.4} pointerEvents="none" />;
              })}
              {beat >= 1 && <T x={240} y={210} bold color={C.point}>{beat >= 2 ? "P₁₅ = 5.º dato" : "P₃₀ = 9.º dato"}</T>}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · cuartiles",
          title: "Cuartiles",
          say: "Los percentiles 25, 50 y 75 son los cuartiles Q₁, Q₂ y Q₃. El segundo es la mediana.",
          doubt: ["¿Qué tienen de especial?", "Parten los datos ordenados en cuatro grupos con el mismo número de datos."],
          text: [<p key="0">Q₁ = P₂₅.</p>, <p key="1">Q₂ = P₅₀ = Me.</p>, <p key="2">Q₃ = P₇₅.</p>],
          draw: (beat) => (
            <Svg label="Los cuartiles parten los datos en cuatro">
              {Array.from({ length: 20 }, (_, i) => (
                <circle key={i} cx={52 + i * 20} cy={160} r={6} fill={`${BLUE}55`} stroke={BLUE} strokeWidth={1.4} pointerEvents="none" />
              ))}
              {[5, 10, 15].slice(0, beat + 1).map((k, i) => (
                <g key={k} pointerEvents="none">
                  <line x1={52 + k * 20 - 10} x2={52 + k * 20 - 10} y1={120} y2={200} stroke={i === 1 ? C.tangent : C.point} strokeWidth={2.6} />
                  <T x={52 + k * 20 - 10} y={112} bold color={i === 1 ? C.tangent : C.point}>
                    {["Q₁", "Me", "Q₃"][i]}
                  </T>
                </g>
              ))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · caja",
          title: "Diagrama de caja",
          say: "La caja va de Q₁ a Q₃ y contiene el 50 % central de los datos; la línea interior es la mediana y los bigotes llegan a los extremos.",
          doubt: ["¿Qué mide la anchura de la caja?", "El rango intercuartílico, RIC = Q₃ − Q₁: la dispersión del 50 % central."],
          text: [<p key="0">Caja de Q₁ a Q₃.</p>, <p key="1">Línea en la mediana.</p>, <Formula key="2" tex="RIC = Q_3 - Q_1" />],
          draw: (beat) => (
            <Svg label="Diagrama de caja">
              <Axis x0={50} x1={450} y={240} min={0} max={30} ticks={[0, 5, 10, 15, 20, 25, 30]} />
              <BoxPlot y={160} q1={10} me={beat >= 1 ? 12.5 : 10} q3={15} />
              {beat >= 2 && <T x={SX108(12.5)} y={120} bold color={C.point}>RIC = 15 − 10 = 5</T>}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el diagrama de caja",
        say: "Los puntos son 20 datos. Arrastra Q₁, la mediana y Q₃ hasta su sitio. La caja se dibuja sola.",
        hint: "Con 20 datos: Q₁ es el 5.º, la mediana la media del 10.º y el 11.º, y Q₃ el 15.º.",
        lead: (
          <>
            20 datos: 5 (3 veces), 10 (7), 15 (5), 20 (3) y 25 (2). Arrastra <strong>Q₁</strong>, la <strong>mediana</strong> y <strong>Q₃</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const mv = (k: "q1" | "me" | "q3") => (mx: number) => set((q) => ({ ...q, [k]: clamp((mx - 50) / Q, 0, 0, 12) }));
          return (
            <Svg label="Reto: diagrama de caja" group>
              <DotPlot data={DATA108} min={0} max={30} ticks={[0, 5, 10, 15, 20, 25, 30]} y={150} step={0.9} />
              <BoxPlot y={228} q1={s.q1 * 2.5} me={s.me * 2.5} q3={s.q3 * 2.5} color={ink} />
              <DraggablePoint x={SX108(s.q1 * 2.5)} y={262} label="Q1" color={ink} step={Q} onMove={mv("q1")} />
              <DraggablePoint x={SX108(s.me * 2.5)} y={196} label="Mediana" color={C.tangent} step={Q} onMove={mv("me")} />
              <DraggablePoint x={SX108(s.q3 * 2.5)} y={262} label="Q3" color={ink} step={Q} onMove={mv("q3")} />
              <T x={240} y={306} size={13} bold color={ink}>
                {`Q₁ = ${es(s.q1 * 2.5)} · Me = ${es(s.me * 2.5)} · Q₃ = ${es(s.q3 * 2.5)}`}
              </T>
            </Svg>
          );
        },
      }}
    />
  );
}
