"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { regular } from "./geo";
import { BASE_NAME, counts, Solid } from "./solidos";

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { n: Math.round(num(s.n, 3, 3, 8)), checked: s.checked === true };
};

/** Reto: la pirámide con 10 aristas. */
export function checkPyramid(n: number) {
  const c = counts("piramide", n);
  if (c.aristas === 10) return { ok: true, message: "Conseguido: pirámide pentagonal. 5 aristas en la base y 5 hasta el vértice: 2 · 5 = 10." };
  return { ok: false, message: `La pirámide ${BASE_NAME[n]} tiene ${c.aristas} aristas: ${c.aristas < 10 ? "faltan" : "sobran"}.` };
}

export default function N55Piramides() {
  const [state, setState] = useNotebookState("n1e-55", INITIAL, validate);
  const result = state.checked ? checkPyramid(state.n) : null;

  const pages: NotebookPage[] = [
    {
      title: "Qué es una pirámide",
      beats: 2,
      tutor: {
        say: ["Una pirámide tiene una base poligonal y caras laterales triangulares que se juntan en un vértice: la cúspide."],
        doubts: [
          {
            id: "regular",
            label: "¿Cuándo es regular?",
            message: "Si la base es un polígono regular y la cúspide queda justo encima del centro de la base.",
          },
        ],
      },
    },
    {
      title: "El desarrollo",
      beats: 2,
      tutor: {
        say: ["Abierta sobre la mesa, una pirámide es la base rodeada de triángulos, como una estrella."],
        doubts: [
          {
            id: "apotema",
            label: "¿Qué es la apotema de la pirámide?",
            message: "La altura de cada triángulo lateral.",
          },
        ],
      },
    },
    {
      title: "Caras, vértices y aristas",
      beats: 3,
      tutor: {
        say: ["Con base de n lados: n + 1 caras, n + 1 vértices y 2n aristas."],
        doubts: [
          {
            id: "iguales",
            label: "¿Caras y vértices coinciden siempre?",
            message: "Sí, en todas las pirámides: n + 1 y n + 1.",
          },
        ],
      },
    },
    {
      title: "Reto: 10 aristas",
      done: result?.ok === true,
      tutor: {
        say: ["Cambia la base de la pirámide hasta que tenga 10 aristas."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Una pirámide de base n tiene 2n aristas.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-55"
      title="Pirámides"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · base y cúspide">Qué es una pirámide</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una <strong>base</strong>: aquí, un cuadrado.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Caras laterales triangulares que se juntan en la <strong>cúspide</strong>. La <strong>altura</strong> va de la cúspide a la base, en perpendicular.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pirámide cuadrangular">
                    <Solid kind="piramide" n={4} cx={240} cy={250} r={140} h={210} color={C.curve} />
                    {beat >= 1 && (
                      <>
                        <line x1={240} x2={240} y1={40} y2={250} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
                        <text x={250} y={160} fontSize={14} fill={C.secant}>
                          altura
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const base = regular(4, 240, 160, 60);
          return (
            <>
              <PageHeading eyebrow="Explicar · abrir el cuerpo">El desarrollo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el centro, la base cuadrada.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Alrededor, cuatro triángulos iguales: al doblarlos, sus puntas se juntan en la cúspide.</p>
                    <Note tone="green">La altura de cada triángulo es la apotema de la pirámide.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Desarrollo de una pirámide cuadrangular">
                    <path d={`M${base.map((p) => p.join(",")).join(" L")} Z`} fill={`${C.secant}33`} stroke={C.secant} strokeWidth={2} />
                    {beat >= 1 &&
                      base.map((p, k) => {
                        const q = base[(k + 1) % 4]!;
                        const mx = (p[0] + q[0]) / 2 - 240,
                          my = (p[1] + q[1]) / 2 - 160;
                        const len = Math.hypot(mx, my);
                        const tip: [number, number] = [Math.round(240 + (mx / len) * (len + 95)), Math.round(160 + (my / len) * (len + 95))];
                        return <path key={k} d={`M${p.join(",")} L${q.join(",")} L${tip.join(",")} Z`} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />;
                      })}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const rows = [3, 4, 5, 6];
          return (
            <>
              <PageHeading eyebrow="Explicar · contar">Caras, vértices y aristas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Caras: n laterales y la base: n + 1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Vértices: n de la base y la cúspide: n + 1.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Aristas: n en la base y n hasta la cúspide: 2n.</p>
                    <Formula tex="(n + 1) + (n + 1) = 2n + 2" />
                  </Reveal>
                </div>
                <div>
                  <table className="nb-table">
                    <thead>
                      <tr>
                        <th>pirámide</th>
                        <th>caras</th>
                        <th>vértices</th>
                        <th>aristas</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((n) => {
                        const c = counts("piramide", n);
                        return (
                          <tr key={n}>
                            <td>{BASE_NAME[n]}</td>
                            <td>{c.caras}</td>
                            <td>{beat >= 1 ? c.vertices : ""}</td>
                            <td>{beat >= 2 ? c.aristas : ""}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          );
        }
        const n = state.n;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">10 aristas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Cambia la base de la pirámide hasta que tenga 10 aristas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" disabled={n <= 3} onClick={() => setState((s) => ({ n: s.n - 1, checked: false }))}>
                    Un lado menos en la base
                  </button>
                  <button type="button" disabled={n >= 8} onClick={() => setState((s) => ({ n: s.n + 1, checked: false }))}>
                    Un lado más en la base
                  </button>
                </div>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: pirámide de base variable">
                  <Solid kind="piramide" n={n} cx={240} cy={250} r={140} h={210} color={solved ? C.tangent : C.curve} />
                  <text x={240} y={312} textAnchor="middle" fontSize={15} fill={C.ink}>
                    pirámide {BASE_NAME[n]}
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
