"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { round6 } from "./gravedad";
import { FieldGrid, WireEnd } from "./magnetico";

/** Física 2.º Bachillerato · 3 Campo magnético · 3. Fuerza sobre un conductor. */

/** Reto: varilla de 20 g y 20 cm en un campo de 0,5 T (g = 10 m/s²).
 *  Flota si I·L·B = m·g → I = 0,2 / (0,2 · 0,5) = 2 A. */
export const I_MIN = 0;
export const I_MAX = 4;
export const I_STEP = 0.25;
export const WEIGHT = 0.2;

type State = { i: number; checked: boolean };
const INITIAL: State = { i: I_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.i === "number" && Number.isInteger(s.i / I_STEP) && s.i >= I_MIN && s.i <= I_MAX;
  return { i: ok ? (s.i as number) : I_MIN, checked: s.checked === true };
};

/** Fuerza magnética sobre la varilla (N): I · 0,2 m · 0,5 T. */
export const magneticForce = (i: number) => round6(i * 0.2 * 0.5);

export function checkLevitate(i: number) {
  const f = magneticForce(i);
  if (f === WEIGHT)
    return { ok: true, message: "Conseguido: con 2 A, F = I·L·B = 2 · 0,2 · 0,5 = 0,2 N, igual que el peso m·g = 0,02 · 10 = 0,2 N. La varilla flota." };
  return { ok: false, message: f < WEIGHT ? `Con ${num(i)} A la fuerza magnética es ${num(f)} N, menor que el peso: sube la corriente.` : `Con ${num(i)} A la fuerza magnética es ${num(f)} N, mayor que el peso: la varilla sube hasta el tope. Baja la corriente.` };
}

export default function L14Conductor() {
  const [state, setState] = useNotebookState("fis2b-14", INITIAL, validate);
  const result = state.checked ? checkLevitate(state.i) : null;
  const solved = result?.ok === true;
  const f = magneticForce(state.i);
  const rodY = f === WEIGHT ? 150 : f < WEIGHT ? 200 : 100;
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "Fuerza sobre un conductor",
      beats: 2,
      tutor: {
        say: ["Una corriente son cargas en movimiento: el campo empuja a cada una, y la suma es una fuerza sobre el cable."],
        doubts: [{ id: "sentido", label: "¿Qué sentido tiene L?", message: "El de la corriente. Luego se aplica la misma regla que en q·v × B." }],
      },
    },
    {
      title: "Par sobre una espira: el motor",
      beats: 2,
      tutor: {
        say: ["Sobre los dos lados de una espira las fuerzas son opuestas: no la desplazan, la hacen girar."],
        doubts: [{ id: "conmutador", label: "¿Por qué no se para el motor?", message: "Un conmutador invierte la corriente cada media vuelta, así el par sigue empujando en el mismo sentido de giro." }],
      },
    },
    {
      title: "Haz flotar la varilla",
      done: solved,
      tutor: {
        say: ["Ajusta la corriente para que la fuerza magnética sostenga la varilla sin tocar los topes."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "I·L·B = m·g, con m = 0,02 kg, L = 0,2 m, B = 0,5 T y g = 10 m/s²." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-14" title="Fuerza sobre un conductor" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; F = I·L × B">Fuerza sobre un conductor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un tramo recto de conductor de longitud L, con corriente I, en un campo uniforme B sufre una fuerza:</p>
                    <Formula tex="\vec F = I\,\vec L \times \vec B \qquad F = I\,L\,B\,\sin\alpha" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Es máxima si el cable es perpendicular al campo y nula si es paralelo.</p>
                    <Note tone="blue">Es la fuerza que mueve los altavoces y los motores eléctricos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cable con corriente en un campo que entra en el papel">
                    <FieldGrid x={40} y={40} w={400} h={240} />
                    <line x1={60} y1={180} x2={420} y2={180} stroke={C.point} strokeWidth={4} />
                    <Arrow x1={300} y1={200} x2={380} y2={200} color={C.point} label="I" labelSide="below" width={2} />
                    <Arrow x1={240} y1={170} x2={240} y2={80} color={C.derivative} label="F" labelSide="tip" width={3} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; M = N·I·S·B·sen θ">Par sobre una espira: el motor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En una espira rectangular, los lados opuestos llevan la corriente en sentidos contrarios: sus fuerzas forman un par.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con N espiras de superficie S, el momento del par es:</p>
                    <Formula tex="M = N\,I\,S\,B\,\sin\theta" />
                    <p>θ es el ángulo entre la normal a la espira y el campo. Así funciona un motor eléctrico.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Espira vista de canto en un campo horizontal, con dos fuerzas opuestas">
                    {[70, 160, 250].map((y) => <Arrow key={y} x1={40} y1={y} x2={440} y2={y} color={C.muted} width={1} />)}
                    <text x={440} y={60} textAnchor="end" fontSize={12} fill={C.muted}>B</text>
                    <line x1={190} y1={110} x2={290} y2={210} stroke={C.point} strokeWidth={3} strokeDasharray="6 4" />
                    <WireEnd x={190} y={110} out />
                    <WireEnd x={290} y={210} out={false} />
                    <Arrow x1={190} y1={96} x2={190} y2={36} color={C.derivative} label="F" labelSide="right" width={2.5} />
                    <Arrow x1={290} y1={224} x2={290} y2={284} color={C.derivative} label="F" labelSide="right" width={2.5} />
                    {beat >= 1 && <path d="M330,120 A90,90 0 0 1 330,200" fill="none" stroke={C.secant} strokeWidth={2} />}
                    {beat >= 1 && <text x={350} y={165} fontSize={12} fill={C.secant}>gira</text>}
                    <text x={60} y={300} fontSize={11} fill={C.muted}>espira vista de canto</text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Haz flotar la varilla</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una varilla de 20 g y 20 cm está en un campo de 0,5 T que entra en el papel. Elige la corriente que la hace flotar (g = 10 m/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala de corriente. Las flechas son el peso y la fuerza magnética.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: corriente que hace flotar la varilla">
                  <FieldGrid x={60} y={40} w={360} h={200} />
                  <line x1={110} y1={60} x2={110} y2={220} stroke={C.ink} strokeWidth={2} />
                  <line x1={370} y1={60} x2={370} y2={220} stroke={C.ink} strokeWidth={2} />
                  <line x1={100} y1={94} x2={120} y2={94} stroke={C.muted} strokeWidth={3} />
                  <line x1={360} y1={94} x2={380} y2={94} stroke={C.muted} strokeWidth={3} />
                  <line x1={100} y1={206} x2={120} y2={206} stroke={C.muted} strokeWidth={3} />
                  <line x1={360} y1={206} x2={380} y2={206} stroke={C.muted} strokeWidth={3} />
                  <rect x={110} y={rodY - 4} width={260} height={8} rx={3} fill={color} />
                  {state.i > 0 && <Arrow x1={150} y1={rodY + 16} x2={210} y2={rodY + 16} color={color} label="I" labelSide="below" width={1.5} />}
                  <Arrow x1={240} y1={rodY + 6} x2={240} y2={rodY + 6 + WEIGHT * 200} color={C.curve} label="peso" labelSide="right" width={2.5} />
                  {f > 0 && <Arrow x1={260} y1={rodY - 6} x2={260} y2={rodY - 6 - f * 200} color={C.derivative} label="F" labelSide="right" width={2.5} />}
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>{`F = ${num(f)} N; peso = 0,2 N`}</text>
                  <Scale x0={180} y={300} width={180} min={I_MIN} max={I_MAX} step={I_STEP} value={state.i} label="corriente" unit="A" color={C.point} onChange={(n) => setState((s) => (s.i === n ? s : { i: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
