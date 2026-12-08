"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 1.º Bachillerato · 02 Sistema periódico · 2. Propiedades periódicas. */

/**
 * Serie isoelectrónica del neón (10 electrones). Radios iónicos en pm (Shannon).
 * El Ne (Z = 10) es un átomo neutro, no un ion: no tiene radio iónico.
 */
export const SERIES: Record<number, { ion: string; r: number } | null> = {
  7: { ion: "N³⁻", r: 146 },
  8: { ion: "O²⁻", r: 140 },
  9: { ion: "F⁻", r: 133 },
  10: null,
  11: { ion: "Na⁺", r: 102 },
  12: { ion: "Mg²⁺", r: 72 },
  13: { ion: "Al³⁺", r: 53 },
};
/** Reto: el catión de la serie que mide la mitad que el O²⁻ (70 pm) → Mg²⁺ (72 pm). */
export const REF_Z = 8;
export const TARGET_Z = 12;
export const halfOfRef = () => (SERIES[REF_Z] as { r: number }).r / 2;

type State = { z: number; checked: boolean };
const INITIAL: State = { z: 7, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.z === "number" && Number.isInteger(s.z) && s.z >= 7 && s.z <= 13;
  return { z: ok ? (s.z as number) : 7, checked: s.checked === true };
};

export function checkHalf(z: number) {
  const it = SERIES[z];
  if (!it) return { ok: false, message: "Con Z = 10 tienes el neón, un átomo neutro: no es un ion de la serie." };
  if (z < 10) return { ok: false, message: `${it.ion} es un anión (${it.r} pm): tiene menos protones que electrones y es grande. Busca entre los cationes.` };
  if (z === TARGET_Z) return { ok: true, message: `Conseguido: Mg²⁺ mide 72 pm, casi la mitad de los 140 pm del O²⁻. Con los mismos 10 electrones, 12 protones los atraen mucho más que 8.` };
  return { ok: false, message: `${it.ion} mide ${it.r} pm y la mitad del O²⁻ son 70 pm. ${it.r > 70 ? "Aún es grande: añade protones." : "Se ha quedado corto: quita protones."}` };
}

/** Escala de dibujo: 1 pm = 0,55 px de radio. */
const PX = 0.55;

/** Radios atómicos (pm) del periodo 2 y del grupo 1. */
const PERIOD2 = [
  { s: "Li", r: 152 },
  { s: "Be", r: 112 },
  { s: "B", r: 85 },
  { s: "C", r: 77 },
  { s: "N", r: 75 },
  { s: "O", r: 73 },
  { s: "F", r: 72 },
];
const GROUP1 = [
  { s: "Li", r: 152 },
  { s: "Na", r: 186 },
  { s: "K", r: 227 },
];

export default function L06Propiedades() {
  const [state, setState] = useNotebookState("fq1b-06", INITIAL, validate);
  const result = state.checked ? checkHalf(state.z) : null;
  const solved = result?.ok === true;
  const it = SERIES[state.z];

  const pages: NotebookPage[] = [
    {
      title: "Carga nuclear efectiva y radio",
      beats: 2,
      tutor: {
        say: ["El electrón externo no siente toda la carga del núcleo: los electrones internos la apantallan."],
        doubts: [{ id: "periodo", label: "¿Por qué encoge el átomo hacia la derecha?", message: "Se añaden protones pero los electrones van a la misma capa: apantallan poco y la carga efectiva crece, así que tira más de ellos." }],
      },
    },
    {
      title: "Ionización, afinidad y electronegatividad",
      beats: 2,
      tutor: {
        say: ["Las propiedades que miden lo fuerte que el átomo retiene o atrae electrones crecen hacia arriba y a la derecha."],
        doubts: [{ id: "irreg", label: "¿Por qué el Be ioniza más que el B?", message: "El electrón que pierde el B está solo en el 2p, más alto en energía que el 2s lleno del Be: cuesta menos arrancarlo." }],
      },
    },
    {
      title: "Encoge el ion a la mitad",
      done: solved,
      tutor: {
        say: ["Todos los iones de la serie tienen 10 electrones, como el neón. Cambia el número de protones y busca el catión que mide la mitad que el O²⁻."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Más protones, mismos electrones: el ion encoge. La mitad de 140 pm son 70 pm." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-06" title="Propiedades periódicas" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · Zef y apantallamiento">Carga nuclear efectiva y radio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La carga nuclear efectiva es la que siente el electrón externo: la del núcleo menos el apantallamiento de los internos.</p>
                    <Formula tex="Z_{\text{ef}} = Z - S" />
                    <p>En un periodo, Zef crece y el átomo se contrae.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En un grupo, cada elemento tiene una capa más: el átomo crece hacia abajo.</p>
                    <Note tone="blue">Radio atómico: disminuye hacia la derecha y aumenta hacia abajo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Radios atómicos del periodo 2 y del grupo 1">
                    {PERIOD2.map((a, i) => (
                      <g key={a.s}>
                        <circle cx={150 + i * 50} cy={70} r={a.r * 0.14} fill={`${C.curve}33`} stroke={C.curve} />
                        <text x={150 + i * 50} y={110} textAnchor="middle" fontSize={11} fill={C.ink}>
                          {a.s}
                        </text>
                      </g>
                    ))}
                    <Arrow x1={150} y1={125} x2={450} y2={125} color={C.derivative} />
                    <text x={300} y={142} textAnchor="middle" fontSize={11} fill={C.derivative}>
                      Zef crece: el radio baja
                    </text>
                    {beat >= 1 &&
                      GROUP1.slice(1).map((a, i) => (
                        <g key={a.s}>
                          <circle cx={150} cy={190 + i * 70} r={a.r * 0.14} fill={`${C.secant}33`} stroke={C.secant} />
                          <text x={190} y={194 + i * 70} fontSize={11} fill={C.ink}>
                            {a.s}
                          </text>
                        </g>
                      ))}
                    {beat >= 1 && <Arrow x1={70} y1={70} x2={70} y2={280} color={C.secant} />}
                    {beat >= 1 && (
                      <text x={60} y={180} textAnchor="end" fontSize={11} fill={C.secant} transform="rotate(-90 60 180)">
                        una capa más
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
              <PageHeading eyebrow="Explicar · tendencias en la tabla">Ionización, afinidad y electronegatividad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Energía de ionización</strong>: la mínima para arrancar un electrón al átomo gaseoso. <strong>Afinidad electrónica</strong>: la que se libera al captar uno; máxima en los halógenos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Electronegatividad</strong>: tendencia a atraer los electrones de un enlace. El flúor es el máximo, 3,98. El carácter metálico va al revés.</p>
                    <Note tone="blue">Las tres crecen hacia arriba y a la derecha; el carácter metálico, hacia abajo y a la izquierda.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tendencias de las propiedades periódicas en la tabla">
                    <rect x={90} y={70} width={300} height={170} fill="#fffef7" stroke={C.muted} />
                    <text x={104} y={90} fontSize={13} fill={C.muted}>
                      tabla periódica
                    </text>
                    <Arrow x1={110} y1={208} x2={362} y2={84} color={C.derivative} />
                    <text x={380} y={60} textAnchor="middle" fontSize={12} fill={C.derivative}>
                      ionización, afinidad, EN
                    </text>
                    <circle cx={378} cy={82} r={8} fill={C.derivative} />
                    <text x={410} y={100} fontSize={12} fill={C.ink}>
                      F
                    </text>
                    {beat >= 1 && <Arrow x1={374} y1={104} x2={122} y2={230} color={C.curve} />}
                    {beat >= 1 && (
                      <text x={90} y={268} fontSize={12} fill={C.curve}>
                        carácter metálico (Cs)
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Encoge el ion a la mitad</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Los iones de la serie del neón tienen todos 10 electrones. Busca el catión que mide la mitad que el O²⁻ (140 pm).</p>
                <p className="nb-caption">Arrastra el punto de la escala de protones: el ion cambia de tamaño. La línea discontinua marca la mitad del O²⁻.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: radio de los iones con 10 electrones">
                  <circle cx={110} cy={130} r={140 * PX} fill={`${C.muted}22`} stroke={C.muted} />
                  <text x={110} y={134} textAnchor="middle" fontSize={14} fill={C.ink}>
                    O²⁻
                  </text>
                  <text x={110} y={228} textAnchor="middle" fontSize={11} fill={C.muted}>
                    140 pm
                  </text>
                  <circle cx={330} cy={130} r={halfOfRef() * PX} fill="none" stroke={C.muted} strokeDasharray="4 4" />
                  {it ? (
                    <g>
                      <circle cx={330} cy={130} r={it.r * PX} fill={solved ? `${C.tangent}33` : `${C.curve}33`} stroke={solved ? C.tangent : C.curve} strokeWidth={2} />
                      <text x={330} y={134} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.ink}>
                        {it.ion}
                      </text>
                      <text x={330} y={228} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {`${it.r} pm`}
                      </text>
                    </g>
                  ) : (
                    <text x={330} y={228} textAnchor="middle" fontSize={12} fill={C.muted}>
                      Ne: átomo neutro, no es un ion
                    </text>
                  )}
                  <Scale x0={150} y={280} width={210} min={7} max={13} step={1} value={state.z} label="protones" unit="" color={C.derivative} onChange={(v) => setState((s) => (s.z === v ? s : { z: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
