"use client";

import { DraggablePoint, Formula, Note } from "../primitives";
import { C } from "../kit";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { FnLesson, Graph } from "../bach1/FuncionesLessons";
import { VHandle } from "../bach1/FuncionesLessons2";
import { RED, Svg, T, clamp } from "../bach1/ProbabilidadLessons";
import { LEVEL, Mat, Slider } from "./MatricesLessons";
import { Aug, OpsPanel } from "./MatricesLessons2";
import { Plane, sx, sy, type Pl } from "./DeterminantesLessons";
import { AMP26, CHIPS26, OPS27, OPS28, START27, START28, checkAmpliada, checkGaussAmp, checkGaussEc, checkIncompatible, checkPuntoSolucion, checkRouche, es, runOps, type Rows } from "./mat2b";

const pickIds = (raw: unknown, ok: (x: string) => boolean) => (Array.isArray(raw) ? raw.filter((x): x is string => typeof x === "string" && ok(x)).slice(0, 10) : []);
const VARS = ["x", "y", "z"];
/** Escribe una fila (a, b, c | d) como ecuación. */
const eq = (r: number[]) => {
  const terms = r
    .slice(0, -1)
    .map((a, i) => ({ a, v: VARS[i]! }))
    .filter((t) => t.a !== 0);
  if (!terms.length) return `0 = ${es(r[r.length - 1]!)}`;
  const txt = terms
    .map((t, k) => {
      const abs = Math.abs(t.a);
      const coef = abs === 1 ? "" : es(abs);
      const sign = t.a < 0 ? (k ? " − " : "−") : k ? " + " : "";
      return `${sign}${coef}${t.v}`;
    })
    .join("");
  return `${txt} = ${es(r[r.length - 1]!)}`;
};
const Eqs = ({ m, y, color = C.ink }: { m: Rows; y: number; color?: string }) => (
  <g pointerEvents="none">
    {m.map((r, i) => (
      <T key={i} x={240} y={y + i * 30} size={17} bold color={color}>
        {`E${i + 1}:  ${eq(r)}`}
      </T>
    ))}
  </g>
);

/* ── n2b-25 · Tipos de sistemas ── */
type S25 = { p: number; q: number; checked: boolean };
export function Sx25Clasificacion() {
  return (
    <FnLesson<S25>
      id="n2b-25"
      level={LEVEL}
      title="Sistemas lineales: tipos y significado geométrico"
      initial={{ p: 1, q: 1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S25>;
        return { p: clamp(r.p, 1, -3, 9), q: clamp(r.q, 1, -6, 6), checked: r.checked === true };
      }}
      check={(s) => checkIncompatible(s.p, s.q)}
      theory={[
        {
          eyebrow: "Explicar · sistema",
          title: "Ecuaciones como rectas y planos",
          say: "Una ecuación lineal con dos incógnitas es una recta; con tres, un plano. Resolver el sistema es buscar los puntos comunes.",
          doubt: ["¿Qué es una solución?", "Valores de las incógnitas que cumplen todas las ecuaciones a la vez."],
          text: [<p key="0">x + y = 3 y x − y = 1.</p>, <p key="1">Dos rectas que se cortan.</p>, <p key="2">Solución: (2, 1).</p>],
          draw: (beat) => (
            <Graph label="Dos rectas que se cortan" x0={-4} x1={6} y0={-3} y1={5} fns={[{ f: (x) => 3 - x }, ...(beat >= 1 ? [{ f: (x: number) => x - 1, color: C.secant }] : [])]}>
              {(plot) => beat >= 2 && <circle cx={plot.x(2)} cy={plot.y(1)} r={7} fill={C.point} pointerEvents="none" />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · tipos",
          title: "Determinado, indeterminado o incompatible",
          say: "Compatible determinado: una solución. Compatible indeterminado: infinitas. Incompatible: ninguna. Un sistema lineal nunca tiene exactamente dos.",
          doubt: ["¿Por qué nunca dos?", "Si dos puntos cumplen las ecuaciones, también toda la recta que los une."],
          text: [<p key="0">Se cortan: S.C.D.</p>, <p key="1">Coinciden: S.C.I.</p>, <p key="2">Paralelas: S.I.</p>],
          draw: (beat) => (
            <Graph label="Tres posiciones de dos rectas" x0={-4} x1={6} y0={-3} y1={5} fns={[{ f: (x) => 3 - x }, { f: [(x: number) => x - 1, (x: number) => 3 - x, (x: number) => 1 - x][Math.min(beat, 2)]!, color: C.secant, dashed: beat === 1 }]} />
          ),
        },
        {
          eyebrow: "Explicar · planos",
          title: "Con tres incógnitas",
          say: "Con tres incógnitas cada ecuación es un plano. Tres planos pueden cortarse en un punto, en una recta, o no tener ningún punto común.",
          doubt: ["¿Y si dos planos son paralelos?", "Entonces ya no hay ningún punto común a los tres: incompatible."],
          text: [<p key="0">Un punto: S.C.D.</p>, <p key="1">Una recta común: S.C.I.</p>, <p key="2">Sin punto común: S.I.</p>],
          draw: (beat) => (
            <Svg label="Planos que se cortan">
              {[0, 1, 2].map((i) => (
                <polygon key={i} points={[[120, 120], [300, 80], [360, 200], [180, 240]].map(([x, y]) => `${x + (beat >= 1 ? i * 20 : 0)},${y + i * (beat >= 2 ? 30 : 0) - i * 10}`).join(" ")} fill={`${[C.curve, C.secant, C.tangent][i]}22`} stroke={[C.curve, C.secant, C.tangent][i]} strokeWidth={1.6} pointerEvents="none" />
              ))}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "un sistema incompatible",
        say: "La recta azul es x + y = 3. Mueve los dos puntos de la recta naranja hasta que el sistema sea incompatible.",
        hint: "Incompatible: rectas paralelas que no coinciden.",
        lead: (
          <>
            Azul: <strong>x + y = 3</strong>. Mueve la recta <strong>naranja</strong> hasta que el sistema <strong>no tenga solución</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: sistema incompatible" x0={-5} x1={5} y0={-6} y1={9} fns={[{ f: (x) => 3 - x }, { f: (x) => s.p + ((s.q - s.p) / 8) * (x + 4), color: ink }]}>
            {(plot) => (
              <>
                <VHandle plot={plot} x={-4} y={s.p} label="Recta naranja en x = −4" color={ink} lo={-3} hi={9} onChange={(p) => set((q) => ({ ...q, p }))} />
                <VHandle plot={plot} x={4} y={s.q} label="Recta naranja en x = 4" color={ink} lo={-6} hi={6} onChange={(v) => set((q) => ({ ...q, q: v }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-26 · Expresión matricial ── */
type S26 = { pick: number; place: Record<string, number>; checked: boolean };
export function Sx26Matricial() {
  return (
    <FnLesson<S26>
      id="n2b-26"
      level={LEVEL}
      title="Expresión matricial, equivalentes y homogéneos"
      initial={{ pick: -1, place: {}, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S26>;
        const place: Record<string, number> = {};
        if (r.place && typeof r.place === "object") for (const [k, v] of Object.entries(r.place)) if (/^[12][1-4]$/.test(k) && Number.isInteger(v) && v >= 0 && v < 8) place[k] = v;
        return { pick: clamp(r.pick, -1, -1, 7), place, checked: r.checked === true };
      }}
      check={(s) => checkAmpliada(s.place)}
      theory={[
        {
          eyebrow: "Explicar · AX = B",
          title: "Un sistema es un producto de matrices",
          say: "Todo sistema lineal se escribe A · X = B: matriz de coeficientes, columna de incógnitas y columna de términos independientes.",
          doubt: ["¿Qué dimensión tiene A?", "m × n: una fila por ecuación y una columna por incógnita."],
          text: [<Formula key="0" tex="\begin{pmatrix} 2 & 3 & -1 \\ 1 & -1 & 4 \end{pmatrix}\begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} 1 \\ 7 \end{pmatrix}" />, <p key="1">A: 2 × 3.</p>, <p key="2">X: 3 × 1. B: 2 × 1.</p>],
          draw: (beat) => (
            <Svg label="Forma matricial">
              <Mat x={40} y={110} rows={2} cols={3} cw={44} cell={(i, j) => es(AMP26[i - 1]![j - 1]!)} lit={() => beat >= 1} />
              <Mat x={190} y={90} rows={3} cols={1} cw={44} ch={34} cell={(i) => VARS[i - 1]!} />
              <T x={260} y={152} size={20} bold>=</T>
              <Mat x={280} y={110} rows={2} cols={1} cw={44} cell={(i) => es(AMP26[i - 1]![3]!)} lit={() => beat >= 2} color={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · ampliada",
          title: "La matriz ampliada",
          say: "A* = (A | B) añade la columna de términos independientes. Contiene toda la información del sistema.",
          doubt: ["¿Para qué sirve?", "Para aplicar Gauss y para comparar rangos (Rouché)."],
          text: [<Formula key="0" tex="A^* = \left(\begin{array}{ccc|c} 2 & 3 & -1 & 1 \\ 1 & -1 & 4 & 7 \end{array}\right)" />, <p key="1">Una fila por ecuación.</p>, <Note key="2" tone="blue">La barra separa los términos independientes.</Note>],
          draw: () => (
            <Svg label="Matriz ampliada">
              <Aug x={140} y={110} m={AMP26} bar={3} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · equivalentes",
          title: "Equivalentes y homogéneos",
          say: "Dos sistemas son equivalentes si tienen las mismas soluciones. Un sistema es homogéneo si todos los términos independientes son 0: siempre tiene la solución (0, 0, 0).",
          doubt: ["¿Cómo se obtiene uno equivalente?", "Con las operaciones de Gauss: intercambiar, multiplicar por un número no nulo, sumar un múltiplo de otra ecuación."],
          text: [<p key="0">Equivalentes: mismas soluciones.</p>, <p key="1">Homogéneo: B = 0.</p>, <p key="2">Siempre compatible: la solución trivial.</p>],
          draw: () => (
            <Svg label="Sistema homogéneo">
              <Aug x={140} y={110} m={[[2, 3, -1, 0], [1, -1, 4, 0]]} bar={3} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "construir la matriz ampliada",
        say: "Toca cada número de las ecuaciones y después la casilla de A* donde va.",
        hint: "Fila = ecuación. Columnas: x, y, z y, tras la barra, el término independiente.",
        lead: (
          <>
            Toca un número de las ecuaciones y luego su casilla en la <strong>matriz ampliada A*</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: matriz ampliada" group>
            {[0, 1].map((e) => (
              <g key={e}>
                {CHIPS26.slice(4 * e, 4 * e + 4).map((v, t) => {
                  const k = 4 * e + t;
                  const on = s.pick === k;
                  const x = 70 + t * 90;
                  const y = 40 + e * 48;
                  return (
                    <Tap key={k} label={`Número ${es(v)} de la ecuación ${e + 1}, posición ${t + 1}`} pressed={on} onTap={() => set((q) => ({ ...q, pick: k }))}>
                      <rect x={x - 26} y={y - 20} width={52} height={30} rx={8} fill={on ? `${C.secant}33` : "#fff"} stroke={C.secant} strokeWidth={1.6} />
                      <T x={x} y={y + 1} size={15} bold color={C.secant}>{t < 3 ? `${v === 1 ? "" : v === -1 ? "−" : es(v)}${VARS[t]}` : es(v)}</T>
                    </Tap>
                  );
                })}
                <T x={318} y={41 + e * 48} size={15} bold>=</T>
              </g>
            ))}
            <Mat
              x={130}
              y={150}
              rows={2}
              cols={4}
              cw={56}
              ch={50}
              cell={(i, j) => {
                const k = s.place[`${i}${j}`];
                return k === undefined ? "?" : es(CHIPS26[k]!);
              }}
              lit={(i, j) => s.place[`${i}${j}`] !== undefined}
              color={ink}
              onTap={(i, j) => set((q) => (q.pick < 0 ? q : { ...q, pick: -1, place: { ...q.place, [`${i}${j}`]: q.pick } }))}
              name={(i, j) => `Casilla de A* en fila ${i}, columna ${j}`}
            />
            <line x1={130 + 3 * 56} x2={130 + 3 * 56} y1={150} y2={250} stroke={C.muted} strokeWidth={1.6} pointerEvents="none" />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-27 · Gauss: eliminaciones sucesivas ── */
type SIds = { ids: string[]; checked: boolean };
export function Sx27Gauss() {
  return (
    <FnLesson<SIds>
      id="n2b-27"
      level={LEVEL}
      title="Método de Gauss: eliminaciones sucesivas"
      initial={{ ids: [], checked: false }}
      validate={(raw) => ({ ids: pickIds((raw as Partial<SIds>)?.ids, (x) => OPS27.some((o) => o.id === x)), checked: (raw as Partial<SIds>)?.checked === true })}
      check={(s) => checkGaussEc(s.ids)}
      theory={[
        {
          eyebrow: "Explicar · escalonar",
          title: "Escalonar el sistema",
          say: "Con la 1.ª ecuación se elimina x de las demás; con la 2.ª, y de la 3.ª. Queda un sistema escalonado que se resuelve de abajo arriba.",
          doubt: ["¿Qué operaciones valen?", "Las que dan sistemas equivalentes: intercambiar, multiplicar por un número no nulo y sumar un múltiplo de otra."],
          text: [<p key="0">E₂ → E₂ − 2E₁, E₃ → E₃ − E₁.</p>, <p key="1">Se elimina y de la 3.ª.</p>, <p key="2">z = 3, y = 2, x = 1.</p>],
          draw: (beat) => (
            <Svg label="Sistema de tres ecuaciones">
              <Eqs m={beat >= 1 ? runOps(START27, OPS27, ["a21-2", "a31-1"]) : START27} y={110} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · sobra una",
          title: "Cuando una ecuación desaparece",
          say: "Si una ecuación es combinación de las otras, al eliminar queda 0 = 0: sobra y el sistema es compatible indeterminado.",
          doubt: ["¿Y si queda 0 = 5?", "Entonces es incompatible: ninguna solución."],
          text: [<p key="0">x + y + z = 3, 2x − y + z = 2, 3x + 2z = 5.</p>, <p key="1">Queda 0 = 0.</p>, <p key="2">S.C.I.: una incógnita libre.</p>],
          draw: () => (
            <Svg label="Una ecuación que desaparece">
              <Eqs m={runOps(START28, OPS28, ["a21-2", "a31-3", "a32-1"])} y={110} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · imposible",
          title: "Cuando sale una contradicción",
          say: "Si al eliminar aparece 0 = k con k ≠ 0, ninguna terna cumple el sistema: es incompatible.",
          doubt: ["¿Se ve en la gráfica?", "Los tres planos no tienen ningún punto común."],
          text: [<p key="0">0 = 4: imposible.</p>, <p key="1">Sistema incompatible.</p>, <Note key="2" tone="red">No hay que seguir.</Note>],
          draw: () => (
            <Svg label="Contradicción">
              <Eqs m={[[1, 1, 1, 3], [0, -3, -1, -4], [0, 0, 0, 4]]} y={110} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "escalonar con ecuaciones",
        say: "Aplica operaciones entre ecuaciones hasta dejar el sistema escalonado.",
        hint: "Elimina x con E₁; después, la y de la tercera.",
        lead: (
          <>
            Toca operaciones entre ecuaciones hasta que el sistema quede <strong>escalonado</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const ops = OPS27.map((o) => ({ ...o, label: o.label.replace(/F/g, "E") }));
          return (
            <Svg label="Reto: método de Gauss" group>
              <Eqs m={runOps(START27, OPS27, s.ids)} y={36} color={ink} />
              <T x={240} y={130} size={12} color={C.muted}>{s.ids.length ? s.ids.map((id) => ops.find((o) => o.id === id)!.label).join("  ·  ") : "Sin operaciones todavía"}</T>
              <OpsPanel ops={ops} ids={s.ids} y={146} color={ink} set={(ids) => set((q) => ({ ...q, ids }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-28 · Gauss con la ampliada ── */
export function Sx28GaussAmpliada() {
  return (
    <FnLesson<SIds>
      id="n2b-28"
      level={LEVEL}
      title="Gauss con la matriz ampliada"
      initial={{ ids: [], checked: false }}
      validate={(raw) => ({ ids: pickIds((raw as Partial<SIds>)?.ids, (x) => OPS28.some((o) => o.id === x)), checked: (raw as Partial<SIds>)?.checked === true })}
      check={(s) => checkGaussAmp(s.ids)}
      theory={[
        {
          eyebrow: "Explicar · solo números",
          title: "El mismo método, solo con números",
          say: "En vez de escribir las ecuaciones, se trabaja con la matriz ampliada y operaciones por filas.",
          doubt: ["¿Cambia algo?", "Nada: cada fila es una ecuación; solo se ahorra escribir las letras."],
          text: [<Formula key="0" tex="\left(\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 2 & -1 & 1 & 2 \\ 1 & 2 & -3 & 0 \end{array}\right)" />, <p key="1">F₂ − 2F₁: (0 −3 −1 | −4).</p>, <Note key="2" tone="blue">Objetivo: escalonada.</Note>],
          draw: () => (
            <Svg label="Matriz ampliada">
              <Aug x={130} y={100} m={[[1, 1, 1, 3], [2, -1, 1, 2], [1, 2, -3, 0]]} bar={3} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · leer",
          title: "Cómo se lee la escalonada",
          say: "Última fila (0 0 c | d) con c ≠ 0: S.C.D. Fila (0 0 0 | 0): sobra, S.C.I. Fila (0 0 0 | d) con d ≠ 0: incompatible.",
          doubt: ["¿Cuántos parámetros?", "Número de incógnitas menos número de filas no nulas."],
          text: [<p key="0">(0 0 c | d), c ≠ 0: S.C.D.</p>, <p key="1">(0 0 0 | 0): S.C.I.</p>, <p key="2">(0 0 0 | d), d ≠ 0: S.I.</p>],
          draw: (beat) => (
            <Svg label="Última fila de la escalonada">
              <Aug x={130} y={100} m={[[1, 1, 1, 3], [0, -3, -1, -4], [0, 0, [5, 0, 0][Math.min(beat, 2)]!, [10, 0, 4][Math.min(beat, 2)]!]]} bar={3} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · rangos",
          title: "Filas no nulas y rango",
          say: "El número de filas no nulas de A escalonada es rg(A); el de la ampliada, rg(A*). Esa es la idea del teorema de Rouché.",
          doubt: ["¿Y si difieren?", "rg(A) < rg(A*): hay una fila 0 = d. Incompatible."],
          text: [<p key="0">Filas no nulas de A: rg(A).</p>, <p key="1">Filas no nulas de A*: rg(A*).</p>, <Note key="2" tone="green">Lo formaliza Rouché-Frobenius.</Note>],
          draw: () => (
            <Svg label="Rango de A y de la ampliada">
              <Aug x={130} y={100} m={[[1, 1, 1, 3], [0, -3, -1, -4], [0, 0, 0, 4]]} bar={3} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "escalonar y clasificar",
        say: "Escalona la matriz ampliada de x + y + z = 3, 2x − y + z = 2, 3x + 2z = 5.",
        hint: "Ceros en la primera columna con F₁; mira después qué queda en F₃.",
        lead: (
          <>
            Escalona la <strong>matriz ampliada</strong> con operaciones por filas. La última fila dirá el tipo de sistema.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: Gauss con la ampliada" group>
            <Aug x={130} y={14} m={runOps(START28, OPS28, s.ids)} ch={34} bar={3} color={ink} />
            <T x={240} y={136} size={12} color={C.muted}>{s.ids.length ? s.ids.map((id) => OPS28.find((o) => o.id === id)!.label).join("  ·  ") : "Sin operaciones todavía"}</T>
            <OpsPanel ops={OPS28} ids={s.ids} y={150} color={ink} set={(ids) => set((q) => ({ ...q, ids }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-29 · Resolver con la inversa ── */
type S29 = { x: number; y: number; checked: boolean };
const P29: Pl = { P: 32, ox: 200, oy: 210 };
export function Sx29Inversa() {
  return (
    <FnLesson<S29>
      id="n2b-29"
      level={LEVEL}
      title="Resolver con la matriz inversa"
      initial={{ x: 3, y: 0, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S29>;
        return { x: clamp(r.x, 3, -4, 6), y: clamp(r.y, 0, -3, 5), checked: r.checked === true };
      }}
      check={(s) => checkPuntoSolucion(s.x, s.y)}
      theory={[
        {
          eyebrow: "Explicar · X = A⁻¹B",
          title: "Si A es regular",
          say: "Si A es cuadrada y |A| ≠ 0, el sistema A·X = B tiene una única solución: X = A⁻¹·B.",
          doubt: ["¿Y si |A| = 0?", "No hay inversa: el sistema puede ser indeterminado o incompatible."],
          text: [<Formula key="0" tex="X = A^{-1}B" />, <p key="1">2x + y = 4, x + y = 3.</p>, <Formula key="2" tex="A^{-1} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}" />],
          draw: (beat) => (
            <Graph label="Dos rectas del sistema" x0={-3} x1={5} y0={-2} y1={6} fns={[{ f: (x) => 4 - 2 * x }, { f: (x) => 3 - x, color: C.secant }]}>
              {(plot) => beat >= 2 && <circle cx={plot.x(1)} cy={plot.y(2)} r={7} fill={C.point} pointerEvents="none" />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · multiplicar",
          title: "Multiplicar A⁻¹ por B",
          say: "Fila de A⁻¹ por columna B: x = 1 · 4 − 1 · 3 = 1, y = −1 · 4 + 2 · 3 = 2.",
          doubt: ["¿Por qué por la izquierda?", "Porque A está a la izquierda de X en A·X = B."],
          text: [<Formula key="0" tex="\begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}\begin{pmatrix} 4 \\ 3 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}" />, <p key="1">x = 1, y = 2.</p>, <Note key="2" tone="green">Comprobación: 2 + 2 = 4 y 1 + 2 = 3.</Note>],
          draw: () => (
            <Svg label="Producto de la inversa por B">
              <Mat x={60} y={110} rows={2} cols={2} cell={(i, j) => es([[1, -1], [-1, 2]][i - 1]![j - 1]!)} />
              <Mat x={190} y={110} rows={2} cols={1} cell={(i) => ["4", "3"][i - 1]!} />
              <T x={260} y={154} size={20} bold>=</T>
              <Mat x={290} y={110} rows={2} cols={1} cell={(i) => ["1", "2"][i - 1]!} lit={() => true} color={C.tangent} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · orden 3",
          title: "Con tres incógnitas",
          say: "Igual: se comprueba |A| ≠ 0, se calcula A⁻¹ (adjuntos o Gauss-Jordan) y se multiplica por B.",
          doubt: ["¿Merece la pena?", "Si hay que resolver varios sistemas con la misma A, sí: la inversa se calcula una vez."],
          text: [<p key="0">1. |A| ≠ 0.</p>, <p key="1">2. A⁻¹.</p>, <p key="2">3. X = A⁻¹B.</p>],
          draw: () => (
            <Svg label="Tres pasos">
              <T x={240} y={150} size={22} bold>X = A⁻¹ · B</T>
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el punto que cumple A·X = B",
        say: "A = (2 1; 1 1) y B = (4, 3). Arrastra el punto X hasta que A·X = B.",
        hint: "X = A⁻¹B, con A⁻¹ = (1 −1; −1 2).",
        lead: (
          <>
            A = (2 1; 1 1), B = (4, 3). Arrastra el punto <strong>X = (x, y)</strong> hasta que <strong>A·X = B</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Plane p={P29} label="Reto: resolver con la inversa" group>
            <g pointerEvents="none">
              <line x1={sx(P29, -4)} y1={sy(P29, 12)} x2={sx(P29, 4)} y2={sy(P29, -4)} stroke={C.curve} strokeWidth={2} opacity={0.5} />
              <line x1={sx(P29, -3)} y1={sy(P29, 6)} x2={sx(P29, 6)} y2={sy(P29, -3)} stroke={C.secant} strokeWidth={2} opacity={0.5} />
              <T x={400} y={30} bold color={ink}>{`A·X = (${es(2 * s.x + s.y)}, ${es(s.x + s.y)})`}</T>
            </g>
            <DraggablePoint x={sx(P29, s.x)} y={sy(P29, s.y)} label="Punto X" color={ink} step={P29.P} onMove={(mx, my) => set((q) => ({ ...q, x: clamp(Math.round((mx - P29.ox) / P29.P), q.x, -4, 6), y: clamp(Math.round((P29.oy - my) / P29.P), q.y, -3, 5) }))} />
          </Plane>
        ),
      }}
    />
  );
}

/* ── n2b-30 · Rouché-Frobenius ── */
type S30 = { k: number; m: number; checked: boolean };
export function Sx30Rouche() {
  return (
    <FnLesson<S30>
      id="n2b-30"
      level={LEVEL}
      title="Teorema de Rouché-Frobenius"
      initial={{ k: 0, m: 0, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S30>;
        return { k: clamp(r.k, 0, -3, 4), m: clamp(r.m, 0, -2, 6), checked: r.checked === true };
      }}
      check={(s) => checkRouche(s.k, s.m)}
      theory={[
        {
          eyebrow: "Explicar · teorema",
          title: "Los rangos deciden",
          say: "Compatible si rg(A) = rg(A*). Determinado si además ese rango es el número de incógnitas; indeterminado si es menor. Incompatible si rg(A) ≠ rg(A*).",
          doubt: ["¿Cuántos parámetros en el S.C.I.?", "n − rg(A)."],
          text: [<p key="0">rg(A) = rg(A*) = n: S.C.D.</p>, <p key="1">rg(A) = rg(A*) &lt; n: S.C.I.</p>, <p key="2">rg(A) ≠ rg(A*): S.I.</p>],
          draw: (beat) => (
            <Graph label="Posiciones de dos rectas" x0={-4} x1={5} y0={-3} y1={5} fns={[{ f: (x) => 2 - x }, { f: [(x: number) => x, (x: number) => 2 - x, (x: number) => 4 - x][Math.min(beat, 2)]!, color: C.secant, dashed: beat === 1 }]} />
          ),
        },
        {
          eyebrow: "Explicar · por qué",
          title: "Por qué funciona",
          say: "Si añadir la columna B sube el rango, B no es combinación de las columnas de A: ninguna combinación de x, y, z la produce.",
          doubt: ["¿Y si no sube?", "B sí es combinación: hay solución. Si además las columnas de A son independientes, es única."],
          text: [<p key="0">rg(A*) &gt; rg(A): B no se alcanza.</p>, <p key="1">rg(A*) = rg(A): B se alcanza.</p>, <Note key="2" tone="blue">Las columnas de A son las «direcciones» disponibles.</Note>],
          draw: () => (
            <Svg label="Rango de A y de la ampliada">
              <Aug x={150} y={110} m={[[1, 1, 2], [2, 2, 5]]} bar={2} />
              <T x={240} y={230} bold color={RED}>rg(A) = 1, rg(A*) = 2</T>
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · aplicar",
          title: "Aplicar el teorema",
          say: "Se calcula rg(A) y rg(A*) y se comparan entre sí y con el número de incógnitas.",
          doubt: ["¿Cómo calculo los rangos?", "Por Gauss o por menores, como en Determinantes."],
          text: [<p key="0">rg 3, 3, n = 3: S.C.D.</p>, <p key="1">rg 2, 2, n = 3: S.C.I.</p>, <p key="2">rg 2, 3: S.I.</p>],
          draw: () => (
            <Svg label="Tabla de casos">
              {["S.C.D.", "S.C.I.", "S.I."].map((t, i) => (
                <g key={t} pointerEvents="none">
                  <rect x={60 + i * 130} y={120} width={110} height={60} rx={12} fill={`${[C.tangent, C.secant, RED][i]}22`} stroke={[C.tangent, C.secant, RED][i]} strokeWidth={2} />
                  <T x={115 + i * 130} y={156} bold color={[C.tangent, C.secant, RED][i]}>{t}</T>
                </g>
              ))}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "un sistema compatible indeterminado",
        say: "Sistema x + y = 2, 2x + ky = m. Mueve k y m hasta que sea compatible indeterminado.",
        hint: "rg(A) = 1 exige que la 2.ª fila de A sea proporcional a la 1.ª; y la ampliada también.",
        lead: (
          <>
            <strong>x + y = 2</strong> y <strong>2x + ky = m</strong>. Mueve <strong>k</strong> y <strong>m</strong> hasta que el sistema sea <strong>compatible indeterminado</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: Rouché-Frobenius" group>
            <Aug x={150} y={20} m={[[1, 1, 2], [2, s.k, s.m]]} bar={2} color={ink} />
            <g pointerEvents="none">
              <T x={240} y={128} size={14} bold color={ink}>{`|A| = ${es(s.k - 2)}`}</T>
            </g>
            <Slider x0={140} w={260} y={180} min={-3} max={4} value={s.k} label="Coeficiente k" color={ink} text={`k = ${es(s.k)}`} onChange={(k) => set((q) => ({ ...q, k }))} />
            <Slider x0={140} w={260} y={240} min={-2} max={6} value={s.m} label="Término m" color={ink} text={`m = ${es(s.m)}`} onChange={(m) => set((q) => ({ ...q, m }))} />
          </Svg>
        ),
      }}
    />
  );
}
