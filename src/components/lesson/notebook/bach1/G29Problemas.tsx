"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { ITEMS, TICKETS, checkPrecios, ticketTotal } from "./sistemas";
import { es } from "./algebra";

export { checkPrecios };

type State = { halves: number[]; checked: boolean };
const INITIAL: State = { halves: [2, 2, 2], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { halves: [0, 1, 2].map((i) => Math.round(num(s.halves?.[i], 2, 0, 12))), checked: s.checked === true };
};

const LX0 = 150,
  LX1 = 450;
const STEP = (LX1 - LX0) / 12;
const lx = (h: number) => LX0 + h * STEP;
const COLORS = [C.curve, C.secant, C.point];

export default function G29Problemas() {
  const [state, setState] = useNotebookState("n1b-29", INITIAL, validate);
  const result = state.checked ? checkPrecios(state.halves) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Del enunciado al sistema",
      beats: 3,
      tutor: {
        say: ["Se elige una incógnita por cada cantidad desconocida y se escribe una ecuación por cada dato del enunciado."],
        doubts: [{ id: "cuantas", label: "¿Cuántas ecuaciones necesito?", message: "Para una solución única, tantas ecuaciones independientes como incógnitas." }],
      },
    },
    {
      title: "Un problema de edades",
      beats: 3,
      tutor: {
        say: ["Cada frase del enunciado se convierte en una igualdad entre las incógnitas."],
        doubts: [{ id: "doble", label: "¿«El doble que» cómo se escribe?", message: "«Ana tiene el doble que Luis» es x = 2y: el 2 multiplica al que tiene menos." }],
      },
    },
    {
      title: "Resolver y comprobar",
      beats: 3,
      tutor: {
        say: ["Se resuelve por el método más cómodo y se comprueba que la solución cumple el enunciado, no solo las ecuaciones."],
        doubts: [{ id: "sentido", label: "¿Por qué comprobar con el enunciado?", message: "Porque un error al plantear da una solución que cumple las ecuaciones pero no el problema." }],
      },
    },
    {
      title: "Reto: los precios",
      done: solved,
      tutor: {
        say: ["Mueve las etiquetas de precio del cuaderno, el bolígrafo y la carpeta hasta que los tres tickets cuadren."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Del ticket 3, x = 10 − 2z. Sustitúyelo en los otros dos." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-29" title="Problemas con sistemas lineales" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · plantear">Del enunciado al sistema</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>1. Nombrar las incógnitas: qué representa cada letra.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2. Traducir cada dato a una ecuación.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3. Resolver y comprobar con el enunciado.</p>
                    <Note tone="blue">Escribe las unidades: x = precio del cuaderno, en euros.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres pasos para plantear">
                    {["incógnitas", "ecuaciones", "solución"].map((t, i) => (
                      <g key={t} opacity={beat >= i ? 1 : 0.25}>
                        <rect x={40 + i * 145} y={130} width={120} height={50} rx={10} fill={`${COLORS[i]}18`} stroke={COLORS[i]} />
                        <text x={100 + i * 145} y={160} textAnchor="middle" fontSize={15} fontWeight={700} fill={COLORS[i]}>
                          {t}
                        </text>
                        {i < 2 && (
                          <text x={172 + i * 145} y={160} textAnchor="middle" fontSize={20} fill={C.muted}>
                            →
                          </text>
                        )}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · traducir">Un problema de edades</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Entre Ana, Luis y Marta suman 45 años. Ana tiene el doble que Luis y Marta, 5 más que Ana.</p>
                  <Reveal at={0} beat={beat}>
                    <p>x = Ana, y = Luis, z = Marta.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\begin{cases} x + y + z = 45 \\ x = 2y \\ z = x + 5 \end{cases}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Tres frases, tres ecuaciones.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de las edades">
                    {[
                      ["Ana", "x", 2, C.curve],
                      ["Luis", "y", 1, C.secant],
                      ["Marta", "z", 2.6, C.point],
                    ].map(([n, v, w, col], i) => (
                      <g key={n as string}>
                        <text x={90} y={110 + i * 60} textAnchor="end" fontSize={14} fill={col as string}>
                          {n as string}
                        </text>
                        <rect x={100} y={92 + i * 60} width={(w as number) * 80} height={26} rx={5} fill={`${col}33`} stroke={col as string} />
                        <text x={110} y={110 + i * 60} fontSize={13} fontWeight={700} fill={col as string}>
                          {v as string}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · resolver">Resolver y comprobar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="2y + y + (2y + 5) = 45 \;\Rightarrow\; 5y = 40" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="y = 8,\quad x = 16,\quad z = 21" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">16 + 8 + 21 = 45; 16 es el doble de 8; 21 es 16 + 5.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Edades de Ana, Luis y Marta">
                    {[
                      ["Ana", 16, C.curve],
                      ["Luis", 8, C.secant],
                      ["Marta", 21, C.point],
                    ].map(([n, v, col], i) => (
                      <g key={n as string}>
                        <text x={90} y={110 + i * 60} textAnchor="end" fontSize={14} fill={col as string}>
                          {n as string}
                        </text>
                        <rect x={100} y={92 + i * 60} width={(v as number) * 14} height={26} rx={5} fill={`${col}33`} stroke={col as string} />
                        {beat >= 1 && (
                          <text x={108 + (v as number) * 14} y={110 + i * 60} fontSize={13} fontWeight={700} fill={col as string}>
                            {String(v)}
                          </text>
                        )}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Los precios</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Tres tickets de la papelería. Mueve las <strong>etiquetas de precio</strong> (de 0,50 € en 0,50 €) hasta que cuadren los tres.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: precios que cuadran con los tickets" data-notebook-interactive="true">
                  {TICKETS.map((t, i) => {
                    const yours = ticketTotal(t.qty, state.halves);
                    return (
                      <g key={i} pointerEvents="none">
                        <rect x={14 + i * 156} y={10} width={144} height={110} rx={6} fill="#fffef7" stroke={C.muted} strokeDasharray="3 3" />
                        <text x={24 + i * 156} y={30} fontSize={12} fontWeight={700} fill={C.ink}>
                          {`Ticket ${i + 1}`}
                        </text>
                        {t.qty.map((q, k) =>
                          q ? (
                            <text key={k} x={24 + i * 156} y={50 + k * 16} fontSize={12} fill={COLORS[k]}>
                              {`${q} ${ITEMS[k]}${q > 1 ? "s" : ""}`}
                            </text>
                          ) : null,
                        )}
                        <text x={148 + i * 156} y={96} textAnchor="end" fontSize={14} fontWeight={700} fill={C.ink}>
                          {`Total ${es(t.total)} €`}
                        </text>
                        <text x={148 + i * 156} y={113} textAnchor="end" fontSize={11} fill={yours === t.total ? C.tangent : C.secant}>
                          {`con tus precios: ${es(yours)} €`}
                        </text>
                      </g>
                    );
                  })}
                  {ITEMS.map((name, k) => {
                    const y = 160 + k * 52;
                    return (
                      <g key={name}>
                        <g pointerEvents="none">
                          <text x={LX0 - 14} y={y + 5} textAnchor="end" fontSize={14} fontWeight={700} fill={COLORS[k]}>
                            {name}
                          </text>
                          <line x1={LX0} x2={LX1} y1={y} y2={y} stroke={C.ink} />
                          {Array.from({ length: 7 }, (_, e) => (
                            <g key={e}>
                              <line x1={lx(2 * e)} x2={lx(2 * e)} y1={y - 4} y2={y + 4} stroke={C.ink} />
                              <text x={lx(2 * e)} y={y + 18} textAnchor="middle" fontSize={10} fill={C.muted}>
                                {`${e} €`}
                              </text>
                            </g>
                          ))}
                          <rect x={lx(state.halves[k]!) - 26} y={y - 34} width={52} height={20} rx={4} fill={`${COLORS[k]}22`} stroke={COLORS[k]} />
                          <text x={lx(state.halves[k]!)} y={y - 19} textAnchor="middle" fontSize={12} fontWeight={700} fill={COLORS[k]}>
                            {`${es(state.halves[k]! / 2)} €`}
                          </text>
                        </g>
                        <DraggablePoint
                          x={lx(state.halves[k]!)}
                          y={y}
                          label={`Precio ${k === 2 ? "de la" : "del"} ${name}`}
                          color={solved ? ink : COLORS[k]!}
                          step={STEP}
                          onMove={(mx) =>
                            setState((s) => ({ halves: s.halves.map((h, j) => (j === k ? Math.max(0, Math.min(12, Math.round((mx - LX0) / STEP))) : h)), checked: false }))
                          }
                        />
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
