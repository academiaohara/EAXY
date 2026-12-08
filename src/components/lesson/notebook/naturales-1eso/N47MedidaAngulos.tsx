"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { NotebookFigure } from "./shared";
import { AngleArc, Protractor, Ray } from "./geo";

/** Reto: 20° 45′ + 30° 50′ + 10° 40′ = 60° 135′, que hay que escribir bien. */
type State = { deg: number; min: number; checked: boolean };
const INITIAL: State = { deg: 60, min: 135, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const deg = Math.round(num(s.deg, 60, 0, 70));
  const min = Math.round(num(s.min, 135, 0, 600));
  return deg * 60 + min === 60 * 60 + 135 ? { deg, min, checked: s.checked === true } : INITIAL;
};

export function checkAngle(deg: number, min: number) {
  if (min < 60) return { ok: true, message: `Conseguido: 60° 135′ = ${deg}° ${min}′. Cada 60′ son 1°.` };
  if (min === 60) return { ok: false, message: "60′ forman un grado entero: cámbialos por 1°." };
  return { ok: false, message: `${min}′ son más de 60′: todavía se puede cambiar 60′ por 1°.` };
}

/** Grados como fichas y minutos como casillas de 60 (cada fila de 10). */
function DegMin({ deg, min, y = 40, xDeg = 40, xMin = 150 }: { deg: number; min: number; y?: number; xDeg?: number; xMin?: number }) {
  const blocks = Math.ceil(min / 60) || 1;
  return (
    <g>
      <text x={xDeg} y={y} fontSize={15} fontWeight={600} fill={C.curve}>
        {deg}°
      </text>
      <text x={xMin} y={y} fontSize={15} fontWeight={600} fill={C.secant}>
        {min}′
      </text>
      {Array.from({ length: blocks }, (_, b) => (
        <g key={b}>
          {Array.from({ length: 60 }, (_, k) => {
            const on = b * 60 + k < min;
            return (
              <rect
                key={k}
                x={xMin + b * 105 + (k % 10) * 10}
                y={y + 14 + Math.floor(k / 10) * 10}
                width={9}
                height={9}
                fill={on ? (b === 0 ? `${C.secant}aa` : `${C.derivative}aa`) : "#fffef7"}
                stroke="#264e8233"
              />
            );
          })}
        </g>
      ))}
    </g>
  );
}

export default function N47MedidaAngulos() {
  const [state, setState] = useNotebookState("n1e-47", INITIAL, validate);
  const result = state.checked ? checkAngle(state.deg, state.min) : null;

  const pages: NotebookPage[] = [
    {
      title: "Grados, minutos y segundos",
      beats: 2,
      tutor: {
        say: ["El grado se divide en 60 minutos, y el minuto en 60 segundos. Por eso se llama sexagesimal."],
        doubts: [
          {
            id: "babilonia",
            label: "¿Por qué de 60 en 60?",
            message: "Viene de los babilonios, astrónomos que contaban en base 60.",
          },
        ],
      },
    },
    {
      title: "Medir con el transportador",
      beats: 2,
      tutor: {
        say: ["El centro del transportador va en el vértice y el 0 sobre uno de los lados. Se lee donde pasa el otro lado."],
        doubts: [
          {
            id: "escala",
            label: "¿Qué escala leo?",
            message: "La que empieza en 0 sobre el lado en el que has apoyado el transportador.",
          },
        ],
      },
    },
    {
      title: "Sumar ángulos",
      beats: 3,
      tutor: {
        say: ["Se suman minutos con minutos y grados con grados. Si los minutos pasan de 60, cada 60 son 1°."],
        doubts: [
          {
            id: "segundos",
            label: "¿Y con segundos?",
            message: "Igual: cada 60″ son 1′, y se empieza por los segundos.",
          },
        ],
      },
    },
    {
      title: "Restar ángulos",
      beats: 2,
      tutor: {
        say: ["Si arriba hay menos minutos que abajo, se cambia 1° por 60′ antes de restar."],
        doubts: [
          {
            id: "multiplicar",
            label: "¿Y multiplicar o dividir?",
            message: "Igual de cuidadosos con los 60: 3 · 25° 30′ = 75° 90′ = 76° 30′.",
          },
        ],
      },
    },
    {
      title: "Reto: escribe bien el ángulo",
      done: result?.ok === true,
      tutor: {
        say: ["20° 45′ + 30° 50′ + 10° 40′ da 60° 135′. Haz canjes hasta escribirlo bien."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "135′ tiene dos veces 60′.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-47"
      title="Medida de ángulos"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el sistema sexagesimal">Grados, minutos y segundos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un ángulo recto mide 90 grados: 90°.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="1^\circ = 60′ \qquad 1′ = 60″" />
                    <Note tone="green">De 60 en 60, como las horas, los minutos y los segundos del reloj.</Note>
                  </Reveal>
                  <NotebookFigure src="/lesson/notebook/reloj-grado.png" alt="Reloj analógico con lupa mostrando divisiones de sesenta en sesenta" />
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un grado dividido en sesenta minutos">
                    <Ray x={60} y={260} deg={0} len={200} />
                    <Ray x={60} y={260} deg={90} len={200} />
                    <AngleArc x={60} y={260} from={0} to={90} r={40} color={C.tangent} />
                    <text x={110} y={210} fontSize={16} fill={C.tangent}>
                      90°
                    </text>
                    {beat >= 1 && <DegMin deg={1} min={60} y={60} xDeg={105} xMin={170} />}
                  </svg>
                  <p className="nb-caption">{beat >= 1 ? "Un grado son 60 casillas de minuto." : "Un ángulo recto."}</p>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · el instrumento">Medir con el transportador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El centro en el vértice; la línea del 0 sobre un lado.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El otro lado pasa por la marca de 52°: el ángulo mide 52°.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Transportador midiendo un ángulo de 52 grados">
                    <Protractor x={240} y={270} r={190} />
                    <Ray x={240} y={270} deg={0} len={210} color={C.ink} />
                    <Ray x={240} y={270} deg={52} len={210} color={beat >= 1 ? C.secant : C.ink} />
                    {beat >= 1 && <AngleArc x={240} y={270} from={0} to={52} r={46} label="52°" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · canjes de 60">Sumar ángulos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="35^\circ\,48′ + 24^\circ\,27′" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Grados con grados y minutos con minutos:</p>
                    <Formula tex="= 59^\circ\,75′" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>75′ = 60′ + 15′ = 1° 15′:</p>
                    <Formula tex="= 60^\circ\,15′" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Minutos que pasan de sesenta">
                    {beat === 0 ? (
                      <>
                        <DegMin deg={35} min={48} y={50} />
                        <DegMin deg={24} min={27} y={170} />
                      </>
                    ) : (
                      <DegMin deg={beat >= 2 ? 60 : 59} min={beat >= 2 ? 15 : 75} y={60} />
                    )}
                  </svg>
                  <p className="nb-caption">
                    {beat === 0
                      ? "Los dos ángulos antes de juntarlos."
                      : beat === 1
                        ? "Rojo: los minutos que pasan de 60. Se canjean por un grado."
                        : "Tras el canje: 60° y 15′, sin pasar de 60′."}
                  </p>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar · pedir prestado">Restar ángulos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="50^\circ\,20′ - 25^\circ\,45′" />
                    <p>20′ no llegan para quitar 45′.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se cambia 1° por 60′:</p>
                    <Formula tex="49^\circ\,80′ - 25^\circ\,45′ = 24^\circ\,35′" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cambiar un grado por sesenta minutos">
                    <DegMin deg={beat >= 1 ? 49 : 50} min={beat >= 1 ? 80 : 20} y={60} />
                  </svg>
                </div>
              </div>
            </>
          );
        const { deg, min } = state;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Escribe bien el ángulo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">20° 45′ + 30° 50′ + 10° 40′ = 60° 135′. Haz canjes hasta que el ángulo quede bien escrito.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" disabled={min < 60} onClick={() => setState((s) => ({ deg: s.deg + 1, min: s.min - 60, checked: false }))}>
                    Cambiar 60′ por 1°
                  </button>
                  <button type="button" disabled={deg < 1 || min + 60 > 180} onClick={() => setState((s) => ({ deg: s.deg - 1, min: s.min + 60, checked: false }))}>
                    Cambiar 1° por 60′
                  </button>
                </div>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: grados y minutos">
                  <DegMin deg={deg} min={min} y={60} />
                  <text x={240} y={260} textAnchor="middle" fontSize={26} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                    {deg}° {min}′
                  </text>
                </svg>
                <p className="nb-caption">Cada bloque de 60 casillas es un grado. Rojo: los minutos de más.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
