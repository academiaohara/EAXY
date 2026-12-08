"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Wire } from "./circuito";

/** Física y Química 3.º ESO · 09 Electricidad · 6. Efectos de la corriente, seguridad y uso responsable. */

/** Reto: elegir el fusible para una estufa de 2000 W a 230 V: el más pequeño que aguante su corriente. */
export const FUSES = [5, 10, 16, 25];
export const HEATER_W = 2000;
export const MAINS = 230;

type State = { fuse: number; checked: boolean };
const INITIAL: State = { fuse: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.fuse === "number" && Number.isInteger(s.fuse) && s.fuse >= 0 && s.fuse < FUSES.length;
  return { fuse: ok ? (s.fuse as number) : 0, checked: s.checked === true };
};

/** Corriente (A) que consume un aparato de P vatios a V voltios: I = P / V. */
export const current = (P: number, V = MAINS) => P / V;
/** Corriente (mA) que atraviesa el cuerpo con 230 V y una resistencia de la piel R (Ω). */
export const bodyCurrentMA = (R: number, V = MAINS) => (V / R) * 1000;

export function checkFuse(i: number) {
  const I = current(HEATER_W);
  const f = FUSES[i];
  const best = FUSES.find((x) => x > I);
  if (f === best) return { ok: true, message: `Conseguido: la estufa consume 2000 / 230 ${plainRelation(I, 1)} A. El fusible de 10 A la aguanta y corta en cuanto la corriente se dispara.` };
  if (f < I) return { ok: false, message: `La estufa consume 2000 / 230 ${plainRelation(I, 1)} A: un fusible de ${f} A se fundiría nada más encenderla.` };
  return { ok: false, message: `Un fusible de ${f} A aguanta la estufa, pero dejaría pasar hasta ${f} A antes de cortar: protege peor la instalación. Busca el más pequeño que la aguante.` };
}

export default function L45Seguridad() {
  const [state, setState] = useNotebookState("fq3-45", INITIAL, validate);
  const result = state.checked ? checkFuse(state.fuse) : null;
  const solved = result?.ok === true;
  const f = FUSES[state.fuse];
  const I = current(HEATER_W);
  const blown = f < I;
  const next = () => setState((s) => ({ fuse: (s.fuse + 1) % FUSES.length, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Efectos de la corriente",
      beats: 2,
      tutor: {
        say: ["La corriente eléctrica produce efectos térmicos, luminosos, magnéticos, químicos y sobre el cuerpo humano."],
        doubts: [{ id: "peligro", label: "¿Qué hace peligrosa una descarga?", message: "La intensidad que atraviesa el cuerpo, su recorrido y lo que dura. Con la piel mojada, la resistencia baja muchísimo." }],
      },
    },
    {
      title: "Protecciones",
      beats: 2,
      tutor: {
        say: ["Las instalaciones llevan protecciones que cortan o desvían la corriente peligrosa."],
        doubts: [{ id: "112", label: "¿Y si alguien se electrocuta?", message: "Primero, cortar la corriente; nunca tocar a la persona mientras siga en contacto. Después, llamar al 112." }],
      },
    },
    {
      title: "Elige el fusible",
      done: solved,
      tutor: {
        say: ["Una estufa de 2000 W se enchufa a 230 V. Elige el fusible más pequeño que la aguante."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Calcula la corriente con P = V · I. El fusible tiene que ser algo mayor, pero no mucho más." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-45" title="Efectos de la corriente, seguridad y uso responsable" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · lo que hace la corriente">Efectos de la corriente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Térmico</strong> (estufa), <strong>luminoso</strong> (bombilla), <strong>magnético</strong> (motor, timbre) y <strong>químico</strong> (carga de una batería).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Fisiológico</strong>: con 230 V, la piel seca (≈ 100 000 Ω) deja pasar 2,3 mA; la piel mojada (≈ 1000 Ω), 230 mA: cien veces más.</p>
                    <Formula tex="I = \dfrac{V}{R}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Corriente que atraviesa el cuerpo con la piel seca y mojada">
                    <rect x={140} y={250 - 2.3 * 0.7} width={60} height={Math.max(2, 2.3 * 0.7)} fill={C.curve} />
                    <text x={170} y={275} textAnchor="middle" fontSize={13} fill={C.ink}>
                      piel seca · 2,3 mA
                    </text>
                    {beat >= 1 && (
                      <>
                        <rect x={290} y={250 - 230 * 0.7} width={60} height={230 * 0.7} fill={C.derivative} />
                        <text x={320} y={275} textAnchor="middle" fontSize={13} fill={C.ink}>
                          piel mojada · 230 mA
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cortar a tiempo">Protecciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Fusible</strong> y <strong>magnetotérmico</strong>: cortan si la intensidad es excesiva (cortocircuito o demasiados aparatos).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Diferencial</strong>: corta si detecta una fuga de unos 30 mA, para proteger a las personas. La <strong>toma de tierra</strong> desvía las fugas de las carcasas.</p>
                    <Note tone="red">Nunca toques enchufes con las manos mojadas ni repares nada sin desenchufar.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fusible entero y fusible fundido">
                    <rect x={100} y={110} width={100} height={36} rx={18} fill="#fffef7" stroke={C.ink} />
                    <line x1={110} x2={190} y1={128} y2={128} stroke={C.secant} strokeWidth={2} />
                    <text x={150} y={175} textAnchor="middle" fontSize={13} fill={C.ink}>
                      fusible entero
                    </text>
                    {beat >= 1 && (
                      <>
                        <rect x={280} y={110} width={100} height={36} rx={18} fill="#fffef7" stroke={C.ink} />
                        <path d="M290,128 h30 m10,0 h40" stroke={C.secant} strokeWidth={2} />
                        <text x={330} y={175} textAnchor="middle" fontSize={13} fill={C.derivative}>
                          fundido: corta
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Elige el fusible</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una estufa de 2000 W se enchufa a 230 V. Tienes fusibles de 5, 10, 16 y 25 A. ¿Cuál pones?</p>
                <p className="nb-caption">Pulsa el fusible del circuito para cambiarlo por el siguiente.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: fusible para una estufa de 2000 vatios">
                  <Wire points={[[60, 100], [60, 240], [420, 240], [420, 100], [300, 100]]} color={solved ? C.tangent : C.ink} />
                  <Wire points={[[180, 100], [60, 100]]} color={solved ? C.tangent : C.ink} />
                  <text x={40} y={175} textAnchor="end" fontSize={13} fill={C.ink}>
                    230 V
                  </text>
                  <rect x={385} y={140} width={70} height={64} rx={8} fill={blown ? "#fffef7" : "#fbe9df"} stroke={C.ink} />
                  {[0, 1, 2].map((k) => (
                    <path key={k} d={`M${398 + k * 22},150 q7,10 0,20 q-7,10 0,20`} fill="none" stroke={blown ? C.muted : C.derivative} strokeWidth={2} />
                  ))}
                  <text x={378} y={170} textAnchor="end" fontSize={12} fill={C.ink}>
                    estufa
                  </text>
                  <text x={378} y={186} textAnchor="end" fontSize={12} fill={C.ink}>
                    2000 W
                  </text>
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label={`Fusible de ${f} A. Pulsa para cambiarlo`}
                    style={{ cursor: "pointer" }}
                    onClick={next}
                    onKeyDown={(ev: KeyboardEvent) => {
                      if (ev.key === "Enter" || ev.key === " ") {
                        ev.preventDefault();
                        next();
                      }
                    }}
                  >
                    <rect x={180} y={82} width={120} height={36} rx={18} fill="#efe6d2" stroke={solved ? C.tangent : "#b9a988"} strokeWidth={2} />
                    {blown ? <path d="M190,100 h40 m14,0 h46" stroke={C.secant} strokeWidth={2} /> : <line x1={190} x2={290} y1={100} y2={100} stroke={C.secant} strokeWidth={2} />}
                    <text x={240} y={74} textAnchor="middle" fontSize={15} fill={solved ? C.tangent : C.ink}>
                      {`fusible de ${f} A`}
                    </text>
                  </g>
                  <text x={240} y={290} textAnchor="middle" fontSize={13} fill={blown ? C.derivative : C.muted}>
                    {blown ? "fundido: la estufa no funciona" : `la estufa funciona · I ${plainRelation(I, 1)} A`}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
