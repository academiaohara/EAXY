"use client";

import type { ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { zx, zy } from "./complejos-dibujo";
import { Arrow, Dot, Ellipse, GridPoint, LineEq, ParamCurve, StepHandle, VecPlane } from "./vec-dibujo";
import {
  A61,
  B61,
  checkAsintota,
  checkCentro,
  checkCircunferencia,
  checkFocosElipse,
  checkMediatriz,
  checkParabola,
  type Check,
  type V,
} from "./geo1b";

const vec = (v: unknown, fb: V): V => (Array.isArray(v) ? [Math.round(num(v[0], fb[0], -5, 5)), Math.round(num(v[1], fb[1], -5, 5))] : fb);
const Seg = ({ p, q, color = C.muted, dashed = true }: { p: V; q: V; color?: string; dashed?: boolean }) => (
  <line x1={zx(p[0])} y1={zy(p[1])} x2={zx(q[0])} y2={zy(q[1])} stroke={color} strokeWidth={1.6} strokeDasharray={dashed ? "5 4" : undefined} pointerEvents="none" />
);
const Circle = ({ c, r, color = C.curve, dashed = false }: { c: V; r: number; color?: string; dashed?: boolean }) => (
  <ParamCurve x={(t) => c[0] + r * Math.cos(t)} y={(t) => c[1] + r * Math.sin(t)} t0={0} t1={2 * Math.PI} color={color} dashed={dashed} />
);
const Hyperbola = ({ a, b, color = C.curve }: { a: number; b: number; color?: string }) => (
  <>
    <ParamCurve x={(t) => a * Math.cosh(t)} y={(t) => b * Math.sinh(t)} t0={-2} t1={2} color={color} />
    <ParamCurve x={(t) => -a * Math.cosh(t)} y={(t) => b * Math.sinh(t)} t0={-2} t1={2} color={color} />
  </>
);
const Parabola = ({ p, color = C.curve }: { p: number; color?: string }) => <ParamCurve x={(t) => (t * t) / (4 * p)} y={(t) => t} t0={-7} t1={7} color={color} />;

type TheoryPage = { eyebrow: string; title: string; text: ReactNode[]; draw: (beat: number) => ReactNode; say: string; doubt: [string, string] };

/** Esqueleto común: tres hojas de teoría y el reto con su estado. */
function ConicLesson<S extends { checked: boolean }>({
  id,
  title,
  initial,
  validate,
  check,
  theory,
  reto,
}: {
  id: string;
  title: string;
  initial: S;
  validate: (raw: unknown) => S;
  check: (s: S) => Check;
  theory: TheoryPage[];
  reto: { title: string; say: string; hint: string; lead: ReactNode; aria: string; draw: (s: S, set: (f: (s: S) => S) => void, ink: string, solved: boolean) => ReactNode };
}) {
  const [state, setState] = useNotebookState(id, initial, validate);
  const result = state.checked ? check(state) : null;
  const solved = result?.ok === true;
  const ink = solved ? C.tangent : C.point;
  const pages: NotebookPage[] = [
    ...theory.map((t) => ({ title: t.title, beats: 3, tutor: { say: [t.say], doubts: [{ id: "duda", label: t.doubt[0], message: t.doubt[1] }] } })),
    { title: `Reto: ${reto.title}`, done: solved, tutor: { say: [reto.say], doubts: [{ id: "pista", label: "Dame una pista", message: reto.hint }] } },
  ];
  const set = (f: (s: S) => S) => setState((s) => ({ ...f(s), checked: false }));

  return (
    <Notebook lessonId={id} title={title} level="1.º de Bachillerato" pages={pages} onReset={() => setState(initial)}>
      {(page, beat) => {
        const t = theory[page];
        if (t)
          return (
            <>
              <PageHeading eyebrow={t.eyebrow}>{t.title}</PageHeading>
              <div className="nb-columns">
                <div>
                  {t.text.map((node, i) => (
                    <Reveal key={i} at={i} beat={beat}>
                      {node}
                    </Reveal>
                  ))}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={t.title}>
                    <VecPlane xy>{t.draw(beat)}</VecPlane>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">{reto.title.charAt(0).toUpperCase() + reto.title.slice(1)}</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">{reto.lead}</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label={reto.aria} data-notebook-interactive="true">
                  <VecPlane xy>{reto.draw(state, set, ink, solved)}</VecPlane>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

/* ── n1b-61 · Traslaciones, mediatriz y bisectriz ── */
type S61 = { P: V; Q: V; checked: boolean };
export function G61Mediatriz() {
  return (
    <ConicLesson<S61>
      id="n1b-61"
      title="Traslaciones, mediatriz y bisectriz"
      initial={{ P: [2, -1], Q: [-2, 0], checked: false }}
      validate={(raw) => {
        const s = (raw ?? {}) as Partial<S61>;
        return { P: vec(s.P, [2, -1]), Q: vec(s.Q, [-2, 0]), checked: s.checked === true };
      }}
      check={(s) => checkMediatriz(s.P, s.Q)}
      theory={[
        {
          eyebrow: "Explicar · traslaciones",
          title: "Trasladar una recta",
          say: "Trasladar con el vector t = (a, b) es sumar t a cada punto: la recta cambia de sitio pero no de dirección.",
          doubt: ["¿Qué cambia en la ecuación?", "Solo el término independiente: la recta trasladada es paralela."],
          text: [
            <p key="0">r: 2x − y + 1 = 0, trasladada con t = (3, 1).</p>,
            <Formula key="1" tex="2(x - 3) - (y - 1) + 1 = 0" />,
            <Formula key="2" tex="2x - y - 4 = 0" />,
          ],
          draw: (beat) => (
            <>
              <LineEq a={2} b={-1} c={-1} color={C.curve} />
              {beat >= 1 && <LineEq a={2} b={-1} c={4} color={C.point} />}
              {beat >= 1 && <Arrow from={[0, 1]} to={[3, 2]} color={C.secant} name="t" />}
            </>
          ),
        },
        {
          eyebrow: "Explicar · mediatriz",
          title: "Mediatriz de un segmento",
          say: "La mediatriz de AB es el conjunto de puntos que están a la misma distancia de A y de B.",
          doubt: ["¿Cómo se calcula?", "Igualando d(P, A) = d(P, B) y simplificando: los cuadrados se van y queda una recta."],
          text: [
            <p key="0">A(0, 0) y B(4, 2).</p>,
            <Formula key="1" tex="x^2 + y^2 = (x - 4)^2 + (y - 2)^2" />,
            <Formula key="2" tex="2x + y - 5 = 0" />,
          ],
          draw: (beat) => (
            <>
              <Seg p={[0, 0]} q={[4, 2]} color={C.ink} dashed={false} />
              <Dot z={[0, 0]} name="A" color={C.ink} />
              <Dot z={[4, 2]} name="B" color={C.ink} />
              {beat >= 1 && <LineEq a={2} b={1} c={5} color={C.point} />}
              {beat >= 2 && <Dot z={[2, 1]} name="M" color={C.secant} />}
            </>
          ),
        },
        {
          eyebrow: "Explicar · bisectriz",
          title: "Bisectrices de dos rectas",
          say: "La bisectriz es el lugar de los puntos que equidistan de dos rectas. Hay dos, perpendiculares entre sí.",
          doubt: ["¿Por qué dos?", "Al quitar el valor absoluto aparecen dos signos: una bisectriz por cada par de ángulos."],
          text: [
            <p key="0">Rectas y = 0 y x = 0.</p>,
            <Formula key="1" tex="|y| = |x|" />,
            <p key="2">Bisectrices: y = x e y = −x.</p>,
          ],
          draw: (beat) => (
            <>
              <LineEq a={0} b={1} c={0} color={C.curve} width={3} />
              <LineEq a={1} b={0} c={0} color={C.curve} width={3} />
              {beat >= 1 && <LineEq a={1} b={-1} c={0} color={C.point} dashed />}
              {beat >= 2 && <LineEq a={1} b={1} c={0} color={C.point} dashed />}
            </>
          ),
        },
      ]}
      reto={{
        title: "puntos que equidistan",
        say: "Coloca dos puntos distintos, cada uno a la misma distancia de A que de B.",
        hint: "El punto medio de AB es (−1, −1) y AB es perpendicular a la mediatriz.",
        aria: "Reto: puntos de la mediatriz",
        lead: (
          <>
            Arrastra <strong>P</strong> y <strong>Q</strong> a dos puntos distintos que estén a la <strong>misma distancia</strong> de A(−3, 1) que de B(1, −3).
          </>
        ),
        draw: (s, set, ink) => (
          <>
            <Dot z={A61} name="A" color={C.ink} />
            <Dot z={B61} name="B" color={C.ink} />
            {[s.P, s.Q].map((p, i) => (
              <g key={i}>
                <Seg p={p} q={A61} color={C.curve} />
                <Seg p={p} q={B61} color={C.secant} />
              </g>
            ))}
            <GridPoint z={s.P} label="Punto P" color={ink} onChange={(P) => set((st) => ({ ...st, P }))} />
            <GridPoint z={s.Q} label="Punto Q" color={ink} onChange={(Q) => set((st) => ({ ...st, Q }))} />
          </>
        ),
      }}
    />
  );
}

/* ── n1b-62 · La circunferencia ── */
type S62 = { c: V; r: number; checked: boolean };
export function G62Circunferencia() {
  return (
    <ConicLesson<S62>
      id="n1b-62"
      title="La circunferencia"
      initial={{ c: [0, 0], r: 1, checked: false }}
      validate={(raw) => {
        const s = (raw ?? {}) as Partial<S62>;
        return { c: vec(s.c, [0, 0]), r: Math.round(num(s.r, 1, 1, 5)), checked: s.checked === true };
      }}
      check={(s) => checkCircunferencia(s.c, s.r)}
      theory={[
        {
          eyebrow: "Explicar · lugar geométrico",
          title: "Los puntos a distancia r del centro",
          say: "La circunferencia de centro (a, b) y radio r son los puntos a distancia r del centro: (x − a)² + (y − b)² = r².",
          doubt: ["¿Y el círculo?", "Es la región de dentro: (x − a)² + (y − b)² ≤ r²."],
          text: [<p key="0">Centro (1, −2), radio 3.</p>, <Formula key="1" tex="(x - 1)^2 + (y + 2)^2 = 9" />, <Note key="2" tone="blue">Fíjate en los signos: y + 2 porque b = −2.</Note>],
          draw: (beat) => (
            <>
              <Dot z={[1, -2]} name="C" color={C.ink} />
              {beat >= 1 && <Circle c={[1, -2]} r={3} />}
              {beat >= 1 && <Seg p={[1, -2]} q={[4, -2]} color={C.point} dashed={false} />}
            </>
          ),
        },
        {
          eyebrow: "Explicar · forma general",
          title: "Ecuación general",
          say: "Desarrollando los cuadrados sale x² + y² + Dx + Ey + F = 0, con D = −2a, E = −2b y F = a² + b² − r².",
          doubt: ["¿Siempre es una circunferencia?", "Solo si a² + b² − F > 0: si no, el radio no existe."],
          text: [<Formula key="0" tex="(x - 1)^2 + (y + 2)^2 = 9" />, <Formula key="1" tex="x^2 + y^2 - 2x + 4y - 4 = 0" />, <Note key="2" tone="green">Los coeficientes de x² e y² son iguales y no hay término en xy.</Note>],
          draw: () => <Circle c={[1, -2]} r={3} />,
        },
        {
          eyebrow: "Explicar · de vuelta",
          title: "De la forma general al centro y el radio",
          say: "Se recupera el centro con a = −D/2, b = −E/2 y el radio con r = √(a² + b² − F).",
          doubt: ["¿Y completando cuadrados?", "Es otra forma de hacer lo mismo: x² + 6x = (x + 3)² − 9."],
          text: [<p key="0">x² + y² + 6x − 2y + 1 = 0</p>, <Formula key="1" tex="a = -3,\quad b = 1" />, <Formula key="2" tex="r = \sqrt{9 + 1 - 1} = 3" />],
          draw: (beat) => (
            <>
              {beat >= 1 && <Dot z={[-3, 1]} name="(−3, 1)" color={C.ink} />}
              {beat >= 2 && <Circle c={[-3, 1]} r={3} />}
            </>
          ),
        },
      ]}
      reto={{
        title: "x² + y² − 4x + 2y − 4 = 0",
        say: "Arrastra el centro y el extremo del radio hasta dibujar la circunferencia x² + y² − 4x + 2y − 4 = 0.",
        hint: "a = −(−4)/2 y b = −2/2. El radio sale de r² = a² + b² − F.",
        aria: "Reto: dibujar una circunferencia dada su ecuación general",
        lead: (
          <>
            Arrastra el <strong>centro</strong> y el <strong>extremo del radio</strong> hasta dibujar x² + y² − 4x + 2y − 4 = 0.
          </>
        ),
        draw: (s, set, ink) => (
          <>
            <Circle c={s.c} r={s.r} color={ink} />
            <Seg p={s.c} q={[s.c[0] + s.r, s.c[1]]} color={ink} dashed={false} />
            <GridPoint z={s.c} label="Centro" color={ink} onChange={(c) => set((st) => ({ ...st, c }))} />
            <StepHandle base={s.c} dir={[1, 0]} k={s.r} min={1} max={5} label="Extremo del radio" color={C.secant} onChange={(r) => set((st) => ({ ...st, r }))} />
          </>
        ),
      }}
    />
  );
}

/* ── n1b-63 · La elipse ── */
type S63 = { f1: V; f2: V; checked: boolean };
export function G63Elipse() {
  return (
    <ConicLesson<S63>
      id="n1b-63"
      title="La elipse"
      initial={{ f1: [1, 1], f2: [-1, 1], checked: false }}
      validate={(raw) => {
        const s = (raw ?? {}) as Partial<S63>;
        return { f1: vec(s.f1, [1, 1]), f2: vec(s.f2, [-1, 1]), checked: s.checked === true };
      }}
      check={(s) => checkFocosElipse(s.f1, s.f2)}
      theory={[
        {
          eyebrow: "Explicar · definición",
          title: "Suma de distancias constante",
          say: "La elipse es el lugar de los puntos cuya suma de distancias a dos puntos fijos, los focos, es constante: 2a.",
          doubt: ["¿Cómo se dibuja?", "Con una cuerda de longitud 2a atada a los dos focos y un lápiz que la tense."],
          text: [<p key="0">Focos F(−3, 0) y F&apos;(3, 0), suma 10.</p>, <p key="1">Cualquier punto P de la elipse: PF + PF&apos; = 10.</p>, <Note key="2" tone="blue">En (0, 4): 5 + 5 = 10.</Note>],
          draw: (beat) => (
            <>
              <Ellipse a={5} b={4} />
              <Dot z={[-3, 0]} name="F" color={C.secant} />
              <Dot z={[3, 0]} name="F'" color={C.secant} />
              {beat >= 1 && <Seg p={[-3, 0]} q={[0, 4]} color={C.point} dashed={false} />}
              {beat >= 1 && <Seg p={[3, 0]} q={[0, 4]} color={C.point} dashed={false} />}
            </>
          ),
        },
        {
          eyebrow: "Explicar · ecuación",
          title: "Ecuación reducida",
          say: "Con centro en el origen y focos en el eje X: x²/a² + y²/b² = 1, con a ≥ b y c² = a² − b².",
          doubt: ["¿Qué son a y b?", "Los semiejes: a, la mitad del eje mayor; b, la del menor."],
          text: [<Formula key="0" tex="\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1" />, <Formula key="1" tex="c^2 = a^2 - b^2" />, <Note key="2" tone="green">Los focos están en (±c, 0).</Note>],
          draw: () => <Ellipse a={5} b={4} />,
        },
        {
          eyebrow: "Explicar · excentricidad",
          title: "Excentricidad",
          say: "La excentricidad e = c/a mide lo achatada que está: entre 0 (circunferencia) y casi 1 (muy alargada).",
          doubt: ["¿Y si e = 0?", "c = 0: los focos coinciden con el centro y es una circunferencia."],
          text: [<p key="0">x²/25 + y²/16 = 1: c = 3, e = 0,6.</p>, <p key="1">x²/25 + y²/4 = 1: c = √21, e ≈ 0,92.</p>, <Note key="2" tone="blue">Más excentricidad, más alargada.</Note>],
          draw: (beat) => (beat >= 1 ? <Ellipse a={5} b={2} color={C.point} /> : <Ellipse a={5} b={4} />),
        },
      ]}
      reto={{
        title: "los focos",
        say: "La curva es x²/25 + y²/9 = 1. Coloca sus dos focos.",
        hint: "c² = a² − b² = 25 − 9.",
        aria: "Reto: focos de la elipse",
        lead: (
          <>
            La curva es <strong>x²/25 + y²/9 = 1</strong>. Arrastra los dos puntos a sus <strong>focos</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <>
            <Ellipse a={5} b={3} />
            <GridPoint z={s.f1} label="Foco 1" color={ink} onChange={(f1) => set((st) => ({ ...st, f1 }))} />
            <GridPoint z={s.f2} label="Foco 2" color={ink} onChange={(f2) => set((st) => ({ ...st, f2 }))} />
          </>
        ),
      }}
    />
  );
}

/* ── n1b-64 · La hipérbola ── */
type S64 = { P: V; checked: boolean };
export function G64Hiperbola() {
  return (
    <ConicLesson<S64>
      id="n1b-64"
      title="La hipérbola"
      initial={{ P: [2, 1], checked: false }}
      validate={(raw) => {
        const s = (raw ?? {}) as Partial<S64>;
        return { P: vec(s.P, [2, 1]), checked: s.checked === true };
      }}
      check={(s) => checkAsintota(s.P)}
      theory={[
        {
          eyebrow: "Explicar · definición",
          title: "Diferencia de distancias constante",
          say: "La hipérbola es el lugar de los puntos cuya diferencia de distancias a los dos focos es constante, en valor absoluto: 2a.",
          doubt: ["¿Por qué dos ramas?", "Una rama está más cerca de un foco y la otra, del otro."],
          text: [<p key="0">Focos (±5, 0) y diferencia 6.</p>, <Formula key="1" tex="|PF - PF'| = 2a = 6" />, <Note key="2" tone="blue">Tiene dos ramas separadas.</Note>],
          draw: () => (
            <>
              <Hyperbola a={3} b={4} />
              <Dot z={[-5, 0]} name="F" color={C.secant} />
              <Dot z={[5, 0]} name="F'" color={C.secant} dx={-8} />
            </>
          ),
        },
        {
          eyebrow: "Explicar · ecuación",
          title: "Ecuación reducida",
          say: "x²/a² − y²/b² = 1, con c² = a² + b². Aquí los focos están más lejos del centro que los vértices.",
          doubt: ["¿Por qué más?", "c² = a² + b² > a²: los focos quedan fuera de los vértices."],
          text: [<Formula key="0" tex="\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1" />, <Formula key="1" tex="c^2 = a^2 + b^2" />, <Note key="2" tone="green">Signo menos y c² con suma: al revés que la elipse.</Note>],
          draw: () => <Hyperbola a={3} b={4} />,
        },
        {
          eyebrow: "Explicar · asíntotas",
          title: "Asíntotas",
          say: "Las ramas se acercan a dos rectas sin tocarlas: las asíntotas y = ±(b/a)x.",
          doubt: ["¿Cómo se dibujan?", "Son las diagonales del rectángulo de lados 2a y 2b centrado en el origen."],
          text: [<p key="0">x²/4 − y² = 1: a = 2, b = 1.</p>, <Formula key="1" tex="y = \pm\tfrac12 x" />, <Note key="2" tone="blue">Diagonales del rectángulo 4 × 2.</Note>],
          draw: (beat) => (
            <>
              <Hyperbola a={2} b={1} />
              {beat >= 1 && <LineEq a={1} b={-2} c={0} color={C.secant} dashed />}
              {beat >= 1 && <LineEq a={1} b={2} c={0} color={C.secant} dashed />}
            </>
          ),
        },
      ]}
      reto={{
        title: "una asíntota",
        say: "La curva es x²/9 − y²/16 = 1. Arrastra P para que la recta OP sea una de sus asíntotas.",
        hint: "Pendiente ±b/a, con a = 3 y b = 4.",
        aria: "Reto: asíntota de la hipérbola",
        lead: (
          <>
            La curva es <strong>x²/9 − y²/16 = 1</strong>. Arrastra P para que la recta OP sea una de sus <strong>asíntotas</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <>
            <Hyperbola a={3} b={4} />
            {(s.P[0] !== 0 || s.P[1] !== 0) && <LineEq a={s.P[1]} b={-s.P[0]} c={0} color={ink} dashed />}
            <GridPoint z={s.P} label="Punto P" color={ink} onChange={(P) => set((st) => ({ ...st, P }))} />
          </>
        ),
      }}
    />
  );
}

/* ── n1b-65 · La parábola ── */
type S65 = { f: V; d: number; checked: boolean };
export function G65Parabola() {
  return (
    <ConicLesson<S65>
      id="n1b-65"
      title="La parábola"
      initial={{ f: [1, 1], d: -1, checked: false }}
      validate={(raw) => {
        const s = (raw ?? {}) as Partial<S65>;
        return { f: vec(s.f, [1, 1]), d: Math.round(num(s.d, -1, -5, 0)), checked: s.checked === true };
      }}
      check={(s) => checkParabola(s.f, s.d)}
      theory={[
        {
          eyebrow: "Explicar · definición",
          title: "Equidistar de un punto y de una recta",
          say: "La parábola es el lugar de los puntos que equidistan de un punto, el foco, y de una recta, la directriz.",
          doubt: ["¿Dónde está el vértice?", "A mitad de camino entre el foco y la directriz."],
          text: [<p key="0">Foco (1, 0) y directriz x = −1.</p>, <p key="1">El punto (1, 2) está a 2 del foco y a 2 de la directriz.</p>, <Note key="2" tone="blue">Su ecuación es y² = 4x.</Note>],
          draw: (beat) => (
            <>
              <Parabola p={1} />
              <Dot z={[1, 0]} name="F" color={C.secant} />
              <LineEq a={1} b={0} c={-1} color={C.secant} dashed />
              {beat >= 1 && <Seg p={[1, 2]} q={[1, 0]} color={C.point} dashed={false} />}
              {beat >= 1 && <Seg p={[1, 2]} q={[-1, 2]} color={C.point} dashed={false} />}
            </>
          ),
        },
        {
          eyebrow: "Explicar · ecuación",
          title: "Ecuación reducida",
          say: "Con vértice en el origen y eje horizontal: y² = 4fx, foco (f, 0) y directriz x = −f.",
          doubt: ["¿Y si se escribe y² = 2px?", "Es lo mismo con p = 2f: foco (p/2, 0)."],
          text: [<Formula key="0" tex="y^2 = 4fx" />, <p key="1">y² = 12x: 4f = 12, f = 3.</p>, <Formula key="2" tex="F(3, 0),\quad x = -3" />],
          draw: () => (
            <>
              <Parabola p={3} />
              <Dot z={[3, 0]} name="F" color={C.secant} />
              <LineEq a={1} b={0} c={-3} color={C.secant} dashed />
            </>
          ),
        },
        {
          eyebrow: "Explicar · orientación",
          title: "Eje vertical",
          say: "Si el eje es vertical, se intercambian x e y: x² = 4fy, foco (0, f) y directriz y = −f.",
          doubt: ["¿Y si f < 0?", "La parábola se abre hacia el otro lado."],
          text: [<Formula key="0" tex="x^2 = 4fy" />, <p key="1">x² = 4y: foco (0, 1), directriz y = −1.</p>, <Note key="2" tone="green">Es la parábola y = x²/4 de las funciones.</Note>],
          draw: () => (
            <>
              <ParamCurve x={(t) => t} y={(t) => (t * t) / 4} t0={-5} t1={5} />
              <Dot z={[0, 1]} name="F" color={C.secant} />
              <LineEq a={0} b={1} c={-1} color={C.secant} dashed />
            </>
          ),
        },
      ]}
      reto={{
        title: "foco y directriz de y² = 8x",
        say: "La curva es y² = 8x. Coloca su foco y su directriz.",
        hint: "4f = 8.",
        aria: "Reto: foco y directriz de la parábola",
        lead: (
          <>
            La curva es <strong>y² = 8x</strong>. Arrastra el <strong>foco</strong> y la <strong>directriz</strong> a su sitio.
          </>
        ),
        draw: (s, set, ink) => (
          <>
            <Parabola p={2} />
            <LineEq a={1} b={0} c={s.d} color={C.secant} dashed />
            <GridPoint z={s.f} label="Foco" color={ink} onChange={(f) => set((st) => ({ ...st, f }))} />
            <StepHandle base={[0, -4]} dir={[1, 0]} k={s.d} min={-5} max={0} label="Directriz" color={C.secant} onChange={(d) => set((st) => ({ ...st, d }))} />
          </>
        ),
      }}
    />
  );
}

/* ── n1b-66 · Cónicas con centro fuera del origen ── */
type S66 = { c: V; checked: boolean };
export function G66Trasladadas() {
  return (
    <ConicLesson<S66>
      id="n1b-66"
      title="Cónicas con centro fuera del origen"
      initial={{ c: [1, -1], checked: false }}
      validate={(raw) => {
        const s = (raw ?? {}) as Partial<S66>;
        return { c: vec(s.c, [1, -1]), checked: s.checked === true };
      }}
      check={(s) => checkCentro(s.c)}
      theory={[
        {
          eyebrow: "Explicar · trasladar",
          title: "Trasladar una cónica",
          say: "Para llevar el centro (o el vértice) a (h, k) se cambia x por x − h e y por y − k.",
          doubt: ["¿Por qué menos?", "Porque el punto (h, k) tiene que hacer 0 los paréntesis."],
          text: [<Formula key="0" tex="\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1" />, <p key="1">Centro en (2, −1):</p>, <Formula key="2" tex="\dfrac{(x - 2)^2}{9} + \dfrac{(y + 1)^2}{4} = 1" />],
          draw: (beat) => (
            <>
              <Ellipse a={3} b={2} color={C.muted} />
              {beat >= 1 && <Ellipse h={2} k={-1} a={3} b={2} color={C.point} />}
              {beat >= 1 && <Arrow from={[0, 0]} to={[2, -1]} color={C.secant} />}
            </>
          ),
        },
        {
          eyebrow: "Explicar · otras cónicas",
          title: "Circunferencias, hipérbolas y parábolas",
          say: "Lo mismo vale para todas: (x − h)² + (y − k)² = r², (x − h)²/a² − (y − k)²/b² = 1, (y − k)² = 4f(x − h).",
          doubt: ["¿Cambian los focos?", "Se trasladan igual: se suman h y k a sus coordenadas."],
          text: [<Formula key="0" tex="(y - 1)^2 = 4(x + 2)" />, <p key="1">Vértice (−2, 1), foco (−1, 1).</p>, <Note key="2" tone="blue">Directriz x = −3.</Note>],
          draw: () => <ParamCurve x={(t) => -2 + ((t - 1) * (t - 1)) / 4} y={(t) => t} t0={-5} t1={7} />,
        },
        {
          eyebrow: "Explicar · reconocer",
          title: "¿Qué cónica es?",
          say: "En Ax² + Cy² + Dx + Ey + F = 0: A = C, circunferencia; mismo signo, elipse; signos distintos, hipérbola; si falta uno de los cuadrados, parábola.",
          doubt: ["¿Y el centro?", "Completando cuadrados."],
          text: [<p key="0">4x² + 9y² − 16x = 20: elipse.</p>, <p key="1">x² − y² = 1: hipérbola.</p>, <p key="2">y² − 4x = 0: parábola.</p>],
          draw: (beat) => (beat === 0 ? <Ellipse h={2} a={3} b={2} /> : beat === 1 ? <Hyperbola a={1} b={1} /> : <Parabola p={1} />),
        },
      ]}
      reto={{
        title: "(x + 1)²/9 + (y − 1)²/4 = 1",
        say: "Arrastra el centro de la elipse x²/9 + y²/4 = 1 hasta que su ecuación sea (x + 1)²/9 + (y − 1)²/4 = 1.",
        hint: "x + 1 = x − (−1).",
        aria: "Reto: trasladar una elipse",
        lead: (
          <>
            Arrastra el <strong>centro</strong> de la elipse hasta que su ecuación sea <strong>(x + 1)²/9 + (y − 1)²/4 = 1</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <>
            <Ellipse h={s.c[0]} k={s.c[1]} a={3} b={2} color={ink} />
            <GridPoint z={s.c} label="Centro" color={ink} onChange={(c) => set((st) => ({ ...st, c }))} />
          </>
        ),
      }}
    />
  );
}
