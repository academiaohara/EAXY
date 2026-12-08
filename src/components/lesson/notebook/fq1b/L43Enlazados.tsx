"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow, Block } from "../fq2/fuerzas";
import { plainRelation } from "../format";

/** Física y Química 1.º Bachillerato · 10 Estática y dinámica · 3. Tensiones y cuerpos enlazados. */

/** Reto (g = 10 m/s²): bloque de 5 kg sobre una mesa con μ = 0,2, unido por una polea a una masa colgante m.
 *  ¿Qué m da a = 2 m/s²? (10m − 10) / (5 + m) = 2 → m = 2,5 kg. */
export const M_TABLE = 5;
export const MU = 0.2;
export const G = 10;
export const TARGET_A = 2;

type State = { m: number; checked: boolean };
const INITIAL: State = { m: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.m === "number" && s.m >= 0 && s.m <= 5 && Number.isInteger(s.m * 2);
  return { m: ok ? (s.m as number) : 0, checked: s.checked === true };
};

export const FRICTION = MU * M_TABLE * G;
/** Aceleración del sistema; 0 si el peso colgante no vence el rozamiento. */
export const systemAcc = (m: number) => (m * G > FRICTION ? (m * G - FRICTION) / (M_TABLE + m) : 0);
export const tension = (m: number) => m * (G - systemAcc(m));

export function checkPulley(m: number) {
  const a = systemAcc(m);
  if (a === TARGET_A) return { ok: true, message: "Conseguido: a = (25 − 10) / 7,5 = 2 m/s². La cuerda tira con T = 2,5 · (10 − 2) = 20 N: menos que el peso colgante, por eso este baja acelerando." };
  if (a === 0) return { ok: false, message: `Con ${num(m, 1)} kg colgando, su peso (${num(m * G, 1)} N) no vence los 10 N de rozamiento: el sistema no se mueve.` };
  return { ok: false, message: `Con ${num(m, 1)} kg, a = (${num(m * G, 1)} − 10) / ${num(M_TABLE + m, 1)} ${plainRelation(a)} m/s². ${a < TARGET_A ? "Hace falta más contrapeso." : "Sobra contrapeso."}` };
}

export default function L43Enlazados() {
  const [state, setState] = useNotebookState("fq1b-43", INITIAL, validate);
  const result = state.checked ? checkPulley(state.m) : null;
  const solved = result?.ok === true;
  const a = systemAcc(state.m);
  const t = tension(state.m);
  const side = 18 + state.m * 6;

  const pages: NotebookPage[] = [
    {
      title: "Tensión de una cuerda",
      beats: 3,
      tutor: {
        say: ["Una cuerda solo puede tirar. Si es ideal, la tensión es la misma en toda ella."],
        doubts: [{ id: "ideal", label: "¿Qué es una cuerda ideal?", message: "Sin masa e inextensible: transmite la fuerza sin perder nada y los dos extremos se mueven igual." }],
      },
    },
    {
      title: "Sistemas enlazados",
      beats: 3,
      tutor: {
        say: ["Para la aceleración, trata todo como un solo cuerpo: la tensión es interna y se cancela."],
        doubts: [{ id: "signo", label: "¿Y si sale una aceleración negativa?", message: "El sistema se mueve al revés de lo supuesto, o no se mueve si el rozamiento estático lo impide." }],
      },
    },
    {
      title: "Elige el contrapeso",
      done: solved,
      tutor: {
        say: ["Elige la masa que cuelga de la polea para que el bloque de la mesa acelere a 2 m/s²."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "a = (peso colgante − rozamiento) / masa total. El rozamiento vale 0,2 · 50 = 10 N." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-43" title="Tensiones y cuerpos enlazados" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · la cuerda tira">Tensión de una cuerda</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una carga colgada en reposo: la tensión iguala al peso, T = m·g.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la grúa la sube acelerando, la cuerda tira más: T = m·(g + a).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si la baja acelerando, tira menos: T = m·(g − a).</p>
                    <Note tone="blue">La tensión solo iguala al peso cuando la aceleración es nula.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Carga colgada con su tensión y su peso">
                    <line x1={60} x2={420} y1={30} y2={30} stroke={C.ink} strokeWidth={3} />
                    {[0, 1, 2].filter((k) => k <= beat).map((k) => {
                      const x = 110 + k * 130;
                      const tl = [60, 84, 36][k];
                      return (
                        <g key={k}>
                          <line x1={x} x2={x} y1={30} y2={150} stroke={C.ink} />
                          <rect x={x - 22} y={150} width={44} height={44} fill={`${C.secant}33`} stroke={C.ink} />
                          <Arrow x1={x + 30} y1={150} x2={x + 30} y2={150 - tl} color={C.tangent} label="T" width={2} />
                          <Arrow x1={x + 30} y1={194} x2={x + 30} y2={254} color={C.curve} label="P" width={2} />
                          <text x={x} y={290} textAnchor="middle" fontSize={12} fill={C.ink}>
                            {["reposo", "sube acelerando", "baja acelerando"][k]}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · un solo cuerpo">Sistemas enlazados</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un bloque sobre la mesa y otro colgando, unidos por una cuerda que pasa por una polea.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los dos se mueven con la misma aceleración. Al sumar sus ecuaciones, la tensión desaparece.</p>
                    <Formula tex="a = \dfrac{\text{fuerzas a favor} - \text{fuerzas en contra}}{m_1 + m_2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con a ya conocida, se aísla un bloque para hallar T.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bloque sobre una mesa unido a una masa colgante por una polea">
                    <rect x={40} y={150} width={290} height={10} fill={`${C.muted}55`} stroke={C.ink} />
                    <Block x={170} y={150} w={70} h={50} label="m₁" />
                    <line x1={205} x2={330} y1={128} y2={128} stroke={C.ink} />
                    <circle cx={330} cy={140} r={12} fill="#fffef7" stroke={C.ink} />
                    <line x1={342} x2={342} y1={140} y2={220} stroke={C.ink} />
                    <rect x={322} y={220} width={40} height={40} fill={`${C.secant}33`} stroke={C.ink} />
                    <text x={342} y={245} textAnchor="middle" fontSize={13} fill={C.ink}>
                      m₂
                    </text>
                    {beat >= 1 && <Arrow x1={170} y1={100} x2={240} y2={100} color={C.derivative} label="a" width={2} />}
                    {beat >= 1 && <Arrow x1={380} y1={220} x2={380} y2={280} color={C.derivative} label="a" width={2} />}
                    {beat >= 2 && <Arrow x1={208} y1={142} x2={268} y2={142} color={C.tangent} label="T" width={2} />}
                    {beat >= 2 && <Arrow x1={342} y1={218} x2={342} y2={178} color={C.tangent} label="T" width={2} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Elige el contrapeso</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un bloque de 5 kg está sobre una mesa con μ = 0,2. Una cuerda que pasa por una polea lo une a una masa colgante. Elige esa masa para que el bloque acelere a 2 m/s² (g = 10 m/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala de masa colgante. Se ven la aceleración y la tensión de la cuerda.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa colgante para que el bloque acelere a 2 metros por segundo al cuadrado">
                  <rect x={40} y={120} width={290} height={10} fill={`${C.muted}55`} stroke={C.ink} />
                  <Block x={170} y={120} w={70} h={50} label="5 kg" />
                  <line x1={205} x2={330} y1={98} y2={98} stroke={C.ink} />
                  <circle cx={330} cy={110} r={12} fill="#fffef7" stroke={C.ink} />
                  <line x1={342} x2={342} y1={110} y2={180} stroke={C.ink} />
                  {state.m > 0 && <rect x={342 - side / 2} y={180} width={side} height={side} fill={solved ? `${C.tangent}44` : `${C.secant}33`} stroke={C.ink} />}
                  <Arrow x1={134} y1={112} x2={104} y2={112} color={C.curve} label="10 N" width={2} />
                  {t > 0 && <Arrow x1={208} y1={84} x2={208 + t * 3} y2={84} color={C.tangent} label={`T ${plainRelation(t, 1)} N`} width={2} />}
                  <text x={60} y={40} fontSize={14} fill={solved ? C.tangent : C.ink}>
                    {`a ${plainRelation(a)} m/s²`}
                  </text>
                  <Scale x0={180} y={292} width={180} min={0} max={5} step={0.5} value={state.m} label="masa colgante" unit="kg" color={C.point} onChange={(v) => setState((s) => { const m = Math.round(v * 2) / 2; return s.m === m ? s : { m, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
