"use client";

import type { ReactNode } from "react";
import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { FnLesson } from "../bach1/FuncionesLessons";
import { BLUE, RED, Svg, T, clamp } from "../bach1/ProbabilidadLessons";
import { LEVEL, Mat, Slider } from "./MatricesLessons";
import { Plane, sx, sy, type Pl } from "./DeterminantesLessons";
import { A37, M37, checkAngulo, checkAnguloEscalar, checkCombinacion, checkDependientes, checkPerpendicular, checkPuntoMedio, det3v, dot, es, norm, type V3 } from "./vec2b";

/* ── Espacio en perspectiva caballera: y a la derecha, z arriba, x hacia el lector ── */
type S3 = { s: number; ox: number; oy: number };
export const S0: S3 = { s: 28, ox: 170, oy: 205 };
const rd = (v: number) => Math.round(v * 100) / 100;
/** Proyección redondeada a centésimas: servidor y cliente dibujan los mismos números (sin avisos de hidratación). */
export const pr = (k: S3, [x, y, z]: V3): [number, number] => [rd(k.ox + y * k.s - x * k.s * 0.55), rd(k.oy - z * k.s + x * k.s * 0.4)];
export function Axes3({ k = S0, len = 6 }: { k?: S3; len?: number }) {
  const ends: [V3, string][] = [
    [[len, 0, 0], "x"],
    [[0, len, 0], "y"],
    [[0, 0, len - 1], "z"],
  ];
  const [ox, oy] = pr(k, [0, 0, 0]);
  return (
    <g pointerEvents="none">
      {ends.map(([e, l]) => {
        const [x, y] = pr(k, e);
        return (
          <g key={l}>
            <line x1={ox} y1={oy} x2={x} y2={y} stroke={C.muted} strokeWidth={1.6} />
            <T x={x + (l === "x" ? -8 : 10)} y={y + (l === "z" ? -6 : 14)} size={13} bold color={C.muted}>
              {l}
            </T>
          </g>
        );
      })}
    </g>
  );
}
export function Arrow3({ k = S0, from = [0, 0, 0], to, color, label, width = 3 }: { k?: S3; from?: V3; to: V3; color: string; label?: string; width?: number }) {
  const [x1, y1] = pr(k, from);
  const [x2, y2] = pr(k, to);
  if (x1 === x2 && y1 === y2) return null;
  const a = Math.atan2(y2 - y1, x2 - x1);
  return (
    <g pointerEvents="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={width} />
      <path d={`M${x2},${y2} l${rd(-11 * Math.cos(a - 0.4))},${rd(-11 * Math.sin(a - 0.4))} M${x2},${y2} l${rd(-11 * Math.cos(a + 0.4))},${rd(-11 * Math.sin(a + 0.4))}`} stroke={color} strokeWidth={width} />
      {label && (
        <T x={x2 + 12} y={y2 - 6} size={13} bold color={color}>
          {label}
        </T>
      )}
    </g>
  );
}
export function Dot3({ k = S0, p, color, label }: { k?: S3; p: V3; color: string; label?: string }) {
  const [x, y] = pr(k, p);
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={5} fill={color} />
      {label && (
        <T x={x + 10} y={y - 8} size={13} bold color={color}>
          {label}
        </T>
      )}
    </g>
  );
}
/** Caja de componentes de un punto: líneas discontinuas hasta los planos. */
export function Box3({ k = S0, p, color = C.muted }: { k?: S3; p: V3; color?: string }) {
  const [x, y, z] = p;
  const seg = (a: V3, b: V3, i: number) => {
    const [x1, y1] = pr(k, a);
    const [x2, y2] = pr(k, b);
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeDasharray="4 3" strokeWidth={1.2} />;
  };
  return <g pointerEvents="none">{[seg([x, 0, 0], [x, y, 0], 0), seg([0, y, 0], [x, y, 0], 1), seg([x, y, 0], [x, y, z], 2)]}</g>;
}
const Space = ({ label, children, group = false }: { label: string; children: ReactNode; group?: boolean }) => (
  <Svg label={label} group={group}>
    <Axes3 />
    {children}
  </Svg>
);
const v3 = (v: V3) => `(${v.map((c) => es(c)).join(", ")})`;

/* ── n2b-37 · Puntos y vectores en el espacio ── */
type S37 = { b: number[]; checked: boolean };
export function V37Puntos() {
  return (
    <FnLesson<S37>
      id="n2b-37"
      level={LEVEL}
      title="Puntos y vectores en el espacio"
      initial={{ b: [2, 2, 2], checked: false }}
      validate={(raw) => ({ b: Array.from({ length: 3 }, (_, i) => clamp((raw as Partial<S37>)?.b?.[i], 2, 0, 6)), checked: (raw as Partial<S37>)?.checked === true })}
      check={(s) => checkPuntoMedio(s.b as V3)}
      theory={[
        {
          eyebrow: "Explicar · coordenadas",
          title: "Coordenadas y componentes",
          say: "Un punto del espacio tiene tres coordenadas. El vector AB tiene por componentes «extremo menos origen».",
          doubt: ["¿Y un vector libre?", "Todos los vectores con las mismas componentes son el mismo vector libre, estén donde estén."],
          text: [<p key="0">P(3, 2, 4).</p>, <Formula key="1" tex="\overrightarrow{AB} = B - A" />, <p key="2">A(1, 0, 1), B(3, 2, 4): AB = (2, 2, 3).</p>],
          draw: (beat) => (
            <Space label="Punto del espacio y su caja de coordenadas">
              <Box3 p={[3, 2, 4]} />
              <Dot3 p={[3, 2, 4]} color={C.point} label="P(3, 2, 4)" />
              {beat >= 2 && <Arrow3 from={[1, 0, 1]} to={[3, 2, 4]} color={C.secant} label="AB" />}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · módulo",
          title: "El módulo",
          say: "El módulo es la longitud del vector. Sale de aplicar Pitágoras dos veces.",
          doubt: ["¿Por qué dos veces?", "Primero en el suelo (x, y) y luego con la altura z."],
          text: [<Formula key="0" tex="|\vec v| = \sqrt{v_1^2 + v_2^2 + v_3^2}" />, <p key="1">(2, 3, 6): √(4 + 9 + 36) = 7.</p>, <Note key="2" tone="blue">Pitágoras en el espacio.</Note>],
          draw: () => (
            <Space label="Vector y su módulo">
              <Box3 p={[2, 3, 6]} />
              <Arrow3 to={[2, 3, 6]} color={BLUE} label="|v| = 7" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · punto medio",
          title: "El punto medio",
          say: "El punto medio de A y B es la media de sus coordenadas.",
          doubt: ["¿Y si conozco A y el punto medio?", "B = 2M − A: el punto medio está a mitad de camino."],
          text: [<Formula key="0" tex="M = \left(\tfrac{a_1 + b_1}{2}, \tfrac{a_2 + b_2}{2}, \tfrac{a_3 + b_3}{2}\right)" />, <p key="1">A(1, 0, 1), B(3, 2, 5) → M(2, 1, 3).</p>, <Formula key="2" tex="B = 2M - A" />],
          draw: (beat) => (
            <Space label="Punto medio de un segmento">
              <Dot3 p={A37} color={BLUE} label="A" />
              <Dot3 p={[3, 2, 5]} color={BLUE} label="B" />
              <Arrow3 from={A37} to={[3, 2, 5]} color={C.muted} width={2} />
              {beat >= 1 && <Dot3 p={M37} color={C.point} label="M" />}
            </Space>
          ),
        },
      ]}
      reto={{
        title: "el otro extremo",
        say: "A(1, 0, 1) es un extremo y M(2, 1, 3) el punto medio. Mueve las coordenadas de B hasta colocarlo.",
        hint: "B = 2M − A.",
        lead: (
          <>
            A(1, 0, 1) y punto medio <strong>M(2, 1, 3)</strong>. Ajusta las coordenadas de <strong>B</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const b = s.b as V3;
          const m: V3 = [(b[0] + 1) / 2, b[1] / 2, (b[2] + 1) / 2];
          return (
            <Space label="Reto: punto medio en el espacio" group>
              <Box3 p={b} color={ink} />
              <Dot3 p={A37} color={BLUE} label="A" />
              <Dot3 p={M37} color={C.point} label="M" />
              <Arrow3 from={A37} to={b} color={ink} width={2} />
              <Dot3 p={b} color={ink} label={`B${v3(b)}`} />
              <Dot3 p={m} color={C.secant} />
              {(["x", "y", "z"] as const).map((c, i) => (
                <Slider key={c} x0={330} w={120} y={60 + i * 50} min={0} max={6} value={s.b[i]!} label={`Coordenada ${c} de B`} color={ink} text={`${c} = ${s.b[i]}`} onChange={(v) => set((q) => ({ ...q, b: q.b.map((w, t) => (t === i ? v : w)) }))} />
              ))}
            </Space>
          );
        },
      }}
    />
  );
}

/* ── n2b-38 · Operaciones y combinaciones lineales ── */
type S38 = { a: number; b: number; checked: boolean };
const U38: V3 = [1, 2, -1];
const W38: V3 = [3, 0, 2];
export function V38Combinaciones() {
  return (
    <FnLesson<S38>
      id="n2b-38"
      level={LEVEL}
      title="Operaciones con vectores y combinaciones lineales"
      initial={{ a: 1, b: 1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S38>;
        return { a: clamp(r.a, 1, -3, 3), b: clamp(r.b, 1, -3, 3), checked: r.checked === true };
      }}
      check={(s) => checkCombinacion(s.a, s.b)}
      theory={[
        {
          eyebrow: "Explicar · operaciones",
          title: "Suma y producto por un número",
          say: "Se opera componente a componente. Geométricamente, la suma es la diagonal del paralelogramo y k·u alarga, acorta o invierte el vector.",
          doubt: ["¿Y la resta?", "u − v = u + (−v): de la punta de v a la punta de u."],
          text: [<Formula key="0" tex="\vec u + \vec v = (u_1 + v_1, u_2 + v_2, u_3 + v_3)" />, <Formula key="1" tex="k\vec u = (ku_1, ku_2, ku_3)" />, <Note key="2" tone="blue">Regla del paralelogramo.</Note>],
          draw: (beat) => (
            <Space label="Suma de dos vectores">
              <Arrow3 to={[0, 3, 1]} color={BLUE} label="u" />
              <Arrow3 to={[2, 1, 2]} color={C.secant} label="v" />
              {beat >= 1 && <Arrow3 from={[0, 3, 1]} to={[2, 4, 3]} color={C.muted} width={1.5} />}
              {beat >= 2 && <Arrow3 to={[2, 4, 3]} color={C.point} label="u + v" />}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · paralelos",
          title: "Vectores paralelos",
          say: "Dos vectores son paralelos si uno es múltiplo del otro: sus componentes son proporcionales.",
          doubt: ["¿(2, 4, 6) y (1, 2, 3)?", "Sí: el primero es el doble del segundo."],
          text: [<Formula key="0" tex="\dfrac{u_1}{v_1} = \dfrac{u_2}{v_2} = \dfrac{u_3}{v_3}" />, <p key="1">(1, 2, 3) y (2, 4, 6): paralelos.</p>, <p key="2">(1, 2, 3) y (2, 4, 5): no.</p>],
          draw: () => (
            <Space label="Vectores paralelos">
              <Arrow3 to={[1, 2, 2]} color={BLUE} label="u" />
              <Arrow3 to={[2, 4, 4]} color={C.secant} label="2u" width={2} />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · combinación",
          title: "Combinación lineal",
          say: "w es combinación lineal de u y v si w = a·u + b·v para ciertos números a y b.",
          doubt: ["¿Cómo se hallan a y b?", "Igualando componentes: un sistema de tres ecuaciones con dos incógnitas."],
          text: [<Formula key="0" tex="\vec w = a\vec u + b\vec v" />, <p key="1">2(1, 2, −1) − (3, 0, 2) = (−1, 4, −4).</p>, <Note key="2" tone="green">w queda en el plano de u y v.</Note>],
          draw: () => (
            <Space label="Combinación lineal">
              <Arrow3 to={U38} color={BLUE} label="u" />
              <Arrow3 to={W38} color={C.secant} label="v" />
              <Arrow3 to={[-1, 4, -4]} color={C.point} label="w" />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "escribir w con u y v",
        say: "u = (1, 2, −1), v = (3, 0, 2) y w = (−1, 4, −4). Ajusta a y b hasta que a·u + b·v coincida con w.",
        hint: "La segunda componente de v es 0: mira la segunda componente primero.",
        lead: (
          <>
            Ajusta <strong>a</strong> y <strong>b</strong> hasta que <strong>a·u + b·v = w</strong> (flecha gris).
          </>
        ),
        draw: (s, set, ink) => {
          const c: V3 = [s.a * U38[0] + s.b * W38[0], s.a * U38[1] + s.b * W38[1], s.a * U38[2] + s.b * W38[2]];
          return (
            <Space label="Reto: combinación lineal" group>
              <Arrow3 to={[-1, 4, -4]} color={C.muted} label="w" width={5} />
              <Arrow3 to={U38} color={BLUE} label="u" width={2} />
              <Arrow3 to={W38} color={C.secant} label="v" width={2} />
              <Arrow3 to={c} color={ink} label="a·u + b·v" />
              <T x={390} y={40} size={13} bold color={ink}>{v3(c)}</T>
              <Slider x0={340} w={110} y={110} min={-3} max={3} value={s.a} label="Coeficiente a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
              <Slider x0={340} w={110} y={170} min={-3} max={3} value={s.b} label="Coeficiente b" color={ink} text={`b = ${es(s.b)}`} onChange={(b) => set((q) => ({ ...q, b }))} />
            </Space>
          );
        },
      }}
    />
  );
}

/* ── n2b-39 · Dependencia lineal y bases ── */
type S39 = { m: number; checked: boolean };
export function V39Base() {
  return (
    <FnLesson<S39>
      id="n2b-39"
      level={LEVEL}
      title="Dependencia lineal, bases y coordenadas"
      initial={{ m: 3, checked: false }}
      validate={(raw) => ({ m: clamp((raw as Partial<S39>)?.m, 3, -3, 4), checked: (raw as Partial<S39>)?.checked === true })}
      check={(s) => checkDependientes(s.m)}
      theory={[
        {
          eyebrow: "Explicar · base",
          title: "Tres vectores que forman una base",
          say: "Tres vectores forman una base si son linealmente independientes: ninguno es combinación de los otros. Entonces todo vector se escribe de forma única con ellos.",
          doubt: ["¿Por qué tres?", "El espacio tiene dimensión 3: hacen falta tres direcciones independientes."],
          text: [<p key="0">Independientes: base.</p>, <p key="1">Todo vector: a·u + b·v + c·w.</p>, <Note key="2" tone="blue">Las coordenadas son a, b, c.</Note>],
          draw: () => (
            <Space label="Tres vectores independientes">
              <Arrow3 to={[3, 0, 0]} color={BLUE} label="u" />
              <Arrow3 to={[0, 3, 0]} color={C.secant} label="v" />
              <Arrow3 to={[0, 0, 3]} color={C.tangent} label="w" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · criterio",
          title: "El criterio del determinante",
          say: "Con las componentes en filas, forman base si y solo si el determinante no es 0. Si vale 0, son coplanares.",
          doubt: ["¿Qué significa coplanares?", "Que los tres caben en un mismo plano: uno es combinación de los otros dos."],
          text: [<Formula key="0" tex="\begin{vmatrix} u_1 & u_2 & u_3 \\ v_1 & v_2 & v_3 \\ w_1 & w_2 & w_3 \end{vmatrix} \ne 0 \iff \text{base}" />, <Formula key="1" tex="\begin{vmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{vmatrix} = -2" />, <p key="2">Forman base.</p>],
          draw: () => (
            <Svg label="Determinante de tres vectores">
              <Mat x={150} y={80} rows={3} cols={3} cw={60} ch={50} cell={(i, j) => `${[[1, 0, 1], [0, 1, 1], [1, 1, 0]][i - 1]![j - 1]}`} lit={() => true} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · coplanares",
          title: "Cuando se aplastan en un plano",
          say: "Si el determinante es 0, el paralelepípedo que forman tiene volumen 0: los tres vectores están en un plano.",
          doubt: ["¿Y si dos son paralelos?", "Entonces también son dependientes: el determinante sale 0."],
          text: [<p key="0">Determinante 0.</p>, <p key="1">Volumen 0.</p>, <Note key="2" tone="red">No forman base.</Note>],
          draw: () => (
            <Space label="Tres vectores coplanares">
              <Arrow3 to={[3, 0, 0]} color={BLUE} label="u" />
              <Arrow3 to={[0, 3, 0]} color={C.secant} label="v" />
              <Arrow3 to={[3, 3, 0]} color={RED} label="w" />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "tres vectores dependientes",
        say: "Mueve m hasta que (1, 2, m), (0, 1, 1) y (1, 3, 2) sean linealmente dependientes.",
        hint: "Desarrolla el determinante por la primera fila: sale 1 − m.",
        lead: (
          <>
            u = (1, 2, <strong>m</strong>), v = (0, 1, 1), w = (1, 3, 2). Arrastra <strong>m</strong> hasta que <strong>no formen base</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: dependencia lineal" group>
            <Mat x={130} y={30} rows={3} cols={3} cw={60} ch={46} cell={(i, j) => es([[1, 2, s.m], [0, 1, 1], [1, 3, 2]][i - 1]![j - 1]!)} lit={(i, j) => i === 1 && j === 3} color={ink} />
            <T x={240} y={200} size={15} bold color={ink}>{`Determinante = ${es(det3v([1, 2, s.m], [0, 1, 1], [1, 3, 2]))}`}</T>
            <Slider x0={140} w={260} y={260} min={-3} max={4} value={s.m} label="Parámetro m" color={ink} text={`m = ${es(s.m)}`} onChange={(m) => set((q) => ({ ...q, m }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── Plano 2D con u fija y v a un ángulo ── */
const O2: [number, number] = [150, 210];
const Ang = ({ deg, lu = 3, lv = 4, color, proj = true }: { deg: number; lu?: number; lv?: number; color: string; proj?: boolean }) => {
  const s = 40;
  const r = (deg * Math.PI) / 180;
  const vx = O2[0] + lv * s * Math.cos(r),
    vy = O2[1] - lv * s * Math.sin(r);
  const px = O2[0] + lv * s * Math.cos(r);
  return (
    <g pointerEvents="none">
      <line x1={20} x2={460} y1={O2[1]} y2={O2[1]} stroke="#e3e9f2" />
      <line x1={O2[0]} y1={O2[1]} x2={O2[0] + lu * s} y2={O2[1]} stroke={BLUE} strokeWidth={4} />
      <T x={O2[0] + lu * s + 12} y={O2[1] + 18} size={13} bold color={BLUE}>u</T>
      <line x1={O2[0]} y1={O2[1]} x2={vx} y2={vy} stroke={color} strokeWidth={3} />
      <T x={vx + 10} y={vy - 6} size={13} bold color={color}>v</T>
      <path d={`M${O2[0] + 30},${O2[1]} A30,30 0 0 0 ${O2[0] + 30 * Math.cos(r)},${O2[1] - 30 * Math.sin(r)}`} fill="none" stroke={C.secant} strokeWidth={2} />
      {proj && (
        <>
          <line x1={vx} y1={vy} x2={px} y2={O2[1]} stroke={C.muted} strokeDasharray="4 3" />
          <line x1={O2[0]} y1={O2[1] + 8} x2={px} y2={O2[1] + 8} stroke={C.point} strokeWidth={4} />
        </>
      )}
    </g>
  );
};

/* ── n2b-40 · Producto escalar ── */
type SDeg = { k: number; checked: boolean };
export function V40Escalar() {
  return (
    <FnLesson<SDeg>
      id="n2b-40"
      level={LEVEL}
      title="Producto escalar: definición y expresión analítica"
      initial={{ k: 2, checked: false }}
      validate={(raw) => ({ k: clamp((raw as Partial<SDeg>)?.k, 2, 0, 12), checked: (raw as Partial<SDeg>)?.checked === true })}
      check={(s) => checkAnguloEscalar(s.k * 15)}
      theory={[
        {
          eyebrow: "Explicar · definición",
          title: "El producto escalar es un número",
          say: "u·v = |u| |v| cos α. Geométricamente, es |u| por la proyección de v sobre u.",
          doubt: ["¿Puede ser negativo?", "Sí, si el ángulo es obtuso: la proyección cae hacia atrás."],
          text: [<Formula key="0" tex="\vec u\cdot\vec v = |\vec u|\,|\vec v|\cos\alpha" />, <p key="1">|u| = 3, |v| = 4, α = 60°: u·v = 6.</p>, <Note key="2" tone="blue">Morado: la proyección de v sobre u.</Note>],
          draw: (beat) => (
            <Svg label="Producto escalar como proyección">
              <Ang deg={60} color={C.secant} proj={beat >= 1} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · componentes",
          title: "Expresión analítica",
          say: "Con componentes en una base ortonormal, se multiplican componente a componente y se suma.",
          doubt: ["¿Ortonormal?", "Vectores de la base perpendiculares y de módulo 1, como i, j, k."],
          text: [<Formula key="0" tex="\vec u\cdot\vec v = u_1v_1 + u_2v_2 + u_3v_3" />, <p key="1">(2, −1, 3)·(1, 4, 2) = 2 − 4 + 6.</p>, <p key="2">= 4.</p>],
          draw: () => (
            <Space label="Dos vectores en el espacio">
              <Arrow3 to={[2, -1, 3]} color={BLUE} label="u" />
              <Arrow3 to={[1, 4, 2]} color={C.secant} label="v" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · propiedades",
          title: "Propiedades",
          say: "Es conmutativo, distributivo, y u·u = |u|². Si u·v = 0 con vectores no nulos, son perpendiculares.",
          doubt: ["¿u·u?", "Es el cuadrado del módulo: |u|² = u·u."],
          text: [<Formula key="0" tex="\vec u\cdot\vec v = \vec v\cdot\vec u" />, <Formula key="1" tex="\vec u\cdot\vec u = |\vec u|^2" />, <p key="2">u·v = 0 ⇔ perpendiculares.</p>],
          draw: () => (
            <Svg label="Vectores perpendiculares">
              <Ang deg={90} color={C.tangent} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el ángulo que da u·v = 6",
        say: "|u| = 3 y |v| = 4. Gira v, de 15 en 15 grados, hasta que u·v = 6.",
        hint: "12 · cos α = 6: cos α = ½.",
        lead: (
          <>
            |u| = 3, |v| = 4. Gira <strong>v</strong> hasta que <strong>u·v = 6</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: producto escalar" group>
            <Ang deg={s.k * 15} color={ink} />
            <T x={380} y={40} size={14} bold color={ink}>{`α = ${s.k * 15}°`}</T>
            <Slider x0={120} w={300} y={290} min={0} max={12} value={s.k} label="Ángulo de v" color={ink} text="α" onChange={(k) => set((q) => ({ ...q, k }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-41 · Ángulo y cosenos directores ── */
export function V41Angulos() {
  return (
    <FnLesson<SDeg>
      id="n2b-41"
      level={LEVEL}
      title="Ángulo entre vectores y cosenos directores"
      initial={{ k: 9, checked: false }}
      validate={(raw) => ({ k: clamp((raw as Partial<SDeg>)?.k, 9, 0, 12), checked: (raw as Partial<SDeg>)?.checked === true })}
      check={(s) => checkAngulo(s.k * 15)}
      theory={[
        {
          eyebrow: "Explicar · ángulo",
          title: "Despejar el coseno",
          say: "De la definición del producto escalar se despeja el coseno del ángulo.",
          doubt: ["¿Qué dice el signo?", "Positivo: agudo. Negativo: obtuso. Cero: perpendiculares."],
          text: [<Formula key="0" tex="\cos\alpha = \dfrac{\vec u\cdot\vec v}{|\vec u|\,|\vec v|}" />, <p key="1">(1, 1, 0) y (0, 1, 1): u·v = 1.</p>, <p key="2">|u||v| = 2 → cos α = ½ → 60°.</p>],
          draw: () => (
            <Space label="Dos vectores y su ángulo">
              <Arrow3 to={[3, 3, 0]} color={BLUE} label="u" />
              <Arrow3 to={[0, 3, 3]} color={C.secant} label="v" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · directores",
          title: "Cosenos directores",
          say: "Son los cosenos de los ángulos que forma v con los tres ejes: cada componente entre el módulo.",
          doubt: ["¿Cuánto suman sus cuadrados?", "Siempre 1."],
          text: [<Formula key="0" tex="\cos\alpha = \tfrac{v_1}{|\vec v|},\ \cos\beta = \tfrac{v_2}{|\vec v|},\ \cos\gamma = \tfrac{v_3}{|\vec v|}" />, <Formula key="1" tex="\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1" />, <Note key="2" tone="blue">Son las componentes del unitario.</Note>],
          draw: () => (
            <Space label="Vector y ejes">
              <Box3 p={[2, 3, 4]} />
              <Arrow3 to={[2, 3, 4]} color={C.point} label="v" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · signo",
          title: "Agudo, recto u obtuso",
          say: "No hace falta calcular el ángulo para saber su tipo: basta el signo del producto escalar.",
          doubt: ["¿Y si es 0?", "Perpendiculares: 90°."],
          text: [<p key="0">u·v &gt; 0: agudo.</p>, <p key="1">u·v = 0: recto.</p>, <p key="2">u·v &lt; 0: obtuso.</p>],
          draw: (beat) => (
            <Svg label="Tipos de ángulo">
              <Ang deg={[50, 90, 140][Math.min(beat, 2)]!} color={[C.tangent, BLUE, RED][Math.min(beat, 2)]!} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el ángulo de dos vectores",
        say: "u = (1, 1, 0) y v = (0, 1, 1). Abre el transportador hasta el ángulo que forman.",
        hint: "cos α = u·v / (|u||v|) = 1 / (√2 · √2).",
        lead: (
          <>
            u = (1, 1, 0), v = (0, 1, 1). Lleva el transportador al <strong>ángulo</strong> entre ellos.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: ángulo entre vectores" group>
            <Ang deg={s.k * 15} color={ink} proj={false} />
            <T x={380} y={40} size={14} bold color={ink}>{`α = ${s.k * 15}°`}</T>
            <T x={380} y={64} size={12} color={C.muted}>{`|u| = ${es(norm([1, 1, 0]), 3)} · u·v = ${dot([1, 1, 0], [0, 1, 1])}`}</T>
            <Slider x0={120} w={300} y={290} min={0} max={12} value={s.k} label="Transportador" color={ink} text="α" onChange={(k) => set((q) => ({ ...q, k }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-42 · Proyección y perpendiculares ── */
type S42 = { b: number; checked: boolean };
const P42: Pl = { P: 24, ox: 200, oy: 170 };
export function V42Perpendicular() {
  return (
    <FnLesson<S42>
      id="n2b-42"
      level={LEVEL}
      title="Proyección, vector unitario y perpendiculares"
      initial={{ b: 2, checked: false }}
      validate={(raw) => ({ b: clamp((raw as Partial<S42>)?.b, 2, -6, 6), checked: (raw as Partial<S42>)?.checked === true })}
      check={(s) => checkPerpendicular(s.b)}
      theory={[
        {
          eyebrow: "Explicar · proyección",
          title: "Proyección de un vector sobre otro",
          say: "La proyección de v sobre u es la sombra de v sobre la recta de u: (u·v)/|u|. El vector proyección es esa longitud en la dirección de u.",
          doubt: ["¿Y si sale negativa?", "La sombra cae en sentido contrario a u."],
          text: [<Formula key="0" tex="\operatorname{proy}_{\vec u}\vec v = \dfrac{\vec u\cdot\vec v}{|\vec u|}" />, <p key="1">v = (3, 0, 3), u = (1, 2, 2): 9/3 = 3.</p>, <Formula key="2" tex="\dfrac{\vec u\cdot\vec v}{|\vec u|^2}\,\vec u" />],
          draw: () => (
            <Svg label="Proyección">
              <Ang deg={45} color={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · unitario",
          title: "Vector unitario",
          say: "Dividiendo un vector entre su módulo se obtiene un vector de módulo 1 con la misma dirección y sentido.",
          doubt: ["¿Para qué sirve?", "Para dar solo una dirección, sin longitud."],
          text: [<Formula key="0" tex="\dfrac{\vec u}{|\vec u|}" />, <p key="1">(1, 2, 2)/3.</p>, <Note key="2" tone="blue">Módulo 1.</Note>],
          draw: () => (
            <Space label="Vector y su unitario">
              <Arrow3 to={[3, 6, 6].map((c) => c / 2) as V3} color={C.muted} label="u" width={2} />
              <Arrow3 to={[1, 2, 2].map((c) => c / 3) as V3} color={C.point} label="unitario" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · perpendicular",
          title: "Vectores perpendiculares",
          say: "Dos vectores no nulos son perpendiculares si su producto escalar es 0.",
          doubt: ["¿Cómo encuentro uno perpendicular a (a, b)?", "En el plano, (−b, a) o (b, −a)."],
          text: [<Formula key="0" tex="\vec u\perp\vec v \iff \vec u\cdot\vec v = 0" />, <p key="1">(4, b, 0)·(3, 4, 0) = 12 + 4b.</p>, <p key="2">b = −3.</p>],
          draw: () => (
            <Plane p={P42} label="Dos vectores perpendiculares">
              <line x1={sx(P42, 0)} y1={sy(P42, 0)} x2={sx(P42, 3)} y2={sy(P42, 4)} stroke={BLUE} strokeWidth={3} pointerEvents="none" />
              <line x1={sx(P42, 0)} y1={sy(P42, 0)} x2={sx(P42, 4)} y2={sy(P42, -3)} stroke={C.tangent} strokeWidth={3} pointerEvents="none" />
            </Plane>
          ),
        },
      ]}
      reto={{
        title: "un vector perpendicular",
        say: "u = (3, 4, 0) y v = (4, b, 0) están en el suelo z = 0. Mueve b hasta que sean perpendiculares.",
        hint: "u·v = 12 + 4b = 0.",
        lead: (
          <>
            Vista desde arriba: u = (3, 4, 0), v = (4, <strong>b</strong>, 0). Arrastra <strong>b</strong> hasta que sean <strong>perpendiculares</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const d = 12 + 4 * s.b;
          return (
            <Plane p={P42} label="Reto: vectores perpendiculares" group>
              <line x1={sx(P42, 0)} y1={sy(P42, 0)} x2={sx(P42, 3)} y2={sy(P42, 4)} stroke={BLUE} strokeWidth={3} pointerEvents="none" />
              <line x1={sx(P42, 0)} y1={sy(P42, 0)} x2={sx(P42, 4)} y2={sy(P42, s.b)} stroke={ink} strokeWidth={3} pointerEvents="none" />
              <T x={sx(P42, 3) + 10} y={sy(P42, 4) - 6} size={13} bold color={BLUE}>u</T>
              <T x={sx(P42, 4) + 10} y={sy(P42, s.b) + 4} size={13} bold color={ink}>v</T>
              {d === 0 && <rect x={sx(P42, 0)} y={sy(P42, 0) - 12} width={12} height={12} fill="none" stroke={C.tangent} strokeWidth={2} transform={`rotate(${(-Math.atan2(4, 3) * 180) / Math.PI} ${sx(P42, 0)} ${sy(P42, 0)})`} pointerEvents="none" />}
              <Slider x0={330} w={130} y={290} min={-6} max={6} value={s.b} label="Componente b" color={ink} text={`b = ${es(s.b)}`} onChange={(b) => set((q) => ({ ...q, b }))} />
            </Plane>
          );
        },
      }}
    />
  );
}
