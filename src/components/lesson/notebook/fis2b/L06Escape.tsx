"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

/** Física 2.º Bachillerato · 1 Campo gravitatorio · 6. Velocidad de escape y astrofísica. */

/** Reto: se comprime el Sol (M = 2 · 10³⁰ kg) manteniendo su masa. v_e = √(2·G·M / R).
 *  La luz deja de escapar cuando v_e ≥ c, es decir, R ≤ 2·G·M / c² ≈ 2,96 km (radio de Schwarzschild).
 *  Con saltos de 0,25 km, el mayor radio que ya atrapa la luz es 2,75 km. */
export const GM_SUN = 6.67e-11 * 2e30;
export const LIGHT = 3e8;
export const R_MIN = 1;
export const R_MAX = 10;
export const R_STEP = 0.25;
export const SCHWARZSCHILD = (2 * GM_SUN) / (LIGHT * LIGHT) / 1000;

type State = { r: number; checked: boolean };
const INITIAL: State = { r: R_MAX, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.r === "number" && s.r >= R_MIN && s.r <= R_MAX && Number.isInteger(s.r / R_STEP);
  return { r: ok ? (s.r as number) : R_MAX, checked: s.checked === true };
};

/** Velocidad de escape del Sol comprimido a un radio de r km, en m/s. */
export const escapeSpeed = (rKm: number) => Math.sqrt((2 * GM_SUN) / (rKm * 1000));
/** La luz ya no escapa a ese radio. */
export const trapsLight = (rKm: number) => escapeSpeed(rKm) >= LIGHT;

export function checkBlackHole(r: number) {
  if (trapsLight(r) && !trapsLight(r + R_STEP))
    return { ok: true, message: "Conseguido: a 2,75 km la velocidad de escape ya supera la de la luz. El límite exacto es el radio de Schwarzschild, R = 2·G·M / c² ≈ 2,96 km: comprimido por debajo, el Sol sería un agujero negro." };
  if (trapsLight(r)) return { ok: false, message: `A ${num(r)} km ya no escapa ni la luz, pero lo has comprimido de más: busca el mayor radio al que ocurre.` };
  return { ok: false, message: `A ${num(r)} km la velocidad de escape es unas ${num(escapeSpeed(r) / LIGHT)} veces la de la luz: la luz todavía sale. Comprímelo más.` };
}

export default function L06Escape() {
  const [state, setState] = useNotebookState("fis2b-06", INITIAL, validate);
  const result = state.checked ? checkBlackHole(state.r) : null;
  const solved = result?.ok === true;
  const ratio = escapeSpeed(state.r) / LIGHT;
  const trapped = trapsLight(state.r);
  const rp = 12 + state.r * 9;

  const pages: NotebookPage[] = [
    {
      title: "Velocidad de escape",
      beats: 3,
      tutor: {
        say: ["Para escapar de un astro hay que llegar al infinito sin que la energía mecánica sea negativa. Basta con que sea cero."],
        doubts: [{ id: "direccion", label: "¿Importa la dirección de lanzamiento?", message: "Para la velocidad de escape, no: es una condición de energía, y la energía no tiene dirección. Mientras no choque con el suelo, cualquier dirección vale." }],
      },
    },
    {
      title: "Astrofísica y cosmología",
      beats: 3,
      tutor: {
        say: ["La gravedad gobierna la vida de las estrellas y la forma del universo. Con lo que ya sabes se entienden ideas muy actuales."],
        doubts: [{ id: "oscura", label: "¿Qué es la materia oscura?", message: "Las estrellas de las afueras de las galaxias giran más deprisa de lo que permite la masa visible. Esa masa extra, que no emite luz, se llama materia oscura." }],
      },
    },
    {
      title: "Comprime el Sol",
      done: solved,
      tutor: {
        say: ["Encoge el Sol, sin cambiar su masa, hasta el mayor radio al que ya no escapa ni la luz."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La luz queda atrapada si vₑ ≥ c. Iguala √(2·G·M / R) a 3 · 10⁸ m/s y despeja R." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-06" title="Velocidad de escape y astrofísica" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; E = 0 en el infinito">Velocidad de escape</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un cuerpo lanzado desde la superficie conserva su energía mecánica. Escapa justo si llega al infinito con velocidad nula: E = 0.</p>
                    <Formula tex="\tfrac12\,m\,v_e^2 - G\,\dfrac{M m}{R} = 0" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Despejando, no depende de la masa del cuerpo lanzado.</p>
                    <Formula tex="v_e = \sqrt{\dfrac{2\,G M}{R}}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Es √2 veces la velocidad orbital rasante.</p>
                    <Note tone="blue">Tierra: 11,2 km/s. Luna: 2,4 km/s, por eso casi no tiene atmósfera.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Lanzamientos con velocidad menor, igual y mayor que la de escape">
                    <circle cx={100} cy={250} r={60} fill={`${C.curve}55`} stroke={C.curve} strokeWidth={2} />
                    <path d="M140,205 Q200,120 230,200" fill="none" stroke={C.derivative} strokeWidth={2.5} />
                    <text x={238} y={214} fontSize={12} fill={C.derivative}>vuelve</text>
                    {beat >= 1 && <path d="M150,215 Q280,140 460,30" fill="none" stroke={C.tangent} strokeWidth={2.5} />}
                    {beat >= 1 && <text x={456} y={52} textAnchor="end" fontSize={12} fill={C.tangent}>escapa: v ≥ vₑ</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; la gravedad a gran escala">Astrofísica y cosmología</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una estrella se sostiene porque la presión del gas caliente frena la gravedad. Cuando se le acaba el combustible, se contrae: enana blanca, estrella de neutrones o agujero negro, según su masa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un agujero negro es un astro tan compacto que su velocidad de escape supera la de la luz. Su tamaño es el radio de Schwarzschild.</p>
                    <Formula tex="R_s = \dfrac{2\,G M}{c^2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Las galaxias se alejan unas de otras más deprisa cuanto más lejos están (ley de Hubble): el universo se expande desde un estado muy denso y caliente, la gran explosión.</p>
                    <Formula tex="v = H_0\,d" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Estrella que se contrae hasta enana blanca, estrella de neutrones o agujero negro">
                    <circle cx={90} cy={120} r={60} fill={`${C.secant}44`} stroke={C.secant} strokeWidth={2} />
                    <text x={90} y={210} textAnchor="middle" fontSize={12} fill={C.secant}>estrella</text>
                    <Arrow x1={160} y1={120} x2={210} y2={120} color={C.muted} width={2} />
                    <circle cx={250} cy={120} r={16} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2} />
                    <text x={250} y={160} textAnchor="middle" fontSize={11} fill={C.curve}>enana blanca</text>
                    <circle cx={330} cy={120} r={8} fill={`${C.point}66`} stroke={C.point} strokeWidth={2} />
                    <text x={330} y={160} textAnchor="middle" fontSize={11} fill={C.point}>neutrones</text>
                    {beat >= 1 && <circle cx={410} cy={120} r={10} fill={C.ink} />}
                    {beat >= 1 && <circle cx={410} cy={120} r={20} fill="none" stroke={C.ink} strokeDasharray="3 4" />}
                    {beat >= 1 && <text x={410} y={160} textAnchor="middle" fontSize={11} fill={C.ink}>agujero negro</text>}
                    {beat >= 2 && [0, 1, 2, 3].map((k) => (
                      <g key={k}>
                        <circle cx={90 + k * 100} cy={260} r={5} fill={C.tangent} />
                        {k > 0 && <Arrow x1={96 + k * 100} y1={260} x2={96 + k * 100 + k * 22} y2={260} color={C.tangent} width={2} />}
                      </g>
                    ))}
                    {beat >= 2 && <text x={240} y={296} textAnchor="middle" fontSize={12} fill={C.tangent}>más lejos, se alejan más deprisa</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Comprime el Sol</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Imagina que se comprime el Sol (2 · 10³⁰ kg) sin perder masa. Encógelo hasta el mayor radio al que ya no escapa ni la luz (c = 3 · 10⁸ m/s).</p>
                <p className="nb-caption">Arrastra el punto de la escala de radio. La barra compara la velocidad de escape con la de la luz.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: radio al que el Sol comprimido atrapa la luz">
                  <circle cx={150} cy={140} r={rp} fill={trapped ? C.ink : `${C.secant}66`} stroke={trapped ? C.ink : C.secant} strokeWidth={2} />
                  {!trapped && <Arrow x1={150 + rp} y1={140} x2={150 + rp + 50} y2={140} color={C.secant} label="luz" width={2} />}
                  <line x1={410} y1={250} x2={410} y2={50} stroke={C.muted} />
                  <rect x={390} y={250 - Math.min(ratio, 1.6) * 120} width={40} height={Math.min(ratio, 1.6) * 120} fill={`${trapped ? C.ink : C.point}55`} stroke={trapped ? C.ink : C.point} />
                  <line x1={380} y1={130} x2={470} y2={130} stroke={C.derivative} strokeDasharray="5 4" />
                  <text x={470} y={122} textAnchor="end" fontSize={12} fill={C.derivative}>v = c</text>
                  <text x={410} y={270} textAnchor="middle" fontSize={12} fill={C.ink}>
                    {`vₑ ${plainRelation(ratio)} c`}
                  </text>
                  <text x={20} y={24} fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {trapped ? "la luz no escapa" : "la luz escapa"}
                  </text>
                  <Scale x0={180} y={300} width={180} min={R_MIN} max={R_MAX} step={R_STEP} value={state.r} label="radio" unit="km" color={C.point} onChange={(v) => setState((s) => { const n = Math.round(v / R_STEP) * R_STEP; return s.r === n ? s : { r: n, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
