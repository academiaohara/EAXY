"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";

import { Arrow } from "../fq2/fuerzas";
import { AtomoSketch, ImanElectronesSketch, ReglaLapizSketch } from "./tema2-sketches";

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
/** Reto: el catión de la serie cuyo radio más se aproxima a la mitad del radio del O²⁻ (70 pm) → Mg²⁺ (72 pm). */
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
  if (z < 10)
    return { ok: false, message: `${it.ion} es un anión (${it.r} pm): tiene menos protones que electrones y es grande. Busca entre los cationes.` };
  if (z === TARGET_Z)
    return {
      ok: true,
      message: `Conseguido: Mg²⁺ mide 72 pm, casi la mitad de los 140 pm del O²⁻. Con los mismos 10 electrones, 12 protones los atraen mucho más que 8.`,
    };
  return {
    ok: false,
    message: `${it.ion} mide ${it.r} pm y la mitad del O²⁻ son 70 pm. ${it.r > 70 ? "Aún es grande: añade protones." : "Se ha quedado corto: quita protones."}`,
  };
}

/** Escala de dibujo: 1 pm = 0,48 px de radio. */
const PX = 0.48;
const Z_LIST = [7, 8, 9, 10, 11, 12, 13] as const;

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
  const selectZ = (v: number) => setState((s) => (s.z === v ? s : { z: v, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Carga nuclear efectiva y radio",
      beats: 2,
      tutor: {
        say: ["El electrón externo no siente toda la carga del núcleo: los electrones internos la apantallan."],
        doubts: [
          {
            id: "periodo",
            label: "¿Por qué encoge el átomo hacia la derecha?",
            message:
              "Se añaden protones pero los electrones van a la misma capa: apantallan poco y la carga efectiva crece, así que tira más de ellos.",
          },
        ],
      },
    },
    {
      title: "Ionización, afinidad y electronegatividad",
      beats: 2,
      tutor: {
        say: ["Las propiedades que miden lo fuerte que el átomo retiene o atrae electrones crecen hacia arriba y a la derecha."],
        doubts: [
          {
            id: "irreg",
            label: "¿Por qué el Be ioniza más que el B?",
            message: "El electrón que pierde el B está solo en el 2p, más alto en energía que el 2s lleno del Be: cuesta menos arrancarlo.",
          },
        ],
      },
    },
    {
      title: "Encoge el ion a la mitad",
      done: solved,
      tutor: {
        say: [
          "Todos los iones de la serie tienen 10 electrones, como el neón. Cambia el número de protones y busca el catión cuyo radio más se aproxima a la mitad del radio del O²⁻.",
        ],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Más protones, mismos electrones: el ion encoge. La mitad de 140 pm son 70 pm." }],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq1b-06"
      title="Propiedades periódicas"
      level="Física y Química; 1.º Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; Zef y apantallamiento">Carga nuclear efectiva y radio</PageHeading>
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
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={226} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={145} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      Radio atómico (pm): periodo 2 y grupo 1
                    </text>

                    {PERIOD2.map((a, i) => (
                      <g key={a.s}>
                        <circle cx={124 + i * 52} cy={78} r={a.r * 0.14} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={1.5} />
                        <text x={124 + i * 52} y={114} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.ink}>
                          {a.s}
                        </text>
                        <text x={124 + i * 52} y={127} textAnchor="middle" fontSize={9.5} fill={C.muted}>
                          {a.r}
                        </text>
                      </g>
                    ))}
                    <Arrow x1={124} y1={140} x2={436} y2={140} color={C.derivative} />
                    <rect x={198} y={146} width={164} height={20} rx={9} fill="#fffef7" stroke={C.derivative} />
                    <text x={280} y={160} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.derivative}>
                      Zef crece: el radio disminuye
                    </text>

                    {beat >= 1 && (
                      <g>
                        {GROUP1.slice(1).map((a, i) => (
                          <g key={a.s}>
                            <circle cx={124} cy={198 + i * 68} r={a.r * 0.14} fill={`${C.secant}33`} stroke={C.secant} strokeWidth={1.5} />
                            <text x={166} y={202 + i * 68} fontSize={12} fontWeight={700} fill={C.ink}>
                              {`${a.s} (${a.r} pm)`}
                            </text>
                          </g>
                        ))}
                        <Arrow x1={62} y1={78} x2={62} y2={276} color={C.secant} />
                        <text x={50} y={182} textAnchor="end" fontSize={11} fontWeight={600} fill={C.secant} transform="rotate(-90 50 182)">
                          una capa más
                        </text>
                        <AtomoSketch x={338} y={232} w={54} />
                        <ReglaLapizSketch x={412} y={248} w={50} />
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
              <PageHeading eyebrow="Explicar; tendencias en la tabla">Ionización, afinidad y electronegatividad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Energía de ionización</strong>: la mínima para arrancar un electrón al átomo gaseoso.{" "}
                      <strong>Afinidad electrónica</strong>: la que se libera al captar uno; máxima en los halógenos.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Electronegatividad</strong>: tendencia a atraer los electrones de un enlace. El flúor es el máximo, 3,98. El carácter
                      metálico va al revés.
                    </p>
                    <Note tone="blue">Las tres crecen hacia arriba y a la derecha; el carácter metálico, hacia abajo y a la izquierda.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tendencias de las propiedades periódicas en la tabla">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <polygon
                      points="74,64 114,64 114,108 264,108 264,64 388,64 388,242 74,242"
                      fill="#fffef7"
                      stroke="#d9d0be"
                      strokeWidth={1.8}
                      strokeLinejoin="round"
                    />
                    <text x={218} y={232} textAnchor="middle" fontSize={12} fill={C.muted}>
                      tabla periódica
                    </text>

                    <Arrow x1={96} y1={212} x2={346} y2={82} color={C.derivative} />
                    <rect x={236} y={26} width={172} height={24} rx={11} fill="#fffef7" stroke={C.derivative} />
                    <text x={322} y={42} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                      ionización, afinidad, EN
                    </text>
                    <circle cx={366} cy={78} r={11} fill={C.derivative} stroke="#fffef7" strokeWidth={1.5} />
                    <text x={366} y={82} textAnchor="middle" fontSize={12} fontWeight={700} fill="#fffef7">
                      F
                    </text>
                    <text x={402} y={82} fontSize={11} fontWeight={600} fill={C.ink}>
                      3,98
                    </text>
                    <ImanElectronesSketch x={418} y={156} w={52} />

                    {beat >= 1 && (
                      <g>
                        <Arrow x1={356} y1={104} x2={106} y2={230} color={C.curve} />
                        <circle cx={88} cy={234} r={11} fill={C.curve} stroke="#fffef7" strokeWidth={1.5} />
                        <text x={88} y={238} textAnchor="middle" fontSize={11} fontWeight={700} fill="#fffef7">
                          Cs
                        </text>
                        <rect x={80} y={262} width={178} height={24} rx={11} fill="#fffef7" stroke={C.curve} />
                        <text x={169} y={278} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.curve}>
                          carácter metálico (máx. Cs)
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Encoge el ion a la mitad</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Todas las especies de esta serie tienen 10 electrones. Busca el catión cuyo radio más se aproxima a la mitad del radio del O²⁻ (140
                  pm).
                </p>
                <p className="nb-caption">Elige una especie. El círculo discontinuo marca el radio de referencia de 70 pm.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: radio de los iones con 10 electrones">
                  {Z_LIST.map((zVal, idx) => {
                    const entry = SERIES[zVal];
                    const chipW = 58;
                    const gap = 6;
                    const bx = 19 + idx * (chipW + gap);
                    const active = state.z === zVal;
                    return (
                      <g
                        key={zVal}
                        role="button"
                        tabIndex={0}
                        aria-label={`Elegir Z = ${zVal}`}
                        style={{ cursor: "pointer" }}
                        onClick={() => selectZ(zVal)}
                        onKeyDown={(ev: KeyboardEvent) => {
                          if (ev.key === "Enter" || ev.key === " ") {
                            ev.preventDefault();
                            selectZ(zVal);
                          }
                        }}
                      >
                        <rect
                          x={bx}
                          y={10}
                          width={chipW}
                          height={32}
                          rx={8}
                          fill={active ? `${C.derivative}22` : "#fffef7"}
                          stroke={active ? C.derivative : "#d9d0be"}
                          strokeWidth={active ? 1.8 : 1.2}
                        />
                        <text
                          x={bx + chipW / 2}
                          y={30}
                          textAnchor="middle"
                          fontSize={12}
                          fontWeight={active ? 700 : 500}
                          fill={active ? C.derivative : C.ink}
                        >
                          {hsub(entry ? entry.ion : "Ne")}
                        </text>
                      </g>
                    );
                  })}

                  <rect x={14} y={50} width={196} height={204} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <text x={112} y={70} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                    Referencia (8 p⁺ · 10 e⁻)
                  </text>
                  <circle cx={112} cy={148} r={140 * PX} fill={`${C.muted}22`} stroke={C.muted} strokeWidth={1.5} />
                  <text x={112} y={152} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                    {hsub("O²⁻")}
                  </text>
                  <rect x={44} y={228} width={136} height={20} rx={8} fill="#fffef7" stroke="#d9d0be" />
                  <text x={112} y={242} textAnchor="middle" fontSize={11} fill={C.muted}>
                    140 pm (meta ≈ 70 pm)
                  </text>

                  <rect x={220} y={50} width={246} height={204} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <text x={343} y={70} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                    {`Especie actual (${state.z} p⁺ · 10 e⁻)`}
                  </text>
                  <circle cx={343} cy={148} r={halfOfRef() * PX} fill="none" stroke={C.muted} strokeDasharray="4 4" strokeWidth={1.5} />
                  {it ? (
                    <g>
                      <circle
                        cx={343}
                        cy={148}
                        r={it.r * PX}
                        fill={solved ? `${C.tangent}33` : `${C.curve}33`}
                        stroke={solved ? C.tangent : C.curve}
                        strokeWidth={2.2}
                      />
                      <text x={343} y={153} textAnchor="middle" fontSize={15} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                        {hsub(it.ion)}
                      </text>
                      <rect x={248} y={228} width={190} height={20} rx={8} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} />
                      <text x={343} y={242} textAnchor="middle" fontSize={11} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                        {`${it.r} pm (${Math.round((it.r / 140) * 100)} % del O²⁻)`}
                      </text>
                    </g>
                  ) : (
                    <g>
                      <rect x={240} y={136} width={206} height={26} rx={9} fill="#fffef7" stroke={C.curve} />
                      <text x={343} y={153} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                        Ne: átomo neutro (no es ion)
                      </text>
                    </g>
                  )}

                  <rect x={28} y={269} width={424} height={36} rx={10} fill={C.derivative + "10"} />
                  <text x={240} y={292} fontSize={14} textAnchor="middle" fill={C.ink}>
                    {it
                      ? `Diferencia respecto a 70 pm  ·  ${Math.abs(it.r - 70)} pm ${it.r > 70 ? "por encima" : "por debajo"}`
                      : "Elige una especie con carga positiva"}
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
