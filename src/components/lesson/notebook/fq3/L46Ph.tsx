"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";

/** Física y Química 3.º ESO · 10 Química y sociedad · 1. Productos químicos cotidianos: ácidos, bases y pH. */

/** Reto: la lluvia normal tiene pH 5,6. Colocar una lluvia ácida 100 veces más ácida. Se guarda k: pH = 5,6 − k. */
export const RAIN = 5.6;
export const TARGET_TIMES = 100;

type State = { k: number; checked: boolean };
const INITIAL: State = { k: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.k === "number" && Number.isInteger(s.k) && s.k >= -3 && s.k <= 5;
  return { k: ok ? (s.k as number) : 0, checked: s.checked === true };
};

/** pH con una décima exacta y veces que es más ácida que la lluvia normal (10 por cada unidad menos). */
export const phOf = (k: number) => Math.round((RAIN - k) * 10) / 10;
export const timesMoreAcid = (k: number) => 10 ** k;

export function checkRain(k: number) {
  const ph = phOf(k);
  if (timesMoreAcid(k) === TARGET_TIMES) return { ok: true, message: "Conseguido: pH 3,6. Son 2 unidades menos que 5,6, y cada unidad es 10 veces más ácida: 10 · 10 = 100 veces." };
  if (k <= 0) return { ok: false, message: `Con pH ${num(ph)} la lluvia no es más ácida que la normal${k < 0 ? ": es menos ácida" : ""}. Más ácido es pH más bajo.` };
  return { ok: false, message: `pH ${num(ph)} está ${k} ${k === 1 ? "unidad" : "unidades"} por debajo de 5,6: es ${timesMoreAcid(k)} veces más ácida. Tienen que ser 100 veces.` };
}

/** Escala de pH de 0 a 14 con los colores del indicador de col lombarda. */
const PX = (ph: number) => 40 + ph * 28;
const COLORS = ["#c0262d", "#d9402f", "#e2603a", "#e88346", "#e7a554", "#d7c35a", "#a8c860", "#5fb26c", "#3c9d8b", "#3a86a8", "#3d6fb7", "#4c5cb3", "#5d4fa8", "#6b4699"];

function PhScale({ y }: { y: number }) {
  return (
    <g>
      {COLORS.map((c, i) => (
        <rect key={i} x={PX(i)} y={y} width={28} height={22} fill={c} opacity={0.75} />
      ))}
      {Array.from({ length: 15 }, (_, i) => (
        <text key={i} x={PX(i)} y={y + 38} textAnchor="middle" fontSize={11} fill={C.muted}>
          {i}
        </text>
      ))}
      <text x={PX(1)} y={y - 8} fontSize={12} fill={C.derivative}>
        ácido
      </text>
      <text x={PX(7)} y={y - 8} textAnchor="middle" fontSize={12} fill={C.ink}>
        neutro
      </text>
      <text x={PX(13)} y={y - 8} textAnchor="end" fontSize={12} fill={C.curve}>
        básico
      </text>
    </g>
  );
}

function Marker({ ph, y, label, color, lift = 0 }: { ph: number; y: number; label: string; color: string; lift?: number }) {
  return (
    <g>
      <path d={`M${PX(ph)},${y} l-7,-12 h14 z`} fill={color} />
      {lift > 0 && <line x1={PX(ph)} x2={PX(ph)} y1={y - 12} y2={y - 14 - lift} stroke={color} />}
      <text x={PX(ph)} y={y - 18 - lift} textAnchor="middle" fontSize={12} fill={color}>
        {label}
      </text>
    </g>
  );
}

export default function L46Ph() {
  const [state, setState] = useNotebookState("fq3-46", INITIAL, validate);
  const result = state.checked ? checkRain(state.k) : null;
  const solved = result?.ok === true;
  const ph = phOf(state.k);

  const pages: NotebookPage[] = [
    {
      title: "La química en casa",
      beats: 2,
      tutor: {
        say: ["En casa hay muchos productos químicos: alimentos, medicamentos, detergentes, cosméticos, combustibles."],
        doubts: [{ id: "col", label: "¿Cómo sé si algo es ácido?", message: "Con un indicador. El jugo de col lombarda se vuelve rojo con los ácidos y verde-azulado con las bases." }],
      },
    },
    {
      title: "La escala de pH",
      beats: 2,
      tutor: {
        say: ["El pH mide la acidez: por debajo de 7 es ácido, 7 es neutro y por encima de 7, básico."],
        doubts: [{ id: "antiacido", label: "¿Cómo funciona un antiácido?", message: "Es una base: neutraliza parte del ácido del estómago. Ácido + base → sal + agua." }],
      },
    },
    {
      title: "Coloca la lluvia ácida",
      done: solved,
      tutor: {
        say: ["La lluvia normal tiene pH 5,6. Coloca en la escala una lluvia ácida 100 veces más ácida."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La escala es logarítmica: cada unidad de pH que baja, la acidez se multiplica por 10. ¿Cuántas unidades hacen 100?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-46" title="Productos químicos cotidianos: ácidos, bases y pH" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · ácidos y bases">La química en casa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Ácidos</strong>: sabor agrio, corroen metales. Vinagre, limón, refrescos de cola.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Bases</strong>: tacto jabonoso. Jabón, lejía, amoniaco, antiácidos. Un ácido y una base se <strong>neutralizan</strong>: forman sal y agua.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Productos ácidos y básicos de casa">
                    <PhScale y={150} />
                    <Marker ph={2} y={148} label="limón" color={C.derivative} />
                    <Marker ph={3} y={118} label="vinagre" color={C.derivative} />
                    {beat >= 1 && (
                      <>
                        <Marker ph={10} y={148} label="jabón" color={C.curve} />
                        <Marker ph={12.5} y={118} label="lejía" color={C.curve} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · una escala logarítmica">La escala de pH</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El pH va de 0 a 14. El agua pura tiene pH 7.</p>
                    <Formula tex="[\text{H}^+] = 10^{-\text{pH}}\ \text{mol/L}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una unidad menos de pH es 10 veces más ácido. pH 3 frente a pH 5: 10² = 100 veces más ácido.</p>
                    <Note tone="blue">La lluvia normal ya es algo ácida, pH ≈ 5,6, por el CO₂ del aire.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="pH 3 y pH 5 en la escala">
                    <PhScale y={150} />
                    <Marker ph={5} y={148} label="pH 5" color={C.ink} />
                    {beat >= 1 && (
                      <>
                        <Marker ph={3} y={148} label="pH 3" color={C.derivative} />
                        <path d={`M${PX(5)},${200} C${PX(4.5)},${230} ${PX(3.5)},${230} ${PX(3)},${200}`} fill="none" stroke={C.derivative} strokeDasharray="4 4" />
                        <text x={PX(4)} y={245} textAnchor="middle" fontSize={13} fill={C.derivative}>
                          × 10 × 10 = 100
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Coloca la lluvia ácida</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La lluvia normal tiene pH 5,6. ¿Qué pH tiene una lluvia ácida 100 veces más ácida?</p>
                <p className="nb-caption">Arrastra la gota por la escala de pH.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: pH de una lluvia 100 veces más ácida">
                  <PhScale y={150} />
                  <Marker ph={RAIN} y={148} label="lluvia normal 5,6" color={C.muted} lift={26} />
                  <path d={`M${PX(ph)},${200} q-12,20 0,28 q12,-8 0,-28 z`} fill={solved ? C.tangent : C.curve} opacity={0.8} />
                  <text x={PX(ph)} y={252} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.ink}>
                    {`pH ${num(ph)}`}
                  </text>
                  <DraggablePoint
                    x={PX(ph)}
                    y={185}
                    label={`Lluvia ácida con pH ${num(ph)}`}
                    color={C.point}
                    step={28}
                    onMove={(mx) => {
                      const k = Math.max(-3, Math.min(5, Math.round((PX(RAIN) - mx) / 28)));
                      setState((s) => (s.k === k ? s : { k, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
