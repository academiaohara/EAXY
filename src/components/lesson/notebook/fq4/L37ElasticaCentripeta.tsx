"use client";

import { useRef } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Control } from "./laboratorio";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { MuelleDinamometroSketch } from "./tema8-sketches";

/** Física y Química 4.º ESO · 08 Dinámica · 5. Fuerza elástica y fuerza centrípeta. */

/** Reto (g = 10 m/s²): curva de 50 m de radio con μ = 0,8. Velocidad máxima sin derrapar: v = √(μ g R) = 20 m/s. */
export const RADIUS = 50;
export const MU = 0.8;
export const G = 10;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v / 5) && s.v >= 5 && s.v <= 30;
  return { v: ok ? (s.v as number) : 10, checked: s.checked === true };
};

/** Velocidad máxima en una curva plana (m/s) y fuerza de un muelle (N). */
export const maxCurveSpeed = (mu = MU, r = RADIUS) => Math.sqrt(mu * G * r);
export const springForce = (k: number, dx: number) => k * dx;

export function checkCurve(v: number) {
  const vmax = maxCurveSpeed();
  if (v === vmax)
    return {
      ok: true,
      message:
        "Conseguido: el rozamiento hace de fuerza centrípeta, μ m g = m v² / R → v = √(0,8 · 10 · 50) = 20 m/s (72 km/h). No depende de la masa.",
    };
  if (v > vmax)
    return {
      ok: false,
      message: `A ${v} m/s haría falta una aceleración centrípeta de ${v * v} / 50 ${plainRelation((v * v) / RADIUS)} m/s², y el rozamiento solo da μ g = 8 m/s²: el coche derrapa.`,
    };
  return { ok: false, message: `A ${v} m/s la curva se toma sin problema, pero se puede ir más rápido. Busca la velocidad máxima.` };
}

const r2 = (n: number) => Number(n.toFixed(2));

/** Curva vista desde arriba: arco de radio 156 px con centro en (240, 294). */
// Arco con aceleración lateral limitada por el rozamiento estático.
function curveTrack(v: number) {
  const radius = 156 * Math.max(1, (v / maxCurveSpeed()) ** 2);
  return Array.from({ length: 61 }, (_, i) => {
    const a = (210 * i) / 60 / radius;
    const x = 162 + radius * (Math.sin(a - Math.PI / 6) + 0.5);
    const y = 294 - 156 * Math.cos(Math.PI / 6) + radius * (Math.cos(Math.PI / 6) - Math.cos(a - Math.PI / 6));
    return { x: r2(x), y: r2(y), transform: `translate(${r2(x)}px,${r2(y)}px) rotate(${r2((a * 180) / Math.PI - 30)}deg)` };
  });
}
function Curve({ v, checked, solved, car }: { v: number; checked: boolean; solved: boolean; car?: React.RefObject<SVGGElement | null> }) {
  const cx = 240;
  const cy = 294;
  const R = 156;
  const skid = checked && v > maxCurveSpeed();
  const ang = (deg: number) => ({
    x: r2(cx + R * Math.cos((deg * Math.PI) / 180)),
    y: r2(cy - R * Math.sin((deg * Math.PI) / 180)),
  });
  const p = ang(120);
  const rLine = ang(60);
  const track = curveTrack(v);
  return (
    <g pointerEvents="none">
      <path d={`M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy}`} fill="none" stroke="#e8dfd0" strokeWidth={44} />
      <path d={`M${cx - R - 22},${cy} A${R + 22},${R + 22} 0 0 1 ${cx + R + 22},${cy}`} fill="none" stroke="#cfc6b3" strokeWidth={2} />
      <path d={`M${cx - R + 22},${cy} A${R - 22},${R - 22} 0 0 1 ${cx + R - 22},${cy}`} fill="none" stroke="#cfc6b3" strokeWidth={2} />
      <path d={`M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy}`} fill="none" stroke="#fffef7" strokeWidth={2} strokeDasharray="8 6" />
      <line x1={cx} y1={cy} x2={rLine.x} y2={rLine.y} stroke={C.muted} strokeDasharray="4 3" strokeWidth={1.4} />
      <circle cx={cx} cy={cy} r={4} fill={C.muted} />
      {checked && (
        <polyline
          points={track.map((q) => `${q.x},${q.y}`).join(" ")}
          fill="none"
          stroke={skid ? C.derivative : C.tangent}
          strokeWidth="3"
          strokeDasharray="5 4"
        />
      )}
      <g ref={car} style={{ transform: track[checked ? 60 : 0].transform }} stroke={C.ink} strokeWidth="1.5">
        <path d="M-13 -10h7m12 0h7M-13 10h7m12 0h7" strokeWidth="4" />
        <rect x="-18" y="-10" width="36" height="20" rx="6" fill={skid ? "#ed7445" : solved ? "#32b9a2" : "#60aadf"} />
        <path d="M4 -8L10 -6V6L4 8ZM-6 -7L-12 -6V6L-6 7Z" fill="#dcf3fa" />
        <path d="M16 -6v3m0 6v3" stroke="#fff4ba" strokeWidth="3" />
        {!skid && (
          <g stroke="none">
            <Arrow x1={0} y1={0} x2={0} y2={53} color={C.point} />
            <text x="7" y="61" fill={C.point} fontSize="13">Fr</text>
          </g>
        )}
      </g>
      {skid && (
        <>
          <rect
            x={r2(p.x + 28)}
            y={r2(p.y - 84)}
            width={76}
            height={20}
            rx={10}
            fill="#fffef7"
            stroke={C.derivative}
            strokeOpacity={0.6}
            strokeWidth={1.1}
          />
          <text x={r2(p.x + 66)} y={r2(p.y - 70)} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.derivative}>
            ¡derrapa!
          </text>
        </>
      )}
      <text x={cx} y={cy - 10} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.muted}>
        R = 50 m
      </text>
    </g>
  );
}

export default function L37ElasticaCentripeta() {
  const [state, setState] = useNotebookState("fq4-37", INITIAL, validate);
  const result = state.checked ? checkCurve(state.v) : null;
  const solved = result?.ok === true;

  const car = useRef<SVGGElement>(null);
  function drive() {
    setState((s) => ({ ...s, checked: true }));
    car.current?.getAnimations?.().forEach((a) => a.cancel());
    if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      car.current?.animate?.(
        curveTrack(state.v).map(({ transform }) => ({ transform })),
        { duration: 28000 / state.v },
      );
    }
  }
  const pages: NotebookPage[] = [
    {
      title: "Ley de Hooke",
      beats: 2,
      tutor: {
        say: ["Un muelle ejerce una fuerza proporcional a lo que se estira o se comprime."],
        doubts: [
          {
            id: "limite",
            label: "¿Siempre se cumple?",
            message: "Solo dentro del límite de elasticidad. Si se estira demasiado, el muelle se deforma para siempre.",
          },
        ],
      },
    },
    {
      title: "Fuerza centrípeta",
      beats: 2,
      tutor: {
        say: ["Para girar hace falta una fuerza hacia el centro. No es una fuerza nueva: la hace otra (tensión, rozamiento, gravedad)."],
        doubts: [
          {
            id: "lluvia",
            label: "¿Qué cambia si llueve?",
            message: "Con el asfalto mojado μ baja a unos 0,4 y la velocidad máxima en la curva se reduce.",
          },
        ],
      },
    },
    {
      title: "Toma la curva sin derrapar",
      done: solved,
      tutor: {
        say: ["Una curva plana tiene 50 m de radio y μ = 0,8. Ajusta la velocidad máxima a la que se puede tomar sin derrapar."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El rozamiento máximo, μ m g, tiene que dar la fuerza centrípeta, m v² / R." }],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq4-37"
      title="Fuerza elástica y fuerza centrípeta"
      level="Física y Química; 4.º ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; F = k Δx">Ley de Hooke</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="F = k \cdot \Delta x" />
                    <p>k es la constante elástica del muelle, en N/m.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un muelle de k = 200 N/m con una masa de 2 kg colgada se estira 20 / 200 = 0,1 m = 10 cm.</p>
                    <Note tone="blue">Así funcionan los dinamómetros.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Muelle estirado por una masa">
                    <g pointerEvents="none">
                      <rect x={24} y={14} width={432} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <MuelleDinamometroSketch x={86} y={128} w={56} opacity={0.85} />
                      <rect x={166} y={28} width={148} height={10} rx={3} fill="#e8dfd0" stroke={C.ink} strokeWidth={1.3} />
                      <line x1={166} x2={314} y1={38} y2={38} stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />
                      {(() => {
                        const len = beat >= 1 ? 156 : 96;
                        const turns = 10;
                        const pts = Array.from(
                          { length: turns * 2 + 1 },
                          (_, i) => `${240 + (i === 0 || i === turns * 2 ? 0 : i % 2 ? 15 : -15)},${r2(38 + (len * i) / (turns * 2))}`,
                        ).join(" ");
                        return (
                          <>
                            <polyline
                              points={pts}
                              fill="none"
                              stroke={beat >= 1 ? C.curve : C.ink}
                              strokeWidth={2}
                              strokeLinejoin="round"
                              strokeLinecap="round"
                            />
                            <line x1={240} y1={38 + len} x2={240} y2={48 + len} stroke={C.ink} strokeWidth={1.8} />
                            {beat >= 1 && (
                              <>
                                <rect x={218} y={48 + len} width={44} height={38} rx={6} fill="#fffef7" stroke={C.ink} strokeWidth={1.8} />
                                <rect x={218} y={48 + len} width={44} height={38} rx={6} fill={`${C.derivative}2e`} />
                                <text x={240} y={48 + len + 23} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                                  2 kg
                                </text>
                              </>
                            )}
                          </>
                        );
                      })()}
                      <line x1={304} x2={346} y1={134} y2={134} stroke={C.muted} strokeDasharray="3 3" />
                      {beat >= 1 && (
                        <>
                          <line x1={304} x2={346} y1={194} y2={194} stroke={C.muted} strokeDasharray="3 3" />
                          <line x1={336} x2={336} y1={134} y2={194} stroke={C.derivative} strokeWidth={2} />
                          <rect
                            x={346}
                            y={152}
                            width={76}
                            height={24}
                            rx={12}
                            fill="#fffef7"
                            stroke={C.derivative}
                            strokeOpacity={0.5}
                            strokeWidth={1.1}
                          />
                          <text x={384} y={168} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                            Δx = 10 cm
                          </text>
                        </>
                      )}
                      <rect x={118} y={264} width={244} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                      <text x={240} y={280} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                        {beat >= 1 ? "F = 20 N → se estira 0,10 m" : "Muelle en equilibrio sin carga"}
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; Fc = m v² / R">Fuerza centrípeta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="F_c = m\,\dfrac{v^2}{R}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En una curva plana, la fuerza centrípeta la da el rozamiento de los neumáticos: μ m g ≥ m v² / R.</p>
                    <Formula tex="v_{máx} = \sqrt{\mu\, g\, R}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coche en una curva con la fuerza hacia el centro">
                    <rect x={22} y={14} width={436} height={290} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} pointerEvents="none" />
                    <rect x={110} y={26} width={260} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} pointerEvents="none" />
                    <text
                      x={240}
                      y={42}
                      textAnchor="middle"
                      fontSize={11.5}
                      fontWeight={600}
                      fill={beat >= 1 ? C.tangent : C.muted}
                      pointerEvents="none"
                    >
                      {beat >= 1 ? "Fr apunta hacia el centro: hace de Fc" : "El coche gira sujeto por el rozamiento"}
                    </text>
                    <Curve v={10} checked={false} solved={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Toma la curva sin derrapar</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Una curva plana tiene 50 m de radio y el coeficiente de rozamiento es 0,8. ¿Cuál es la velocidad máxima para tomarla sin derrapar?
                  (g = 10 m/s²)
                </p>
                <p className="nb-caption">
                  Elige la velocidad de entrada y comprueba la trayectoria. Si falta agarre, el coche describe una curva más abierta que la carretera.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={drive} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: velocidad máxima en una curva">
                  <rect x={22} y={52} width={436} height={254} rx={15} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} pointerEvents="none" />
                  <rect x={306} y={62} width={136} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} pointerEvents="none" />
                  <text x={374} y={77} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted} pointerEvents="none">
                    μ = 0,8 · R = 50 m
                  </text>
                  <Curve car={car} v={state.v} checked={state.checked} solved={solved} />
                  {[5, 10, 15, 20, 25, 30].map((v, i) => (
                    <Control
                      key={v}
                      label={`Entrar a ${v} m/s`}
                      act={() => {
                        car.current?.getAnimations?.().forEach((a) => a.cancel());
                        setState({ v, checked: false });
                      }}
                    >
                      <rect x={22 + i * 74} y="7" width="66" height="36" rx="12" stroke={C.curve} fill={v === state.v ? C.curve : "#e4f2fa"} />
                      <text x={55 + i * 74} y="30" textAnchor="middle" fontSize="14" fill={v === state.v ? "white" : C.ink}>
                        {v} m/s
                      </text>
                    </Control>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
