"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 4.º ESO · 02 El átomo y la tabla periódica · 3. Propiedades periódicas. */

/** Periodo 3 sin el argón: símbolo, radio atómico (pm) y primera energía de ionización (kJ/mol). */
export const PERIOD3 = [
  { el: "Na", r: 186, ei: 496 },
  { el: "Mg", r: 160, ei: 738 },
  { el: "Al", r: 143, ei: 578 },
  { el: "Si", r: 117, ei: 787 },
  { el: "P", r: 110, ei: 1012 },
  { el: "S", r: 104, ei: 1000 },
  { el: "Cl", r: 99, ei: 1251 },
];
/** Reto: elegir el elemento al que más cuesta arrancarle un electrón (el cloro). */
export const TARGET = PERIOD3.reduce((best, x, i) => (x.ei > PERIOD3[best].ei ? i : best), 0);

type State = { i: number; checked: boolean };
const INITIAL: State = { i: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.i === "number" && Number.isInteger(s.i) && s.i >= 0 && s.i < PERIOD3.length;
  return { i: ok ? (s.i as number) : 0, checked: s.checked === true };
};

export function checkIonization(i: number) {
  const x = PERIOD3[i];
  if (i === TARGET) return { ok: true, message: "Conseguido: el cloro, 1251 kJ/mol. Es el más pequeño del periodo: tiene más protones atrayendo a electrones de la misma capa." };
  return { ok: false, message: `Arrancar el electrón del ${x.el} cuesta ${x.ei} kJ/mol. Su radio es ${x.r} pm: hay átomos más pequeños en el periodo, con el electrón más atraído por el núcleo.` };
}

const X = (i: number) => 70 + i * 57;

export default function L06Propiedades() {
  const [state, setState] = useNotebookState("fq4-06", INITIAL, validate);
  const result = state.checked ? checkIonization(state.i) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Propiedades que se repiten",
      beats: 2,
      tutor: {
        say: ["El radio, la energía de ionización y la electronegatividad varían de forma regular en la tabla."],
        doubts: [{ id: "carga", label: "¿Qué es la carga nuclear efectiva?", message: "Lo que atrae de verdad el núcleo a los electrones externos, descontando el apantallamiento de los electrones internos." }],
      },
    },
    {
      title: "Las tendencias",
      beats: 2,
      tutor: {
        say: ["En un periodo, el radio baja y la energía de ionización sube; en un grupo, al revés."],
        doubts: [{ id: "ion", label: "¿Un ion es más grande o más pequeño?", message: "Un catión es más pequeño que su átomo (pierde electrones); un anión, más grande (los gana)." }],
      },
    },
    {
      title: "Arranca el electrón más difícil",
      done: solved,
      tutor: {
        say: ["En el periodo 3 (sin el argón), ¿a qué átomo cuesta más arrancarle su electrón más externo?"],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cuanto más pequeño es el átomo, más cerca y más atraído por el núcleo está el electrón externo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-06" title="Propiedades periódicas" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · tres propiedades">Propiedades que se repiten</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Radio atómico</strong>: el tamaño del átomo. <strong>Energía de ionización</strong>: lo que cuesta arrancar el electrón más externo. <strong>Electronegatividad</strong>: la tendencia a atraer los electrones de un enlace.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Dependen de dos cosas: lo que atrae el núcleo a los electrones externos (carga nuclear efectiva) y lo lejos que están (número de capas).</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Átomo con su electrón externo y el núcleo">
                    <circle cx={200} cy={160} r={90} fill={`${C.curve}12`} stroke={C.muted} strokeDasharray="4 4" />
                    <circle cx={200} cy={160} r={12} fill={C.derivative} />
                    <circle cx={290} cy={160} r={6} fill={C.curve} />
                    <line x1={212} x2={284} y1={160} y2={160} stroke={C.muted} />
                    <text x={248} y={150} textAnchor="middle" fontSize={12} fill={C.muted}>
                      radio
                    </text>
                    {beat >= 1 && <Arrow x1={284} y1={180} x2={220} y2={180} color={C.derivative} label="atracción" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · periodo y grupo">Las tendencias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>En un periodo</strong>, de izquierda a derecha: más protones para la misma capa. El radio disminuye; la energía de ionización y la electronegatividad aumentan.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>En un grupo</strong>, hacia abajo: más capas. El radio aumenta; la energía de ionización y la electronegatividad disminuyen.</p>
                    <Note tone="blue">El flúor es el más electronegativo; el helio, el de mayor energía de ionización.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tendencias del radio en la tabla">
                    <rect x={90} y={60} width={300} height={200} fill={`${C.muted}12`} stroke={C.ink} />
                    <Arrow x1={110} y1={40} x2={370} y2={40} color={C.derivative} label="radio ↓" />
                    {beat >= 1 && <Arrow x1={410} y1={80} x2={410} y2={240} color={C.curve} label="radio ↑" />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Arranca el electrón más difícil</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Estos son los átomos del periodo 3 (sin el argón), dibujados a escala. ¿A cuál cuesta más arrancarle su electrón más externo?</p>
                <p className="nb-caption">Arrastra la flecha bajo el átomo que elijas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: átomo del periodo 3 con mayor energía de ionización">
                  {PERIOD3.map((x, i) => (
                    <g key={x.el}>
                      <circle cx={X(i)} cy={130} r={x.r / 7} fill={state.i === i ? (solved ? `${C.tangent}55` : `${C.point}33`) : `${C.curve}22`} stroke={C.curve} />
                      <text x={X(i)} y={135} textAnchor="middle" fontSize={13} fill={C.ink}>
                        {x.el}
                      </text>
                      <text x={X(i)} y={180} textAnchor="middle" fontSize={10} fill={C.muted}>
                        {`${x.r} pm`}
                      </text>
                    </g>
                  ))}
                  <text x={240} y={260} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.ink}>
                    {solved ? `${PERIOD3[state.i].el}: ${PERIOD3[state.i].ei} kJ/mol` : `elegido: ${PERIOD3[state.i].el}`}
                  </text>
                  <path d={`M${X(state.i)},${200} l-8,14 h16 z`} fill={C.point} />
                  <DraggablePoint
                    x={X(state.i)}
                    y={225}
                    label={`Elegido: ${PERIOD3[state.i].el}`}
                    color={C.point}
                    step={57}
                    onMove={(mx) => {
                      const i = Math.max(0, Math.min(PERIOD3.length - 1, Math.round((mx - X(0)) / 57)));
                      setState((s) => (s.i === i ? s : { i, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
