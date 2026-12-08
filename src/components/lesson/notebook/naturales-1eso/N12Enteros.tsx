"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { LinePoint, Mark, nat, NotebookFigure, NumberLine } from "./shared";

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: -2, b: 7, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: Math.round(num(s.a, -2, -10, 10)),
    b: Math.round(num(s.b, 7, -10, 10)),
    checked: s.checked === true,
  };
};

/** Reto: A y B opuestos y a 10 unidades uno del otro. */
export function checkOpposites(a: number, b: number) {
  const opposite = a === -b;
  const dist = Math.abs(a - b);
  if (opposite && dist === 10)
    return {
      ok: true,
      message: `Conseguido: ${nat(a)} y ${nat(b)} son opuestos. Los dos están a 5 del 0: |${nat(a)}| = |${nat(b)}| = 5.`,
    };
  if (opposite)
    return { ok: false, message: `Son opuestos, pero están a ${dist} unidades. Sepáralos o júntalos sin perder la simetría.` };
  if (dist === 10)
    return { ok: false, message: `Están a 10 unidades, pero no son opuestos: el 0 no queda justo en medio.` };
  return { ok: false, message: `A está a ${Math.abs(a)} del 0 y B a ${Math.abs(b)}. Los opuestos están a la misma distancia, cada uno a un lado.` };
}

export default function N12Enteros() {
  const [state, setState] = useNotebookState("n1e-12", INITIAL, validate);
  const result = state.checked ? checkOpposites(state.a, state.b) : null;

  const pages: NotebookPage[] = [
    {
      title: "Cuando los naturales no bastan",
      beats: 3,
      tutor: {
        say: ["Para decir si estás por encima o por debajo de un punto de referencia hace falta un signo."],
        doubts: [
          {
            id: "signo",
            label: "¿3 y +3 son lo mismo?",
            message: "Sí. Sin signo, un número es positivo.",
          },
          {
            id: "parentesis",
            label: "¿Por qué (−2) va entre paréntesis?",
            message: "Para no juntar dos signos: se escribe 5 + (−2), no 5 + −2.",
          },
        ],
      },
    },
    {
      title: "Valor absoluto",
      beats: 2,
      tutor: {
        say: ["El valor absoluto es la distancia al 0. Una distancia nunca es negativa."],
        doubts: [
          {
            id: "opuestos",
            label: "¿Qué tienen en común los opuestos?",
            message: "El mismo valor absoluto: |−7| = |+7| = 7.",
          },
        ],
      },
    },
    {
      title: "Comparar enteros",
      beats: 3,
      tutor: {
        say: ["En la recta, el mayor es siempre el que está más a la derecha."],
        doubts: [
          {
            id: "veinte",
            label: "¿−20 no es mayor que −8?",
            message: "No. Está más lejos del 0, pero hacia la izquierda: hace más frío a −20 °C que a −8 °C.",
          },
        ],
      },
    },
    {
      title: "Reto: dos opuestos",
      done: result?.ok === true,
      tutor: {
        say: ["Coloca A y B para que sean opuestos y estén a 10 unidades uno del otro."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "El 0 tiene que quedar justo en medio. Si entre los dos hay 10, cada uno está a 5 del 0.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-12"
      title="Los números enteros"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · por debajo del cero">Cuando los naturales no bastan</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">El termómetro marca 8. ¿Ocho grados de calor o de frío?</p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Por encima del 0, los <strong>positivos</strong>: +1, +2, +3… Sin signo también son positivos.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Por debajo, los <strong>negativos</strong>: −1, −2, −3… Un segundo sótano es −2; una deuda de 85 €, −85.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Naturales, sus <strong>opuestos</strong> y el 0 forman los <strong>enteros</strong>, ℤ. El opuesto de 4 es −4: a la misma distancia del 0, al otro lado.
                    </p>
                    <Note tone="green">ℤ = {"{"}…, −3, −2, −1, 0, 1, 2, 3, …{"}"}</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="Recta de los enteros de −8 a 8" min={-8} max={8} tick={1} every={2}>
                    {(line) => (
                      <>
                        <Mark line={line} at={0} />
                        {Array.from({ length: 8 }, (_, k) => (
                          <circle key={`p${k}`} cx={line.x(k + 1)} cy={line.y} r={4} fill={C.curve} />
                        ))}
                        {beat >= 1 &&
                          Array.from({ length: 8 }, (_, k) => <circle key={`n${k}`} cx={line.x(-k - 1)} cy={line.y} r={4} fill={C.derivative} />)}
                        {beat >= 2 && (
                          <>
                            <path d={`M${line.x(-4)},${line.y - 12} Q${line.x(0)},${line.y - 80} ${line.x(4)},${line.y - 12}`} fill="none" stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
                            <Mark line={line} at={4} color={C.curve} />
                            <Mark line={line} at={-4} color={C.derivative} />
                          </>
                        )}
                      </>
                    )}
                  </NumberLine>
                  <p className="nb-caption">Azul: positivos. Rojo: negativos. Naranja: dos opuestos.</p>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · distancia al cero">Valor absoluto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un buceador a 7 m bajo el mar y un globo a 7 m sobre él: en lados opuestos, igual de lejos.</p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El <strong>valor absoluto</strong> es la distancia al 0. Equivale al número sin su signo.
                    </p>
                    <Formula tex="|-7| = 7 \qquad |+7| = 7" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">Dos opuestos tienen el mismo valor absoluto. Un valor absoluto nunca es negativo.</Note>
                  </Reveal>
                  <NotebookFigure src="/lesson/notebook/globo-buceador.png" alt="Globo aerostático sobre el nivel del mar y buceador a la misma distancia por debajo" />
                </div>
                <div>
                  <NumberLine label="Distancias de −7 y de 7 al cero" min={-9} max={9} tick={1} every={3}>
                    {(line) => (
                      <>
                        <line x1={line.x(-7)} x2={line.x(0)} y1={line.y - 30} y2={line.y - 30} stroke={C.derivative} strokeWidth={4} />
                        <text x={line.x(-3.5)} y={line.y - 40} textAnchor="middle" fontSize={15} fill={C.derivative}>
                          7
                        </text>
                        <Mark line={line} at={-7} label="−7" color={C.derivative} above={false} />
                        {beat >= 1 && (
                          <>
                            <line x1={line.x(0)} x2={line.x(7)} y1={line.y - 30} y2={line.y - 30} stroke={C.curve} strokeWidth={4} />
                            <text x={line.x(3.5)} y={line.y - 40} textAnchor="middle" fontSize={15} fill={C.curve}>
                              7
                            </text>
                            <Mark line={line} at={7} label="+7" color={C.curve} above={false} />
                          </>
                        )}
                      </>
                    )}
                  </NumberLine>
                  <p className="nb-caption">Las barras miden la distancia al 0.</p>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · ordenar">Comparar enteros</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">De dos enteros, el mayor es el que queda más a la derecha.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="-8 < 3" />
                    <p className="nb-caption">Cualquier positivo es mayor que cualquier negativo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="-20 < -8" />
                    <p className="nb-caption">|−20| = 20 es mayor que |−8| = 8, pero −20 está más a la izquierda.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Entre negativos, el orden de los valores absolutos se invierte.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="Recta de −25 a 5" min={-25} max={5} tick={1} every={5} height={224}>
                    {(line) => (
                      <>
                        <Mark line={line} at={-8} label="−8" color={C.derivative} />
                        <Mark line={line} at={3} label="3" color={C.curve} />
                        {beat >= 1 && <Mark line={line} at={-20} label="−20" color={C.derivative} />}
                        <path d={`M${line.x(-24)},${line.y + 52} H${line.x(4)}`} stroke={C.tangent} strokeWidth={2} />
                        <path d={`M${line.x(4)},${line.y + 52} l-9,-4 v8 z`} fill={C.tangent} />
                        <text x={line.x(-10)} y={line.y + 74} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          hacia la derecha, mayor
                        </text>
                      </>
                    )}
                  </NumberLine>
                </div>
              </div>
            </>
          );
        const { a, b } = state;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Dos opuestos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Arrastra A y B para que sean opuestos y estén a 10 unidades uno del otro.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <NumberLine label="Reto: recta de −10 a 10" min={-10} max={10} tick={1} every={2}>
                  {(line) => (
                    <>
                      {solved && (
                        <>
                          <line x1={line.x(a)} x2={line.x(0)} y1={line.y - 40} y2={line.y - 40} stroke={C.tangent} strokeWidth={4} />
                          <line x1={line.x(0)} x2={line.x(b)} y1={line.y - 40} y2={line.y - 40} stroke={C.tangent} strokeWidth={4} />
                        </>
                      )}
                      <text x={line.x(a) + (a === b ? -10 : 0)} y={line.y + 50} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                        A
                      </text>
                      <text x={line.x(b) + (a === b ? 10 : 0)} y={line.y + 50} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.secant}>
                        B
                      </text>
                      <LinePoint line={line} at={a} name="A" step={1} onMove={(v) => setState((s) => ({ ...s, a: v, checked: false }))} />
                      <LinePoint line={line} at={b} name="B" step={1} color={C.secant} onMove={(v) => setState((s) => ({ ...s, b: v, checked: false }))} />
                    </>
                  )}
                </NumberLine>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
