"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap, toggle } from "../eso4a/probabilidad-dibujo";
import { checkApretones } from "./comb";

export { checkApretones };

const FRIENDS = 5;
const NAMES = ["Ana", "Bea", "Carlos", "Dani", "Eva"];

type State = { edges: string[]; checked: boolean };
const INITIAL: State = { edges: [], checked: false };
const edgeKey = (a: number, b: number) => `${Math.min(a, b)}-${Math.max(a, b)}`;
const validEdge = (e: unknown): e is string => typeof e === "string" && /^[0-4]-[0-4]$/.test(e) && e[0] < e[2];
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { edges: Array.isArray(s.edges) ? [...new Set(s.edges.filter(validEdge))] : [], checked: s.checked === true };
};

/** Vértices de un polígono regular de `n` lados centrado en (cx, cy). */
const ring = (n: number, cx = 240, cy = 160, r = 120) =>
  Array.from({ length: n }, (_, i) => ({ x: cx + r * Math.sin((2 * Math.PI * i) / n), y: cy - r * Math.cos((2 * Math.PI * i) / n) }));

/** Todos contra todos: los segmentos entre `n` puntos (hasta `upTo` segmentos). */
function Complete({ n, upTo, ordered }: { n: number; upTo?: number; ordered?: boolean }) {
  const P = ring(n);
  const segs: [number, number][] = [];
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) segs.push([a, b]);
  return (
    <g pointerEvents="none">
      {segs.slice(0, upTo ?? segs.length).map(([a, b]) => (
        <line key={`${a}-${b}`} x1={P[a].x} y1={P[a].y} x2={P[b].x} y2={P[b].y} stroke={ordered ? C.secant : C.point} strokeWidth={2} />
      ))}
      {P.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={14} fill="#fff" stroke={C.curve} strokeWidth={2} />
      ))}
      {P.map((p, i) => (
        <text key={`t${i}`} x={p.x} y={p.y + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
          {String.fromCharCode(65 + i)}
        </text>
      ))}
    </g>
  );
}

export default function B28CombSinOrden() {
  const [state, setState] = useNotebookState("n4b-28", INITIAL, validate);
  const result = state.checked ? checkApretones(state.edges) : null;
  const solved = result?.ok === true;
  const P = ring(FRIENDS);

  const [sel, setSel] = useState<number | null>(null);
  const tap = (i: number) => {
    if (sel === null) return setSel(i);
    setSel(null);
    if (sel !== i) setState((s) => ({ edges: toggle(s.edges, edgeKey(sel, i)), checked: false }));
  };

  const pages: NotebookPage[] = [
    {
      title: "Contar de más y corregir",
      beats: 3,
      tutor: {
        say: ["Cuatro amigos juegan todos contra todos. Si cuento cada partido desde los dos jugadores, lo cuento dos veces."],
        doubts: [{ id: "dos", label: "¿Por qué entre 2?", message: "El partido A–B y el B–A son el mismo: cada uno aparece dos veces en 4 · 3." }],
      },
    },
    {
      title: "Elegir un grupo",
      beats: 3,
      tutor: {
        say: ["Si solo importa quiénes son y no en qué orden, se cuenta con orden y se divide entre las veces que se repite cada grupo."],
        doubts: [{ id: "seis", label: "¿Por qué entre 6?", message: "Un mismo trío puede llegar en 3! = 6 órdenes distintos." }],
      },
    },
    {
      title: "La estrategia",
      beats: 3,
      tutor: {
        say: ["Cuenta como si importara el orden y divide entre el número de veces que se repite cada caso."],
        doubts: [{ id: "cuando", label: "¿Cuándo no importa el orden?", message: "Cuando cambiar el orden no da un resultado distinto: un grupo, una mezcla, un apretón." }],
      },
    },
    {
      title: "Reto: los apretones",
      done: solved,
      tutor: {
        say: ["Cinco amigos se dan la mano todos con todos. Toca dos amigos para dibujar su apretón (o borrarlo)."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada amigo tiene que acabar con cuatro líneas." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-28" title="Cuando no influye el orden" level="4.º de ESO B" pages={pages} onReset={() => {
      setSel(null);
      setState(INITIAL);
    }}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · contar dos veces">Contar de más y corregir</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Cuatro amigos, A, B, C y D, juegan todos contra todos.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Cada uno juega 3 partidos: 4 · 3 = 12.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pero A–B es el mismo partido que B–A: cada uno está contado dos veces.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\dfrac{4 \cdot 3}{2} = 6 \text{ partidos}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro amigos unidos todos con todos">
                    <Complete n={4} ordered={beat === 1} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · solo quiénes">Elegir un grupo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">En una carrera de 8 corredores pasan a la final los tres primeros.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Con orden serían 8 · 7 · 6 = 336 podios.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada trío aparece en 3 · 2 · 1 = 6 órdenes.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\dfrac{336}{6} = 56 \text{ grupos de finalistas}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Los seis órdenes de un mismo trío">
                    {["ABC", "ACB", "BAC", "BCA", "CAB", "CBA"].map((t, i) => (
                      <g key={t}>
                        <rect x={60 + (i % 3) * 130} y={70 + Math.floor(i / 3) * 90} width={100} height={50} rx={8} fill={beat >= 1 ? `${C.point}22` : "#fff"} stroke={C.point} />
                        <text x={110 + (i % 3) * 130} y={102 + Math.floor(i / 3) * 90} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.ink}>
                          {t}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && (
                      <text x={240} y={280} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point}>
                        un solo grupo: {"{A, B, C}"}
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · resumen">La estrategia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Cuenta con orden y divide.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Caminos entre 7 puestos, todos unidos:</p>
                    <Formula tex="\dfrac{7 \cdot 6}{2} = 21" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>3 discos elegidos entre 10 para regalar:</p>
                    <Formula tex="\dfrac{10 \cdot 9 \cdot 8}{3 \cdot 2 \cdot 1} = 120" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Se divide entre 2 si se eligen 2, y entre 6 si se eligen 3.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Siete puestos unidos todos con todos">
                    <Complete n={7} />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Los apretones</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Toca a dos amigos para dibujar su apretón de manos (tócalos otra vez para borrarlo). Dibuja <strong>todos los apretones</strong> si se saludan todos con todos.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: apretones de manos entre cinco amigos" data-notebook-interactive="true">
                  {state.edges.map((e) => {
                    const [a, b] = e.split("-").map(Number);
                    return <line key={e} x1={P[a].x} y1={P[a].y} x2={P[b].x} y2={P[b].y} stroke={ink} strokeWidth={2.4} pointerEvents="none" />;
                  })}
                  {P.map((p, i) => {
                    const on = sel === i;
                    return (
                      <Tap key={i} label={NAMES[i]} pressed={on} onTap={() => tap(i)}>
                        <circle cx={p.x} cy={p.y} r={22} fill={on ? `${C.secant}55` : "#fff"} stroke={on ? C.secant : C.curve} strokeWidth={on ? 3 : 2} />
                        <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.curve}>
                          {NAMES[i]}
                        </text>
                      </Tap>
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
