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
import { CajaTrabajoSketch, MuelleComprimidoSketch } from "./tema11-sketches";

/** Física y Química 1.º Bachillerato · 11 Trabajo, energía y potencia · 1. Trabajo de una fuerza. */

/** Reto: comprimir un muelle de k = 400 N/m haciendo 8 J de trabajo. W = ½·k·x² → x = 0,2 m. */
export const K = 400;
export const TARGET_W = 8;
export const X_MAX = 0.3;
export const X_STEP = 0.02;

type State = { x: number; checked: boolean };
const INITIAL: State = { x: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.x === "number" && s.x >= 0 && s.x <= X_MAX && Math.abs(s.x / X_STEP - Math.round(s.x / X_STEP)) < 1e-9;
  return { x: ok ? (s.x as number) : 0, checked: s.checked === true };
};

export const springWork = (x: number) => Math.round(0.5 * K * x * x * 1e9) / 1e9;

export function checkSpring(x: number) {
  const w = springWork(x);
  if (w === TARGET_W) return { ok: true, message: "Conseguido: el área del triángulo es ½ · 0,2 m · 80 N = 8 J. La fuerza crece con x, por eso el trabajo no es F · x sino la mitad." };
  return { ok: false, message: `Comprimido ${num(x)} m, el área bajo F–x vale W ${plainRelation(w)} J. ${w < TARGET_W ? "Comprime más." : "Te has pasado."}` };
}

/** Ejes F–x del reto: x de 0 a 0,3 m, F de 0 a 120 N. */
const XP = (x: number) => 76 + x * 900;
const FP = (f: number) => 234 - f * 1.35;

export default function L46Trabajo() {
  const [state, setState] = useNotebookState("fq1b-46", INITIAL, validate);
  const result = state.checked ? checkSpring(state.x) : null;
  const solved = result?.ok === true;
  const f = K * state.x;
  const compLen = Math.max(22, 66 - state.x * 130);
  const coilPts = Array.from({ length: 8 }, (_, i) => `${364 + ((i + 1) * compLen) / 9},${i % 2 === 0 ? 156 : 176}`).join(" ");

  const pages: NotebookPage[] = [
    {
      title: "Qué es el trabajo",
      beats: 3,
      tutor: {
        say: ["Una fuerza trabaja cuando el cuerpo se desplaza y la fuerza tiene componente en esa dirección."],
        doubts: [{ id: "cansado", label: "Si sostengo una maleta quieto, ¿no hago trabajo?", message: "Sobre la maleta, no: no se desplaza. Tus músculos sí gastan energía, pero se convierte en calor, no en trabajo sobre la maleta." }],
      },
    },
    {
      title: "Fuerzas variables",
      beats: 3,
      tutor: {
        say: ["Si la fuerza cambia por el camino, el trabajo es el área bajo la gráfica F–x."],
        doubts: [{ id: "integral", label: "¿Y si la gráfica es una curva?", message: "Se suma el área de muchos rectángulos estrechos: es la integral W = ∫ F dx." }],
      },
    },
    {
      title: "Comprime el muelle",
      done: solved,
      tutor: {
        say: ["Comprime un muelle de 400 N/m hasta que el trabajo hecho sea 8 J."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El trabajo es el área del triángulo bajo F = k·x: ½·k·x²." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-46" title="Trabajo de una fuerza" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; W = F·d·cos α">Qué es el trabajo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se arrastra un baúl con una cuerda inclinada. Solo la componente de la fuerza a lo largo del suelo lo desplaza.</p>
                    <Formula tex="W = F\,d\cos\alpha" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si α &lt; 90°, la fuerza ayuda: W &gt; 0. El rozamiento, a 180°, hace trabajo negativo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Peso y normal son perpendiculares al suelo: no trabajan en un desplazamiento horizontal.</p>
                    <Note tone="blue">1 J = 1 N · 1 m.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Baúl arrastrado con una fuerza inclinada">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Trabajo según la dirección de F
                    </text>
                    <CajaTrabajoSketch x={428} y={42} w={42} />
                    <rect x={28} y={56} width={424} height={204} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <line x1={48} x2={432} y1={206} y2={206} stroke={C.ink} strokeWidth={1.8} />
                    {Array.from({ length: 13 }, (_, i) => (
                      <line key={i} x1={56 + i * 30} x2={46 + i * 30} y1={206} y2={214} stroke={C.muted} />
                    ))}
                    <Block x={198} y={206} w={86} h={54} label="baúl" />
                    <Arrow x1={241} y1={178} x2={299} y2={78} color={C.curve} label="F" />
                    <line x1={241} x2={346} y1={178} y2={178} stroke={C.muted} strokeDasharray="4 4" />
                    <path d="M266,178 A25,25 0 0 0 253,156" fill="none" stroke={C.muted} strokeWidth={1.6} />
                    <text x={274} y={168} fontSize={12} fontWeight={600} fill={C.muted}>
                      α
                    </text>
                    <Arrow x1={241} y1={192} x2={304} y2={192} color={C.tangent} label="F·cos α" width={2.2} />
                    <Arrow x1={198} y1={236} x2={352} y2={236} color={C.ink} label="d" width={2.2} />
                    {beat >= 1 && <Arrow x1={154} y1={196} x2={96} y2={196} color={C.derivative} label="Fr" width={2.2} />}
                    {beat >= 2 && <Arrow x1={176} y1={150} x2={176} y2={102} color={C.point} label="N" width={2} />}
                    {beat >= 2 && <Arrow x1={176} y1={208} x2={176} y2={252} color={C.point} label="P" width={2} />}
                    <rect x={28} y={266} width={424} height={30} rx={8} fill="#fffef7" stroke="#ddd0b8" />
                    <text x={240} y={285} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      W(F·cos α) &gt; 0 · W(Fr) &lt; 0 · W(N) = W(P) = 0
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; área bajo F–x">Fuerzas variables</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con una fuerza constante, el trabajo es el rectángulo F·d de la gráfica F–x.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un muelle empuja más cuanto más se comprime: F = k·x es una recta que sale del origen.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El trabajo para comprimirlo es el área del triángulo.</p>
                    <Formula tex="W = \tfrac12 k x^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Área bajo la gráfica fuerza-desplazamiento">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Trabajo = área bajo F–x
                    </text>
                    <MuelleComprimidoSketch x={432} y={42} w={40} />
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    {[150, 240, 330].map((gx) => (
                      <line key={gx} x1={gx} x2={gx} y1={76} y2={252} stroke="#efe8d8" />
                    ))}
                    {[120, 186].map((gy) => (
                      <line key={gy} x1={74} x2={418} y1={gy} y2={gy} stroke="#efe8d8" />
                    ))}
                    <line x1={74} x2={418} y1={252} y2={252} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={74} x2={74} y1={252} y2={74} stroke={C.ink} strokeWidth={1.6} />
                    <text x={418} y={272} textAnchor="end" fontSize={12} fill={C.muted}>
                      x
                    </text>
                    <text x={58} y={82} fontSize={12} fill={C.muted}>
                      F
                    </text>
                    {beat === 0 && (
                      <g>
                        <rect x={74} y={152} width={276} height={100} rx={4} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2.2} />
                        <text x={212} y={208} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                          W = F · d
                        </text>
                      </g>
                    )}
                    {beat >= 1 && <line x1={74} y1={252} x2={394} y2={84} stroke={C.derivative} strokeWidth={3} strokeLinecap="round" />}
                    {beat >= 1 && (
                      <text x={346} y={102} fontSize={12} fontWeight={700} fill={C.derivative}>
                        F = k·x
                      </text>
                    )}
                    {beat >= 2 && (
                      <g>
                        <polygon points="74,252 330,252 330,118" fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={2} />
                        <rect x={164} y={214} width={154} height={26} rx={7} fill="#fffef7" stroke={`${C.tangent}66`} />
                        <text x={241} y={232} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.tangent}>
                          {hsub("W = ½ · k · x²")}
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Comprime el muelle</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un muelle tiene k = 400 N/m. Comprímelo hasta que el trabajo que haces sobre él sea 8 J.</p>
                <p className="nb-caption">Arrastra el punto de la escala de compresión. El área sombreada bajo F–x es el trabajo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: compresión del muelle para hacer 8 julios de trabajo">
                  <rect x={14} y={6} width={452} height={258} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={13} width={200} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={124} y={28} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    k = 400 N/m · Objetivo: W = 8 J
                  </text>
                  <rect x={234} y={13} width={222} height={22} rx={8} fill={solved ? `${C.tangent}22` : "#fffef7"} stroke={solved ? C.tangent : "#d8ccb4"} />
                  <text x={345} y={28} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`W ${plainRelation(springWork(state.x))} J · F = ${Math.round(f)} N`}
                  </text>

                  <rect x={24} y={42} width={334} height={214} rx={11} fill="#fffef7" stroke="#ddd0b8" />
                  {[0.1, 0.2, 0.3].map((v) => (
                    <g key={v}>
                      <line x1={XP(v)} x2={XP(v)} y1={62} y2={234} stroke="#efe8d8" />
                      <text x={XP(v)} y={248} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                        {num(v, 1)}
                      </text>
                    </g>
                  ))}
                  {[40, 80, 120].map((v) => (
                    <g key={v}>
                      <line x1={76} x2={346} y1={FP(v)} y2={FP(v)} stroke="#efe8d8" />
                      <text x={68} y={FP(v) + 3.5} textAnchor="end" fontSize={10.5} fill={C.muted}>
                        {v}
                      </text>
                    </g>
                  ))}
                  <line x1={76} x2={346} y1={234} y2={234} stroke={C.ink} strokeWidth={1.5} />
                  <line x1={76} x2={76} y1={234} y2={58} stroke={C.ink} strokeWidth={1.5} />
                  <text x={352} y={248} textAnchor="end" fontSize={10.5} fill={C.muted}>
                    x (m)
                  </text>
                  <text x={68} y={56} textAnchor="end" fontSize={10.5} fill={C.muted}>
                    F (N)
                  </text>
                  <line x1={XP(0)} y1={FP(0)} x2={XP(X_MAX)} y2={FP(K * X_MAX)} stroke={C.muted} strokeDasharray="5 5" />
                  {state.x > 0 && (
                    <polygon
                      points={`${XP(0)},${FP(0)} ${XP(state.x)},${FP(0)} ${XP(state.x)},${FP(f)}`}
                      fill={`${solved ? C.tangent : C.derivative}33`}
                      stroke={solved ? C.tangent : C.derivative}
                      strokeWidth={2.2}
                    />
                  )}

                  <rect x={364} y={42} width={92} height={214} rx={11} fill="#fffef7" stroke="#ddd0b8" />
                  <text x={410} y={62} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.ink}>
                    Muelle
                  </text>
                  <line x1={364} x2={364} y1={144} y2={188} stroke={C.ink} strokeWidth={3} />
                  <polyline points={`364,166 ${coilPts} ${364 + compLen},166`} fill="none" stroke={solved ? C.tangent : C.derivative} strokeWidth={2.4} strokeLinejoin="round" />
                  <rect x={364 + compLen} y={148} width={12} height={36} rx={3} fill={solved ? `${C.tangent}55` : `${C.point}44`} stroke={C.ink} />
                  <text x={410} y={214} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                    {`x = ${num(state.x)} m`}
                  </text>

                  <Scale x0={180} y={296} width={180} min={0} max={X_MAX} step={X_STEP} value={state.x} label="compresión" unit="m" color={C.point} onChange={(v) => setState((s) => { const x = Math.round(v / X_STEP) * X_STEP; const r = Math.round(x * 100) / 100; return s.x === r ? s : { x: r, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
