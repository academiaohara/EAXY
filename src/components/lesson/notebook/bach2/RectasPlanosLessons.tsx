"use client";

import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { FnLesson } from "../bach1/FuncionesLessons";
import { BLUE, Svg, T, clamp } from "../bach1/ProbabilidadLessons";
import { LEVEL, Slider } from "./MatricesLessons";
import { Aug } from "./MatricesLessons2";
import { Arrow3, Axes3, Box3, Dot3, S0, pr } from "./VectoresLessons";
import { checkContinua, checkCoplanario, checkParalelos, checkParametro, checkPlanoParam, checkTerminoD, es } from "./rp2b";
import type { V3 } from "./vec2b";

const at = (p: V3, v: V3, t: number): V3 => [p[0] + t * v[0], p[1] + t * v[1], p[2] + t * v[2]];
export function Line3({ p, v, t0 = -1.5, t1 = 2, color = BLUE, label }: { p: V3; v: V3; t0?: number; t1?: number; color?: string; label?: string }) {
  const [x1, y1] = pr(S0, at(p, v, t0));
  const [x2, y2] = pr(S0, at(p, v, t1));
  return (
    <g pointerEvents="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={2.4} />
      {label && (
        <T x={x2 + 10} y={y2} size={13} bold color={color}>
          {label}
        </T>
      )}
    </g>
  );
}
/** Trozo de plano P + s·u + t·v con s, t entre a y b. */
export function Patch({ p, u, v, a = -1, b = 1.5, color = C.secant, label }: { p: V3; u: V3; v: V3; a?: number; b?: number; color?: string; label?: string }) {
  const q = (s: number, t: number) => pr(S0, [p[0] + s * u[0] + t * v[0], p[1] + s * u[1] + t * v[1], p[2] + s * u[2] + t * v[2]]);
  const pts = [q(a, a), q(b, a), q(b, b), q(a, b)];
  const [lx, ly] = q(b, b);
  return (
    <g pointerEvents="none">
      <polygon points={pts.map((c) => c.join(",")).join(" ")} fill={`${color}22`} stroke={color} strokeWidth={1.4} />
      {label && (
        <T x={lx + 8} y={ly} size={13} bold color={color}>
          {label}
        </T>
      )}
    </g>
  );
}
export const Space = ({ label, children, group = false }: { label: string; children: React.ReactNode; group?: boolean }) => (
  <Svg label={label} group={group}>
    <Axes3 />
    {children}
  </Svg>
);

/* ── n2b-49 · Recta: vectorial y paramétricas ── */
type ST = { t: number; checked: boolean };
const P49: V3 = [1, 2, 3];
const V49: V3 = [2, -1, 4];
export function R49Recta() {
  return (
    <FnLesson<ST>
      id="n2b-49"
      level={LEVEL}
      title="La recta en el espacio: ecuación vectorial y paramétricas"
      initial={{ t: -1, checked: false }}
      validate={(raw) => ({ t: clamp((raw as Partial<ST>)?.t, -1, -2, 2), checked: (raw as Partial<ST>)?.checked === true })}
      check={(s) => checkParametro(s.t)}
      theory={[
        {
          eyebrow: "Explicar · recta",
          title: "Un punto y un vector director",
          say: "Una recta queda determinada por un punto P y un vector director v paralelo a ella. Cada valor de t da un punto de la recta.",
          doubt: ["¿Y si me dan dos puntos?", "El vector director es el que los une: AB."],
          text: [<Formula key="0" tex="(x, y, z) = P + t\,\vec v" />, <p key="1">P(1, 2, 3), v = (2, −1, 4).</p>, <p key="2">t = 2: (5, 0, 11).</p>],
          draw: (beat) => (
            <Space label="Recta por un punto con un vector director">
              <Line3 p={P49} v={V49} t0={-0.7} t1={0.7} label="r" />
              <Dot3 p={P49} color={C.point} label="P" />
              {beat >= 1 && <Arrow3 from={P49} to={at(P49, V49, 0.5)} color={C.secant} label="v" />}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · paramétricas",
          title: "Ecuaciones paramétricas",
          say: "Separando las coordenadas de la ecuación vectorial salen las tres paramétricas.",
          doubt: ["¿Qué es t?", "El parámetro: cuántas veces se avanza v desde P."],
          text: [<Formula key="0" tex="\begin{cases} x = 1 + 2t \\ y = 2 - t \\ z = 3 + 4t \end{cases}" />, <p key="1">t = 0: P.</p>, <p key="2">t = 1: (3, 1, 7).</p>],
          draw: (beat) => (
            <Space label="Puntos de la recta según t">
              <Line3 p={P49} v={V49} t0={-0.7} t1={0.7} />
              {[0, 0.5].slice(0, beat + 1).map((t) => (
                <Dot3 key={t} p={at(P49, V49, t)} color={C.point} label={`t = ${es(t)}`} />
              ))}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · dos puntos",
          title: "Recta por dos puntos",
          say: "Si pasa por A y B, se toma A como punto y AB como vector director.",
          doubt: ["¿Puedo tomar B como punto?", "Sí: la recta es la misma, solo cambian los valores de t."],
          text: [<p key="0">A(1, 0, 2), B(3, 4, −2).</p>, <Formula key="1" tex="\overrightarrow{AB} = (2, 4, -4)" />, <Formula key="2" tex="(x, y, z) = (1, 0, 2) + t(2, 4, -4)" />],
          draw: () => (
            <Space label="Recta por dos puntos">
              <Line3 p={[1, 0, 2]} v={[2, 4, -4]} t0={-0.3} t1={1.3} />
              <Dot3 p={[1, 0, 2]} color={C.point} label="A" />
              <Dot3 p={[3, 4, -2]} color={C.point} label="B" />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "llegar a Q por la recta",
        say: "r: (1, 2, 3) + t(2, −1, 4). Mueve t hasta que el punto de la recta llegue a Q(3, 1, 7).",
        hint: "x = 1 + 2t = 3.",
        lead: (
          <>
            r: (1, 2, 3) + t(2, −1, 4). Mueve <strong>t</strong> hasta que el punto llegue a <strong>Q(3, 1, 7)</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const q = at(P49, V49, s.t);
          return (
            <Space label="Reto: parámetro de un punto" group>
              <Line3 p={P49} v={V49} t0={-0.8} t1={1.2} />
              <Dot3 p={[3, 1, 7]} color={C.muted} label="Q" />
              <Box3 p={q} color={ink} />
              <Dot3 p={q} color={ink} label={`(${q.map((c) => es(c)).join(", ")})`} />
              <Slider x0={330} w={120} y={110} min={-2} max={2} value={s.t} label="Parámetro t" color={ink} text={`t = ${es(s.t)}`} onChange={(t) => set((q2) => ({ ...q2, t }))} />
            </Space>
          );
        },
      }}
    />
  );
}

/* ── n2b-50 · Continua e implícitas ── */
type SA = { a: number; checked: boolean };
export function R50Continua() {
  return (
    <FnLesson<SA>
      id="n2b-50"
      level={LEVEL}
      title="Ecuación continua e implícitas de la recta"
      initial={{ a: 1, checked: false }}
      validate={(raw) => ({ a: clamp((raw as Partial<SA>)?.a, 1, -2, 7), checked: (raw as Partial<SA>)?.checked === true })}
      check={(s) => checkContinua(s.a)}
      theory={[
        {
          eyebrow: "Explicar · continua",
          title: "Despejar t",
          say: "Si ninguna componente del vector director es 0, se despeja t en las tres paramétricas y se igualan.",
          doubt: ["¿Y si una componente es 0?", "Esa coordenada es constante: por ejemplo, y = 2."],
          text: [<Formula key="0" tex="\dfrac{x - p_1}{v_1} = \dfrac{y - p_2}{v_2} = \dfrac{z - p_3}{v_3}" />, <p key="1">x = 1 + 2t, y = −t, z = 3t.</p>, <Formula key="2" tex="\dfrac{x - 1}{2} = \dfrac{y}{-1} = \dfrac{z}{3}" />],
          draw: () => (
            <Space label="Recta en el espacio">
              <Line3 p={[1, 0, 0]} v={[2, -1, 3]} t0={-0.5} t1={1.5} label="r" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · implícitas",
          title: "Dos planos que se cortan",
          say: "Cada igualdad de la continua es la ecuación de un plano: la recta es la intersección de dos planos.",
          doubt: ["¿Qué igualdades tomo?", "Dos cualesquiera de las tres: la tercera se deduce."],
          text: [<Formula key="0" tex="\begin{cases} x + 2y - 1 = 0 \\ 3y + z = 0 \end{cases}" />, <p key="1">Implícitas: dos planos.</p>, <Note key="2" tone="blue">La recta es su corte.</Note>],
          draw: () => (
            <Space label="Recta como corte de dos planos">
              <Patch p={[1, 0, 0]} u={[2, -1, 3]} v={[0, 0, 1]} color={C.secant} />
              <Patch p={[1, 0, 0]} u={[2, -1, 3]} v={[1, 0, 0]} color={C.tangent} />
              <Line3 p={[1, 0, 0]} v={[2, -1, 3]} t0={-1} t1={1.5} color={C.point} />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · comprobar",
          title: "¿Está un punto en la recta?",
          say: "Un punto está en la recta si, al sustituirlo en la continua, las tres razones valen lo mismo.",
          doubt: ["¿Y en las implícitas?", "Tiene que cumplir las dos ecuaciones."],
          text: [<p key="0">(5, −2, 6): 4/2 = −2/−1 = 6/3 = 2.</p>, <p key="1">Sí está, con t = 2.</p>, <Note key="2" tone="green">Mismo t en las tres.</Note>],
          draw: () => (
            <Space label="Punto en la recta">
              <Line3 p={[1, 0, 0]} v={[2, -1, 3]} t0={-0.5} t1={2.2} />
              <Dot3 p={[5, -2, 6]} color={C.point} label="(5, −2, 6)" />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "un punto de la recta",
        say: "r: (x − 1)/2 = y/(−1) = z/3. Mueve a hasta que Q(a, −2, 6) esté en la recta.",
        hint: "y/(−1) = 2 y z/3 = 2: la primera razón también tiene que valer 2.",
        lead: (
          <>
            r: (x − 1)/2 = y/(−1) = z/3. Arrastra <strong>a</strong> hasta que <strong>Q(a, −2, 6)</strong> esté en r.
          </>
        ),
        draw: (s, set, ink) => (
          <Space label="Reto: ecuación continua" group>
            <Line3 p={[1, 0, 0]} v={[2, -1, 3]} t0={-0.5} t1={2.3} />
            <Box3 p={[s.a, -2, 6]} color={ink} />
            <Dot3 p={[s.a, -2, 6]} color={ink} label={`Q(${es(s.a)}, −2, 6)`} />
            <Slider x0={330} w={120} y={110} min={-2} max={7} value={s.a} label="Coordenada a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
          </Space>
        ),
      }}
    />
  );
}

/* ── n2b-51 · Plano: vectorial y paramétricas ── */
type SST = { s: number; t: number; checked: boolean };
const P51: V3 = [1, 0, 2];
const U51: V3 = [1, 1, 0];
const W51: V3 = [0, 1, 1];
export function R51Plano() {
  return (
    <FnLesson<SST>
      id="n2b-51"
      level={LEVEL}
      title="El plano: ecuación vectorial y paramétricas"
      initial={{ s: 0, t: 0, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SST>;
        return { s: clamp(r.s, 0, -2, 3), t: clamp(r.t, 0, -2, 3), checked: r.checked === true };
      }}
      check={(st) => checkPlanoParam(st.s, st.t)}
      theory={[
        {
          eyebrow: "Explicar · plano",
          title: "Un punto y dos vectores",
          say: "Un plano queda determinado por un punto P y dos vectores u, v no paralelos contenidos en él.",
          doubt: ["¿Por qué no paralelos?", "Dos vectores paralelos solo marcan una dirección: darían una recta."],
          text: [<Formula key="0" tex="(x, y, z) = P + s\,\vec u + t\,\vec v" />, <p key="1">Dos parámetros, s y t.</p>, <Note key="2" tone="blue">Recta: un parámetro. Plano: dos.</Note>],
          draw: (beat) => (
            <Space label="Plano por un punto con dos vectores">
              <Patch p={P51} u={U51} v={W51} a={-1} b={2.5} />
              <Dot3 p={P51} color={C.point} label="P" />
              {beat >= 1 && <Arrow3 from={P51} to={at(P51, U51, 1)} color={BLUE} label="u" />}
              {beat >= 1 && <Arrow3 from={P51} to={at(P51, W51, 1)} color={C.tangent} label="v" />}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · paramétricas",
          title: "Paramétricas del plano",
          say: "Cada coordenada es la del punto más s por la de u más t por la de v.",
          doubt: ["¿Y un punto concreto?", "Se eligen valores de s y t."],
          text: [<Formula key="0" tex="\begin{cases} x = 1 + s \\ y = s + t \\ z = 2 + t \end{cases}" />, <p key="1">s = 1, t = 2: (2, 3, 4).</p>, <Note key="2" tone="green">Cada (s, t) es un punto.</Note>],
          draw: () => (
            <Space label="Punto del plano">
              <Patch p={P51} u={U51} v={W51} a={-1} b={2.5} />
              <Dot3 p={[2, 3, 4]} color={C.point} label="(2, 3, 4)" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · general",
          title: "De paramétricas a general",
          say: "La normal es u × v; con ella y el punto P se escribe la ecuación general.",
          doubt: ["¿u × v = ?", "(1, 1, 0) × (0, 1, 1) = (1, −1, 1)."],
          text: [<Formula key="0" tex="\vec n = \vec u\times\vec v = (1, -1, 1)" />, <p key="1">x − y + z + D = 0.</p>, <p key="2">Con P: 1 + 2 + D = 0, D = −3.</p>],
          draw: () => (
            <Space label="Normal del plano">
              <Patch p={P51} u={U51} v={W51} a={-1} b={2.5} />
              <Arrow3 from={P51} to={at(P51, [1, -1, 1], 1.5)} color={C.point} label="n" />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "llegar a Q por el plano",
        say: "π: (1, 0, 2) + s(1, 1, 0) + t(0, 1, 1). Ajusta s y t hasta que el punto del plano llegue a Q(2, 3, 4).",
        hint: "x = 1 + s y z = 2 + t.",
        lead: (
          <>
            π: (1, 0, 2) + s(1, 1, 0) + t(0, 1, 1). Ajusta <strong>s</strong> y <strong>t</strong> hasta llegar a <strong>Q(2, 3, 4)</strong>.
          </>
        ),
        draw: (st, set, ink) => {
          const q: V3 = [1 + st.s, st.s + st.t, 2 + st.t];
          return (
            <Space label="Reto: punto de un plano" group>
              <Patch p={P51} u={U51} v={W51} a={-1} b={2.5} />
              <Dot3 p={[2, 3, 4]} color={C.muted} label="Q" />
              <Arrow3 from={P51} to={at(P51, U51, st.s)} color={BLUE} width={2} />
              <Arrow3 from={at(P51, U51, st.s)} to={q} color={C.tangent} width={2} />
              <Dot3 p={q} color={ink} label={`(${q.map((c) => es(c)).join(", ")})`} />
              <Slider x0={330} w={120} y={90} min={-2} max={3} value={st.s} label="Parámetro s" color={ink} text={`s = ${es(st.s)}`} onChange={(s) => set((q2) => ({ ...q2, s }))} />
              <Slider x0={330} w={120} y={150} min={-2} max={3} value={st.t} label="Parámetro t" color={ink} text={`t = ${es(st.t)}`} onChange={(t) => set((q2) => ({ ...q2, t }))} />
            </Space>
          );
        },
      }}
    />
  );
}

/* ── n2b-52 · Ecuación general y normal ── */
type SD = { d: number; checked: boolean };
const P52: V3 = [1, 2, 3];
export function R52General() {
  return (
    <FnLesson<SD>
      id="n2b-52"
      level={LEVEL}
      title="Ecuación general del plano y vector normal"
      initial={{ d: 0, checked: false }}
      validate={(raw) => ({ d: clamp((raw as Partial<SD>)?.d, 0, -16, 4), checked: (raw as Partial<SD>)?.checked === true })}
      check={(s) => checkTerminoD(s.d)}
      theory={[
        {
          eyebrow: "Explicar · general",
          title: "Ax + By + Cz + D = 0",
          say: "La ecuación general de un plano es lineal en x, y, z. Sus coeficientes (A, B, C) forman un vector normal: perpendicular al plano.",
          doubt: ["¿Por qué es normal?", "Para dos puntos del plano, n · (X − P) = 0: n es perpendicular a todo vector del plano."],
          text: [<Formula key="0" tex="\pi:\ Ax + By + Cz + D = 0" />, <Formula key="1" tex="\vec n = (A, B, C)" />, <Note key="2" tone="blue">n es perpendicular al plano.</Note>],
          draw: () => (
            <Space label="Plano y su normal">
              <Patch p={P52} u={[1, 2, 0]} v={[2, 0, -1]} a={-1} b={1} />
              <Arrow3 from={P52} to={at(P52, [2, -1, 4], 0.6)} color={C.point} label="n" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · punto y normal",
          title: "Plano por un punto con su normal",
          say: "Si pasa por P con normal n, la ecuación es A(x − p₁) + B(y − p₂) + C(z − p₃) = 0.",
          doubt: ["¿Y el D?", "Sale al desarrollar, o sustituyendo P en Ax + By + Cz + D = 0."],
          text: [<Formula key="0" tex="2(x - 1) - (y - 2) + 4(z - 3) = 0" />, <Formula key="1" tex="2x - y + 4z - 12 = 0" />, <p key="2">D = −12.</p>],
          draw: () => (
            <Space label="Plano por un punto">
              <Patch p={P52} u={[1, 2, 0]} v={[2, 0, -1]} a={-1} b={1} />
              <Dot3 p={P52} color={C.point} label="P" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · pertenecer",
          title: "¿Pertenece un punto al plano?",
          say: "Se sustituye el punto en la ecuación: si da 0, está en el plano.",
          doubt: ["¿Y si no da 0?", "El signo indica a qué lado del plano está."],
          text: [<p key="0">(0, 0, 3): 0 − 0 + 12 − 12 = 0.</p>, <p key="1">Sí pertenece.</p>, <Note key="2" tone="green">Sustituir y comprobar.</Note>],
          draw: () => (
            <Space label="Punto del plano">
              <Patch p={P52} u={[1, 2, 0]} v={[2, 0, -1]} a={-1} b={1} />
              <Dot3 p={[0, 0, 3]} color={C.tangent} label="(0, 0, 3)" />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "el plano que pasa por P",
        say: "El plano 2x − y + 4z + D = 0 tiene normal (2, −1, 4). Mueve D hasta que pase por P(1, 2, 3).",
        hint: "Sustituye P en la ecuación.",
        lead: (
          <>
            π: 2x − y + 4z + <strong>D</strong> = 0. Arrastra <strong>D</strong> hasta que π pase por <strong>P(1, 2, 3)</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const off = -(12 + s.d) / 21;
          const base: V3 = at(P52, [2, -1, 4], off);
          return (
            <Space label="Reto: término independiente" group>
              <Patch p={base} u={[1, 2, 0]} v={[2, 0, -1]} a={-1} b={1} color={ink} />
              <Dot3 p={P52} color={C.point} label="P" />
              <T x={390} y={40} size={13} bold color={ink}>{s.d === 0 ? "2x − y + 4z = 0" : `2x − y + 4z ${s.d < 0 ? "−" : "+"} ${es(Math.abs(s.d))} = 0`}</T>
              <Slider x0={330} w={120} y={110} min={-16} max={4} value={s.d} label="Término D" color={ink} text={`D = ${es(s.d)}`} onChange={(d) => set((q) => ({ ...q, d }))} />
            </Space>
          );
        },
      }}
    />
  );
}

/* ── n2b-53 · Plano por tres puntos ── */
type SM = { m: number; checked: boolean };
export function R53TresPuntos() {
  const tri: V3[] = [
    [1, 0, 0],
    [0, 2, 0],
    [0, 0, 3],
  ];
  return (
    <FnLesson<SM>
      id="n2b-53"
      level={LEVEL}
      title="Plano por tres puntos y puntos coplanarios"
      initial={{ m: 2, checked: false }}
      validate={(raw) => ({ m: clamp((raw as Partial<SM>)?.m, 2, -5, 4), checked: (raw as Partial<SM>)?.checked === true })}
      check={(s) => checkCoplanario(s.m)}
      theory={[
        {
          eyebrow: "Explicar · tres puntos",
          title: "Del punto a la ecuación",
          say: "Tres puntos no alineados determinan un plano: se toma uno como punto y AB, AC como vectores.",
          doubt: ["¿Y si están alineados?", "Hay infinitos planos que los contienen: no determinan uno."],
          text: [<p key="0">A(1, 0, 0), B(0, 2, 0), C(0, 0, 3).</p>, <Formula key="1" tex="\vec n = \overrightarrow{AB}\times\overrightarrow{AC} = (6, 3, 2)" />, <Formula key="2" tex="6x + 3y + 2z - 6 = 0" />],
          draw: (beat) => (
            <Space label="Plano por tres puntos">
              <polygon points={tri.map((p) => pr(S0, p).join(",")).join(" ")} fill={`${C.secant}22`} stroke={C.secant} strokeWidth={1.6} pointerEvents="none" />
              {tri.map((p, i) => (
                <Dot3 key={i} p={p} color={BLUE} label={"ABC"[i]} />
              ))}
              {beat >= 2 && <Arrow3 from={[1 / 3, 2 / 3, 1]} to={[1 / 3 + 1.2, 2 / 3 + 0.6, 1.4]} color={C.point} label="n" />}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · determinante",
          title: "Con un determinante",
          say: "X(x, y, z) está en el plano si AX, AB y AC son coplanarios: su producto mixto es 0.",
          doubt: ["¿Por qué?", "Si los tres vectores están en el plano, el paralelepípedo es plano: volumen 0."],
          text: [<Formula key="0" tex="\begin{vmatrix} x - 1 & y & z \\ -1 & 2 & 0 \\ -1 & 0 & 3 \end{vmatrix} = 0" />, <p key="1">Desarrollando: 6x + 3y + 2z − 6 = 0.</p>, <Note key="2" tone="blue">El mismo resultado.</Note>],
          draw: () => (
            <Space label="Tres vectores coplanarios">
              <polygon points={tri.map((p) => pr(S0, p).join(",")).join(" ")} fill={`${C.secant}22`} stroke={C.secant} strokeWidth={1.6} pointerEvents="none" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · coplanarios",
          title: "Cuatro puntos coplanarios",
          say: "Cuatro puntos son coplanarios si el cuarto cumple la ecuación del plano de los otros tres.",
          doubt: ["¿Otra forma?", "Producto mixto de AB, AC y AD igual a 0."],
          text: [<p key="0">D(1, 2, m).</p>, <p key="1">6 + 6 + 2m − 6 = 0.</p>, <p key="2">m = −3.</p>],
          draw: () => (
            <Space label="Cuatro puntos coplanarios">
              <polygon points={tri.map((p) => pr(S0, p).join(",")).join(" ")} fill={`${C.secant}22`} stroke={C.secant} strokeWidth={1.6} pointerEvents="none" />
              <Dot3 p={[1, 2, -3]} color={C.tangent} label="D" />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "el cuarto punto en el plano",
        say: "A(1, 0, 0), B(0, 2, 0), C(0, 0, 3) y D(1, 2, m). Mueve m hasta que los cuatro sean coplanarios.",
        hint: "El plano ABC es 6x + 3y + 2z − 6 = 0.",
        lead: (
          <>
            A, B, C y <strong>D(1, 2, m)</strong>. Arrastra <strong>m</strong> hasta que los cuatro estén en el mismo plano.
          </>
        ),
        draw: (s, set, ink) => (
          <Space label="Reto: puntos coplanarios" group>
            <Patch p={[1, 0, 0]} u={[-1, 2, 0]} v={[-1, 0, 3]} a={-1.4} b={1.4} color={C.secant} />
            <polygon points={tri.map((p) => pr(S0, p).join(",")).join(" ")} fill={`${C.secant}22`} stroke={C.secant} strokeWidth={1.6} pointerEvents="none" />
            {tri.map((p, i) => (
              <Dot3 key={i} p={p} color={BLUE} label={"ABC"[i]} />
            ))}
            <Box3 p={[1, 2, s.m]} color={ink} />
            <Dot3 p={[1, 2, s.m]} color={ink} label={`D(1, 2, ${es(s.m)})`} />
            <Slider x0={330} w={120} y={110} min={-5} max={4} value={s.m} label="Coordenada m" color={ink} text={`m = ${es(s.m)}`} onChange={(m) => set((q) => ({ ...q, m }))} />
          </Space>
        ),
      }}
    />
  );
}

/* ── n2b-54 · Dos planos ── */
type SKD = { k: number; d: number; checked: boolean };
export function R54DosPlanos() {
  return (
    <FnLesson<SKD>
      id="n2b-54"
      level={LEVEL}
      title="Posición relativa de dos planos"
      initial={{ k: 0, d: 0, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SKD>;
        return { k: clamp(r.k, 0, -2, 4), d: clamp(r.d, 0, -2, 6), checked: r.checked === true };
      }}
      check={(s) => checkParalelos(s.k, s.d)}
      theory={[
        {
          eyebrow: "Explicar · rangos",
          title: "Un sistema de dos ecuaciones",
          say: "Dos planos son un sistema de dos ecuaciones con tres incógnitas. Los rangos de M y M* dicen su posición.",
          doubt: ["¿Pueden cortarse en un punto?", "No: dos planos se cortan en una recta, o no se cortan, o coinciden."],
          text: [<p key="0">rg M = rg M* = 1: coincidentes.</p>, <p key="1">rg M = 1, rg M* = 2: paralelos.</p>, <p key="2">rg M = rg M* = 2: secantes.</p>],
          draw: (beat) => (
            <Space label="Posiciones de dos planos">
              <Patch p={[0, 0, 1]} u={[1, 0, 0]} v={[0, 1, 0]} a={-1} b={3} color={BLUE} />
              {beat === 0 && <Patch p={[0, 0, 1]} u={[1, 0, 0]} v={[0, 1, 0]} a={-1} b={3} color={C.secant} />}
              {beat === 1 && <Patch p={[0, 0, 3]} u={[1, 0, 0]} v={[0, 1, 0]} a={-1} b={3} color={C.secant} />}
              {beat >= 2 && <Patch p={[0, 0, 1]} u={[1, 0, 0]} v={[0, 1, 1]} a={-1} b={3} color={C.secant} />}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · normales",
          title: "Mirar las normales",
          say: "Si las normales son proporcionales, los planos son paralelos o coincidentes; si no, se cortan.",
          doubt: ["¿Cómo distingo paralelos de coincidentes?", "Si también los términos independientes guardan la proporción, coinciden."],
          text: [<p key="0">x + y + z = 1 y 2x + 2y + 2z = 2: coincidentes.</p>, <p key="1">x + y + z = 1 y 2x + 2y + 2z = 5: paralelos.</p>, <p key="2">x + y + z = 1 y x − y = 0: secantes.</p>],
          draw: () => (
            <Svg label="Matriz ampliada de dos planos">
              <Aug x={120} y={110} m={[[1, 1, 1, 1], [2, 2, 2, 5]]} bar={3} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · recta de corte",
          title: "La recta de corte",
          say: "Si son secantes, la recta común tiene como dirección n₁ × n₂: es perpendicular a las dos normales.",
          doubt: ["¿Y un punto de esa recta?", "Se da un valor a una incógnita y se resuelve el sistema 2 × 2 que queda."],
          text: [<Formula key="0" tex="\vec v = \vec n_1\times\vec n_2" />, <p key="1">Perpendicular a las dos normales.</p>, <Note key="2" tone="green">Un punto: dar un valor a z.</Note>],
          draw: () => (
            <Space label="Recta de corte de dos planos">
              <Patch p={[0, 0, 1]} u={[1, 0, 0]} v={[0, 1, 0]} a={-1} b={3} color={BLUE} />
              <Patch p={[0, 0, 1]} u={[1, 0, 0]} v={[0, 1, 1]} a={-1} b={3} color={C.secant} />
              <Line3 p={[0, 0, 1]} v={[1, 0, 0]} t0={-1} t1={3} color={C.point} />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "dos planos paralelos",
        say: "π₁: x + y + z = 1 y π₂: 2x + 2y + kz = d. Ajusta k y d hasta que sean paralelos (sin coincidir).",
        hint: "Normales proporcionales y términos independientes no proporcionales.",
        lead: (
          <>
            π₁: x + y + z = 1, π₂: 2x + 2y + <strong>k</strong>z = <strong>d</strong>. Ajusta k y d hasta que sean <strong>paralelos</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: dos planos" group>
            <Aug x={120} y={30} m={[[1, 1, 1, 1], [2, 2, s.k, s.d]]} bar={3} color={ink} />
            <T x={240} y={130} size={13} color={C.muted}>{`n₁ = (1, 1, 1) · n₂ = (2, 2, ${es(s.k)})`}</T>
            <Slider x0={140} w={260} y={190} min={-2} max={4} value={s.k} label="Coeficiente k" color={ink} text={`k = ${es(s.k)}`} onChange={(k) => set((q) => ({ ...q, k }))} />
            <Slider x0={140} w={260} y={250} min={-2} max={6} value={s.d} label="Término d" color={ink} text={`d = ${es(s.d)}`} onChange={(d) => set((q) => ({ ...q, d }))} />
          </Svg>
        ),
      }}
    />
  );
}

