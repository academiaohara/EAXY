"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Car, Scale, num } from "../fq2/movimiento";

/** Física y Química 3.º ESO · 06 El movimiento · 5. Caída libre, lanzamientos y distancia de frenado. */

/** Reto: tiempo de reacción 0,5 s y frenada a 5 m/s²: velocidad para pararse justo en el paso de cebra, a 50 m. */
export const REACTION = 0.5;
export const DECEL = 5;
export const ZEBRA = 50;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: 26, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v / 2) && s.v >= 10 && s.v <= 30;
  return { v: ok ? (s.v as number) : 26, checked: s.checked === true };
};

/** Distancias (m) de reacción y de frenado, y su suma, a v m/s. */
export function stopping(v: number, tr = REACTION, a = DECEL) {
  const reaction = v * tr;
  const braking = (v * v) / (2 * a);
  return { reaction, braking, total: reaction + braking };
}

export function checkStop(v: number) {
  const s = stopping(v);
  if (s.total === ZEBRA) return { ok: true, message: "Conseguido: a 20 m/s (72 km/h), 20 · 0,5 = 10 m de reacción y 20² / 10 = 40 m de frenado: 50 m justos." };
  return {
    ok: false,
    message: `A ${v} m/s recorre ${num(s.reaction)} m mientras reacciona y ${v}² / 10 ${plainRelation(s.braking, 1)} m frenando: se para a ${plainRelation(s.total, 1).replace(/^= /, "")} m. ${s.total > ZEBRA ? "Invade el paso de cebra." : "Se para antes: puede ir algo más deprisa."}`,
  };
}

/** Carretera de 0 a 80 m (5 px por metro) con el paso de cebra en 50 m. */
const RX = (m: number) => 40 + m * 5;

function Road({ v, color }: { v: number; color: string }) {
  const s = stopping(v);
  return (
    <g>
      <rect x={RX(0) - 20} y={120} width={RX(80) - RX(0) + 30} height={60} fill={`${C.muted}22`} />
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={RX(ZEBRA) + 2} y={124 + i * 9} width={18} height={5} fill={C.ink} opacity={0.7} />
      ))}
      <rect x={RX(0)} y={190} width={Math.min(RX(80), RX(s.reaction)) - RX(0)} height={14} fill={`${C.secant}88`} />
      <rect x={RX(s.reaction)} y={190} width={Math.max(0, Math.min(RX(80), RX(s.total)) - RX(s.reaction))} height={14} fill={`${color}88`} />
      <text x={RX(0)} y={222} fontSize={12} fill={C.secant}>
        reacción
      </text>
      <text x={RX(s.reaction) + 4} y={222} fontSize={12} fill={color}>
        frenado
      </text>
      <Car x={Math.min(RX(80), RX(s.total))} y={165} color={color} />
      {[0, 10, 20, 30, 40, 50, 60, 70, 80].map((m) => (
        <text key={m} x={RX(m)} y={110} textAnchor="middle" fontSize={11} fill={C.muted}>
          {m}
        </text>
      ))}
    </g>
  );
}

export default function L29Frenado() {
  const [state, setState] = useNotebookState("fq3-29", INITIAL, validate);
  const result = state.checked ? checkStop(state.v) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La gravedad como aceleración",
      beats: 2,
      tutor: {
        say: ["Cerca del suelo y sin rozamiento, todo cae con la misma aceleración: g ≈ 9,8 m/s²."],
        doubts: [{ id: "pluma", label: "¿Una pluma cae como una piedra?", message: "En el vacío, sí. En el aire, el rozamiento frena mucho más a la pluma." }],
      },
    },
    {
      title: "Distancia de parada",
      beats: 2,
      tutor: {
        say: ["Para parar, el coche recorre primero la distancia de reacción y después la de frenado."],
        doubts: [{ id: "alcohol", label: "¿Qué la alarga?", message: "El cansancio, el alcohol o el móvil alargan el tiempo de reacción; la lluvia o unos neumáticos gastados reducen la frenada." }],
      },
    },
    {
      title: "Párate en el paso de cebra",
      done: solved,
      tutor: {
        say: ["Un conductor tarda 0,5 s en reaccionar y frena a 5 m/s². Elige la velocidad con la que se detiene justo en el paso de cebra, a 50 m."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Distancia de parada = v · 0,5 + v² / (2 · 5). Prueba velocidades y mira dónde se para el coche." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-29" title="Caída libre, lanzamientos y distancia de frenado" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · un MRUA vertical">La gravedad como aceleración</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La caída libre es un MRUA con a = g. Desde el reposo (con g ≈ 10 m/s² para simplificar):</p>
                    <Formula tex="v = g\,t \qquad h = \tfrac{1}{2}\,g\,t^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si se lanza hacia arriba a v₀, frena 10 m/s cada segundo hasta pararse a una altura v₀² / (2g). A 20 m/s, sube 20 m.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Posición de una piedra que cae, cada segundo">
                    {[0, 1, 2, 3].map((t) => (
                      <g key={t}>
                        <circle cx={160} cy={30 + 5 * t * t * 5.5} r={9} fill={`${C.secant}66`} stroke={C.secant} />
                        <text x={180} y={34 + 5 * t * t * 5.5} fontSize={12} fill={C.ink}>
                          {`${t} s · ${5 * t * t} m · ${10 * t} m/s`}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && (
                      <g>
                        <path d="M360,280 V120" stroke={C.curve} strokeWidth={2} strokeDasharray="5 4" />
                        <circle cx={360} cy={120} r={9} fill={`${C.curve}66`} stroke={C.curve} />
                        <text x={372} y={124} fontSize={12} fill={C.curve}>
                          v = 0 · 20 m
                        </text>
                        <text x={372} y={284} fontSize={12} fill={C.curve}>
                          sale a 20 m/s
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
              <PageHeading eyebrow="Explicar · reacción más frenado">Distancia de parada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="d = v \cdot t_r + \dfrac{v^2}{2\,a}" />
                    <p>Con t_r = 0,5 s y a = 5 m/s², a 10 m/s: 5 + 10 = 15 m.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A doble velocidad, la frenada se cuadruplica: a 20 m/s son 10 + 40 = 50 m.</p>
                    <Note tone="red">Por eso los límites de velocidad importan tanto cerca de los pasos de peatones.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Distancias de parada a 10 y a 20 metros por segundo">
                    {[10, 20].map((v, i) => {
                      const s = stopping(v);
                      return (
                        <g key={v} opacity={beat >= i ? 1 : 0.15}>
                          <text x={RX(0)} y={100 + i * 90} fontSize={13} fill={C.ink}>
                            {`${v} m/s`}
                          </text>
                          <rect x={RX(0)} y={110 + i * 90} width={RX(s.reaction) - RX(0)} height={18} fill={`${C.secant}88`} />
                          <rect x={RX(s.reaction)} y={110 + i * 90} width={RX(s.total) - RX(s.reaction)} height={18} fill={`${C.derivative}88`} />
                          <text x={RX(s.total) + 8} y={124 + i * 90} fontSize={13} fill={C.ink}>
                            {`${s.total} m`}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Párate en el paso de cebra</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un conductor ve un peatón y tarda 0,5 s en reaccionar; después frena a 5 m/s². ¿A qué velocidad tiene que ir para detenerse justo en el paso de cebra, a 50 m?</p>
                <p className="nb-caption">Arrastra el punto de la escala de velocidad. El coche se coloca donde se para.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: velocidad para detenerse en el paso de cebra">
                  <Road v={state.v} color={solved ? C.tangent : C.derivative} />
                  <text x={240} y={60} textAnchor="middle" fontSize={14} fill={C.ink}>
                    {`${state.v} m/s = ${num(state.v * 3.6)} km/h`}
                  </text>
                  <Scale x0={110} y={280} width={240} min={10} max={30} step={2} value={state.v} label="v" unit="m/s" color={C.derivative} onChange={(v) => setState((s) => (s.v === v ? s : { v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
