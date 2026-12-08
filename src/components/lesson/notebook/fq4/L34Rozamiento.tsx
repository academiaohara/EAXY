"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow, Block } from "../fq2/fuerzas";

/** Física y Química 4.º ESO · 08 Dinámica · 2. Peso, normal y rozamiento. */

/** Reto (g = 10 m/s²): una caja de 10 kg ya se desliza con μ = 0,3. ¿Qué fuerza la mantiene a velocidad constante? → 30 N. */
export const MASS = 10;
export const MU = 0.3;
export const G = 10;

type State = { f: number; checked: boolean };
const INITIAL: State = { f: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.f === "number" && Number.isInteger(s.f / 5) && s.f >= 0 && s.f <= 60;
  return { f: ok ? (s.f as number) : 10, checked: s.checked === true };
};

/** Normal, rozamiento dinámico y aceleración con la fuerza f (la caja ya se mueve). */
export const normal = () => MASS * G;
export const friction = () => Math.round(MU * normal() * 1000) / 1000;
export const accelWith = (f: number) => (f - friction()) / MASS;

export function checkPush(f: number) {
  const a = accelWith(f);
  if (a === 0) return { ok: true, message: "Conseguido: N = 10 · 10 = 100 N y Fr = 0,3 · 100 = 30 N. Con F = 30 N la fuerza neta es 0 y la velocidad no cambia." };
  if (a > 0) return { ok: false, message: `Con ${f} N gana a la fricción: la caja acelera a ${num(a)} m/s².` };
  return { ok: false, message: `Con ${f} N el rozamiento gana: la caja va frenando a ${num(-a)} m/s².` };
}

export default function L34Rozamiento() {
  const [state, setState] = useNotebookState("fq4-34", INITIAL, validate);
  const result = state.checked ? checkPush(state.f) : null;
  const solved = result?.ok === true;
  const k = 3;

  const pages: NotebookPage[] = [
    {
      title: "Peso y normal",
      beats: 2,
      tutor: {
        say: ["El peso es la atracción de la Tierra; la normal, el empuje de la superficie, siempre perpendicular a ella."],
        doubts: [{ id: "igual", label: "¿La normal siempre vale lo mismo que el peso?", message: "Solo en una superficie horizontal sin otras fuerzas verticales. En un plano inclinado es menor." }],
      },
    },
    {
      title: "Rozamiento",
      beats: 2,
      tutor: {
        say: ["El rozamiento se opone al deslizamiento y es proporcional a la normal."],
        doubts: [{ id: "estatico", label: "¿Por qué cuesta más arrancar?", message: "El coeficiente estático es mayor que el dinámico: hace falta más fuerza para empezar a mover algo que para mantenerlo en movimiento." }],
      },
    },
    {
      title: "Empuja a velocidad constante",
      done: solved,
      tutor: {
        say: ["Una caja de 10 kg ya se desliza por el suelo con μ = 0,3. Ajusta tu empuje para que siga a velocidad constante."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Velocidad constante significa ΣF = 0: tu fuerza tiene que igualar al rozamiento, μ · N." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-34" title="Peso, normal y rozamiento" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · P = m g">Peso y normal</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P = m \cdot g" />
                    <p>Una caja de 10 kg pesa 10 · 9,8 ≈ 98 N; con g = 10 m/s², 100 N.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el suelo, la normal compensa el peso: N = 100 N.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Peso y normal sobre una caja">
                    <line x1={60} x2={420} y1={200} y2={200} stroke={C.ink} />
                    <Block x={240} y={200} label="10 kg" />
                    <Arrow x1={240} y1={172} x2={240} y2={262} color={C.derivative} label="P" />
                    {beat >= 1 && <Arrow x1={260} y1={172} x2={260} y2={82} color={C.curve} label="N" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · Fr = μ N">Rozamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="F_r = \mu \cdot N" />
                    <p>Mientras empujas sin moverla, el rozamiento estático iguala tu fuerza.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cuando se desliza, el rozamiento dinámico ya no crece: vale μ · N.</p>
                    <Note tone="blue">Madera sobre madera: μ ≈ 0,3. Neumático sobre asfalto seco: μ ≈ 0,7.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rozamiento frente a fuerza aplicada">
                    <line x1={80} x2={420} y1={250} y2={250} stroke={C.ink} />
                    <line x1={80} x2={80} y1={250} y2={60} stroke={C.ink} />
                    <text x={420} y={270} textAnchor="end" fontSize={12} fill={C.muted}>
                      F aplicada
                    </text>
                    <text x={86} y={70} fontSize={12} fill={C.muted}>
                      Fr
                    </text>
                    <path d="M80,250 L240,110" stroke={C.curve} strokeWidth={2.4} fill="none" />
                    {beat >= 1 && <path d="M240,110 L250,140 H410" stroke={C.derivative} strokeWidth={2.4} fill="none" />}
                    {beat >= 1 && (
                      <text x={330} y={130} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        dinámico: μ N
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Empuja a velocidad constante</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una caja de 10 kg ya se desliza por el suelo. El coeficiente de rozamiento dinámico es 0,3. ¿Con qué fuerza hay que empujarla para que siga a velocidad constante? (g = 10 m/s²)</p>
                <p className="nb-caption">Arrastra el punto de la escala de tu empuje. Al comprobar aparece la flecha del rozamiento.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: empuje para mantener la velocidad constante">
                  <line x1={40} x2={440} y1={190} y2={190} stroke={C.ink} />
                  <path d="M40,190 l10,10 M70,190 l10,10 M100,190 l10,10 M130,190 l10,10 M160,190 l10,10 M190,190 l10,10 M220,190 l10,10 M250,190 l10,10 M280,190 l10,10 M310,190 l10,10 M340,190 l10,10 M370,190 l10,10 M400,190 l10,10" stroke={C.muted} />
                  <Block x={240} y={190} label="10 kg" />
                  {state.f > 0 && <Arrow x1={200 - state.f * k} y1={162} x2={200} y2={162} color={C.curve} label="F" />}
                  {state.checked && <Arrow x1={200} y1={184} x2={200 - friction() * k} y2={184} color={solved ? C.tangent : C.derivative} label="Fr" />}
                  <Scale x0={110} y={265} width={240} min={0} max={60} step={5} value={state.f} label="F" unit="N" color={C.curve} onChange={(f) => setState((s) => (s.f === f ? s : { f, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
