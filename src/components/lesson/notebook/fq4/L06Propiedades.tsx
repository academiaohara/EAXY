"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";
import { hsub } from "../svg-sub";
import { Atom, Balloon, Control } from "./laboratorio";

const r2 = (n: number) => Number(n.toFixed(2));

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

type State = { tested: number; i: number; checked: boolean };
const INITIAL: State = { tested: 0, i: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.i === "number" && Number.isInteger(s.i) && s.i >= 0 && s.i < PERIOD3.length;
  const tested = typeof s.tested === "number" && Number.isInteger(s.tested) && s.tested >= 0 && s.tested < 128 ? s.tested : 0;
  return { tested, i: ok ? (s.i as number) : 0, checked: s.checked === true };
};

export function checkIonization(i: number) {
  const x = PERIOD3[i];
  if (i === TARGET) return { ok: true, message: "Conseguido: el cloro, 1251 kJ/mol. Es el más pequeño del periodo: tiene más protones atrayendo a electrones de la misma capa." };
  return { ok: false, message: `Arrancar el electrón del ${x.el} cuesta ${x.ei} kJ/mol. Su radio es ${x.r} pm: hay átomos más pequeños en el periodo, con el electrón más atraído por el núcleo.` };
}

const X = (i: number) => 48 + i * 64;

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
        doubts: [{ id: "pista", label: "Dame una pista", message: "Fíjate en los átomos de la derecha. Hay excepciones a la tendencia general, como el paso del Mg al Al." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-06" title="Propiedades periódicas" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; tres propiedades">Propiedades que se repiten</PageHeading>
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
                    <rect x={14} y={12} width={452} height={296} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={22} width={144} height={22} rx={11} fill={`${C.curve}1c`} stroke={`${C.curve}60`} />
                    <text x={100} y={37} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                      CAPAS Y ATRACCIÓN
                    </text>
                    <Atom x={426} y={50} w={42} h={42} />

                    <circle cx={176} cy={166} r={88} fill={`${C.curve}10`} stroke={C.curve} strokeOpacity={0.65} strokeDasharray="5 4" />
                    <circle cx={176} cy={166} r={60} fill="none" stroke={C.muted} strokeOpacity={0.45} strokeDasharray="3 3" />
                    <circle cx={176} cy={166} r={32} fill="none" stroke={C.muted} strokeOpacity={0.45} strokeDasharray="3 3" />

                    <circle cx={176} cy={134} r={3.5} fill={C.muted} />
                    <circle cx={144} cy={166} r={3.5} fill={C.muted} />
                    <circle cx={176} cy={226} r={3.5} fill={C.muted} />

                    <circle cx={176} cy={166} r={14} fill={C.derivative} stroke="#fffef7" strokeWidth={1.5} />
                    <text x={176} y={170} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#fffef7">
                      +Z
                    </text>

                    <line x1={190} x2={258} y1={166} y2={166} stroke={C.muted} strokeWidth={1.3} />
                    <text x={222} y={158} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                      radio (r)
                    </text>
                    <circle cx={264} cy={166} r={6} fill={C.curve} stroke="#fffef7" strokeWidth={1.5} />
                    <text x={272} y={150} fontSize={11.5} fontWeight={700} fill={C.curve}>
                      {hsub("e⁻ externo")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <Arrow x1={256} y1={182} x2={196} y2={182} color={C.derivative} label="atracción (+Z)" labelSide="below" />
                        <line x1={272} y1={162} x2={322} y2={132} stroke={C.tangent} strokeWidth={2} strokeDasharray="4 3" />
                        <polygon points="328,128 318,130 323,138" fill={C.tangent} />
                        <text x={332} y={132} fontSize={11.5} fontWeight={700} fill={C.tangent}>
                          {hsub("arrancar e⁻ (EI)")}
                        </text>

                        <rect x={306} y={206} width={146} height={84} rx={9} fill="#faf6ec" stroke="#d9d0be" />
                        <text x={318} y={228} fontSize={11.5} fontWeight={700} fill={C.ink}>
                          ↑ protones → atrae más
                        </text>
                        <text x={318} y={250} fontSize={11.5} fontWeight={700} fill={C.ink}>
                          ↑ capas → más lejos
                        </text>
                        <text x={318} y={274} fontSize={10.5} fill={C.muted}>
                          EN: atracción en enlace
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
              <PageHeading eyebrow="Explicar; periodo y grupo">Las tendencias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>En un periodo</strong>, de izquierda a derecha: más protones para la misma capa. El radio suele disminuir y la energía de ionización y la electronegatividad tienden a aumentar.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>En un grupo</strong>, hacia abajo: más capas. El radio suele aumentar y la energía de ionización y la electronegatividad tienden a disminuir.</p>
                    <Note tone="blue">El flúor es el más electronegativo; el helio, el de mayor energía de ionización.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tendencias del radio en la tabla">
                    <rect x={14} y={10} width={452} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <Arrow x1={62} y1={46} x2={342} y2={46} color={C.derivative} label="En un periodo: radio ↓ · EI ↑ · EN ↑" labelSide="above" />

                    <rect x={54} y={66} width={296} height={164} rx={10} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.2} />
                    {[0, 1, 2].map((row) =>
                      [0, 1, 2, 3, 4].map((col) => {
                        const cx = 88 + col * 57;
                        const cy = 96 + row * 52;
                        const r = r2(16 - col * 2.1 + row * 2.8);
                        return <circle key={`${row}-${col}`} cx={cx} cy={cy} r={r} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={1.3} />;
                      }),
                    )}

                    {beat >= 1 && (
                      <g>
                        <Arrow x1={370} y1={76} x2={370} y2={222} color={C.curve} />
                        <text x={384} y={118} fontSize={11.5} fontWeight={700} fill={C.curve}>
                          En un grupo:
                        </text>
                        <text x={384} y={140} fontSize={11.5} fill={C.ink}>
                          radio ↑
                        </text>
                        <text x={384} y={160} fontSize={11.5} fill={C.ink}>
                          EI ↓
                        </text>
                        <text x={384} y={180} fontSize={11.5} fill={C.ink}>
                          EN ↓
                        </text>

                        <rect x={26} y={244} width={428} height={54} rx={10} fill="#faf6ec" stroke="#d9d0be" />
                        <Balloon x={54} y={271} w={30} h={36} />
                        <text x={80} y={275} fontSize={12} fontWeight={700} fill={C.curve}>
                          He: mayor EI
                        </text>
                        <text x={440} y={275} textAnchor="end" fontSize={12} fontWeight={700} fill={C.derivative}>
                          F: mayor electronegatividad
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Arranca el electrón más difícil</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Estos son los átomos del periodo 3 (sin el argón), dibujados a escala. ¿A cuál cuesta más arrancarle su electrón más externo?</p>
                <p className="nb-caption">Pulsa cada átomo para medir la energía necesaria. Compara los resultados y deja seleccionado el que requiera más energía.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: átomo del periodo 3 con mayor energía de ionización">
                  <text x={240} y={24} textAnchor="middle" fill={C.ink} fontSize={16} fontWeight={700}>Primera energía de ionización · kJ/mol</text>
                  <path d="M18 167H462" stroke={C.muted} />
                  {PERIOD3.map(({el, r, ei},i) => {
                    const active = state.i === i;
                    const measured = !!(state.tested & (1 << i));
                    const color = active ? (solved ? C.tangent : C.point) : C.curve;
                    const h = ei / 12;
                    return <g key={el} transform={`translate(${X(i)} 0)`}>
                      <Control label={`Medir ${el}${measured ? ", " + ei + " kJ/mol" : ""}`} act={() => setState(s => ({i, tested:s.tested | (1 << i), checked:false}))}>
                        <rect x={-31} y={32} width={62} height={231} rx={10} stroke={active?color:"none"} fill={active?`${color}0c`:"transparent"}/>
                        {measured && <rect x={-14} width={28} y={167-h} height={h} rx={4} fill={color} opacity={0.76}/>}
                        <text textAnchor="middle" y={measured?159-h:144} fontSize={15} fontWeight={700} fill={color}>{measured?ei:"?"}</text>
                        <circle cy={205} r={r2(r/7)} fill={`${color}20`} stroke={color} strokeWidth={1.6}/>
                        <text y={210} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>{el}</text>
                        <text y={250} textAnchor="middle" fontSize={12} fill={C.ink}>{r} pm</text>
                      </Control>
                    </g>;
                  })}
                  <text x={240} y={294} textAnchor="middle" fontSize={15} fontWeight={700} fill={solved?C.tangent:C.ink}>
                    {PERIOD3[state.i].el} · Z = {11+state.i} · radio {PERIOD3[state.i].r} pm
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
