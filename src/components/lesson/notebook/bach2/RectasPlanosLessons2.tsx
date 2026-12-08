"use client";

import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { FnLesson } from "../bach1/FuncionesLessons";
import { BLUE, Svg, T, clamp } from "../bach1/ProbabilidadLessons";
import { LEVEL, Slider } from "./MatricesLessons";
import { Aug } from "./MatricesLessons2";
import { Arrow3, Box3, Dot3 } from "./VectoresLessons";
import { Line3, Patch, Space } from "./RectasPlanosLessons";
import { checkCorteRectaPlano, checkCorteRectas, checkHaz, checkParalelaPlano, checkPerpPlano, checkTresPlanos, es } from "./rp2b";
import { cross, norm, type V3 } from "./vec2b";

const at = (p: V3, v: V3, t: number): V3 => [p[0] + t * v[0], p[1] + t * v[1], p[2] + t * v[2]];
const fmt = (p: V3) => `(${p.map((c) => es(c)).join(", ")})`;

/* ── n2b-55 · Tres planos ── */
type SKD = { k: number; d: number; checked: boolean };
export function R55TresPlanos() {
  return (
    <FnLesson<SKD>
      id="n2b-55"
      level={LEVEL}
      title="Posición relativa de tres planos"
      initial={{ k: 1, d: 0, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SKD>;
        return { k: clamp(r.k, 1, -2, 3), d: clamp(r.d, 0, -2, 6), checked: r.checked === true };
      }}
      check={(s) => checkTresPlanos(s.k, s.d)}
      theory={[
        {
          eyebrow: "Explicar · un punto",
          title: "Rango 3: un único punto",
          say: "Tres planos son un sistema de tres ecuaciones con tres incógnitas. Si rg M = 3, el sistema es compatible determinado: se cortan en un punto.",
          doubt: ["¿Cómo lo veo rápido?", "Si |M| ≠ 0, el rango es 3."],
          text: [<p key="0">x = 1, y = 2, z = 3.</p>, <p key="1">|M| = 1 ≠ 0.</p>, <Note key="2" tone="green">Se cortan en (1, 2, 3).</Note>],
          draw: (beat) => (
            <Space label="Tres planos que se cortan en un punto">
              <Patch p={[1, 0, 0]} u={[0, 1, 0]} v={[0, 0, 1]} a={0} b={3.5} color={BLUE} />
              {beat >= 1 && <Patch p={[0, 2, 0]} u={[1, 0, 0]} v={[0, 0, 1]} a={0} b={3.5} color={C.secant} />}
              {beat >= 1 && <Patch p={[0, 0, 3]} u={[1, 0, 0]} v={[0, 1, 0]} a={0} b={3.5} color={C.tangent} />}
              {beat >= 2 && <Dot3 p={[1, 2, 3]} color={C.point} label="(1, 2, 3)" />}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · una recta",
          title: "Rango 2 compatible: una recta",
          say: "Si rg M = rg M* = 2, una ecuación depende de las otras: los tres planos comparten una recta, como las hojas de un libro.",
          doubt: ["¿Y si dos coinciden?", "También sale rango 2: el tercer plano corta a los otros en una recta."],
          text: [<p key="0">x = 1, y = 2, x + y = 3.</p>, <p key="1">F₃ = F₁ + F₂.</p>, <Note key="2" tone="blue">Comparten la recta x = 1, y = 2.</Note>],
          draw: () => (
            <Space label="Tres planos con una recta común">
              <Patch p={[1, 2, 0]} u={[0, 1, 0]} v={[0, 0, 1]} a={-2} b={2.5} color={BLUE} />
              <Patch p={[1, 2, 0]} u={[1, 0, 0]} v={[0, 0, 1]} a={-1} b={2.5} color={C.secant} />
              <Patch p={[1, 2, 0]} u={[1, -1, 0]} v={[0, 0, 1]} a={-1} b={2.5} color={C.tangent} />
              <Line3 p={[1, 2, 0]} v={[0, 0, 1]} t0={-1} t1={3} color={C.point} />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · sin puntos",
          title: "Rango 2 incompatible: prisma",
          say: "Si rg M = 2 pero rg M* = 3, no hay ningún punto común. Si ninguno es paralelo a otro, se cortan dos a dos formando un prisma.",
          doubt: ["¿Y si rg M = 1?", "Las tres normales son proporcionales: planos paralelos o coincidentes."],
          text: [<p key="0">x = 1, y = 2, x + y = 5.</p>, <p key="1">rg M = 2, rg M* = 3.</p>, <Note key="2" tone="red">Ningún punto común.</Note>],
          draw: () => (
            <Svg label="Matriz ampliada de tres planos sin punto común">
              <Aug x={110} y={80} m={[[1, 0, 0, 1], [0, 1, 0, 2], [1, 1, 0, 5]]} bar={3} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "tres planos con una recta común",
        say: "π₁: x = 1, π₂: y = 2 y π₃: x + y + kz = d. Ajusta k y d hasta que los tres planos compartan una recta.",
        hint: "La tercera fila tiene que ser combinación de las dos primeras.",
        lead: (
          <>
            x = 1, y = 2, x + y + <strong>k</strong>z = <strong>d</strong>. Ajusta k y d hasta que los tres compartan <strong>una recta</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: tres planos" group>
            <Aug x={130} y={20} m={[[1, 0, 0, 1], [0, 1, 0, 2], [1, 1, s.k, s.d]]} bar={3} color={ink} />
            <Slider x0={140} w={260} y={200} min={-2} max={3} value={s.k} label="Coeficiente k" color={ink} text={`k = ${es(s.k)}`} onChange={(k) => set((q) => ({ ...q, k }))} />
            <Slider x0={140} w={260} y={260} min={-2} max={6} value={s.d} label="Término d" color={ink} text={`d = ${es(s.d)}`} onChange={(d) => set((q) => ({ ...q, d }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-56 · Recta y plano ── */
type ST = { t: number; checked: boolean };
const P56: V3 = [1, 0, 0];
const V56: V3 = [1, 1, 1];
const Plane56 = ({ color = C.secant }: { color?: string }) => <Patch p={[2, 1, 1]} u={[1, -1, 0]} v={[1, 0, -1]} a={-1.6} b={1.6} color={color} />;
export function R56RectaPlano() {
  return (
    <FnLesson<ST>
      id="n2b-56"
      level={LEVEL}
      title="Posición relativa de una recta y un plano"
      initial={{ t: -1, checked: false }}
      validate={(raw) => ({ t: clamp((raw as Partial<ST>)?.t, -1, -2, 3), checked: (raw as Partial<ST>)?.checked === true })}
      check={(s) => checkCorteRectaPlano(s.t)}
      theory={[
        {
          eyebrow: "Explicar · sustituir",
          title: "Sustituir la recta en el plano",
          say: "Se sustituyen las paramétricas de la recta en la ecuación del plano y queda una ecuación en t.",
          doubt: ["¿Qué ecuación sale?", "De primer grado: (n · v) t + c = 0."],
          text: [<p key="0">r: (1 + t, t, t).</p>, <p key="1">π: x + y + z − 4 = 0.</p>, <Formula key="2" tex="3t - 3 = 0" />],
          draw: () => (
            <Space label="Recta y plano">
              <Plane56 />
              <Line3 p={P56} v={V56} t0={-1.5} t1={2.5} label="r" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · casos",
          title: "Tres posiciones",
          say: "Si n · v ≠ 0 hay una solución: secantes. Si n · v = 0, la recta es paralela al plano o está contenida en él.",
          doubt: ["¿Cómo distingo paralela de contenida?", "Mirando si un punto de la recta cumple la ecuación del plano."],
          text: [<p key="0">n · v ≠ 0: secantes.</p>, <p key="1">n · v = 0 y P ∉ π: paralelos.</p>, <p key="2">n · v = 0 y P ∈ π: contenida.</p>],
          draw: (beat) => (
            <Space label="Posiciones de una recta y un plano">
              <Patch p={[0, 0, 1]} u={[1, 0, 0]} v={[0, 1, 0]} a={-1} b={3.5} color={C.secant} />
              {beat === 0 && <Line3 p={[1, 1, 1]} v={[0.3, 0.3, 1]} t0={-1.5} t1={2} />}
              {beat === 1 && <Line3 p={[0, 0, 3]} v={[0, 1, 0]} t0={-1} t1={4} />}
              {beat >= 2 && <Line3 p={[1, 0, 1]} v={[0, 1, 0]} t0={-1} t1={4} color={C.point} />}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · paralela",
          title: "Paralela según un parámetro",
          say: "Para que una recta sea paralela a un plano, su vector director tiene que ser perpendicular a la normal.",
          doubt: ["¿Con (1, 1, m) y x + y + z = 5?", "1 + 1 + m = 0: m = −2."],
          text: [<Formula key="0" tex="\vec n\cdot\vec v = 0" />, <p key="1">(1, 1, 1) · (1, 1, m) = 2 + m.</p>, <p key="2">m = −2.</p>],
          draw: () => (
            <Space label="Recta paralela a un plano">
              <Plane56 />
              <Arrow3 from={[2, 1, 1]} to={[3, 2, 2]} color={C.point} label="n" />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "el punto de corte",
        say: "r: (1, 0, 0) + t(1, 1, 1) y π: x + y + z − 4 = 0. Mueve t hasta que el punto de la recta esté justo en el plano.",
        hint: "Sustituye: 3t − 3 = 0.",
        lead: (
          <>
            r: (1, 0, 0) + t(1, 1, 1), π: x + y + z − 4 = 0. Mueve <strong>t</strong> hasta el <strong>punto de corte</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const q = at(P56, V56, s.t);
          return (
            <Space label="Reto: corte de recta y plano" group>
              <Plane56 />
              <Line3 p={P56} v={V56} t0={-2} t1={3} />
              <Dot3 p={q} color={ink} label={fmt(q)} />
              <Slider x0={330} w={120} y={110} min={-2} max={3} value={s.t} label="Parámetro t" color={ink} text={`t = ${es(s.t)}`} onChange={(t) => set((q2) => ({ ...q2, t }))} />
            </Space>
          );
        },
      }}
    />
  );
}

/* ── n2b-57 · Dos rectas ── */
type STL = { t: number; l: number; checked: boolean };
export function R57DosRectas() {
  return (
    <FnLesson<STL>
      id="n2b-57"
      level={LEVEL}
      title="Posición relativa de dos rectas"
      initial={{ t: 0, l: 0, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<STL>;
        return { t: clamp(r.t, 0, -1, 3), l: clamp(r.l, 0, -1, 3), checked: r.checked === true };
      }}
      check={(s) => checkCorteRectas(s.t, s.l)}
      theory={[
        {
          eyebrow: "Explicar · rangos",
          title: "Cuatro posiciones",
          say: "Con r: P + tu y s: Q + λv se miran los rangos de {u, v} y de {u, v, PQ}.",
          doubt: ["¿Por qué PQ?", "Dice si las dos rectas están en un mismo plano."],
          text: [<p key="0">1 y 1: coincidentes. 1 y 2: paralelas.</p>, <p key="1">2 y 2: secantes.</p>, <p key="2">2 y 3: se cruzan.</p>],
          draw: (beat) => (
            <Space label="Posiciones de dos rectas">
              <Line3 p={[0, 0, 1]} v={[1, 1, 0]} t0={-1} t1={3} label="r" />
              {beat === 0 && <Line3 p={[0, 0, 2.5]} v={[1, 1, 0]} t0={-1} t1={3} color={C.secant} label="s" />}
              {beat === 1 && <Line3 p={[2, 0, 1]} v={[-1, 1, 0]} t0={-1} t1={3} color={C.secant} label="s" />}
              {beat >= 2 && <Line3 p={[0, 0, 3]} v={[1, -1, 0]} t0={-1.5} t1={2} color={C.secant} label="s" />}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · se cruzan",
          title: "Rectas que se cruzan",
          say: "Si u, v y PQ no son coplanarios, el determinante de los tres es distinto de 0: las rectas se cruzan, sin cortarse ni ser paralelas.",
          doubt: ["¿Existe eso en el plano?", "No: en el plano dos rectas o se cortan o son paralelas."],
          text: [<Formula key="0" tex="\begin{vmatrix} 1 & 1 & 0 \\ 1 & -1 & 0 \\ 0 & 0 & 2 \end{vmatrix} = -4" />, <p key="1">≠ 0: rango 3.</p>, <Note key="2" tone="blue">Se cruzan.</Note>],
          draw: () => (
            <Space label="Dos rectas que se cruzan">
              <Line3 p={[0, 0, 0]} v={[1, 1, 0]} t0={-1} t1={3} label="r" />
              <Line3 p={[0, 0, 2]} v={[1, -1, 0]} t0={-1.5} t1={2} color={C.secant} label="s" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · corte",
          title: "Punto de corte",
          say: "Si son secantes, se igualan las coordenadas de las dos rectas y se resuelve el sistema en t y λ.",
          doubt: ["¿Hay que usar las tres ecuaciones?", "Se resuelven dos y la tercera tiene que cumplirse."],
          text: [<p key="0">(t, t, 1) = (2 − λ, λ, 1).</p>, <p key="1">t = λ y t = 2 − λ.</p>, <p key="2">t = λ = 1.</p>],
          draw: () => (
            <Space label="Punto de corte de dos rectas">
              <Line3 p={[0, 0, 1]} v={[1, 1, 0]} t0={-1} t1={3} label="r" />
              <Line3 p={[2, 0, 1]} v={[-1, 1, 0]} t0={-1} t1={3} color={C.secant} label="s" />
              <Dot3 p={[1, 1, 1]} color={C.point} label="(1, 1, 1)" />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "encontrar el corte",
        say: "r: (0, 0, 1) + t(1, 1, 0) y s: (2, 0, 1) + λ(−1, 1, 0). Mueve t y λ hasta que los dos puntos coincidan.",
        hint: "Iguala x e y: t = 2 − λ, t = λ.",
        lead: (
          <>
            r: (0, 0, 1) + t(1, 1, 0), s: (2, 0, 1) + λ(−1, 1, 0). Mueve <strong>t</strong> y <strong>λ</strong> hasta que los dos puntos coincidan.
          </>
        ),
        draw: (s, set, ink) => {
          const p: V3 = [s.t, s.t, 1];
          const q: V3 = [2 - s.l, s.l, 1];
          return (
            <Space label="Reto: corte de dos rectas" group>
              <Line3 p={[0, 0, 1]} v={[1, 1, 0]} t0={-1} t1={3} label="r" />
              <Line3 p={[2, 0, 1]} v={[-1, 1, 0]} t0={-1} t1={3} color={C.secant} label="s" />
              <Dot3 p={p} color={BLUE} />
              <Dot3 p={q} color={ink} />
              <Slider x0={330} w={120} y={90} min={-1} max={3} value={s.t} label="Parámetro t" color={BLUE} text={`t = ${es(s.t)}`} onChange={(t) => set((q2) => ({ ...q2, t }))} />
              <Slider x0={330} w={120} y={150} min={-1} max={3} value={s.l} label="Parámetro λ" color={ink} text={`λ = ${es(s.l)}`} onChange={(l) => set((q2) => ({ ...q2, l }))} />
            </Space>
          );
        },
      }}
    />
  );
}

/* ── n2b-58 · Haces de planos ── */
type SA = { a: number; checked: boolean };
const R0: V3 = [2, 0, 0];
const D58: V3 = [-1, 1, 1];
function HazPlane({ a, color }: { a: number; color: string }) {
  const w = cross([a, a + 1, -1], D58);
  const k = 2.5 / norm(w);
  return <Patch p={R0} u={[-1.5, 1.5, 1.5]} v={[w[0] * k, w[1] * k, w[2] * k]} a={-1} b={1} color={color} />;
}
export function R58Haces() {
  return (
    <FnLesson<SA>
      id="n2b-58"
      level={LEVEL}
      title="Haces de planos"
      initial={{ a: -2, checked: false }}
      validate={(raw) => ({ a: clamp((raw as Partial<SA>)?.a, -2, -3, 3), checked: (raw as Partial<SA>)?.checked === true })}
      check={(s) => checkHaz(s.a)}
      theory={[
        {
          eyebrow: "Explicar · haz secante",
          title: "Planos que comparten una recta",
          say: "Un haz de planos secantes es el conjunto de planos que contienen una misma recta: como las páginas de un libro abierto.",
          doubt: ["¿Cómo se escribe?", "Si r es el corte de π₁ y π₂, el haz es α π₁ + β π₂ = 0."],
          text: [<p key="0">r: x + y − 2 = 0, y − z = 0.</p>, <Formula key="1" tex="\alpha(x + y - 2) + \beta(y - z) = 0" />, <Note key="2" tone="blue">Cada razón α : β, un plano.</Note>],
          draw: (beat) => (
            <Space label="Haz de planos por una recta">
              {[-1, 0, 2].slice(0, beat + 1).map((a, i) => (
                <HazPlane key={a} a={a} color={[BLUE, C.secant, C.tangent][i]!} />
              ))}
              <Line3 p={R0} v={D58} t0={-1.8} t1={1.8} color={C.point} label="r" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · haz paralelo",
          title: "Planos paralelos",
          say: "Un haz de planos paralelos a Ax + By + Cz + D = 0 es Ax + By + Cz + k = 0, con k variable.",
          doubt: ["¿Por (1, 1, 1) y paralelo a 2x − y + z + 5 = 0?", "2 − 1 + 1 + k = 0: k = −2."],
          text: [<Formula key="0" tex="2x - y + z + k = 0" />, <p key="1">Misma normal (2, −1, 1).</p>, <p key="2">Por (1, 1, 1): k = −2.</p>],
          draw: () => (
            <Space label="Haz de planos paralelos">
              {[0, 1.2, 2.4].map((z, i) => (
                <Patch key={z} p={[0, 0, z]} u={[1, 0, 0]} v={[0, 1, 0]} a={-0.5} b={3} color={[BLUE, C.secant, C.tangent][i]!} />
              ))}
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · elegir",
          title: "Elegir un plano del haz",
          say: "Una condición más (pasar por un punto, ser paralelo a una recta…) fija la razón α : β y, con ella, un plano.",
          doubt: ["¿Por qué basta una?", "El haz depende de un solo parámetro: la razón α : β."],
          text: [<p key="0">Por (0, 1, 0):</p>, <p key="1">α(−1) + β(1) = 0.</p>, <p key="2">α = β = 1: x + 2y − z − 2 = 0.</p>],
          draw: () => (
            <Space label="Plano del haz por un punto">
              <HazPlane a={1} color={C.secant} />
              <Line3 p={R0} v={D58} t0={-1.8} t1={1.8} color={C.point} />
              <Dot3 p={[0, 1, 0]} color={C.tangent} label="(0, 1, 0)" />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "girar el plano del haz",
        say: "El haz es α(x + y − 2) + (y − z) = 0. Mueve α para girar el plano alrededor de r hasta que pase por (0, 1, 0).",
        hint: "Sustituye el punto: −α + 1 = 0.",
        lead: (
          <>
            Haz α(x + y − 2) + (y − z) = 0. Gira el plano con <strong>α</strong> hasta que pase por <strong>(0, 1, 0)</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Space label="Reto: plano de un haz" group>
            <HazPlane a={s.a} color={ink} />
            <Line3 p={R0} v={D58} t0={-1.8} t1={1.8} color={C.point} label="r" />
            <Dot3 p={[0, 1, 0]} color={C.tangent} label="(0, 1, 0)" />
            <Slider x0={330} w={120} y={110} min={-3} max={3} value={s.a} label="Parámetro α" color={ink} text={`α = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
          </Space>
        ),
      }}
    />
  );
}

/* ── n2b-59 · Problemas: construir rectas y planos ── */
type SV = { a: number; b: number; c: number; checked: boolean };
const P59: V3 = [1, 2, 3];
export function R59Construir() {
  return (
    <FnLesson<SV>
      id="n2b-59"
      level={LEVEL}
      title="Problemas: construir rectas y planos"
      initial={{ a: 1, b: 1, c: 0, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SV>;
        return { a: clamp(r.a, 1, -3, 3), b: clamp(r.b, 1, -3, 3), c: clamp(r.c, 0, -3, 3), checked: r.checked === true };
      }}
      check={(s) => checkPerpPlano([s.a, s.b, s.c])}
      theory={[
        {
          eyebrow: "Explicar · elegir",
          title: "Punto y vector",
          say: "Casi todos los problemas consisten en elegir bien un punto y un vector: director para una recta, normal para un plano.",
          doubt: ["¿Y si me dan una recta y un punto?", "El plano usa el punto de la recta, su director y el vector que va al punto."],
          text: [<p key="0">Recta: P + t v.</p>, <p key="1">Plano: n · (X − P) = 0.</p>, <Note key="2" tone="blue">Punto + vector adecuado.</Note>],
          draw: () => (
            <Space label="Punto y vector">
              <Dot3 p={P59} color={C.point} label="P" />
              <Arrow3 from={P59} to={[3, 1, 4]} color={BLUE} label="v" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · perpendicular",
          title: "Recta perpendicular a un plano",
          say: "Una recta perpendicular a un plano tiene como vector director la normal del plano.",
          doubt: ["¿Y un plano perpendicular a una recta?", "Al revés: la normal del plano es el director de la recta."],
          text: [<p key="0">π: 2x − y + z = 5.</p>, <Formula key="1" tex="\vec v = \vec n = (2, -1, 1)" />, <p key="2">r: (1, 2, 3) + t(2, −1, 1).</p>],
          draw: () => (
            <Space label="Recta perpendicular a un plano">
              <Patch p={[2, 1, 2]} u={[1, 2, 0]} v={[0, 1, 1]} a={-1.3} b={1.3} />
              <Line3 p={P59} v={[2, -1, 1]} t0={-1} t1={1.2} color={C.point} />
              <Dot3 p={P59} color={C.point} label="P" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · paralelo",
          title: "Plano paralelo por un punto",
          say: "Un plano paralelo a otro tiene la misma normal: solo cambia el término independiente, que sale del punto.",
          doubt: ["¿Paralelo a 2x − y + 3z = 4 por (1, 1, 1)?", "2 − 1 + 3 + D = 0: D = −4."],
          text: [<Formula key="0" tex="2x - y + 3z + D = 0" />, <p key="1">Por (1, 1, 1): D = −4.</p>, <Note key="2" tone="green">Misma normal, otro D.</Note>],
          draw: () => (
            <Space label="Plano paralelo">
              <Patch p={[0, 0, 1]} u={[1, 0, 0]} v={[0, 1, 0]} a={-0.5} b={3} color={BLUE} />
              <Patch p={[0, 0, 3]} u={[1, 0, 0]} v={[0, 1, 0]} a={-0.5} b={3} color={C.secant} />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "la recta perpendicular",
        say: "Construye la recta que pasa por P(1, 2, 3) y es perpendicular al plano 2x − y + z = 5: ajusta las componentes de su vector director.",
        hint: "El director tiene que ser proporcional a la normal del plano.",
        lead: (
          <>
            π: 2x − y + z = 5. Ajusta el director <strong>(a, b, c)</strong> de la recta por <strong>P(1, 2, 3)</strong> hasta que sea perpendicular a π.
          </>
        ),
        draw: (s, set, ink) => {
          const v: V3 = [s.a, s.b, s.c];
          const z = s.a === 0 && s.b === 0 && s.c === 0;
          return (
            <Space label="Reto: recta perpendicular a un plano" group>
              <Patch p={[2, 1, 2]} u={[1, 2, 0]} v={[0, 1, 1]} a={-1.3} b={1.3} />
              <Arrow3 from={[2, 1, 2]} to={[3.2, 0.4, 2.6]} color={C.muted} label="n" />
              {!z && <Line3 p={P59} v={v} t0={-1.4} t1={1.4} color={ink} />}
              {!z && <Arrow3 from={P59} to={at(P59, v, 0.5)} color={ink} width={2} />}
              <Dot3 p={P59} color={C.point} label="P" />
              <T x={390} y={30} size={13} bold color={ink}>{`v = (${es(s.a)}, ${es(s.b)}, ${es(s.c)})`}</T>
              <Slider x0={330} w={120} y={70} min={-3} max={3} value={s.a} label="Componente a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
              <Slider x0={330} w={120} y={115} min={-3} max={3} value={s.b} label="Componente b" color={ink} text={`b = ${es(s.b)}`} onChange={(b) => set((q) => ({ ...q, b }))} />
              <Slider x0={330} w={120} y={160} min={-3} max={3} value={s.c} label="Componente c" color={ink} text={`c = ${es(s.c)}`} onChange={(c) => set((q) => ({ ...q, c }))} />
            </Space>
          );
        },
      }}
    />
  );
}

/* ── n2b-60 · Problemas: intersecciones y paralelismo ── */
type SM = { m: number; checked: boolean };
const P60: V3 = [0, 0, 2];
export function R60Intersecciones() {
  return (
    <FnLesson<SM>
      id="n2b-60"
      level={LEVEL}
      title="Problemas: intersecciones y paralelismo"
      initial={{ m: -2, checked: false }}
      validate={(raw) => ({ m: clamp((raw as Partial<SM>)?.m, -2, -2, 5), checked: (raw as Partial<SM>)?.checked === true })}
      check={(s) => checkParalelaPlano(s.m)}
      theory={[
        {
          eyebrow: "Explicar · primero la posición",
          title: "Antes de calcular",
          say: "Antes de buscar un punto de corte, se decide la posición relativa con rangos o productos escalares: si no hay corte, no se busca.",
          doubt: ["¿Y si me piden el punto directamente?", "Se puede sustituir, pero si sale 0 = c, no hay corte."],
          text: [<p key="0">Recta y plano: n · v.</p>, <p key="1">Dos planos: rangos.</p>, <p key="2">Dos rectas: rangos con PQ.</p>],
          draw: () => (
            <Space label="Recta y plano">
              <Patch p={[0, 0, 0]} u={[1, 0, 1]} v={[0, 1, 1]} a={-1.2} b={2} />
              <Line3 p={P60} v={[1, 2, 0]} t0={-0.5} t1={1.5} />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · corte recta-plano",
          title: "Recta y plano",
          say: "r: x = 1 + t, y = 2t, z = −t y π: x + y + z = 7. Se sustituye y se despeja t.",
          doubt: ["¿Y el punto?", "Con t = 3 en la recta: (4, 6, −3)."],
          text: [<p key="0">1 + t + 2t − t = 7.</p>, <p key="1">2t = 6, t = 3.</p>, <p key="2">Corte: (4, 6, −3).</p>],
          draw: () => (
            <Space label="Corte de recta y plano">
              <Patch p={[0, 0, 1]} u={[1, 0, 0]} v={[0, 1, 0]} a={-0.5} b={3} color={C.secant} />
              <Line3 p={[1, 1, 0]} v={[0.2, 0.2, 1]} t0={-1} t1={3} />
              <Dot3 p={[1.2, 1.2, 1]} color={C.point} label="corte" />
            </Space>
          ),
        },
        {
          eyebrow: "Explicar · parámetro",
          title: "Posición según un parámetro",
          say: "Con un parámetro se busca el valor que anula n · v: para ese valor la recta es paralela (o contenida); para los demás, secante.",
          doubt: ["¿Paralela o contenida?", "Se comprueba si un punto de la recta está en el plano."],
          text: [<p key="0">v = (1, 2, m), π: x + y − z = 0.</p>, <Formula key="1" tex="\vec n\cdot\vec v = 3 - m" />, <p key="2">m = 3: paralela.</p>],
          draw: () => (
            <Space label="Recta paralela a un plano">
              <Patch p={[0, 0, 0]} u={[1, 0, 1]} v={[0, 1, 1]} a={-1.2} b={2} />
              <Arrow3 from={[1, 1, 2]} to={[1.6, 1.6, 1.4]} color={C.point} label="n" />
            </Space>
          ),
        },
      ]}
      reto={{
        title: "la recta paralela al plano",
        say: "r: (0, 0, 2) + t(1, 2, m) y π: x + y − z = 0. Mueve m hasta que la recta sea paralela al plano.",
        hint: "n = (1, 1, −1): haz n · v = 0.",
        lead: (
          <>
            r: (0, 0, 2) + t(1, 2, <strong>m</strong>), π: x + y − z = 0. Mueve <strong>m</strong> hasta que r sea <strong>paralela</strong> a π.
          </>
        ),
        draw: (s, set, ink) => {
          const v: V3 = [1, 2, s.m];
          const den = 3 - s.m;
          const tc = den !== 0 ? 2 / den : null;
          const cut = tc !== null && tc >= -1.5 && tc <= 2 ? at(P60, v, tc) : null;
          return (
            <Space label="Reto: recta paralela a un plano" group>
              <Patch p={[0, 0, 0]} u={[1, 0, 1]} v={[0, 1, 1]} a={-1.2} b={2} />
              <Line3 p={P60} v={v} t0={-1.5} t1={2} color={ink} label="r" />
              <Dot3 p={P60} color={ink} label="P" />
              {cut && <Box3 p={cut} />}
              {cut && <Dot3 p={cut} color={C.point} label="corte" />}
              <Slider x0={330} w={120} y={110} min={-2} max={5} value={s.m} label="Parámetro m" color={ink} text={`m = ${es(s.m)}`} onChange={(m) => set((q) => ({ ...q, m }))} />
            </Space>
          );
        },
      }}
    />
  );
}
