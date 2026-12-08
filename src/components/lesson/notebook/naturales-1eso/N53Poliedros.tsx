"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { IsoCube } from "./shared";
import { solid, Solid } from "./solidos";

/** Reto: marcar los vértices de un prisma pentagonal. */
const N = 5;
const VERTS = 2 * N;
const GEO = solid("prisma", N, 240, 230, 130, 150);

type State = { on: boolean[]; checked: boolean };
const INITIAL: State = { on: Array.from({ length: VERTS }, () => false), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const on = Array.isArray(s.on) && s.on.length === VERTS ? s.on.map((v) => v === true) : INITIAL.on;
  return { on, checked: s.checked === true };
};

export function checkVertices(on: boolean[]) {
  const k = on.filter(Boolean).length;
  if (k === VERTS) return { ok: true, message: "Conseguido: 10 vértices. Con 7 caras y 15 aristas: 7 + 10 = 15 + 2. Se cumple Euler." };
  return { ok: false, message: `Has marcado ${k}. ${k < VERTS ? "Faltan vértices: mira también los de detrás (aristas discontinuas)." : ""}` };
}

/** Los cinco poliedros regulares: caras, forma de la cara y caras por vértice. */
export const PLATONIC = [
  { name: "tetraedro", caras: 4, forma: "triángulos", v: 4, a: 6 },
  { name: "cubo (hexaedro)", caras: 6, forma: "cuadrados", v: 8, a: 12 },
  { name: "octaedro", caras: 8, forma: "triángulos", v: 6, a: 12 },
  { name: "dodecaedro", caras: 12, forma: "pentágonos", v: 20, a: 30 },
  { name: "icosaedro", caras: 20, forma: "triángulos", v: 12, a: 30 },
];

export default function N53Poliedros() {
  const [state, setState] = useNotebookState("n1e-53", INITIAL, validate);
  const result = state.checked ? checkVertices(state.on) : null;

  const pages: NotebookPage[] = [
    {
      title: "Qué es un poliedro",
      beats: 3,
      tutor: {
        say: ["Un poliedro es un cuerpo limitado por polígonos: sus caras. Donde se juntan dos caras hay una arista; donde se juntan varias aristas, un vértice."],
        doubts: [
          {
            id: "esfera",
            label: "¿Una esfera es un poliedro?",
            message: "No: no tiene caras planas.",
          },
        ],
      },
    },
    {
      title: "Poliedros regulares",
      beats: 2,
      tutor: {
        say: ["Solo hay cinco poliedros regulares: caras iguales y regulares, y el mismo número de caras en cada vértice."],
        doubts: [
          {
            id: "nombre",
            label: "¿Qué dicen los nombres?",
            message: "El número de caras: tetra 4, hexa 6, octa 8, dodeca 12, icosa 20.",
          },
        ],
      },
    },
    {
      title: "Fórmula de Euler",
      beats: 3,
      tutor: {
        say: ["En los poliedros sin agujeros, caras más vértices es igual a aristas más dos."],
        doubts: [
          {
            id: "siempre",
            label: "¿Vale para todos?",
            message: "Para los que no tienen agujeros. Un poliedro con un túnel no la cumple.",
          },
        ],
      },
    },
    {
      title: "Reto: los vértices del prisma",
      done: result?.ok === true,
      tutor: {
        say: ["Pulsa todos los vértices del prisma pentagonal, también los que quedan detrás."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Cinco en la base de arriba y cinco en la de abajo.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-53"
      title="Poliedros"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · caras, aristas y vértices">Qué es un poliedro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Las <strong>caras</strong> son los polígonos que lo limitan. Un cubo tiene 6.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Las <strong>aristas</strong> son los lados donde se juntan dos caras: 12.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Los <strong>vértices</strong> son las esquinas: 8.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cubo con una cara, una arista y un vértice marcados">
                    <IsoCube x={150} y={110} n={1} u={170} color={C.curve} />
                    {beat >= 0 && <rect x={150} y={110} width={170} height={170} fill={`${C.secant}33`} />}
                    {beat >= 1 && <line x1={320} y1={110} x2={320} y2={280} stroke={C.derivative} strokeWidth={5} />}
                    {beat >= 2 && <circle cx={150} cy={280} r={9} fill={C.tangent} />}
                  </svg>
                  <p className="nb-caption">Naranja: una cara. Rojo: una arista. Verde: un vértice.</p>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · los cinco">Poliedros regulares</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Caras iguales y regulares, y en cada vértice el mismo número de caras.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">Solo existen cinco. Tres tienen caras triangulares.</Note>
                  </Reveal>
                </div>
                <div>
                  <table className="nb-table">
                    <thead>
                      <tr>
                        <th>poliedro</th>
                        <th>caras</th>
                        <th>forma</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PLATONIC.map((p) => (
                        <tr key={p.name}>
                          <td>{p.name}</td>
                          <td>{p.caras}</td>
                          <td>{p.forma}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · una relación que se cumple siempre">Fórmula de Euler</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="C + V = A + 2" />
                  <Reveal at={0} beat={beat}>
                    <p>Cubo: 6 + 8 = 12 + 2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Tetraedro: 4 + 4 = 6 + 2.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Icosaedro: 20 + 12 = 30 + 2.</p>
                    <Note tone="green">Sirve para comprobar un recuento: si no cuadra, falta algo.</Note>
                  </Reveal>
                </div>
                <div>
                  <table className="nb-table">
                    <thead>
                      <tr>
                        <th>poliedro</th>
                        <th>C</th>
                        <th>V</th>
                        <th>A</th>
                        <th>C + V</th>
                        <th>A + 2</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[PLATONIC[1]!, PLATONIC[0]!, PLATONIC[4]!].slice(0, beat + 1).map((p) => (
                        <tr key={p.name}>
                          <td>{p.name}</td>
                          <td>{p.caras}</td>
                          <td>{p.v}</td>
                          <td>{p.a}</td>
                          <td>{p.caras + p.v}</td>
                          <td>{p.a + 2}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Los vértices del prisma</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Pulsa todos los vértices del prisma pentagonal. Las aristas discontinuas son las de detrás.</p>
                <p className="nb-caption">Pulsar un vértice lo marca o lo desmarca.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: prisma pentagonal">
                  <Solid kind="prisma" n={N} cx={240} cy={230} r={130} h={150} color={solved ? C.tangent : C.curve} />
                  <g data-notebook-interactive>
                    {GEO.vertices.map((v, i) => (
                      <circle
                        key={i}
                        role="button"
                        aria-label={`Vértice ${i + 1}`}
                        aria-pressed={state.on[i]}
                        tabIndex={0}
                        cx={v.x}
                        cy={v.y}
                        r={10}
                        fill={state.on[i] ? C.point : "#fffef7"}
                        stroke={C.point}
                        strokeWidth={2}
                        style={{ cursor: "pointer" }}
                        onClick={() => setState((s) => ({ on: s.on.map((w, j) => (j === i ? !w : w)), checked: false }))}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setState((s) => ({ on: s.on.map((w, j) => (j === i ? !w : w)), checked: false }));
                          }
                        }}
                      />
                    ))}
                  </g>
                  <text x={240} y={312} textAnchor="middle" fontSize={14} fill={C.muted}>
                    marcados: {state.on.filter(Boolean).length}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
