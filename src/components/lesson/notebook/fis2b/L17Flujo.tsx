"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { round6 } from "./gravedad";

/** Física 2.º Bachillerato · 4 Inducción electromagnética · 1. Flujo magnético. */

/** Reto: espira de 20 × 20 cm en un campo de 0,5 T. Φ = B·S·cos θ = 20 mWb · cos θ → 10 mWb con θ = 60°. */
export const A_MIN = 0;
export const A_MAX = 90;
export const A_STEP = 15;
export const TARGET = 10;

type State = { a: number; checked: boolean };
const INITIAL: State = { a: A_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.a === "number" && Number.isInteger(s.a / A_STEP) && s.a >= A_MIN && s.a <= A_MAX;
  return { a: ok ? (s.a as number) : A_MIN, checked: s.checked === true };
};

/** Flujo (mWb) con la normal a θ grados del campo. */
export const flux = (deg: number) => round6(20 * Math.cos((deg * Math.PI) / 180));

export function checkFlux(deg: number) {
  const f = flux(deg);
  if (f === TARGET)
    return { ok: true, message: "Conseguido: con la normal a 60° del campo, Φ = B·S·cos 60° = 0,5 · 0,04 · 0,5 = 0,01 Wb = 10 mWb. La espira «ve» la mitad de las líneas que de frente." };
  return { ok: false, message: f > TARGET ? `Con θ = ${deg}° el flujo vale ${plainRelation(f)} mWb, más de 10: gira más la espira.` : `Con θ = ${deg}° el flujo vale ${plainRelation(f)} mWb, menos de 10: gírala menos.` };
}

/** Espira vista de canto centrada en (cx, cy): devuelve sus extremos y la punta de la normal. */
function loopGeometry(deg: number, cx: number, cy: number, half: number) {
  const t = (deg * Math.PI) / 180;
  const dx = Math.sin(t);
  const dy = Math.cos(t);
  return {
    a: { x: cx - half * dx, y: cy - half * dy },
    b: { x: cx + half * dx, y: cy + half * dy },
    n: { x: cx + 70 * Math.cos(t), y: cy - 70 * Math.sin(t) },
  };
}

export default function L17Flujo() {
  const [state, setState] = useNotebookState("fis2b-17", INITIAL, validate);
  const result = state.checked ? checkFlux(state.a) : null;
  const solved = result?.ok === true;
  const f = flux(state.a);
  const g = loopGeometry(state.a, 240, 150, 90);
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "Flujo magnético",
      beats: 3,
      tutor: {
        say: ["El flujo mide cuántas líneas de campo atraviesan una superficie."],
        doubts: [{ id: "normal", label: "¿Por qué se usa la normal y no la superficie?", message: "Porque así el ángulo es 0 cuando la espira está de frente al campo, y el coseno da el flujo máximo. Es la misma idea que en el flujo eléctrico." }],
      },
    },
    {
      title: "Las líneas de B se cierran",
      beats: 2,
      tutor: {
        say: ["A diferencia del campo eléctrico, no hay cargas magnéticas sueltas: las líneas de B no empiezan ni acaban."],
        doubts: [{ id: "iman", label: "¿Y si parto un imán?", message: "Obtienes dos imanes, cada uno con su polo norte y su polo sur. Nunca se ha observado un polo aislado." }],
      },
    },
    {
      title: "Gira la espira",
      done: solved,
      tutor: {
        say: ["Gira la espira hasta que el flujo que la atraviesa sea 10 mWb."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "De frente, Φ = 0,5 · 0,04 = 20 mWb. Necesitas cos θ = 0,5." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-17" title="Flujo magnético" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; Φ = B·S·cos θ">Flujo magnético</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El flujo de un campo uniforme B a través de una superficie plana S es:</p>
                    <Formula tex="\Phi = \vec B\cdot\vec S = B\,S\cos\theta" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>θ es el ángulo entre B y la normal a la superficie. Se mide en webers: 1 Wb = 1 T·m².</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Es máximo con la espira de frente al campo (θ = 0) y nulo con la espira paralela (θ = 90°).</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Espira de frente y espira paralela al campo">
                    {[70, 120, 170, 220, 270].map((y) => <Arrow key={y} x1={30} y1={y} x2={450} y2={y} color={C.muted} width={1} />)}
                    <text x={450} y={60} textAnchor="end" fontSize={12} fill={C.muted}>B</text>
                    <line x1={150} y1={90} x2={150} y2={250} stroke={C.point} strokeWidth={4} />
                    {beat >= 1 && <Arrow x1={150} y1={170} x2={210} y2={150} color={C.secant} label="normal" labelSide="above" width={2} />}
                    {beat >= 2 && <text x={150} y={300} textAnchor="middle" fontSize={12} fill={C.point}>Φ máximo</text>}
                    {beat >= 2 && <line x1={270} y1={145} x2={410} y2={145} stroke={C.curve} strokeWidth={4} />}
                    {beat >= 2 && <text x={340} y={300} textAnchor="middle" fontSize={12} fill={C.curve}>Φ = 0</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; Φ a través de una superficie cerrada = 0">Las líneas de B se cierran</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las líneas de campo magnético son cerradas: salen del polo norte y vuelven por dentro del imán.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso, a través de cualquier superficie cerrada, entran tantas líneas como salen:</p>
                    <Formula tex="\oint \vec B\cdot d\vec S = 0" />
                    <Note tone="blue">Es el teorema de Gauss para el magnetismo: no hay monopolos magnéticos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Imán con líneas de campo cerradas">
                    <rect x={170} y={140} width={70} height={40} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2} />
                    <rect x={240} y={140} width={70} height={40} fill={`${C.derivative}44`} stroke={C.derivative} strokeWidth={2} />
                    <text x={205} y={166} textAnchor="middle" fontSize={14} fill={C.curve}>S</text>
                    <text x={275} y={166} textAnchor="middle" fontSize={14} fill={C.derivative}>N</text>
                    {[50, 90].map((h) => (
                      <g key={h} fill="none" stroke={C.secant} strokeWidth={1.8}>
                        <path d={`M310,155 C${360 + h},${150 - h * 1.6} ${120 - h},${150 - h * 1.6} 170,155`} />
                        <path d={`M310,165 C${360 + h},${170 + h * 1.6} ${120 - h},${170 + h * 1.6} 170,165`} />
                      </g>
                    ))}
                    {beat >= 1 && <circle cx={330} cy={160} r={45} fill="none" stroke={C.point} strokeWidth={2} strokeDasharray="6 4" />}
                    {beat >= 1 && <text x={330} y={225} textAnchor="middle" fontSize={11} fill={C.point}>superficie cerrada</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Gira la espira</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una espira cuadrada de 20 cm de lado está en un campo uniforme de 0,5 T. Gírala hasta que el flujo que la atraviesa sea 10 mWb.</p>
                <p className="nb-caption">Arrastra el punto de la escala del ángulo. La espira se ve de canto; la flecha es su normal.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ángulo de la espira para el flujo pedido">
                  {[60, 100, 140, 180, 220].map((y) => <Arrow key={y} x1={30} y1={y + 10} x2={450} y2={y + 10} color={C.muted} width={1} />)}
                  <line x1={g.a.x} y1={g.a.y} x2={g.b.x} y2={g.b.y} stroke={color} strokeWidth={5} strokeLinecap="round" />
                  <Arrow x1={240} y1={150} x2={g.n.x} y2={g.n.y} color={C.secant} label="normal" labelSide="tip" width={2} />
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>{`Φ ${plainRelation(f)} mWb`}</text>
                  <Scale x0={180} y={300} width={180} min={A_MIN} max={A_MAX} step={A_STEP} value={state.a} label="ángulo θ" unit="°" color={C.point} onChange={(n) => setState((s) => (s.a === n ? s : { a: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
