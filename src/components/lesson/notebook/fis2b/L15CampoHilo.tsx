"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { round6 } from "./gravedad";
import { MU0_2PI, WireEnd } from "./magnetico";

/** Física 2.º Bachillerato · 3 Campo magnético · 4. Campo de un hilo, una espira y un solenoide. */

/** Reto: hilo 1 con 6 A a 10 cm de P; hilo 2 al otro lado, a 20 cm de P; las dos corrientes salen del papel.
 *  En P sus campos son opuestos: B₁ = 2 · 10⁻⁷ · 6 / 0,1 = 12 μT; B₂ = 2 · 10⁻⁷ · I₂ / 0,2 = I₂ μT → I₂ = 12 A. */
export const I_MIN = 0;
export const I_MAX = 20;
export const I_STEP = 2;

type State = { i: number; checked: boolean };
const INITIAL: State = { i: I_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.i === "number" && Number.isInteger(s.i / I_STEP) && s.i >= I_MIN && s.i <= I_MAX;
  return { i: ok ? (s.i as number) : I_MIN, checked: s.checked === true };
};

/** Campo de un hilo (μT) con corriente i (A) a d metros. */
export const wireField = (i: number, d: number) => round6((MU0_2PI * i) / d / 1e-6);
/** Campos en P de los dos hilos, en μT. */
export const fieldsAtP = (i2: number) => ({ b1: wireField(6, 0.1), b2: wireField(i2, 0.2) });

export function checkCancel(i2: number) {
  const { b1, b2 } = fieldsAtP(i2);
  if (b1 === b2)
    return { ok: true, message: "Conseguido: con 12 A el hilo 2 crea en P, a 20 cm, B₂ = 2 · 10⁻⁷ · 12 / 0,2 = 12 μT, igual que el hilo 1 a 10 cm. Como apuntan en sentidos opuestos, el campo en P es nulo." };
  return { ok: false, message: b2 < b1 ? `Con ${i2} A, B₂ = ${num(b2)} μT no llega a los 12 μT del hilo 1: sube la corriente.` : `Con ${i2} A, B₂ = ${num(b2)} μT supera los 12 μT del hilo 1: baja la corriente.` };
}

/** Dibujo del reto: 1 cm = 10 px. */
const W1 = 100;
const PX = 200;
const W2 = 400;
const Y = 160;
const SC = 4;

export default function L15CampoHilo() {
  const [state, setState] = useNotebookState("fis2b-15", INITIAL, validate);
  const result = state.checked ? checkCancel(state.i) : null;
  const solved = result?.ok === true;
  const { b1, b2 } = fieldsAtP(state.i);

  const pages: NotebookPage[] = [
    {
      title: "Campo de un hilo",
      beats: 3,
      tutor: {
        say: ["Oersted vio que una corriente desvía una brújula: las corrientes crean campos magnéticos."],
        doubts: [{ id: "regla", label: "¿Cómo se ve el sentido de B?", message: "Regla de la mano derecha: el pulgar en el sentido de la corriente; los dedos doblados dan el sentido de las líneas de campo." }],
      },
    },
    {
      title: "Espira y solenoide",
      beats: 2,
      tutor: {
        say: ["Enrollando el hilo se concentra el campo: en una espira y, sobre todo, dentro de un solenoide."],
        doubts: [{ id: "iman", label: "¿Por qué un solenoide se parece a un imán?", message: "Sus líneas salen por un extremo y entran por el otro, como en una barra imantada. Con un núcleo de hierro es un electroimán." }],
      },
    },
    {
      title: "Anula el campo en P",
      done: solved,
      tutor: {
        say: ["Elige la corriente del hilo 2 para que su campo en P anule el del hilo 1."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "B = μ₀·I / (2π·d). Iguala 6 / 0,1 con I₂ / 0,2: el hilo 2 está al doble de distancia." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-15" title="Campo de hilos, espiras y solenoides" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; B = μ₀·I / (2π·d)">Campo de un hilo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las líneas del campo de un hilo recto son circunferencias centradas en él.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Su intensidad baja con la distancia d:</p>
                    <Formula tex="B = \dfrac{\mu_0\,I}{2\pi\,d} \qquad \mu_0 = 4\pi\cdot 10^{-7}\ \mathrm{T\,m/A}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El sentido lo da la regla de la mano derecha. Si la corriente sale del papel, las líneas giran en sentido antihorario.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Líneas de campo circulares alrededor de un hilo">
                    {[40, 80, 120].map((r) => <circle key={r} cx={240} cy={160} r={r} fill="none" stroke={C.secant} strokeWidth={beat >= 1 ? 2.5 - r / 80 : 1.5} />)}
                    <WireEnd x={240} y={160} out />
                    {beat >= 2 && <Arrow x1={358} y1={175} x2={358} y2={140} color={C.secant} label="B" labelSide="right" width={2} />}
                    {beat >= 2 && <Arrow x1={122} y1={145} x2={122} y2={180} color={C.secant} width={2} />}
                    {beat >= 2 && <text x={240} y={310} textAnchor="middle" fontSize={11} fill={C.point}>la corriente sale del papel</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; espira y solenoide">Espira y solenoide</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el centro de una espira circular de radio R:</p>
                    <Formula tex="B = \dfrac{\mu_0\,I}{2R}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Dentro de un solenoide largo de N espiras y longitud L, el campo es casi uniforme:</p>
                    <Formula tex="B = \dfrac{\mu_0\,N\,I}{L}" />
                    <Note tone="blue">Fuera es casi nulo: por eso se usa para crear campos uniformes.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Solenoide con líneas de campo paralelas en su interior">
                    {Array.from({ length: 9 }, (_, k) => (
                      <ellipse key={k} cx={130 + k * 28} cy={160} rx={10} ry={60} fill="none" stroke={C.point} strokeWidth={2} />
                    ))}
                    {beat >= 1 && [135, 160, 185].map((y) => <Arrow key={y} x1={90} y1={y} x2={400} y2={y} color={C.secant} width={1.5} />)}
                    {beat >= 1 && <text x={410} y={164} fontSize={12} fill={C.secant}>B</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Anula el campo en P</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El hilo 1 lleva 6 A y está a 10 cm de P. El hilo 2 está al otro lado, a 20 cm de P. Las dos corrientes salen del papel. Elige la corriente del hilo 2 para que el campo en P sea nulo.</p>
                <p className="nb-caption">Arrastra el punto de la escala de corriente. Las flechas son los campos de cada hilo en P.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: corriente del hilo 2 que anula el campo en P">
                  <line x1={W1} y1={Y} x2={W2} y2={Y} stroke={C.muted} strokeDasharray="4 4" />
                  <WireEnd x={W1} y={Y} out label="6 A" />
                  <WireEnd x={W2} y={Y} out label={`${state.i} A`} color={solved ? C.tangent : C.point} />
                  <circle cx={PX} cy={Y} r={5} fill={C.ink} />
                  <text x={PX - 10} y={Y + 22} textAnchor="end" fontSize={12} fill={C.ink}>P</text>
                  <text x={(W1 + PX) / 2} y={Y - 10} textAnchor="middle" fontSize={11} fill={C.muted}>10 cm</text>
                  <text x={(PX + W2) / 2} y={Y - 10} textAnchor="middle" fontSize={11} fill={C.muted}>20 cm</text>
                  <Arrow x1={PX - 6} y1={Y - 8} x2={PX - 6} y2={Y - 8 - b1 * SC} color={C.secant} label="B₁" labelSide="tip" width={2.5} />
                  {b2 > 0 && <Arrow x1={PX + 6} y1={Y + 8} x2={PX + 6} y2={Y + 8 + b2 * SC} color={C.derivative} label="B₂" labelSide="tip" width={2.5} />}
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>{`B₁ = 12 μT; B₂ = ${num(b2)} μT`}</text>
                  <Scale x0={180} y={300} width={180} min={I_MIN} max={I_MAX} step={I_STEP} value={state.i} label="corriente del hilo 2" unit="A" color={C.point} onChange={(n) => setState((s) => (s.i === n ? s : { i: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
