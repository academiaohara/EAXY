"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 3.º ESO · 07 Las fuerzas y sus efectos · 4. La presión. */

/** Reto: una persona de 600 N sobre nieve que aguanta 2000 Pa. Cuadrícula de 10 cm × 10 cm (0,01 m²). */
export const WEIGHT = 600;
export const SNOW_MAX = 2000;
const CELL = 26;
const X0 = 180;
const Y0 = 50;
const MAX_W = 10;
const MAX_H = 8;

type State = { w: number; h: number; checked: boolean };
const INITIAL: State = { w: 3, h: 2, checked: false };
const size = (v: unknown, hi: number, d: number) => (typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= hi ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { w: size(s.w, MAX_W, 3), h: size(s.h, MAX_H, 2), checked: s.checked === true };
};

/** Superficie en m² de un rectángulo de w × h cuadros de 10 cm. */
export const area = (w: number, h: number) => (w * h) / 100;
/** Presión en pascales: P = F / S. */
export const pressure = (force: number, s: number) => Math.round((force / s) * 1000) / 1000;

export function checkSnowshoe(w: number, h: number) {
  const s = area(w, h);
  const p = pressure(WEIGHT, s);
  const pText = plainRelation(p, 0).replace(/^= /, "");
  if (w * h === 30) return { ok: true, message: `Conseguido: S = ${num(s)} m² y P = 600 / ${num(s)} = 2000 Pa, justo lo que aguanta la nieve. Una raqueta más pequeña se hundiría.` };
  if (p > SNOW_MAX) return { ok: false, message: `Con S = ${num(s)} m², P = 600 / ${num(s)} ${pText.startsWith("≈") ? pText : `= ${pText}`} Pa: más de 2000 Pa, se hunde.` };
  return { ok: false, message: `Con S = ${num(s)} m² la presión es ${pText} Pa y no se hunde, pero buscamos la raqueta más pequeña que aguanta.` };
}

export default function L33Presion() {
  const [state, setState] = useNotebookState("fq3-33", INITIAL, validate);
  const result = state.checked ? checkSnowshoe(state.w, state.h) : null;
  const solved = result?.ok === true;
  const s = area(state.w, state.h);
  const p = pressure(WEIGHT, s);
  const fill = solved ? C.tangent : p > SNOW_MAX ? C.derivative : C.curve;

  const pages: NotebookPage[] = [
    {
      title: "Fuerza y superficie",
      beats: 2,
      tutor: {
        say: ["La presión es la fuerza que se reparte sobre cada metro cuadrado: P = F / S."],
        doubts: [{ id: "pascal", label: "¿Cuánto es un pascal?", message: "Muy poco: una hoja de papel sobre la mesa ejerce alrededor de 1 Pa. Por eso se usan kPa, bar o atmósferas." }],
      },
    },
    {
      title: "Más o menos presión",
      beats: 2,
      tutor: {
        say: ["Con la misma fuerza, menos superficie es más presión, y más superficie es menos presión."],
        doubts: [{ id: "atm", label: "¿Qué es una atmósfera?", message: "La presión del aire a nivel del mar: 1 atm ≈ 101 300 Pa. Un bar son 100 000 Pa." }],
      },
    },
    {
      title: "Diseña la raqueta",
      done: solved,
      tutor: {
        say: ["Una persona de 600 N quiere andar sobre nieve que aguanta 2000 Pa. Dibuja la raqueta más pequeña con la que no se hunde."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Despeja S = F / P. Cada cuadro de la cuadrícula es de 10 cm × 10 cm, es decir, 0,01 m²." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-33" title="La presión" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · repartir la fuerza">Fuerza y superficie</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P = \dfrac{F}{S}" />
                    <p>Se mide en pascales: 1 Pa = 1 N/m². Un ladrillo de 30 N tumbado sobre 0,03 m² ejerce 30 / 0,03 = 1000 Pa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>De pie, sobre 0,01 m², el mismo ladrillo ejerce 30 / 0,01 = 3000 Pa: la fuerza no cambia, pero se reparte en menos superficie.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un ladrillo tumbado y de pie sobre arena">
                    <rect x={40} y={230} width={400} height={50} fill={`${C.secant}22`} />
                    <rect x={70} y={196} width={150} height={40} rx={3} fill={`${C.derivative}33`} stroke={C.ink} strokeWidth={1.6} />
                    <Arrow x1={145} y1={140} x2={145} y2={190} color={C.curve} label="30 N" />
                    <text x={145} y={300} textAnchor="middle" fontSize={13} fill={C.ink}>
                      1000 Pa
                    </text>
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={320} y={96} width={50} height={150} rx={3} fill={`${C.derivative}33`} stroke={C.ink} strokeWidth={1.6} />
                      <Arrow x1={345} y1={40} x2={345} y2={90} color={C.curve} label="30 N" />
                      <text x={345} y={300} textAnchor="middle" fontSize={13} fill={C.ink}>
                        3000 Pa
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · elegir la superficie">Más o menos presión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Para clavar o cortar</strong> se reduce la superficie: la punta de un clavo, el filo de un cuchillo, una aguja.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Para no hundirse</strong> se agranda: esquís, raquetas de nieve, las orugas de un tractor o los cimientos anchos.</p>
                    <Note tone="blue">La fuerza que cuenta es la perpendicular a la superficie, casi siempre el peso.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un clavo que se hunde y una raqueta que no">
                    <rect x={40} y={200} width={170} height={80} fill={`${C.secant}22`} />
                    <path d="M110,90 H140 M125,90 V214 L120,206 M125,214 L130,206" stroke={C.ink} strokeWidth={3} fill="none" />
                    <Arrow x1={125} y1={30} x2={125} y2={84} color={C.curve} label="F" />
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={270} y={200} width={180} height={80} fill={`${C.muted}22`} />
                      <ellipse cx={360} cy={196} rx={80} ry={10} fill={`${C.curve}33`} stroke={C.ink} strokeWidth={1.6} />
                      <path d="M345,190 V120 M375,190 V120" stroke={C.ink} strokeWidth={3} />
                      <Arrow x1={360} y1={30} x2={360} y2={110} color={C.curve} label="F" />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Diseña la raqueta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una persona de 600 N quiere cruzar nieve que aguanta como mucho 2000 Pa. Dibuja la superficie de apoyo más pequeña con la que no se hunde.</p>
                <p className="nb-caption">Cada cuadro mide 10 cm × 10 cm. Arrastra la esquina de la raqueta para cambiar su largo y su ancho.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: superficie de la raqueta para no hundirse en la nieve">
                  {Array.from({ length: MAX_W + 1 }, (_, i) => (
                    <line key={`v${i}`} x1={X0 + i * CELL} x2={X0 + i * CELL} y1={Y0} y2={Y0 + MAX_H * CELL} stroke={C.muted} strokeOpacity={0.2} />
                  ))}
                  {Array.from({ length: MAX_H + 1 }, (_, i) => (
                    <line key={`h${i}`} x1={X0} x2={X0 + MAX_W * CELL} y1={Y0 + i * CELL} y2={Y0 + i * CELL} stroke={C.muted} strokeOpacity={0.2} />
                  ))}
                  <rect x={X0} y={Y0} width={state.w * CELL} height={state.h * CELL} rx={6} fill={`${fill}33`} stroke={fill} strokeWidth={2} />
                  <text x={X0 + (state.w * CELL) / 2} y={Y0 - 10} textAnchor="middle" fontSize={12} fill={C.muted}>
                    {`${state.w * 10} cm`}
                  </text>
                  <text x={X0 - 8} y={Y0 + (state.h * CELL) / 2 + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                    {`${state.h * 10} cm`}
                  </text>
                  <text x={30} y={270} fontSize={14} fill={C.ink}>
                    {`S = ${num(s)} m²`}
                  </text>
                  <text x={30} y={296} fontSize={14} fill={fill}>
                    {`P ${plainRelation(p, 0)} Pa`}
                  </text>
                  <text x={X0 + MAX_W * CELL} y={Y0 + MAX_H * CELL + 24} textAnchor="end" fontSize={13} fill={p > SNOW_MAX ? C.derivative : C.tangent}>
                    {p > SNOW_MAX ? "se hunde" : "no se hunde"}
                  </text>
                  <DraggablePoint
                    x={X0 + state.w * CELL}
                    y={Y0 + state.h * CELL}
                    label={`Esquina de la raqueta: ${state.w * 10} cm por ${state.h * 10} cm`}
                    color={solved ? C.tangent : C.secant}
                    step={CELL}
                    onMove={(mx, my) => {
                      const w = Math.max(1, Math.min(MAX_W, Math.round((mx - X0) / CELL)));
                      const h = Math.max(1, Math.min(MAX_H, Math.round((my - Y0) / CELL)));
                      setState((st) => (st.w === w && st.h === h ? st : { w, h, checked: false }));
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
