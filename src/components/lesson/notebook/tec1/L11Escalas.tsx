"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";

/** Tecnología 1.º ESO · 02 Expresión y comunicación gráfica · 4. Escalas. */

/** Reto: una pared de 6 m (6000 mm) y 2,5 m de alto en un A4 apaisado (297 mm de largo). Escala 1:n con n de 5 en 5:
 *  el dibujo más grande que cabe es a 1:25 (240 mm); a 1:20 mediría 300 mm. */
export const WALL = 6000;
export const WALL_H = 2500;
export const SHEET = 297;
export const N_MIN = 5;
export const N_MAX = 100;

type State = { n: number; checked: boolean };
const INITIAL: State = { n: N_MAX, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.n === "number" && Number.isInteger(s.n) && s.n % 5 === 0 && s.n >= N_MIN && s.n <= N_MAX;
  return { n: ok ? (s.n as number) : N_MAX, checked: s.checked === true };
};

export const drawn = (n: number) => WALL / n;
export const fitsSheet = (n: number) => drawn(n) <= SHEET;

export function checkScale(n: number) {
  const d = drawn(n);
  if (!fitsSheet(n)) return { ok: false, message: `A 1:${n} la pared mide ${num(d, 1)} mm en el dibujo: no cabe en los 297 mm del A4.` };
  if (fitsSheet(n - 5)) return { ok: false, message: `A 1:${n} cabe (${num(d, 1)} mm), pero a 1:${n - 5} sería más grande y también cabría.` };
  return { ok: true, message: "Conseguido: a 1:25 la pared mide 6000 ÷ 25 = 240 mm y cabe en el A4. A 1:20 mediría 300 mm y se saldría." };
}

/** Hoja del reto: 1,3 px por mm del dibujo. */
const PX = 1.3;
const SX = 40;
const SY = 40;

export default function L11Escalas() {
  const [state, setState] = useNotebookState("tec1-11", INITIAL, validate);
  const result = state.checked ? checkScale(state.n) : null;
  const solved = result?.ok === true;
  const d = drawn(state.n);
  const fits = fitsSheet(state.n);

  const pages: NotebookPage[] = [
    {
      title: "Qué es la escala",
      beats: 3,
      tutor: {
        say: ["La escala compara una medida del dibujo con la misma medida en la realidad."],
        doubts: [{ id: "normalizadas", label: "¿Qué escalas se usan?", message: "Las normalizadas: de reducción 1:2, 1:5, 1:10, 1:20, 1:50, 1:100…; de ampliación 2:1, 5:1, 10:1." }],
      },
    },
    {
      title: "Dibujar y leer un plano",
      beats: 2,
      tutor: {
        say: ["Para dibujar se divide la medida real entre la escala; para leer un plano, se multiplica."],
        doubts: [{ id: "regla", label: "¿Mido el plano con la regla?", message: "No: se leen las cotas escritas. La escala solo ayuda si falta alguna medida." }],
      },
    },
    {
      title: "Encaja la pared en el A4",
      done: solved,
      tutor: {
        say: ["Elige la escala con la que una pared de 6 m se ve lo más grande posible sin salirse del A4."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El A4 apaisado mide 297 mm. Divide 6000 mm entre cada escala y mira cuál es la mayor que cabe." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-11" title="Escalas" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · dibujo entre realidad">Qué es la escala</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>A escala natural, 1:1, el dibujo mide lo mismo que el objeto.</p>
                    <Formula tex="E = \dfrac{\text{medida en el dibujo}}{\text{medida real}}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>De reducción, 1:50: cada centímetro del dibujo son 50 cm reales. Para casas, muebles, mapas.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>De ampliación, 2:1: el dibujo es el doble que el objeto. Para piezas pequeñas, como un tornillo.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un objeto dibujado a escala natural, de reducción y de ampliación">
                    <rect x={60} y={120} width={80} height={50} fill={`${C.secant}33`} stroke={C.ink} strokeWidth={2} />
                    <text x={100} y={196} textAnchor="middle" fontSize={13} fill={C.ink}>
                      1:1
                    </text>
                    {beat >= 1 && <rect x={200} y={135} width={40} height={25} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />}
                    {beat >= 1 && (
                      <text x={220} y={196} textAnchor="middle" fontSize={13} fill={C.curve}>
                        reducción
                      </text>
                    )}
                    {beat >= 2 && <rect x={290} y={95} width={160} height={100} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={2} />}
                    {beat >= 2 && (
                      <text x={370} y={222} textAnchor="middle" fontSize={13} fill={C.tangent}>
                        ampliación 2:1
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
              <PageHeading eyebrow="Explicar · dividir o multiplicar">Dibujar y leer un plano</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dibujar: una casa de 12 m a 1:100 mide 1200 cm ÷ 100 = 12 cm en el plano.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Leer: un pasillo de 8 cm en un plano a 1:50 mide 8 · 50 = 400 cm, es decir, 4 m.</p>
                    <Note tone="blue">Se acotan siempre las medidas reales.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Paso de medida real a medida del dibujo y al revés">
                    <rect x={60} y={70} width={150} height={60} rx={8} fill={`${C.curve}1f`} stroke={C.curve} />
                    <text x={135} y={105} textAnchor="middle" fontSize={14} fill={C.curve}>
                      real
                    </text>
                    <rect x={280} y={70} width={150} height={60} rx={8} fill={`${C.tangent}1f`} stroke={C.tangent} />
                    <text x={355} y={105} textAnchor="middle" fontSize={14} fill={C.tangent}>
                      dibujo
                    </text>
                    <line x1={214} x2={272} y1={90} y2={90} stroke={C.ink} strokeWidth={1.8} />
                    <path d="M276,90 l-9,-4 l0,8 z" fill={C.ink} />
                    <text x={243} y={82} textAnchor="middle" fontSize={12} fill={C.ink}>
                      ÷ n
                    </text>
                    {beat >= 1 && <line x1={276} x2={218} y1={112} y2={112} stroke={C.derivative} strokeWidth={1.8} />}
                    {beat >= 1 && <path d="M214,112 l9,-4 l0,8 z" fill={C.derivative} />}
                    {beat >= 1 && (
                      <text x={243} y={128} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        · n
                      </text>
                    )}
                    <text x={135} y={170} textAnchor="middle" fontSize={12} fill={C.ink}>
                      casa: 12 m
                    </text>
                    <text x={355} y={170} textAnchor="middle" fontSize={12} fill={C.ink}>
                      12 cm a 1:100
                    </text>
                    {beat >= 1 && (
                      <text x={135} y={200} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        pasillo: 4 m
                      </text>
                    )}
                    {beat >= 1 && (
                      <text x={355} y={200} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        8 cm a 1:50
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Encaja la pared en el A4</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una pared mide 6 m de largo. Elige la escala 1:n con la que se dibuja lo más grande posible sin salirse de un A4 apaisado (297 mm).</p>
                <p className="nb-caption">Arrastra el punto de la escala del denominador n. El rectángulo gris es la hoja.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: escala con la que la pared cabe en el A4">
                  <defs>
                    <clipPath id="tec1-11-clip">
                      <rect x={0} y={0} width={480} height={250} />
                    </clipPath>
                  </defs>
                  <rect x={SX} y={SY} width={SHEET * PX} height={210 * PX * 0.7} fill="#fff" stroke={C.muted} strokeWidth={1.5} />
                  <text x={SX + SHEET * PX} y={SY - 8} textAnchor="end" fontSize={11} fill={C.muted}>
                    A4 apaisado · 297 mm
                  </text>
                  <g clipPath="url(#tec1-11-clip)">
                    <rect x={SX + 4} y={SY + 160 - (WALL_H / state.n) * PX} width={d * PX} height={(WALL_H / state.n) * PX} fill={`${solved ? C.tangent : fits ? C.secant : C.curve}44`} stroke={solved ? C.tangent : fits ? C.ink : C.curve} strokeWidth={2} />
                  </g>
                  <text x={SX + 8} y={SY + 186} fontSize={13} fill={fits ? C.ink : C.curve}>
                    {`pared en el dibujo: ${num(d, 1)} mm`}
                  </text>
                  <text x={SX} y={SY - 8} fontSize={15} fill={solved ? C.tangent : C.ink}>
                    {`escala 1:${state.n}`}
                  </text>
                  <Scale x0={150} y={290} width={228} min={N_MIN} max={N_MAX} step={5} value={state.n} label="denominador n" unit="" color={C.point} onChange={(v) => setState((s) => (s.n === v ? s : { n: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
