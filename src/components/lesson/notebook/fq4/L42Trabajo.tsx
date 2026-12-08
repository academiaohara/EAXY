"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow, Block } from "../fq2/fuerzas";
import { plainRelation } from "../format";

/** Física y Química 4.º ESO · 10 Trabajo, energía y potencia · 1. Trabajo y potencia. */

/** Reto: tirar de un trineo con 100 N a lo largo de 10 m. ¿Con qué ángulo el trabajo es la mitad del máximo? cos θ = 0,5 → 60°. */
export const FORCE = 100;
export const DIST = 10;

type State = { theta: number; checked: boolean };
const INITIAL: State = { theta: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.theta === "number" && Number.isInteger(s.theta / 15) && s.theta >= 0 && s.theta <= 180;
  return { theta: ok ? (s.theta as number) : 0, checked: s.checked === true };
};

/** Trabajo (J) con la fuerza a θ grados del desplazamiento; redondeado a milésimas. */
export const work = (theta: number, F = FORCE, d = DIST) => Math.round(F * d * Math.cos((theta * Math.PI) / 180) * 1000) / 1000 + 0;

export function checkAngle(theta: number) {
  const W = work(theta);
  if (W === 500) return { ok: true, message: "Conseguido: W = 100 · 10 · cos 60° = 1000 · 0,5 = 500 J. Solo trabaja la componente de la fuerza paralela al camino." };
  return { ok: false, message: `Con ${theta}°, W = 1000 · cos ${theta}° ${plainRelation(W)} J. Tiene que salir 500 J, la mitad de 1000 J.` };
}

export default function L42Trabajo() {
  const [state, setState] = useNotebookState("fq4-42", INITIAL, validate);
  const result = state.checked ? checkAngle(state.theta) : null;
  const solved = result?.ok === true;
  const a = (state.theta * Math.PI) / 180;

  const pages: NotebookPage[] = [
    {
      title: "Qué es el trabajo",
      beats: 3,
      tutor: {
        say: ["Una fuerza trabaja cuando desplaza su punto de aplicación. Solo cuenta la parte de la fuerza en la dirección del movimiento."],
        doubts: [{ id: "maleta", label: "¿Llevar una maleta en horizontal es trabajo?", message: "Para la física, la fuerza que la sostiene es vertical y el camino horizontal: θ = 90° y W = 0." }],
      },
    },
    {
      title: "Potencia",
      beats: 2,
      tutor: {
        say: ["La potencia mide lo rápido que se hace un trabajo."],
        doubts: [{ id: "kwh", label: "¿Qué es un kWh?", message: "Una unidad de energía: lo que gasta un aparato de 1 kW en una hora, 3,6 · 10⁶ J." }],
      },
    },
    {
      title: "Inclina la cuerda",
      done: solved,
      tutor: {
        say: ["Tiras de un trineo con 100 N a lo largo de 10 m. Inclina la cuerda para que el trabajo sea la mitad del máximo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "W = F · d · cos θ. El máximo es con θ = 0°. ¿Qué ángulo tiene un coseno de 0,5?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-42" title="Trabajo y potencia" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · W = F d cos θ">Qué es el trabajo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="W = F \cdot d \cdot \cos\theta" />
                    <p>Se mide en julios: 1 J = 1 N · 1 m.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>θ = 90°: la fuerza no trabaja (W = 0).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>θ &gt; 90°: trabajo negativo, como el del rozamiento, que frena.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fuerza con distintos ángulos respecto al desplazamiento">
                    <line x1={60} x2={420} y1={200} y2={200} stroke={C.ink} />
                    <Block x={200} y={200} label="m" />
                    <Arrow x1={240} y1={172} x2={240 + 100 * Math.cos([0, Math.PI / 2, Math.PI][beat] ?? 0)} y2={172 - 100 * Math.sin([0, Math.PI / 2, Math.PI][beat] ?? 0)} color={[C.tangent, C.muted, C.derivative][beat] ?? C.tangent} label="F" />
                    <Arrow x1={160} y1={240} x2={320} y2={240} color={C.ink} label="d" />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · P = W / t">Potencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P = \dfrac{W}{t}" />
                    <p>Se mide en vatios: 1 W = 1 J/s.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una grúa sube 200 kg a 10 m en 20 s: W = 2000 · 10 = 20 000 J y P = 20 000 / 20 = 1000 W.</p>
                    <Note tone="blue">Una grúa el doble de potente lo haría en la mitad de tiempo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Grúa subiendo una carga">
                    <path d="M140,280 V60 H340" fill="none" stroke={C.ink} strokeWidth={4} />
                    <line x1={320} x2={320} y1={60} y2={beat >= 1 ? 110 : 230} stroke={C.ink} />
                    <rect x={300} y={beat >= 1 ? 110 : 230} width={40} height={40} fill={`${C.secant}33`} stroke={C.ink} />
                    <text x={320} y={(beat >= 1 ? 110 : 230) + 25} textAnchor="middle" fontSize={11} fill={C.ink}>
                      200 kg
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Inclina la cuerda</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Tiras de un trineo con una fuerza de 100 N a lo largo de 10 m. ¿Con qué ángulo de la cuerda el trabajo es la mitad del que harías tirando en horizontal?</p>
                <p className="nb-caption">Arrastra el punto de la escala del ángulo: la cuerda se inclina.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ángulo de la cuerda para la mitad del trabajo">
                  <line x1={40} x2={440} y1={210} y2={210} stroke={C.ink} />
                  <path d="M150,210 h90 l14,-14 h-104 z" fill={`${C.secant}33`} stroke={C.ink} />
                  <Arrow x1={240} y1={196} x2={240 + 120 * Math.cos(a)} y2={196 - 120 * Math.sin(a)} color={solved ? C.tangent : C.curve} label="100 N" />
                  {state.theta > 0 && state.theta < 180 && (
                    <path d={`M${240 + 40},196 A40,40 0 0 0 ${240 + 40 * Math.cos(a)},${196 - 40 * Math.sin(a)}`} fill="none" stroke={C.muted} />
                  )}
                  <Arrow x1={150} y1={240} x2={330} y2={240} color={C.ink} label="10 m" />
                  <Scale x0={110} y={290} width={240} min={0} max={180} step={15} value={state.theta} label="θ" unit="°" color={C.point} onChange={(theta) => setState((s) => (s.theta === theta ? s : { theta, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
