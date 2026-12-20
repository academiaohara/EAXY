"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Control } from "./laboratorio";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Arrow, Block } from "../fq2/fuerzas";
import { CajaTallerSketch, PesaSketch } from "./tema8-sketches";

/** Física y Química 4.º ESO · 08 Dinámica · 2. Peso, normal y rozamiento. */

/** Reto (g = 10 m/s²): una caja de 10 kg ya se desliza con μ = 0,3. ¿Qué fuerza la mantiene a velocidad constante? → 30 N. */
export const MASS = 10;
export const MU = 0.3;
export const G = 10;

const pistons = [5, 10, 20, 25];
const push = (mask: number) => pistons.reduce((sum, n, i) => sum + (mask & (1 << i) ? n : 0), 0);
type State = { mask: number; checked: boolean };
const INITIAL: State = { mask: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State> & { f?: number };
  const ok = typeof s.f === "number" && Number.isInteger(s.f / 5) && s.f >= 0 && s.f <= 60;
  const mask =
    typeof s.mask === "number" && Number.isInteger(s.mask) && s.mask >= 0 && s.mask < 16
      ? s.mask
      : (Array.from({ length: 16 }, (_, i) => i).find((i) => push(i) === (ok ? s.f : 10)) ?? INITIAL.mask);
  return { mask, checked: s.checked === true };
};

/** Normal, rozamiento dinámico y aceleración con la fuerza f (la caja ya se mueve). */
export const normal = () => MASS * G;
export const friction = () => Math.round(MU * normal() * 1000) / 1000;
export const accelWith = (f: number) => (f - friction()) / MASS;

export function checkPush(f: number) {
  const a = accelWith(f);
  if (a === 0)
    return {
      ok: true,
      message: "Conseguido: N = 10 · 10 = 100 N y Fr = 0,3 · 100 = 30 N. Con F = 30 N la fuerza neta es 0 y la velocidad no cambia.",
    };
  if (a > 0) return { ok: false, message: `Con ${f} N gana a la fricción: la caja acelera a ${num(a)} m/s².` };
  return { ok: false, message: `Con ${f} N el rozamiento gana: la caja va frenando a ${num(-a)} m/s².` };
}

export default function L34Rozamiento() {
  const [state, setState] = useNotebookState("fq4-34", INITIAL, validate);
  const f = push(state.mask);
  const result = state.checked ? checkPush(f) : null;
  const solved = result?.ok === true;
  const k = 2.5;

  const pages: NotebookPage[] = [
    {
      title: "Peso y normal",
      beats: 2,
      tutor: {
        say: ["El peso es la atracción de la Tierra; la normal, el empuje de la superficie, siempre perpendicular a ella."],
        doubts: [
          {
            id: "igual",
            label: "¿La normal siempre vale lo mismo que el peso?",
            message: "Solo en una superficie horizontal sin otras fuerzas verticales. En un plano inclinado es menor.",
          },
        ],
      },
    },
    {
      title: "Rozamiento",
      beats: 2,
      tutor: {
        say: ["El rozamiento se opone al deslizamiento y es proporcional a la normal."],
        doubts: [
          {
            id: "estatico",
            label: "¿Por qué cuesta más arrancar?",
            message:
              "El coeficiente estático es mayor que el dinámico: hace falta más fuerza para empezar a mover algo que para mantenerlo en movimiento.",
          },
        ],
      },
    },
    {
      title: "Empuja a velocidad constante",
      done: solved,
      tutor: {
        say: ["Una caja de 10 kg ya se desliza por el suelo con μ = 0,3. Ajusta tu empuje para que siga a velocidad constante."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Velocidad constante significa ΣF = 0: tu fuerza tiene que igualar al rozamiento, μ · N.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-34" title="Peso, normal y rozamiento" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; P = m g">Peso y normal</PageHeading>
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
                    <g pointerEvents="none">
                      <rect x={24} y={22} width={432} height={274} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <PesaSketch x={78} y={84} w={52} opacity={0.85} />
                      <rect x={54} y={200} width={372} height={14} rx={4} fill="#e8dfd0" stroke="#d9d0be" strokeWidth={1} />
                      <line x1={54} x2={426} y1={200} y2={200} stroke={C.ink} strokeWidth={2} />
                      <Block x={240} y={200} label="10 kg" />
                      <Arrow x1={226} y1={172} x2={226} y2={264} color={C.derivative} label="P" />
                      {beat >= 1 && (
                        <>
                          <path d="M294,200 v-12 h12" fill="none" stroke={C.muted} strokeWidth={1.3} />
                          <Arrow x1={258} y1={172} x2={258} y2={82} color={C.curve} label="N" />
                          <rect
                            x={142}
                            y={38}
                            width={196}
                            height={24}
                            rx={12}
                            fill="#fffef7"
                            stroke={C.curve}
                            strokeOpacity={0.45}
                            strokeWidth={1.2}
                          />
                          <text x={240} y={54} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                            N = P = 100 N (en equilibrio)
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; Fr = μ N">Rozamiento</PageHeading>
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
                    <g pointerEvents="none">
                      <rect x={24} y={20} width={432} height={278} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <rect x={44} y={38} width={396} height={242} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                      <line x1={240} y1={52} x2={240} y2={250} stroke="#d9d0be" strokeDasharray="4 4" strokeWidth={1.4} />
                      <text x={160} y={64} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.curve}>
                        estático (no desliza)
                      </text>
                      {beat >= 1 && (
                        <>
                          <rect x={248} y={140} width={162} height={110} fill={`${C.derivative}14`} />
                          <text x={330} y={64} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.derivative}>
                            dinámico (desliza)
                          </text>
                        </>
                      )}
                      <line x1={80} x2={420} y1={250} y2={250} stroke={C.ink} strokeWidth={1.6} />
                      <line x1={80} x2={80} y1={250} y2={58} stroke={C.ink} strokeWidth={1.6} />
                      <text x={420} y={270} textAnchor="end" fontSize={12} fontWeight={600} fill={C.muted}>
                        F aplicada
                      </text>
                      <text x={88} y={70} fontSize={12} fontWeight={600} fill={C.muted}>
                        Fr
                      </text>
                      <path d="M80,250 L240,110" stroke={C.curve} strokeWidth={2.6} strokeLinecap="round" fill="none" />
                      <circle cx={240} cy={110} r={4} fill={C.curve} />
                      {beat >= 1 && (
                        <path
                          d="M240,110 L250,140 H410"
                          stroke={C.derivative}
                          strokeWidth={2.6}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                      )}
                      {beat >= 1 && (
                        <>
                          <rect
                            x={274}
                            y={114}
                            width={114}
                            height={22}
                            rx={11}
                            fill="#fffef7"
                            stroke={C.derivative}
                            strokeOpacity={0.5}
                            strokeWidth={1.1}
                          />
                          <text x={331} y={129} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                            dinámico: μ N
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Empuja a velocidad constante</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Una caja de 10 kg ya se desliza por el suelo. El coeficiente de rozamiento dinámico es 0,3. ¿Con qué fuerza hay que empujarla para
                  que siga a velocidad constante? (g = 10 m/s²)
                </p>
                <p className="nb-caption">
                  Conecta o desconecta los cuatro pistones. Sus empujes se suman. Comprueba qué combinación mantiene la velocidad de la caja.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: empuje para mantener la velocidad constante">
                  <g pointerEvents="none">
                    <rect x={22} y={14} width={436} height={218} rx={15} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                    <rect x={110} y={24} width={260} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                    <text x={240} y={40} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      m = 10 kg · μ = 0,3 · g = 10 m/s²
                    </text>
                    <CajaTallerSketch x={412} y={78} w={50} opacity={0.85} />
                    <rect x={40} y={190} width={400} height={14} rx={4} fill="#e8dfd0" />
                    <line x1={40} x2={440} y1={190} y2={190} stroke={C.ink} strokeWidth={2} />
                    <path
                      d="M40,190 l10,10 M70,190 l10,10 M100,190 l10,10 M130,190 l10,10 M160,190 l10,10 M190,190 l10,10 M220,190 l10,10 M250,190 l10,10 M280,190 l10,10 M310,190 l10,10 M340,190 l10,10 M370,190 l10,10 M400,190 l10,10"
                      stroke={C.muted}
                    />
                    <Block x={240} y={190} label="10 kg" />
                    {f > 0 && <Arrow x1={200 - f * k} y1={162} x2={200} y2={162} color={C.curve} />}
                    {state.checked && <Arrow x1={200} y1={184} x2={200 - friction() * k} y2={184} color={solved ? C.tangent : C.derivative} />}
                  </g>
                  <text x="144" y="130" textAnchor="middle" fill={C.curve} fontSize="16">
                    Empuje · {f} N
                  </text>
                  {state.checked && (
                    <text x="135" y="221" textAnchor="middle" fill={C.derivative} fontSize="14">
                      Rozamiento · {friction()} N
                    </text>
                  )}
                  <text x="361" y="166" textAnchor="middle" fill={solved ? C.tangent : C.ink} fontSize="15">
                    {f === friction() ? "v constante" : f > friction() ? "Acelera" : "Se frena"}
                  </text>
                  {pistons.map((n, i) => {
                    const on = Boolean(state.mask & (1 << i));
                    return (
                      <Control
                        key={n}
                        label={`${on ? "Desconectar" : "Conectar"} pistón de ${n} N`}
                        act={() => setState({ mask: state.mask ^ (1 << i), checked: false })}
                      >
                        <g transform={`translate(${29 + i * 108} 246)`}>
                          <rect width="99" height="62" rx="11" fill={on ? "#d7f0e9" : "#f2f5f8"} stroke={on ? C.tangent : "#b2c4cd"} />
                          <g stroke={C.ink} strokeWidth="1.5">
                            <rect x="14" y="12" width="36" height="16" rx="4" fill={on ? "#59c0ad" : "#9eb4c2"} />
                            <path d="M22 13V27M43 13V27" />
                            <rect x="50" y="17" width={on ? 29 : 9} height="6" fill="white" />
                            <rect x={on ? 79 : 59} y="10" width="5" height="20" rx="2" fill={C.ink} />
                          </g>
                          <text x="49" y="51" textAnchor="middle" fill={on ? C.tangent : C.ink} fontSize="15">
                            {n} N · {on ? "Sí" : "No"}
                          </text>
                        </g>
                      </Control>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
