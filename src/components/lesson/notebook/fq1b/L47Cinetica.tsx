"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Car, Scale } from "../fq2/movimiento";
import { plainRelation } from "../format";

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

/** Carretera: 7 px por metro desde x = 60. */
const RX = (m: number) => 60 + m * 7;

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
    <Notebook lessonId="fq1b-47" title="Energía cinética y teorema trabajo-energía" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · Ec = ½·m·v²">Energía cinética</PageHeading>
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
                    <line x1={60} x2={440} y1={260} y2={260} stroke={C.muted} />
                    <rect x={120} y={260 - 45} width={80} height={45} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2} />
                    <text x={160} y={205} textAnchor="middle" fontSize={13} fill={C.curve}>
                      50 kJ
                    </text>
                    <text x={160} y={282} textAnchor="middle" fontSize={12} fill={C.ink}>
                      10 m/s
                    </text>
                    {beat >= 1 && <rect x={280} y={260 - 180} width={80} height={180} fill={`${C.derivative}44`} stroke={C.derivative} strokeWidth={2} />}
                    {beat >= 1 && (
                      <text x={320} y={70} textAnchor="middle" fontSize={13} fill={C.derivative}>
                        200 kJ
                      </text>
                    )}
                    {beat >= 1 && (
                      <text x={320} y={282} textAnchor="middle" fontSize={12} fill={C.ink}>
                        20 m/s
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
              <PageHeading eyebrow="Explicar · W = ΔEc">Teorema de las fuerzas vivas</PageHeading>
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
                    <line x1={40} x2={440} y1={240} y2={240} stroke={C.ink} />
                    <Car x={100} y={240} />
                    {[0, 1, 2, 3, 4].map((k) => (
                      <rect key={k} x={110 + k * 64} y={200 - (4 - k) * 30} width={30} height={(4 - k) * 30 + 2} fill={`${C.curve}44`} stroke={C.curve} opacity={beat >= 1 || k === 0 ? 1 : 0} />
                    ))}
                    {beat >= 1 && (
                      <text x={290} y={60} textAnchor="middle" fontSize={13} fill={C.derivative}>
                        el rozamiento quita F·Δx en cada tramo
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={366} y={226} fontSize={13} fill={C.tangent}>
                        Ec = 0
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Frena antes del obstáculo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un coche de 1000 kg va a 20 m/s y ve un obstáculo a 40 m. Elige la fuerza de frenado constante que lo para justo delante.</p>
                <p className="nb-caption">Arrastra el punto de la escala de fuerza. La marca muestra dónde se detiene el coche.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: fuerza de frenado para pararse a 40 metros">
                  <line x1={20} x2={470} y1={180} y2={180} stroke={C.ink} strokeWidth={2} />
                  <Car x={RX(0)} y={180} color={solved ? C.tangent : C.curve} />
                  <rect x={RX(OBSTACLE)} y={140} width={14} height={40} fill="#d8cdb6" stroke={C.ink} />
                  <text x={RX(OBSTACLE) + 7} y={132} textAnchor="middle" fontSize={12} fill={C.ink}>
                    40 m
                  </text>
                  <line x1={RX(0)} x2={Math.min(RX(d), 470)} y1={200} y2={200} stroke={crash ? C.curve : solved ? C.tangent : C.derivative} strokeWidth={3} />
                  {!crash && <line x1={RX(d)} x2={RX(d)} y1={192} y2={208} stroke={solved ? C.tangent : C.derivative} strokeWidth={3} />}
                  <text x={RX(0)} y={226} fontSize={13} fill={C.ink}>
                    {`frenada: d ${plainRelation(d, 1)} m`}
                  </text>
                  <text x={RX(0)} y={60} fontSize={13} fill={C.ink}>
                    Ec = ½ · 1000 · 20² = 200 000 J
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
