"use client";

import type { ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { dec, NotebookFigure } from "./shared";

/** Reto: 3 kg de manzanas cuestan 3,75 €. Precio de 4 kg (en céntimos). */
type State = { cents: number; checked: boolean };
const INITIAL: State = { cents: 200, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cents: Math.round(num(s.cents, 200, 0, 600) / 5) * 5, checked: s.checked === true };
};

export const euros = (c: number) => `${dec(c / 100, 2)} €`;

export function checkApples(cents: number) {
  if (cents === 500) return { ok: true, message: "Conseguido: 1 kg = 3,75 : 3 = 1,25 €; 4 kg = 4 · 1,25 = 5,00 €." };
  if (cents === 375) return { ok: false, message: "3,75 € es lo que cuestan 3 kg. Te piden 4 kg." };
  const exact = cents % 4 === 0;
  return { ok: false, message: `Con ${euros(cents)} por 4 kg, el kilo saldría a ${exact ? "" : "≈ "}${euros(cents / 4)}, y no a ${euros(125)}.` };
}

/**
 * Recta doble: arriba una magnitud, abajo la otra, con la misma escala
 * proporcional. Las parejas se unen con una línea discontinua.
 */
function DoubleLine({
  top,
  bottom,
  maxTop,
  maxBottom,
  ticks,
  pairs,
  children,
}: {
  top: string;
  bottom: string;
  maxTop: number;
  maxBottom: number;
  ticks: number;
  pairs: { t: number; b: number; color?: string; label?: [string, string] }[];
  children?: (xb: (v: number) => number) => ReactNode;
}) {
  const x0 = 50,
    x1 = 440,
    yt = 90,
    yb = 210;
  const xt = (v: number) => x0 + (v / maxTop) * (x1 - x0);
  const xb = (v: number) => x0 + (v / maxBottom) * (x1 - x0);
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Recta doble de ${top} y ${bottom}`}>
      {[yt, yb].map((y) => (
        <g key={y}>
          <line x1={x0 - 10} x2={x1 + 14} y1={y} y2={y} stroke={C.ink} strokeWidth={1.6} />
          <path d={`M${x1 + 14},${y} l-8,-4 v8 z`} fill={C.ink} />
        </g>
      ))}
      {Array.from({ length: ticks + 1 }, (_, k) => (
        <g key={k}>
          <line x1={xt((k * maxTop) / ticks)} x2={xt((k * maxTop) / ticks)} y1={yt - 5} y2={yt + 5} stroke={C.ink} />
          <line x1={xb((k * maxBottom) / ticks)} x2={xb((k * maxBottom) / ticks)} y1={yb - 5} y2={yb + 5} stroke={C.ink} />
        </g>
      ))}
      <text x={x0 - 14} y={yt - 26} fontSize={13} fill={C.muted}>
        {top}
      </text>
      <text x={x0 - 14} y={yb + 34} fontSize={13} fill={C.muted}>
        {bottom}
      </text>
      {pairs.map((p, i) => (
        <g key={i}>
          <line x1={xt(p.t)} y1={yt} x2={xb(p.b)} y2={yb} stroke={p.color ?? C.curve} strokeDasharray="4 4" />
          <circle cx={xt(p.t)} cy={yt} r={5} fill={p.color ?? C.curve} />
          <circle cx={xb(p.b)} cy={yb} r={5} fill={p.color ?? C.curve} />
          {p.label && (
            <>
              <text x={xt(p.t)} y={yt - 12} textAnchor="middle" fontSize={14} fontWeight={600} fill={p.color ?? C.curve}>
                {p.label[0]}
              </text>
              <text x={xb(p.b)} y={yb + 22} textAnchor="middle" fontSize={14} fontWeight={600} fill={p.color ?? C.curve}>
                {p.label[1]}
              </text>
            </>
          )}
        </g>
      ))}
      {children?.(xb)}
    </svg>
  );
}

export default function N34ProblemasProporcionalidad() {
  const [state, setState] = useNotebookState("n1e-34", INITIAL, validate);
  const result = state.checked ? checkApples(state.cents) : null;

  const pages: NotebookPage[] = [
    {
      title: "Reducción a la unidad",
      beats: 3,
      tutor: {
        say: ["Primero se calcula el valor de uno; después, el de los que te pidan."],
        doubts: [
          {
            id: "columnas",
            label: "¿Qué hago con cada columna?",
            message: "En una directa, lo que haces a una (dividir, multiplicar) se hace igual a la otra.",
          },
        ],
      },
    },
    {
      title: "Regla de tres directa",
      beats: 2,
      tutor: {
        say: ["Con tres datos y una incógnita se escriben dos fracciones iguales y se multiplica en cruz."],
        doubts: [
          {
            id: "lugar",
            label: "¿Dónde va cada dato?",
            message: "Cada magnitud en el mismo lugar de las dos fracciones.",
          },
        ],
      },
    },
    {
      title: "Proporcionalidad inversa",
      beats: 3,
      tutor: {
        say: ["En la inversa, al bajar a uno se multiplica y al subir se divide."],
        doubts: [
          {
            id: "producto",
            label: "¿Qué se mantiene?",
            message: "El producto: albañiles por días es el trabajo total.",
          },
        ],
      },
    },
    {
      title: "Reto: el precio de las manzanas",
      done: result?.ok === true,
      tutor: {
        say: ["3 kg de manzanas cuestan 3,75 €. Arrastra P al precio de 4 kg."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Primero el precio de 1 kg: 3,75 : 3.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-34"
      title="Problemas de proporcionalidad"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el valor de uno">Reducción a la unidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Tres chocolatinas pesan 60 g. ¿Cuánto pesan cuatro?</p>
                  <Reveal at={0} beat={beat}>
                    <p>3 chocolatinas ↔ 60 g.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Entre 3 en las dos: 1 chocolatina ↔ 20 g.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Por 4 en las dos: 4 chocolatinas ↔ 80 g.</p>
                    <Note tone="green">Lo que se hace a una magnitud se hace igual a la otra.</Note>
                  </Reveal>
                </div>
                <div>
                  <DoubleLine
                    top="chocolatinas"
                    bottom="gramos"
                    maxTop={5}
                    maxBottom={100}
                    ticks={5}
                    pairs={[
                      { t: 3, b: 60, label: ["3", "60 g"] },
                      ...(beat >= 1 ? [{ t: 1, b: 20, color: C.secant, label: ["1", "20 g"] as [string, string] }] : []),
                      ...(beat >= 2 ? [{ t: 4, b: 80, color: C.tangent, label: ["4", "80 g"] as [string, string] }] : []),
                    ]}
                  />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · fracciones iguales">Regla de tres directa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\frac{3}{60} = \frac{4}{x}" />
                    <p className="nb-caption">Chocolatinas arriba, gramos abajo, en las dos fracciones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="3 \cdot x = 60 \cdot 4 \quad\Rightarrow\quad x = \frac{240}{3} = 80" />
                    <Note tone="green">Sale lo mismo que reduciendo a la unidad.</Note>
                  </Reveal>
                </div>
                <div>
                  <DoubleLine
                    top="chocolatinas"
                    bottom="gramos"
                    maxTop={5}
                    maxBottom={100}
                    ticks={5}
                    pairs={[
                      { t: 3, b: 60, label: ["3", "60"] },
                      { t: 4, b: 80, color: beat >= 1 ? C.tangent : C.muted, label: ["4", beat >= 1 ? "80" : "x"] },
                    ]}
                  />
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const rows: [number, number][] = [
            [2, 30],
            [1, 60],
            [4, 15],
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · al revés">Proporcionalidad inversa</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Dos albañiles tardan 30 días en levantar un muro. ¿Y cuatro?</p>
                  <Reveal at={0} beat={beat}>
                    <p>Un albañil solo tardaría el doble: 60 días.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cuatro albañiles, la cuarta parte: 60 : 4 = 15 días.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="2 \cdot 30 = 4 \cdot x \quad\Rightarrow\quad x = 15" />
                    <Note tone="green">Al bajar a uno se multiplica; al subir, se divide.</Note>
                  </Reveal>
                  <NotebookFigure src="/lesson/proporcionalidad/albanil-muro.png" alt="Albañil construyendo un muro de ladrillo" />
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Albañiles por días con el mismo trabajo">
                    {rows.slice(0, beat === 0 ? 2 : 3).map(([a, d], i) => (
                      <g key={a}>
                        <rect x={44 + i * 144} y={270 - d * 3.6} width={a * 28} height={d * 3.6} fill={`${[C.curve, C.secant, C.tangent][i]}44`} stroke={[C.curve, C.secant, C.tangent][i]} strokeWidth={1.6} />
                        <text x={44 + i * 144 + a * 14} y={292} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {a} alb. · {d} días
                        </text>
                      </g>
                    ))}
                  </svg>
                  <p className="nb-caption">Todos los rectángulos tienen la misma área: el trabajo total, 60.</p>
                </div>
              </div>
            </>
          );
        }
        const cents = state.cents;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El precio de las manzanas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">3 kg de manzanas cuestan 3,75 €. Arrastra P por la recta de los euros hasta el precio de 4 kg.</p>
                <p className="nb-caption">P se mueve de 5 en 5 céntimos. Las marcas de abajo van de euro en euro.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <DoubleLine
                  top="kilos"
                  bottom="euros"
                  maxTop={6}
                  maxBottom={6}
                  ticks={6}
                  pairs={[{ t: 3, b: 3.75, color: C.secant, label: ["3 kg", "3,75 €"] }]}
                >
                  {(xb) => (
                    <>
                      <line x1={50 + (4 / 6) * 390} y1={90} x2={xb(cents / 100)} y2={210} stroke={solved ? C.tangent : C.point} strokeDasharray="4 4" />
                      <circle cx={50 + (4 / 6) * 390} cy={90} r={5} fill={C.point} />
                      <text x={50 + (4 / 6) * 390} y={78} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                        4 kg
                      </text>
                      <text x={xb(cents / 100)} y={260} textAnchor="middle" fontSize={14} fontWeight={600} fill={solved ? C.tangent : C.point}>
                        P
                      </text>
                      {[0, 1, 2, 3, 4, 5, 6].map((v) => (
                        <text key={v} x={xb(v)} y={290} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {v}
                        </text>
                      ))}
                      <DraggablePoint
                        x={xb(cents / 100)}
                        y={210}
                        label="P"
                        color={solved ? C.tangent : C.point}
                        step={(5 / 600) * 390}
                        onMove={(px) => {
                          const v = Math.round((((px - 50) / 390) * 600) / 5) * 5;
                          setState((s) => ({ ...s, cents: Math.max(0, Math.min(600, v)), checked: false }));
                        }}
                      />
                    </>
                  )}
                </DoubleLine>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
