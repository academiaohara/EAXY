"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Car, Scale } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { hsub } from "../svg-sub";
import { CocheEnergiaSketch } from "./tema11-sketches";

/** Física y Química 1.º Bachillerato · 11 Trabajo, energía y potencia · 2. Energía cinética y teorema trabajo-energía. */

/** Reto: coche de 1000 kg a 20 m/s (Ec = 200 kJ). Fuerza de frenado constante para pararse en 40 m: F = Ec/d = 5000 N. */
export const MASS = 1000;
export const V0 = 20;
export const OBSTACLE = 40;
export const F_MIN = 1000;
export const F_MAX = 10000;

type State = { f: number; checked: boolean };
const INITIAL: State = { f: F_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.f === "number" && Number.isInteger(s.f) && s.f % 500 === 0 && s.f >= F_MIN && s.f <= F_MAX;
  return { f: ok ? (s.f as number) : F_MIN, checked: s.checked === true };
};

export const kinetic = 0.5 * MASS * V0 * V0;
export const brakingDistance = (f: number) => kinetic / f;

export function checkBrake(f: number) {
  const d = brakingDistance(f);
  if (d === OBSTACLE) return { ok: true, message: "Conseguido: el rozamiento hace W = −F·d = −5000 · 40 = −200 000 J, justo la energía cinética del coche. Se para al llegar al obstáculo." };
  if (d > OBSTACLE) return { ok: false, message: `Con ${f} N, d = 200 000 / ${f} ${plainRelation(d, 1)} m: choca. Hace falta más fuerza.` };
  return { ok: false, message: `Con ${f} N se para a ${plainRelation(d, 1).replace("= ", "")} m, antes del obstáculo. Basta con menos fuerza: busca la que lo deja justo delante.` };
}

/** Carretera: 6,8 px por metro desde x = 68. */
const RX = (m: number) => 68 + m * 6.8;

export default function L47Cinetica() {
  const [state, setState] = useNotebookState("fq1b-47", INITIAL, validate);
  const result = state.checked ? checkBrake(state.f) : null;
  const solved = result?.ok === true;
  const d = brakingDistance(state.f);
  const crash = d > OBSTACLE;

  const pages: NotebookPage[] = [
    {
      title: "Energía cinética",
      beats: 2,
      tutor: {
        say: ["La energía cinética es la que tiene un cuerpo por moverse. Crece con el cuadrado de la velocidad."],
        doubts: [{ id: "cuadrado", label: "¿Por qué v² y no v?", message: "Porque para acelerar desde el reposo hay que empujar a lo largo de un camino que también crece con v: el trabajo sale ½·m·v²." }],
      },
    },
    {
      title: "Teorema de las fuerzas vivas",
      beats: 3,
      tutor: {
        say: ["El trabajo de todas las fuerzas sobre un cuerpo es igual a lo que cambia su energía cinética."],
        doubts: [{ id: "signo", label: "¿Puede ser negativo el trabajo total?", message: "Sí: entonces la energía cinética baja. Es lo que hace el rozamiento al frenar." }],
      },
    },
    {
      title: "Frena antes del obstáculo",
      done: solved,
      tutor: {
        say: ["Elige la fuerza de frenado constante que para el coche justo delante del obstáculo, a 40 m."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El trabajo de la fuerza de frenado tiene que quitar toda la energía cinética: F·d = ½·m·v²." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-47" title="Energía cinética y teorema trabajo-energía" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; Ec = ½·m·v²">Energía cinética</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un coche de 1000 kg a 10 m/s lleva 50 kJ de energía cinética.</p>
                    <Formula tex="E_c = \tfrac12 m v^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al doble de velocidad, 20 m/s, lleva el cuádruple: 200 kJ.</p>
                    <Note tone="blue">Por eso la distancia de frenado se cuadruplica al doblar la velocidad.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía cinética a 10 y a 20 metros por segundo">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      {hsub("Doble v → cuádruple Ec")}
                    </text>
                    <CocheEnergiaSketch x={428} y={42} w={48} />
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    {[50, 100, 150, 200].map((kj) => {
                      const yy = 248 - kj * 0.78;
                      return (
                        <g key={kj}>
                          <line x1={74} x2={416} y1={yy} y2={yy} stroke="#efe8d8" />
                          <text x={68} y={yy + 3.5} textAnchor="end" fontSize={10.5} fill={C.muted}>
                            {kj}
                          </text>
                        </g>
                      );
                    })}
                    <line x1={74} x2={416} y1={248} y2={248} stroke={C.ink} strokeWidth={1.6} />
                    <rect x={130} y={248 - 39} width={76} height={39} rx={6} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2} />
                    <text x={168} y={200} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                      50 kJ
                    </text>
                    <text x={168} y={270} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      10 m/s
                    </text>
                    {beat >= 1 && (
                      <g>
                        <rect x={274} y={248 - 156} width={76} height={156} rx={6} fill={`${C.derivative}44`} stroke={C.derivative} strokeWidth={2} />
                        <text x={312} y={84} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                          200 kJ
                        </text>
                        <text x={312} y={270} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                          20 m/s
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; W = ΔEc">Teorema de las fuerzas vivas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El trabajo total de las fuerzas que actúan sobre un cuerpo cambia su energía cinética.</p>
                    <Formula tex="W_{\text{total}} = \Delta E_c" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al frenar, el rozamiento trabaja en contra: W = −F·d.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El coche se para cuando ese trabajo ha quitado toda su Ec: d = Ec / F.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía cinética que se gasta a lo largo de la frenada">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      {hsub("Frenado: −F·d = ΔEc")}
                    </text>
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <line x1={48} x2={432} y1={246} y2={246} stroke={C.ink} strokeWidth={1.8} />
                    <Car x={96} y={246} />
                    {[0, 1, 2, 3, 4].map((k) => {
                      const h = (4 - k) * 28 + 6;
                      return (
                        <rect
                          key={k}
                          x={116 + k * 62}
                          y={216 - h}
                          width={30}
                          height={h}
                          rx={5}
                          fill={`${C.curve}44`}
                          stroke={C.curve}
                          strokeWidth={1.6}
                          opacity={beat >= 1 || k === 0 ? 1 : 0}
                        />
                      );
                    })}
                    {beat >= 1 && (
                      <g>
                        <rect x={140} y={68} width={274} height={24} rx={7} fill={`${C.derivative}18`} stroke={`${C.derivative}66`} />
                        <text x={277} y={84} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.derivative}>
                          el rozamiento quita F·Δx en cada tramo
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <circle cx={380} cy={216} r={5} fill={C.tangent} />
                        <text x={380} y={236} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
                          {hsub("Ec = 0")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Frena antes del obstáculo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un coche de 1000 kg va a 20 m/s y ve un obstáculo a 40 m. Elige la fuerza de frenado constante que lo para justo delante.</p>
                <p className="nb-caption">Arrastra el punto de la escala de fuerza. La marca muestra dónde se detiene el coche.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: fuerza de frenado para pararse a 40 metros">
                  <rect x={14} y={6} width={452} height={252} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={13} width={236} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={142} y={28} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    {hsub("Ec = ½ · 1000 · 20² = 200 000 J")}
                  </text>
                  <rect x={270} y={13} width={186} height={22} rx={8} fill={crash ? `${C.curve}22` : solved ? `${C.tangent}22` : "#fffef7"} stroke={crash ? C.curve : solved ? C.tangent : "#d8ccb4"} />
                  <text x={363} y={28} textAnchor="middle" fontSize={11} fontWeight={700} fill={crash ? C.curve : solved ? C.tangent : C.ink}>
                    {crash ? "¡CHOCA con el obstáculo!" : solved ? "Parada justa a 40 m" : "Se para antes"}
                  </text>

                  <rect x={24} y={44} width={432} height={204} rx={11} fill="#fffef7" stroke="#ddd0b8" />
                  <rect x={36} y={168} width={408} height={14} rx={4} fill="#efe6d2" />
                  <line x1={36} x2={444} y1={168} y2={168} stroke={C.ink} strokeWidth={2} />
                  {[0, 20, 40, 50].map((m) => (
                    <g key={m}>
                      <line x1={RX(m)} x2={RX(m)} y1={168} y2={176} stroke={C.muted} />
                      <text x={RX(m)} y={190} textAnchor="middle" fontSize={10} fill={C.muted}>
                        {`${m} m`}
                      </text>
                    </g>
                  ))}
                  <Car x={RX(0)} y={168} color={solved ? C.tangent : C.curve} />
                  <rect x={RX(OBSTACLE)} y={122} width={14} height={46} rx={3} fill="#d8cdb6" stroke={C.ink} strokeWidth={1.5} />
                  <text x={RX(OBSTACLE) + 7} y={114} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.ink}>
                    40 m
                  </text>
                  <line x1={RX(0)} x2={Math.min(RX(d), 442)} y1={206} y2={206} stroke={crash ? C.curve : solved ? C.tangent : C.derivative} strokeWidth={3.2} strokeLinecap="round" />
                  {!crash && <line x1={RX(d)} x2={RX(d)} y1={198} y2={214} stroke={solved ? C.tangent : C.derivative} strokeWidth={3} />}
                  {crash && (
                    <g transform={`translate(${RX(OBSTACLE)}, 144)`}>
                      <line x1={-6} y1={-6} x2={6} y2={6} stroke={C.curve} strokeWidth={2.5} />
                      <line x1={-6} y1={6} x2={6} y2={-6} stroke={C.curve} strokeWidth={2.5} />
                    </g>
                  )}
                  <text x={240} y={232} textAnchor="middle" fontSize={13} fontWeight={700} fill={crash ? C.curve : solved ? C.tangent : C.ink}>
                    {`frenada: d ${plainRelation(d, 1)} m`}
                  </text>
                  <Scale x0={150} y={290} width={216} min={F_MIN} max={F_MAX} step={500} value={state.f} label="fuerza de frenado" unit="N" color={C.point} onChange={(v) => setState((s) => (s.f === v ? s : { f: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
