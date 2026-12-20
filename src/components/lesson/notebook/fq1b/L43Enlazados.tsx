"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow, Block } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { hsub } from "../svg-sub";
import { PesaDinamicaSketch } from "./tema10-sketches";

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
  const side = 24 + state.m * 5;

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
    <Notebook lessonId="fq1b-43" title="Tensiones y cuerpos enlazados" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la cuerda tira">Tensión de una cuerda</PageHeading>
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
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      La tensión cambia si acelera
                    </text>
                    <PesaDinamicaSketch x={432} y={42} w={40} />
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <line x1={62} x2={418} y1={72} y2={72} stroke={C.ink} strokeWidth={3.5} strokeLinecap="round" />
                    {[0, 1, 2].filter((k) => k <= beat).map((k) => {
                      const x = 112 + k * 124;
                      const tl = [48, 68, 28][k];
                      const sub = ["T = m·g", "T = m·(g + a)", "T = m·(g − a)"][k];
                      return (
                        <g key={k}>
                          <line x1={x} x2={x} y1={72} y2={156} stroke={C.ink} strokeWidth={1.8} />
                          <rect x={x - 20} y={156} width={40} height={38} rx={4} fill={`${C.secant}33`} stroke={C.ink} strokeWidth={1.6} />
                          <text x={x} y={179} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                            m
                          </text>
                          <Arrow x1={x + 28} y1={156} x2={x + 28} y2={156 - tl} color={C.tangent} label="T" width={2.2} />
                          <Arrow x1={x + 28} y1={194} x2={x + 28} y2={242} color={C.curve} label="P" width={2.2} />
                          <text x={x} y={266} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.ink}>
                            {["reposo", "sube acelerando", "baja acelerando"][k]}
                          </text>
                          <text x={x} y={282} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                            {sub}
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
              <PageHeading eyebrow="Explicar; un solo cuerpo">Sistemas enlazados</PageHeading>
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
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Polea y masas enlazadas
                    </text>
                    <rect x={28} y={56} width={424} height={204} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <rect x={54} y={148} width={262} height={12} rx={3} fill="#efe6d2" stroke={C.ink} strokeWidth={1.5} />
                    <rect x={286} y={160} width={16} height={92} fill="#efe6d2" stroke={C.ink} strokeWidth={1.2} />
                    <Block x={172} y={148} w={70} h={48} label="m₁" />
                    <line x1={207} x2={326} y1={126} y2={126} stroke={C.ink} strokeWidth={1.8} />
                    <circle cx={326} cy={138} r={13} fill="#fffef7" stroke={C.ink} strokeWidth={1.8} />
                    <circle cx={326} cy={138} r={3} fill={C.ink} />
                    <line x1={339} x2={339} y1={138} y2={206} stroke={C.ink} strokeWidth={1.8} />
                    <rect x={319} y={206} width={40} height={38} rx={4} fill={`${C.secant}33`} stroke={C.ink} strokeWidth={1.6} />
                    <text x={339} y={230} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                      {hsub("m₂")}
                    </text>
                    {beat >= 1 && <Arrow x1={172} y1={90} x2={242} y2={90} color={C.derivative} label="a" width={2.2} />}
                    {beat >= 1 && <Arrow x1={374} y1={194} x2={374} y2={246} color={C.derivative} label="a" width={2.2} />}
                    {beat >= 2 && <Arrow x1={210} y1={140} x2={272} y2={140} color={C.tangent} label="T" width={2.2} />}
                    {beat >= 2 && <Arrow x1={339} y1={204} x2={339} y2={166} color={C.tangent} label="T" width={2.2} />}
                    <rect x={28} y={266} width={424} height={30} rx={8} fill="#fffef7" stroke="#ddd0b8" />
                    <text x={240} y={285} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      {hsub("Misma a para m₁ y m₂ · T es interna en el sistema completo")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Elige el contrapeso</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un bloque de 5 kg está sobre una mesa con μ = 0,2. Una cuerda que pasa por una polea lo une a una masa colgante. Elige esa masa para que el bloque acelere a 2 m/s² (g = 10 m/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala de masa colgante. Se ven la aceleración y la tensión de la cuerda.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa colgante para que el bloque acelere a 2 metros por segundo al cuadrado">
                  <rect x={14} y={8} width={452} height={250} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={14} width={154} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={101} y={29} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    Objetivo: a = 2 m/s²
                  </text>
                  <rect x={188} y={14} width={210} height={22} rx={8} fill={solved ? `${C.tangent}22` : "#fffef7"} stroke={solved ? C.tangent : "#d8ccb4"} />
                  <text x={293} y={29} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {hsub(`a ${plainRelation(a)} m/s² · T ${plainRelation(t, 1)} N`)}
                  </text>
                  <PesaDinamicaSketch x={432} y={32} w={40} />
                  <rect x={24} y={44} width={432} height={206} rx={11} fill="#fffef7" stroke="#ddd0b8" />
                  <rect x={44} y={132} width={274} height={12} rx={3} fill="#efe6d2" stroke={C.ink} strokeWidth={1.5} />
                  <rect x={290} y={144} width={14} height={96} fill="#efe6d2" stroke={C.ink} strokeWidth={1.2} />
                  <Block x={170} y={132} w={74} h={48} label="5 kg" />
                  <line x1={207} x2={328} y1={110} y2={110} stroke={C.ink} strokeWidth={1.8} />
                  <circle cx={328} cy={122} r={13} fill="#fffef7" stroke={C.ink} strokeWidth={1.8} />
                  <circle cx={328} cy={122} r={3} fill={C.ink} />
                  <line x1={341} x2={341} y1={122} y2={182} stroke={C.ink} strokeWidth={1.8} />
                  {state.m > 0 && (
                    <g>
                      <rect x={341 - side / 2} y={182} width={side} height={side} rx={4} fill={solved ? `${C.tangent}44` : `${C.secant}33`} stroke={C.ink} strokeWidth={1.6} />
                      <text x={341} y={182 + side / 2 + 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.ink}>
                        {`${num(state.m, 1)} kg`}
                      </text>
                    </g>
                  )}
                  <Arrow x1={132} y1={122} x2={98} y2={122} color={C.curve} label="Fr 10 N" width={2.2} />
                  {t > 0 && <Arrow x1={210} y1={94} x2={210 + t * 2.6} y2={94} color={C.tangent} label={`T ${plainRelation(t, 1)} N`} width={2.2} />}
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
