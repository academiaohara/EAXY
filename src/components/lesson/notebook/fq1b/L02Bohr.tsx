"use client";

import type { ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { Wave } from "../fq2/luz";
import { plainRelation } from "../format";

/** Física y Química 1.º Bachillerato · 01 Estructura atómica · 2. Espectros atómicos y modelo de Bohr. */

/** Reto: el electrón del hidrógeno está en n = 3 y emite la raya roja de 656 nm. ¿A qué nivel baja? → n = 2 (serie de Balmer). */
export const START = 3;
/** h · c en eV · nm. */
export const HC = 1240;

type State = { nf: number; checked: boolean };
const INITIAL: State = { nf: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.nf === "number" && Number.isInteger(s.nf) && s.nf >= 1 && s.nf <= 4;
  return { nf: ok ? (s.nf as number) : 1, checked: s.checked === true };
};

/** Energía (eV) del nivel n del hidrógeno. */
export const levelEV = (n: number) => -13.6 / n ** 2;
/** Energía (eV) del fotón emitido al bajar de ni a nf (positiva si baja). */
export const photonEV = (nf: number, ni = START) => levelEV(ni) - levelEV(nf);
/** Longitud de onda (nm) de un fotón de energía E (eV). */
export const wavelengthNm = (ev: number) => HC / ev;

export function checkBohr(nf: number) {
  if (nf === START) return { ok: false, message: "Si se queda en n = 3 no hay salto, y sin salto no se emite ningún fotón." };
  if (nf > START) return { ok: false, message: `Para subir a n = ${nf} el electrón tiene que absorber energía, no emitirla.` };
  if (nf === 2) return { ok: true, message: "Conseguido: E₃ − E₂ = −1,51 − (−3,4) ≈ 1,89 eV y λ = h · c / ΔE ≈ 656 nm. Es la raya roja de la serie de Balmer." };
  const e = photonEV(nf);
  return { ok: false, message: `Bajando a n = 1 emite ${plainRelation(e)} eV, y λ = 1240 / ΔE ${plainRelation(wavelengthNm(e))} nm: ultravioleta (serie de Lyman), no la raya roja.` };
}

/**
 * Diagrama de niveles, no a escala: la altura va con √|E| (es decir, con 1/n) para
 * que los niveles altos no se amontonen. 0 eV en y = 30 y −13,6 eV en y = 270.
 */
const Y = (ev: number) => 30 + Math.sqrt(-ev / 13.6) * 240;
const LEVELS = [1, 2, 3, 4];
const LEVEL_TEXT = ["−13,6", "−3,4", "−1,51", "−0,85"];

/** Color aproximado de una raya según su longitud de onda (nm). */
const lineColor = (nm: number) => (nm < 380 ? "#8a7bb8" : nm < 450 ? "#6a4fd0" : nm < 500 ? "#3fb3c9" : nm < 570 ? "#5bb85b" : nm < 600 ? "#e0c03a" : "#e0453a");
/** Rayas visibles del hidrógeno (nm). */
const H_LINES = [656, 486, 434, 410];
/** Banda del visible: 380 nm en x = 60 y 750 nm en x = 420. */
const XL = (nm: number) => 60 + ((nm - 380) / 370) * 360;

function LevelDiagram({ x0, x1, children }: { x0: number; x1: number; children?: ReactNode }) {
  return (
    <g>
      <line x1={x0} x2={x1} y1={Y(0)} y2={Y(0)} stroke={C.muted} strokeDasharray="4 4" />
      <text x={x1 + 8} y={Y(0) + 4} fontSize={11} fill={C.muted}>
        n = ∞ · 0 eV
      </text>
      {LEVELS.map((n) => (
        <g key={n}>
          <line x1={x0} x2={x1} y1={Y(levelEV(n))} y2={Y(levelEV(n))} stroke={C.ink} strokeWidth={2} />
          <text x={x1 + 8} y={Y(levelEV(n)) + 4} fontSize={11} fill={C.ink}>
            {`n = ${n} · ${LEVEL_TEXT[n - 1]} eV`}
          </text>
        </g>
      ))}
      {children}
    </g>
  );
}

export default function L02Bohr() {
  const [state, setState] = useNotebookState("fq1b-02", INITIAL, validate);
  const result = state.checked ? checkBohr(state.nf) : null;
  const solved = result?.ok === true;
  const nf = state.nf;
  const emits = nf < START;
  const nm = emits ? wavelengthNm(photonEV(nf)) : 0;
  const yTo = Y(levelEV(nf));

  const pages: NotebookPage[] = [
    {
      title: "Espectros de rayas",
      beats: 2,
      tutor: {
        say: ["La luz de un sólido caliente da un espectro continuo; la de un gas excitado, solo unas rayas."],
        doubts: [{ id: "huella", label: "¿Para qué sirven las rayas?", message: "Cada elemento tiene las suyas, como una huella dactilar: así se sabe de qué están hechas las estrellas." }],
      },
    },
    {
      title: "Niveles de energía del hidrógeno",
      beats: 2,
      tutor: {
        say: ["Para Bohr, el electrón solo puede estar en ciertos niveles, y emite luz al saltar de uno a otro más bajo."],
        doubts: [{ id: "signo", label: "¿Por qué las energías son negativas?", message: "El cero es el electrón libre (n = ∞). Ligado al núcleo tiene menos energía: hay que darle 13,6 eV para arrancarlo desde n = 1." }],
      },
    },
    {
      title: "Emite la raya roja",
      done: solved,
      tutor: {
        say: ["El electrón del hidrógeno está en n = 3 y emite la raya roja de 656 nm. Llévalo al nivel correcto."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Un fotón de 656 nm tiene 1240 / 656 ≈ 1,89 eV. ¿Qué salto desde n = 3 libera esa energía?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-02" title="Espectros atómicos y modelo de Bohr" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · continuo y discontinuo">Espectros de rayas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al descomponer la luz de una bombilla de incandescencia se ven todos los colores: un espectro continuo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El hidrógeno excitado solo emite cuatro rayas visibles: 656, 486, 434 y 410 nm. La energía del electrón está cuantizada.</p>
                    <Note tone="blue">El espectro de absorción tiene rayas oscuras en las mismas longitudes de onda.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Espectro continuo y espectro de rayas del hidrógeno">
                    {Array.from({ length: 74 }, (_, i) => (
                      <rect key={i} x={XL(380 + i * 5)} y={80} width={5.2} height={50} fill={lineColor(380 + i * 5)} />
                    ))}
                    <text x={60} y={70} fontSize={12} fill={C.muted}>
                      continuo
                    </text>
                    {beat >= 1 && (
                      <g>
                        <rect x={60} y={190} width={360} height={50} fill="#1f2a3a" />
                        {H_LINES.map((l) => (
                          <g key={l}>
                            <rect x={XL(l) - 2} y={190} width={4} height={50} fill={lineColor(l)} />
                            <text x={XL(l)} y={l === 434 ? 272 : 258} textAnchor="middle" fontSize={11} fill={C.muted}>
                              {l}
                            </text>
                          </g>
                        ))}
                        <text x={60} y={180} fontSize={12} fill={C.muted}>
                          hidrógeno (nm)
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
              <PageHeading eyebrow="Explicar · postulados de Bohr">Niveles de energía del hidrógeno</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El electrón gira en órbitas permitidas sin emitir energía. Cada una tiene una energía fija:</p>
                    <Formula tex="E_n = -\dfrac{13{,}6\ \text{eV}}{n^2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al bajar de nivel emite un fotón con la diferencia de energía:</p>
                    <Formula tex="\Delta E = h f = \dfrac{h c}{\lambda}" />
                    <Note tone="blue">Bajando a n = 1: ultravioleta (Lyman). A n = 2: visible (Balmer).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Niveles de energía del hidrógeno y un salto">
                    <LevelDiagram x0={80} x1={330}>
                      {beat >= 1 && <Arrow x1={160} y1={Y(levelEV(2))} x2={160} y2={Y(levelEV(1)) - 4} color={lineColor(122)} />}
                      {beat >= 1 && <Arrow x1={250} y1={Y(levelEV(4))} x2={250} y2={Y(levelEV(2)) - 4} color={lineColor(486)} />}
                    </LevelDiagram>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Emite la raya roja</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El electrón de un átomo de hidrógeno está en n = 3 y emite la raya roja de 656 nm. ¿A qué nivel baja? (h · c = 1240 eV · nm)</p>
                <p className="nb-caption">Arrastra el punto de la escala del nivel final: la flecha del salto cambia.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: salto del electrón del hidrógeno">
                  <LevelDiagram x0={60} x1={260}>
                    <circle cx={150} cy={Y(levelEV(START))} r={6} fill={C.curve} />
                    {nf !== START && (
                      <Arrow x1={150} y1={Y(levelEV(START))} x2={150} y2={emits ? yTo - 4 : yTo + 4} color={emits ? (solved ? C.tangent : C.derivative) : C.muted} />
                    )}
                  </LevelDiagram>
                  {emits && (
                    <g>
                      <Wave x0={370} x1={450} y={170} lambda={nm / 12} amp={10} color={lineColor(nm)} />
                      <text x={410} y={200} textAnchor="middle" fontSize={12} fill={C.muted}>
                        fotón
                      </text>
                    </g>
                  )}
                  <Scale x0={110} y={300} width={240} min={1} max={4} step={1} value={nf} label="n final" unit="" color={C.point} onChange={(v) => setState((s) => (s.nf === v ? s : { nf: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
