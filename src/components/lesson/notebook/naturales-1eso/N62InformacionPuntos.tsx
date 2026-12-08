"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Dot } from "./geo";
import { Axes, plane } from "./graficas";

const E = { u: 40, ox: 60, oy: 270 };
const ep = plane(E.u, E.u, E.ox, E.oy);
const PEOPLE = [
  { n: "Ana", x: 2, y: 2 },
  { n: "Bea", x: 3, y: 4 },
  { n: "Carlos", x: 6, y: 5 },
  { n: "Dani", x: 7, y: 4 },
];

const R = { u: 30, ox: 60, oy: 285 };
const rp = plane(R.u, R.u, R.ox, R.oy);
/** Motos conocidas: precio en el eje X y velocidad máxima en el eje Y. */
export const MOTOS = [
  { n: "A", x: 2, y: 6 },
  { n: "B", x: 4, y: 3 },
  { n: "C", x: 6, y: 7 },
  { n: "D", x: 8, y: 5 },
];

type P = [number, number];
type State = { e: P; f: P; checked: boolean };
const INITIAL: State = { e: [9, 1], f: [10, 2], checked: false };
const clampP = (p: unknown, d: P): P => {
  const q = Array.isArray(p) ? p : [];
  return [Math.round(num(q[0], d[0], 1, 10)), Math.round(num(q[1], d[1], 1, 8))];
};
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { e: clampP(s.e, INITIAL.e), f: clampP(s.f, INITIAL.f), checked: s.checked === true };
};

/**
 * Reto: E cuesta lo mismo que B y es tan rápida como C → (4, 7).
 * F es más barata que A y tan lenta como B → x < 2, y = 3.
 */
export function checkMotos(e: P, f: P) {
  if (e[0] !== 4) return { ok: false, message: "E no cuesta lo mismo que B: tiene que estar en la misma vertical." };
  if (e[1] !== 7) return { ok: false, message: "E no es tan rápida como C: tiene que estar a la misma altura." };
  if (f[1] !== 3) return { ok: false, message: "F no es tan lenta como B: tiene que estar a la misma altura." };
  if (f[0] >= 2) return { ok: false, message: "F no es más barata que A: tiene que quedar a su izquierda." };
  return { ok: true, message: "Conseguido: E en la vertical de B y a la altura de C; F a la izquierda de A y a la altura de B." };
}

export default function N62InformacionPuntos() {
  const [state, setState] = useNotebookState("n1e-62", INITIAL, validate);
  const result = state.checked ? checkMotos(state.e, state.f) : null;

  const pages: NotebookPage[] = [
    {
      title: "Dos variables en un diagrama",
      beats: 3,
      tutor: {
        say: ["Cada punto es una persona: su abscisa es la edad y su ordenada, la estatura."],
        doubts: [
          {
            id: "comparar",
            label: "¿Cómo comparo dos puntos?",
            message: "Más arriba, más alto. Más a la derecha, mayor.",
          },
        ],
      },
    },
    {
      title: "Situar un punto nuevo",
      beats: 2,
      tutor: {
        say: ["Si sabes cómo se compara un dato nuevo con los demás, puedes situarlo sin conocer sus números."],
        doubts: [
          {
            id: "zona",
            label: "¿Por qué sale una zona?",
            message: "«Más cara que C» deja todo lo que está a la derecha de C; «más lenta que A», todo lo que está por debajo de A.",
          },
        ],
      },
    },
    {
      title: "Reto: dos motos nuevas",
      done: result?.ok === true,
      tutor: {
        say: ["Arrastra E y F según lo que se sabe de ellas."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Mismo precio: misma vertical. Misma velocidad: misma altura.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-62"
      title="Información mediante puntos"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · qué mide cada eje">Dos variables en un diagrama</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Antes de mirar los puntos, se lee qué mide cada eje: aquí, la <strong>edad</strong> en horizontal y la <strong>estatura</strong> en vertical.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El más alto es el punto que está más arriba: Carlos. La mayor es la que está más a la derecha: Dani.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Bea y Dani están a la misma altura: miden lo mismo, pero Dani es mayor.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama de edad y estatura de cuatro personas">
                    <Axes ux={E.u} ox={E.ox} oy={E.oy} x0={0} x1={9} y0={0} y1={6} xLabel="edad" yLabel="estatura" />
                    {beat >= 2 && <line x1={ep.px(0)} x2={ep.px(9)} y1={ep.py(4)} y2={ep.py(4)} stroke={C.tangent} strokeWidth={2} strokeDasharray="6 4" />}
                    {beat >= 1 &&
                      PEOPLE.map((p) => (
                        <Dot key={p.n} x={ep.px(p.x)} y={ep.py(p.y)} name={p.n} color={p.n === "Carlos" || p.n === "Dani" ? C.secant : C.curve} />
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · comparar con los demás">Situar un punto nuevo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cuatro motos: el precio en horizontal y la velocidad máxima en vertical.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una moto más cara que C y más lenta que A tiene que estar a la derecha de C y por debajo de A: en la zona sombreada.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama de precio y velocidad de cuatro motos">
                    {beat >= 1 && <rect x={rp.px(6)} y={rp.py(6)} width={4 * R.u} height={6 * R.u} fill={`${C.secant}33`} />}
                    <Axes ux={R.u} ox={R.ox} oy={R.oy} x0={0} x1={10} y0={0} y1={8} xLabel="precio" yLabel="velocidad" />
                    {beat >= 1 && (
                      <>
                        <line x1={rp.px(6)} x2={rp.px(6)} y1={rp.py(8)} y2={rp.py(0)} stroke={C.secant} strokeDasharray="6 4" />
                        <line x1={rp.px(0)} x2={rp.px(10)} y1={rp.py(6)} y2={rp.py(6)} stroke={C.secant} strokeDasharray="6 4" />
                      </>
                    )}
                    {MOTOS.map((m) => (
                      <Dot key={m.n} x={rp.px(m.x)} y={rp.py(m.y)} name={m.n} color={C.curve} />
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const mover = (key: "e" | "f") => (mx: number, my: number) =>
          setState((s) => ({ ...s, [key]: [Math.max(1, Math.min(10, Math.round(rp.unx(mx)))), Math.max(1, Math.min(8, Math.round(rp.uny(my))))] as P, checked: false }));
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Dos motos nuevas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Coloca las dos motos nuevas:</p>
                <ul>
                  <li>
                    <strong>E</strong> cuesta lo mismo que B y es tan rápida como C.
                  </li>
                  <li>
                    <strong>F</strong> es más barata que A y tan lenta como B.
                  </li>
                </ul>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: diagrama de motos con dos puntos móviles">
                  <Axes ux={R.u} ox={R.ox} oy={R.oy} x0={0} x1={10} y0={0} y1={8} xLabel="precio" yLabel="velocidad" />
                  {MOTOS.map((m) => (
                    <Dot key={m.n} x={rp.px(m.x)} y={rp.py(m.y)} name={m.n} color={C.curve} />
                  ))}
                  {(["e", "f"] as const).map((k) => {
                    const [x, y] = state[k];
                    const color = solved ? C.tangent : C.point;
                    return (
                      <g key={k}>
                        <text x={rp.px(x) + 12} y={rp.py(y) - 10} fontSize={15} fontWeight={600} fill={color} pointerEvents="none">
                          {k.toUpperCase()}
                        </text>
                        <DraggablePoint x={rp.px(x)} y={rp.py(y)} label={k.toUpperCase()} color={color} step={R.u} onMove={mover(k)} />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
