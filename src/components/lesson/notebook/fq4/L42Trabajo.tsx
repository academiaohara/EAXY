"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

import { Arrow, Block } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { CronometroSketch, GruaCargaSketch } from "./tema10-sketches";

/** Física y Química 4.º ESO · 10 Trabajo, energía y potencia · 1. Trabajo y potencia. */

/** Reto: tirar de un trineo con 100 N a lo largo de 10 m. ¿Con qué ángulo el trabajo es la mitad del máximo? cos θ = 0,5 → 60°. */
export const FORCE = 100;
export const DIST = 10;

type State = { theta: number; checked: boolean };
const INITIAL: State = { theta: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.theta === "number" && Number.isInteger(s.theta / 15) && s.theta >= 0 && s.theta <= 180;
  return { theta: ok ? (s.theta as number) : 0, checked: s.checked === true };
};

/** Trabajo (J) con la fuerza a θ grados del desplazamiento; redondeado a milésimas. */
export const work = (theta: number, F = FORCE, d = DIST) => Math.round(F * d * Math.cos((theta * Math.PI) / 180) * 1000) / 1000 + 0;

export function checkAngle(theta: number) {
  const W = work(theta);
  if (W === 500)
    return {
      ok: true,
      message: "Conseguido: W = 100 · 10 · cos 60° = 1000 · 0,5 = 500 J. Solo trabaja la componente de la fuerza paralela al camino.",
    };
  return { ok: false, message: `Con ${theta}°, W = 1000 · cos ${theta}° ${plainRelation(W)} J. Tiene que salir 500 J, la mitad de 1000 J.` };
}

const r2 = (n: number) => Number(n.toFixed(2));

export default function L42Trabajo() {
  const [state, setState] = useNotebookState("fq4-42", INITIAL, validate);
  const result = state.checked ? checkAngle(state.theta) : null;
  const solved = result?.ok === true;
  const a = (state.theta * Math.PI) / 180;

  const tipX = r2(240 + 120 * Math.cos(a)),
    tipY = r2(196 - 120 * Math.sin(a));
  function adjust(degrees: number) {
    const theta = Math.max(0, Math.min(180, 15 * Math.round(degrees / 15)));
    if (theta !== state.theta) setState({ theta, checked: false });
  }
  const pages: NotebookPage[] = [
    {
      title: "Qué es el trabajo",
      beats: 3,
      tutor: {
        say: ["Una fuerza trabaja cuando desplaza su punto de aplicación. Solo cuenta la parte de la fuerza en la dirección del movimiento."],
        doubts: [
          {
            id: "maleta",
            label: "¿Llevar una maleta en horizontal es trabajo?",
            message: "Para la física, la fuerza que la sostiene es vertical y el camino horizontal: θ = 90° y W = 0.",
          },
        ],
      },
    },
    {
      title: "Potencia",
      beats: 2,
      tutor: {
        say: ["La potencia mide lo rápido que se hace un trabajo."],
        doubts: [
          { id: "kwh", label: "¿Qué es un kWh?", message: "Una unidad de energía: lo que gasta un aparato de 1 kW en una hora, 3,6 · 10⁶ J." },
        ],
      },
    },
    {
      title: "Inclina la cuerda",
      done: solved,
      tutor: {
        say: ["Tiras de un trineo con 100 N a lo largo de 10 m. Inclina la cuerda para que el trabajo sea la mitad del máximo."],
        doubts: [
          { id: "pista", label: "Dame una pista", message: "W = F · d · cos θ. El máximo es con θ = 0°. ¿Qué ángulo tiene un coseno de 0,5?" },
        ],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-42" title="Trabajo y potencia" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; W = F d cos θ">Qué es el trabajo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="W = F \cdot d \cdot \cos\theta" />
                    <p>Se mide en julios: 1 J = 1 N · 1 m.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>θ = 90°: la fuerza no trabaja (W = 0).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>θ &gt; 90°: trabajo negativo, como el del rozamiento, que frena.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fuerza con distintos ángulos respecto al desplazamiento">
                    <g pointerEvents="none">
                      <rect x={22} y={18} width={436} height={280} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <rect
                        x={112}
                        y={32}
                        width={256}
                        height={24}
                        rx={12}
                        fill="#fffef7"
                        stroke={[C.tangent, C.muted, C.derivative][beat] ?? C.tangent}
                        strokeOpacity={0.5}
                        strokeWidth={1.1}
                      />
                      <text
                        x={240}
                        y={48}
                        textAnchor="middle"
                        fontSize={12}
                        fontWeight={600}
                        fill={[C.tangent, C.muted, C.derivative][beat] ?? C.tangent}
                      >
                        {["θ = 0° → trabajo positivo máximo", "θ = 90° → fuerza perpendicular, W = 0", "θ = 180° → frena, trabajo negativo"][beat] ??
                          ""}
                      </text>
                      <rect x={54} y={200} width={372} height={14} rx={4} fill="#e8dfd0" stroke="#d9d0be" strokeWidth={1} />
                      <line x1={54} x2={426} y1={200} y2={200} stroke={C.ink} strokeWidth={2} />
                      <Block x={200} y={200} label="m" />
                      {beat === 1 && <path d="M240,160 h-12 v12" fill="none" stroke={C.muted} strokeWidth={1.3} />}
                      <Arrow
                        x1={beat === 2 ? 160 : 240}
                        y1={172}
                        x2={r2((beat === 2 ? 160 : 240) + 100 * Math.cos([0, Math.PI / 2, Math.PI][beat] ?? 0))}
                        y2={r2(172 - 100 * Math.sin([0, Math.PI / 2, Math.PI][beat] ?? 0))}
                        color={[C.tangent, C.muted, C.derivative][beat] ?? C.tangent}
                        label="F"
                      />
                      <Arrow x1={160} y1={242} x2={320} y2={242} color={C.ink} label="d" />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; P = W / t">Potencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P = \dfrac{W}{t}" />
                    <p>Se mide en vatios: 1 W = 1 J/s.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una grúa sube 200 kg a 10 m en 20 s: W = 2000 · 10 = 20 000 J y P = 20 000 / 20 = 1000 W.</p>
                    <Note tone="blue">Una grúa el doble de potente lo haría en la mitad de tiempo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Grúa subiendo una carga">
                    <g pointerEvents="none">
                      <rect x={22} y={16} width={436} height={284} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <CronometroSketch x={76} y={76} w={52} opacity={0.85} />
                      <GruaCargaSketch x={406} y={84} w={54} opacity={0.85} />
                      <rect x={118} y={268} width={244} height={10} rx={3} fill="#e8dfd0" stroke="#d9d0be" strokeWidth={1} />
                      <line x1={118} x2={362} y1={268} y2={268} stroke={C.ink} strokeWidth={2} />
                      <path d="M148,268 V56 H328" fill="none" stroke={C.ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
                      <line x1={148} y1={100} x2={192} y2={56} stroke={C.ink} strokeWidth={3} />
                      <circle cx={320} cy={56} r={9} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                      <line x1={320} x2={320} y1={65} y2={beat >= 1 ? 104 : 216} stroke={C.ink} strokeWidth={2} />
                      <rect x={296} y={beat >= 1 ? 104 : 216} width={48} height={42} rx={5} fill="#fffef7" stroke={C.ink} strokeWidth={1.8} />
                      <rect x={296} y={beat >= 1 ? 104 : 216} width={48} height={42} rx={5} fill={`${C.secant}33`} />
                      <text x={320} y={(beat >= 1 ? 104 : 216) + 25} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                        200 kg
                      </text>
                      {beat >= 1 && (
                        <>
                          <line x1={268} x2={268} y1={146} y2={258} stroke={C.muted} strokeDasharray="4 4" strokeWidth={1.5} />
                          <text x={258} y={206} textAnchor="end" fontSize={11.5} fontWeight={600} fill={C.muted}>
                            10 m
                          </text>
                        </>
                      )}
                      <rect x={106} y={22} width={268} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                      <text x={240} y={37} textAnchor="middle" fontSize={11} fontWeight={600} fill={beat >= 1 ? C.curve : C.muted}>
                        {beat >= 1 ? "W = 20 000 J en 20 s → P = 1000 W" : "Carga de 200 kg lista para elevarse"}
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Inclina la cuerda</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Tiras de un trineo con una fuerza de 100 N a lo largo de 10 m. ¿Con qué ángulo de la cuerda el trabajo es la mitad del que harías
                  tirando en horizontal?
                </p>
                <p className="nb-caption">
                  Arrastra el extremo de la cuerda o usa las flechas del teclado. Observa qué parte de la fuerza actúa en la dirección del
                  desplazamiento.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ángulo de la cuerda para la mitad del trabajo">
                  <g pointerEvents="none">
                    <rect x={22} y={10} width={436} height={298} rx={15} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                    <rect x={118} y={20} width={244} height={24} rx={12} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.2} />
                    <text x={240} y={36} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                      {`θ = ${state.theta}° · F = 100 N · d = 10 m`}
                    </text>
                    <path d="M24 211L78 155L111 184L159 134L224 210L353 151L385 175L420 144L456 188V227H24Z" fill="#dceaf2" />
                    <path d="M24 210H456V229H24Z" fill="#c6dce5" />
                    <path d="M153 209H239Q259 209 262 195M170 195V209M224 195V209" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
                    <rect x="145" y="188" width="98" height="9" rx="4" fill="#bb5e36" stroke={C.ink} />
                    <rect x="165" y="157" width="55" height="31" rx="4" fill="#eebb6f" stroke={C.ink} strokeWidth="1.5" />
                    <path d="M177 158V187M208 158V187" stroke="#996331" strokeWidth="4" />
                    <path d="M120 196A120 120 0 0 1 360 196" fill="none" stroke="#8ba7b6" strokeDasharray="3 6" />
                    <path d={`M240 196L${tipX} ${tipY}V221`} stroke="white" fill="none" strokeWidth="5" />
                    <path d={`M240 196L${tipX} ${tipY}`} stroke={C.curve} strokeWidth="3" />
                    <path d={`M${tipX} ${tipY}V221`} stroke={C.muted} strokeDasharray="4 4" />
                    <Arrow x1={240} x2={tipX} y1={221} y2={221} color={state.theta > 90 ? C.derivative : C.tangent} />
                    {state.theta > 0 && state.theta < 180 && (
                      <path
                        d={`M${240 + 40},196 A40,40 0 0 0 ${r2(240 + 40 * Math.cos(a))},${r2(196 - 40 * Math.sin(a))}`}
                        fill="none"
                        stroke={C.muted}
                        strokeWidth={1.5}
                      />
                    )}
                    <Arrow x1={150} y1={248} x2={330} y2={248} color={C.ink} label="10 m" />
                  </g>
                  <text x="240" y="288" textAnchor="middle" fill={C.ink} fontSize="15">
                    F horizontal {plainRelation(work(state.theta) / DIST)} N · W {plainRelation(work(state.theta))} J
                  </text>
                  <g
                    onKeyDownCapture={(e) => {
                      if (!["ArrowUp", "ArrowLeft", "ArrowDown", "ArrowRight"].includes(e.key)) return;
                      e.stopPropagation();
                      e.preventDefault();
                      adjust(state.theta + (e.key === "ArrowLeft" || e.key === "ArrowUp" ? 15 : -15));
                    }}
                  >
                    <DraggablePoint
                      x={tipX}
                      y={tipY}
                      label={`Cuerda a ${state.theta} grados`}
                      color={C.point}
                      onMove={(x, y) => adjust((Math.atan2(Math.max(0, 196 - y), x - 240) * 180) / Math.PI)}
                    />
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
