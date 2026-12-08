"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Arrow, Block } from "../fq2/fuerzas";

/** Física y Química 3.º ESO · 07 Las fuerzas y sus efectos · 3. Segunda ley de Newton, peso, normal y rozamiento. */

/** Reto: bloque de 20 kg, μ = 0,2 y g = 10 N/kg (rozamiento de 40 N). Tirar para que acelere a 1 m/s². */
export const MASS = 20;
export const MU = 0.2;
export const G = 10;
export const TARGET_A = 1;
const PXN = 1.6;
const BX = 150;
const FLOOR = 220;

type State = { pull: number; checked: boolean };
const INITIAL: State = { pull: 20, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.pull === "number" && Number.isInteger(s.pull / 10) && s.pull >= 0 && s.pull <= 100;
  return { pull: ok ? (s.pull as number) : 20, checked: s.checked === true };
};

/** Rozamiento máximo μ · N, con N = P = m · g en un suelo horizontal. */
export const maxFriction = (m = MASS, mu = MU, g = G) => Math.round(mu * m * g * 10) / 10;

/** Rozamiento que actúa, fuerza neta y aceleración al tirar con `pull` newtons. */
export function motion(pull: number, m = MASS) {
  const friction = Math.min(pull, maxFriction(m));
  const net = pull - friction;
  return { friction, net, a: net / m };
}

export function checkPull(pull: number) {
  const s = motion(pull);
  if (s.a === TARGET_A) return { ok: true, message: "Conseguido: tiras con 60 N, el rozamiento quita 0,2 · 200 = 40 N y quedan 20 N. a = 20 / 20 = 1 m/s²." };
  if (pull === MASS * TARGET_A) return { ok: false, message: "Con 20 N el bloque ni se mueve: has olvidado el rozamiento, que puede llegar a 40 N." };
  if (s.net === 0) return { ok: false, message: `Con ${pull} N el rozamiento iguala tu fuerza: la fuerza neta es 0 y el bloque sigue quieto.` };
  return { ok: false, message: `Con ${pull} N la fuerza neta es ${pull} − 40 = ${s.net} N y a = ${s.net} / 20 = ${num(s.a)} m/s²; tiene que ser 1 m/s².` };
}

/** Bloque con las fuerzas que actúan sobre él. */
function FreeBody({ pull, show = 4, color = C.tangent }: { pull: number; show?: number; color?: string }) {
  const s = motion(pull);
  const weight = MASS * G;
  return (
    <g>
      <line x1={30} x2={450} y1={FLOOR} y2={FLOOR} stroke={C.ink} strokeWidth={1.6} />
      <Block x={BX} y={FLOOR} label="20 kg" />
      {show >= 1 && <Arrow x1={BX} y1={FLOOR - 28} x2={BX} y2={FLOOR - 28 + weight * 0.35} color={C.derivative} label="P = 200 N" />}
      {show >= 2 && <Arrow x1={BX - 22} y1={FLOOR - 28} x2={BX - 22} y2={FLOOR - 28 - weight * 0.35} color={C.curve} label="N" />}
      {show >= 3 && s.friction > 0 && <Arrow x1={BX - 40} y1={FLOOR - 6} x2={BX - 40 - s.friction * PXN} y2={FLOOR - 6} color={C.secant} label={`Fr = ${s.friction} N`} />}
      {pull > 0 && <Arrow x1={BX + 40} y1={FLOOR - 28} x2={BX + 40 + pull * PXN} y2={FLOOR - 28} color={C.ink} label={`${pull} N`} />}
      {show >= 4 && (
        <text x={300} y={FLOOR + 36} textAnchor="middle" fontSize={14} fill={s.a > 0 ? color : C.muted}>
          {s.a > 0 ? `ΣF = ${s.net} N · a =${num(s.a)} m/s²` : "ΣF = 0: el bloque sigue quieto"}
        </text>
      )}
    </g>
  );
}

export default function L32SegundaLey() {
  const [state, setState] = useNotebookState("fq3-32", INITIAL, validate);
  const result = state.checked ? checkPull(state.pull) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Segunda ley: F = m · a",
      beats: 2,
      tutor: {
        say: ["La fuerza neta acelera al cuerpo. A más masa, menos aceleración con la misma fuerza."],
        doubts: [{ id: "newton", label: "¿Qué es 1 N?", message: "La fuerza que da a 1 kg una aceleración de 1 m/s². Por eso 1 N = 1 kg · m/s²." }],
      },
    },
    {
      title: "Peso, normal y rozamiento",
      beats: 3,
      tutor: {
        say: ["Sobre un bloque apoyado actúan su peso, la normal del suelo y, si lo arrastras, el rozamiento."],
        doubts: [{ id: "mu", label: "¿Qué es μ?", message: "El coeficiente de rozamiento: depende de las dos superficies. Hielo sobre hielo, unos 0,03; goma sobre asfalto, cerca de 1." }],
      },
    },
    {
      title: "Acelera el bloque",
      done: solved,
      tutor: {
        say: ["El bloque tiene 20 kg y μ = 0,2 con el suelo. Tira de él para que acelere a 1 m/s²."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Primero calcula el rozamiento: μ · m · g. Luego, la fuerza neta tiene que ser m · a." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-32" title="Segunda ley de Newton, peso, normal y rozamiento" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · fuerza y aceleración">Segunda ley: F = m · a</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\Sigma F = m \cdot a" />
                    <p>La aceleración tiene la dirección y el sentido de la fuerza neta. Un carro de 20 kg empujado con 60 N netos acelera 3 m/s².</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con la misma fuerza y el doble de masa, la aceleración es la mitad: 60 / 40 = 1,5 m/s².</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La misma fuerza sobre una masa y sobre el doble de masa">
                    {[0, 1].map((i) => (
                      <g key={i} opacity={beat >= i ? 1 : 0.15}>
                        <line x1={40} x2={440} y1={130 + i * 130} y2={130 + i * 130} stroke={C.ink} />
                        <Block x={130} y={130 + i * 130} w={i ? 96 : 64} h={i ? 64 : 48} label={i ? "40 kg" : "20 kg"} />
                        <Arrow x1={(i ? 178 : 162) + 2} y1={104 + i * 130} x2={(i ? 178 : 162) + 98} y2={104 + i * 130} color={C.ink} label="60 N" />
                        <Arrow x1={130} y1={60 + i * 130 - (i ? 14 : 0)} x2={130 + (i ? 1.5 : 3) * 40} y2={60 + i * 130 - (i ? 14 : 0)} color={C.tangent} label={i ? "a = 1,5 m/s²" : "a = 3 m/s²"} />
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
              <PageHeading eyebrow="Explicar · fuerzas habituales">Peso, normal y rozamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Peso:</strong> P = m · g, hacia el centro de la Tierra. Con 20 kg y g = 10 N/kg, 200 N.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Normal:</strong> la fuerza del suelo, perpendicular a él. En un suelo horizontal, N = P.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Rozamiento:</strong> se opone al deslizamiento y vale como máximo μ · N.</p>
                    <Formula tex="F_r = 0{,}2 \cdot 200 = 40\ \text{N}" />
                    <Note tone="blue">Mientras tires con menos de 40 N, el bloque no se mueve.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fuerzas sobre un bloque apoyado">
                    <FreeBody pull={beat >= 2 ? 70 : 0} show={beat + 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Acelera el bloque</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un bloque de 20 kg descansa sobre un suelo con μ = 0,2 (g = 10 N/kg). ¿Con qué fuerza hay que tirar para que acelere a 1 m/s²?</p>
                <p className="nb-caption">Arrastra la punta de la flecha negra, la fuerza con que tiras.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: fuerza para acelerar un bloque con rozamiento">
                  <FreeBody pull={state.pull} color={solved ? C.tangent : C.ink} />
                  <DraggablePoint
                    x={BX + 40 + state.pull * PXN}
                    y={FLOOR - 28}
                    label={`Fuerza con que tiras: ${state.pull} N`}
                    color={solved ? C.tangent : C.secant}
                    step={10 * PXN}
                    onMove={(mx) => {
                      const v = Math.max(0, Math.min(100, Math.round((mx - BX - 40) / PXN / 10) * 10));
                      setState((s) => (s.pull === v ? s : { pull: v, checked: false }));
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
