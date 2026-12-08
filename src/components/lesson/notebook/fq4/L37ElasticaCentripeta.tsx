"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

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
  if (v === vmax) return { ok: true, message: "Conseguido: el rozamiento hace de fuerza centrípeta, μ m g = m v² / R → v = √(0,8 · 10 · 50) = 20 m/s (72 km/h). No depende de la masa." };
  if (v > vmax) return { ok: false, message: `A ${v} m/s haría falta una aceleración centrípeta de ${v * v} / 50 ${plainRelation((v * v) / RADIUS)} m/s², y el rozamiento solo da μ g = 8 m/s²: el coche derrapa.` };
  return { ok: false, message: `A ${v} m/s la curva se toma sin problema, pero se puede ir más rápido. Busca la velocidad máxima.` };
}

/** Curva vista desde arriba: arco de radio 160 px con centro en (240, 300). */
function Curve({ v, checked, solved }: { v: number; checked: boolean; solved: boolean }) {
  const cx = 240;
  const cy = 300;
  const R = 160;
  const skid = checked && v > maxCurveSpeed();
  const ang = (deg: number) => ({ x: cx + R * Math.cos((deg * Math.PI) / 180), y: cy - R * Math.sin((deg * Math.PI) / 180) });
  const p = ang(120);
  return (
    <g>
      <path d={`M${cx - R - 22},${cy} A${R + 22},${R + 22} 0 0 1 ${cx + R + 22},${cy}`} fill="none" stroke="#cfc6b3" strokeWidth={2} />
      <path d={`M${cx - R + 22},${cy} A${R - 22},${R - 22} 0 0 1 ${cx + R - 22},${cy}`} fill="none" stroke="#cfc6b3" strokeWidth={2} />
      <path d={`M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy}`} fill="none" stroke={C.muted} strokeDasharray="8 6" />
      <circle cx={p.x} cy={p.y} r={8} fill={solved ? C.tangent : C.curve} />
      {skid ? (
        <path d={`M${p.x},${p.y} l${130 * Math.sin((120 * Math.PI) / 180)},${130 * Math.cos((120 * Math.PI) / 180)}`} fill="none" stroke={C.derivative} strokeWidth={2} strokeDasharray="4 4" />
      ) : (
        <Arrow x1={p.x} y1={p.y} x2={p.x + (cx - p.x) * 0.3} y2={p.y + (cy - p.y) * 0.3} color={C.point} label="Fr" />
      )}
      <text x={cx} y={cy - 8} textAnchor="middle" fontSize={12} fill={C.muted}>
        R = 50 m
      </text>
      <line x1={cx} y1={cy} x2={ang(60).x} y2={ang(60).y} stroke={C.muted} />
    </g>
  );
}

export default function L37ElasticaCentripeta() {
  const [state, setState] = useNotebookState("fq4-37", INITIAL, validate);
  const result = state.checked ? checkCurve(state.v) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Ley de Hooke",
      beats: 2,
      tutor: {
        say: ["Un muelle ejerce una fuerza proporcional a lo que se estira o se comprime."],
        doubts: [{ id: "limite", label: "¿Siempre se cumple?", message: "Solo dentro del límite de elasticidad. Si se estira demasiado, el muelle se deforma para siempre." }],
      },
    },
    {
      title: "Fuerza centrípeta",
      beats: 2,
      tutor: {
        say: ["Para girar hace falta una fuerza hacia el centro. No es una fuerza nueva: la hace otra (tensión, rozamiento, gravedad)."],
        doubts: [{ id: "lluvia", label: "¿Qué cambia si llueve?", message: "Con el asfalto mojado μ baja a unos 0,4 y la velocidad máxima en la curva se reduce." }],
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
    <Notebook lessonId="fq4-37" title="Fuerza elástica y fuerza centrípeta" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · F = k Δx">Ley de Hooke</PageHeading>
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
                    <line x1={180} x2={300} y1={30} y2={30} stroke={C.ink} strokeWidth={3} />
                    {(() => {
                      const len = beat >= 1 ? 160 : 100;
                      const turns = 10;
                      const pts = Array.from({ length: turns * 2 + 1 }, (_, i) => `${240 + (i === 0 || i === turns * 2 ? 0 : i % 2 ? 14 : -14)},${30 + (len * i) / (turns * 2)}`).join(" ");
                      return (
                        <>
                          <polyline points={pts} fill="none" stroke={C.ink} strokeWidth={1.6} />
                          {beat >= 1 && <rect x={220} y={30 + len} width={40} height={36} fill={`${C.derivative}33`} stroke={C.ink} />}
                          {beat >= 1 && (
                            <text x={240} y={30 + len + 23} textAnchor="middle" fontSize={12} fill={C.ink}>
                              2 kg
                            </text>
                          )}
                        </>
                      );
                    })()}
                    <line x1={320} x2={340} y1={130} y2={130} stroke={C.muted} />
                    {beat >= 1 && <line x1={320} x2={340} y1={190} y2={190} stroke={C.muted} />}
                    {beat >= 1 && (
                      <text x={350} y={165} fontSize={12} fill={C.muted}>
                        Δx
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · Fc = m v² / R">Fuerza centrípeta</PageHeading>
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
                    <Curve v={10} checked={false} solved={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Toma la curva sin derrapar</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una curva plana tiene 50 m de radio y el coeficiente de rozamiento es 0,8. ¿Cuál es la velocidad máxima para tomarla sin derrapar? (g = 10 m/s²)</p>
                <p className="nb-caption">Arrastra el punto de la escala de velocidad. Al comprobar, si derrapa, el coche sale por la tangente.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: velocidad máxima en una curva">
                  <Curve v={state.v} checked={state.checked} solved={solved} />
                  <Scale x0={110} y={22} width={240} min={5} max={30} step={5} value={state.v} label="v" unit="m/s" color={C.curve} onChange={(v) => setState((s) => (s.v === v ? s : { v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
