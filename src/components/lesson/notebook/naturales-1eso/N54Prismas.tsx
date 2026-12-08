"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { BASE_NAME, counts, Solid } from "./solidos";

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { n: Math.round(num(s.n, 3, 3, 8)), checked: s.checked === true };
};

/** Reto: el prisma con 18 aristas. */
export function checkPrism(n: number) {
  const c = counts("prisma", n);
  if (c.aristas === 18) return { ok: true, message: "Conseguido: prisma hexagonal. 6 aristas en cada base y 6 laterales: 3 · 6 = 18." };
  return { ok: false, message: `El prisma ${BASE_NAME[n]} tiene ${c.aristas} aristas: ${c.aristas < 18 ? "faltan" : "sobran"}.` };
}

export default function N54Prismas() {
  const [state, setState] = useNotebookState("n1e-54", INITIAL, validate);
  const result = state.checked ? checkPrism(state.n) : null;

  const pages: NotebookPage[] = [
    {
      title: "Qué es un prisma",
      beats: 2,
      tutor: {
        say: ["Un prisma tiene dos bases iguales y paralelas, y caras laterales que son paralelogramos."],
        doubts: [
          {
            id: "nombre",
            label: "¿Cómo se nombra?",
            message: "Por el polígono de la base: triangular, cuadrangular, pentagonal…",
          },
          {
            id: "ortoedro",
            label: "¿Qué es un ortoedro?",
            message: "Un prisma con todas las caras rectángulos, como una caja de zapatos.",
          },
        ],
      },
    },
    {
      title: "El desarrollo",
      beats: 2,
      tutor: {
        say: ["Si se abre un prisma sobre la mesa, salen las dos bases y una tira de rectángulos."],
        doubts: [
          {
            id: "tira",
            label: "¿Cuánto mide la tira?",
            message: "De largo, el perímetro de la base; de alto, la altura del prisma.",
          },
        ],
      },
    },
    {
      title: "Caras, vértices y aristas",
      beats: 3,
      tutor: {
        say: ["Con base de n lados: n + 2 caras, 2n vértices y 3n aristas."],
        doubts: [
          {
            id: "euler",
            label: "¿Cumple la fórmula de Euler?",
            message: "Sí: (n + 2) + 2n = 3n + 2.",
          },
        ],
      },
    },
    {
      title: "Reto: 18 aristas",
      done: result?.ok === true,
      tutor: {
        say: ["Cambia la base del prisma hasta que tenga 18 aristas."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Un prisma de base n tiene 3n aristas.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-54"
      title="Prismas"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · bases y caras laterales">Qué es un prisma</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Dos <strong>bases</strong> iguales y paralelas: aquí, dos pentágonos.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Las <strong>caras laterales</strong> son paralelogramos (aquí, rectángulos). La <strong>altura</strong> es la distancia entre las bases.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Prisma pentagonal">
                    <Solid kind="prisma" n={5} cx={240} cy={240} r={130} h={160} color={beat >= 1 ? C.curve : C.secant} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const s = 70,
            h = 120,
            x0 = 30,
            y0 = 110;

          return (
            <>
              <PageHeading eyebrow="Explicar · abrir el cuerpo">El desarrollo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Prisma triangular abierto: tres rectángulos en fila.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Y las dos bases, una arriba y otra abajo.</p>
                    <Note tone="green">El largo de la tira es el perímetro de la base.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Desarrollo de un prisma triangular">
                    {[0, 1, 2].map((k) => (
                      <rect key={k} x={x0 + 60 + k * s * 1.4} y={y0} width={s * 1.4} height={h} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />
                    ))}
                    {beat >= 1 && (
                      <>
                        <path d={`M${x0 + 60 + s * 1.4},${y0} L${x0 + 60 + s * 2.8},${y0} L${x0 + 60 + s * 2.1},${y0 - s * 1.21} Z`} fill={`${C.secant}33`} stroke={C.secant} strokeWidth={2} />
                        <path d={`M${x0 + 60 + s * 1.4},${y0 + h} L${x0 + 60 + s * 2.8},${y0 + h} L${x0 + 60 + s * 2.1},${y0 + h + s * 1.21} Z`} fill={`${C.secant}33`} stroke={C.secant} strokeWidth={2} />
                      </>
                    )}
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
                    <p>Caras: las n laterales más las 2 bases: n + 2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Vértices: n en cada base: 2n.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Aristas: n en cada base y n laterales: 3n.</p>
                    <Formula tex="(n + 2) + 2n = 3n + 2" />
                  </Reveal>
                </div>
                <div>
                  <table className="nb-table">
                    <thead>
                      <tr>
                        <th>prisma</th>
                        <th>caras</th>
                        <th>vértices</th>
                        <th>aristas</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((n) => {
                        const c = counts("prisma", n);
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
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">18 aristas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Cambia la base del prisma hasta que tenga 18 aristas.</p>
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
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: prisma de base variable">
                  <Solid kind="prisma" n={n} cx={240} cy={240} r={130} h={160} color={solved ? C.tangent : C.curve} />
                  <text x={240} y={312} textAnchor="middle" fontSize={15} fill={C.ink}>
                    prisma {BASE_NAME[n]}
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
