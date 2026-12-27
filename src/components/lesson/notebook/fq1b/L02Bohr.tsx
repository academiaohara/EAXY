"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { useRef } from "react";
import { Arrow } from "../fq2/fuerzas";
import { Wave } from "../fq2/luz";
import { plainRelation } from "../format";
import { PrismaEspectroSketch, ReglaLapizSketch } from "./tema1-sketches";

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
  if (nf === 2)
    return { ok: true, message: "Conseguido: E₃ − E₂ = −1,51 − (−3,4) ≈ 1,89 eV y λ = h · c / ΔE ≈ 656 nm. Es la raya roja de la serie de Balmer." };
  const e = photonEV(nf);
  return {
    ok: false,
    message: `Bajando a n = 1 emite ${plainRelation(e)} eV, y λ = 1240 / ΔE ${plainRelation(wavelengthNm(e))} nm: ultravioleta (serie de Lyman), no la raya roja.`,
  };
}

/**
 * Diagrama de niveles, no a escala: la altura va con √|E| (es decir, con 1/n) para
 * que los niveles altos no se amontonen. 0 eV en y = 30 y −13,6 eV en y = 270.
 */
const Y = (ev: number) => 30 + Math.sqrt(-ev / 13.6) * 240;
const LEVELS = [1, 2, 3, 4];
const LEVEL_TEXT = ["−13,6", "−3,4", "−1,51", "−0,85"];

/** Color aproximado de una raya según su longitud de onda (nm). */
const lineColor = (nm: number) =>
  nm < 380 ? "#8a7bb8" : nm < 450 ? "#6a4fd0" : nm < 500 ? "#3fb3c9" : nm < 570 ? "#5bb85b" : nm < 600 ? "#e0c03a" : "#e0453a";
/** Rayas visibles del hidrógeno (nm). */
const H_LINES = [656, 486, 434, 410];
/** Banda del visible: 380 nm en x = 110 y 750 nm en x = 434. */
const XL = (nm: number) => 110 + ((nm - 380) / 370) * 324;

function LevelDiagram({
  x0,
  x1,
  activeLevel,
  onSelectLevel,
  children,
}: {
  x0: number;
  x1: number;
  activeLevel?: number;
  onSelectLevel?: (n: number) => void;
  children?: ReactNode;
}) {
  return (
    <g>
      <line x1={onSelectLevel ? x0 : 261} x2={x1} y1={Y(0)} y2={Y(0)} stroke={C.muted} strokeDasharray="4 4" />
      <text x={x1 + 8} y={Y(0) + 4} fontSize={11} fill={C.muted}>
        n = ∞ · 0 eV
      </text>
      {LEVELS.map((n) => {
        const y = Y(levelEV(n));
        const selected = activeLevel === n;
        const line = (
          <>
            {selected && (
              <rect x={x0 - 4} y={y - 10} width={x1 - x0 + 8} height={20} rx={6} fill={`${C.point}1a`} stroke={C.point} strokeWidth={1.3} />
            )}
            <line x1={x0} x2={x1} y1={y} y2={y} stroke={selected ? C.point : C.ink} strokeWidth={selected ? 2.8 : 2} />
            <text x={x1 + 8} y={y + 4} fontSize={11} fontWeight={selected ? 700 : 400} fill={selected ? C.point : C.ink}>
              {`n = ${n} · ${LEVEL_TEXT[n - 1]} eV`}
            </text>
          </>
        );
        if (!onSelectLevel) return <g key={n}>{line}</g>;
        return (
          <g
            key={n}
            role="button"
            tabIndex={0}
            aria-label={`Elegir nivel n = ${n}`}
            style={{ cursor: "pointer" }}
            onClick={() => onSelectLevel(n)}
            onKeyDown={(ev: KeyboardEvent) => {
              if (ev.key === "Enter" || ev.key === " ") {
                ev.preventDefault();
                onSelectLevel(n);
              }
            }}
          >
            <rect x={x0 - 6} y={y - 11} width={x1 - x0 + 102} height={20} fill="transparent" />
            {line}
          </g>
        );
      })}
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
  const ev = emits ? photonEV(nf) : 0;
  const nm = emits ? wavelengthNm(ev) : 0;
  const yTo = Y(levelEV(nf));
  const electron = useRef<SVGGElement>(null);
  function selectLevel(nf: number) {
    setState({ nf, checked: false });
    electron.current?.getAnimations?.().forEach((a) => a.cancel());
    if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      electron.current?.animate?.([{ transform: `translateY(${Y(levelEV(START)) - Y(levelEV(nf))}px)` }, { transform: "translateY(0px)" }], {
        duration: 480,
        easing: "ease-out",
      });
    }
  }

  const pages: NotebookPage[] = [
    {
      title: "Espectros de rayas",
      beats: 2,
      tutor: {
        say: ["La luz de un sólido caliente da un espectro continuo; la de un gas excitado, solo unas rayas."],
        doubts: [
          {
            id: "huella",
            label: "¿Para qué sirven las rayas?",
            message: "Cada elemento tiene las suyas, como una huella dactilar: así se sabe de qué están hechas las estrellas.",
          },
        ],
      },
    },
    {
      title: "Niveles de energía del hidrógeno",
      beats: 2,
      tutor: {
        say: ["Para Bohr, el electrón solo puede estar en ciertos niveles, y emite luz al saltar de uno a otro más bajo."],
        doubts: [
          {
            id: "signo",
            label: "¿Por qué las energías son negativas?",
            message: "El cero es el electrón libre (n = ∞). Ligado al núcleo tiene menos energía: hay que darle 13,6 eV para arrancarlo desde n = 1.",
          },
        ],
      },
    },
    {
      title: "Emite la raya roja",
      done: solved,
      tutor: {
        say: ["El electrón del hidrógeno está en n = 3 y emite la raya roja de 656 nm. Llévalo al nivel correcto."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Un fotón de 656 nm tiene 1240 / 656 ≈ 1,89 eV. ¿Qué salto desde n = 3 libera esa energía?",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq1b-02"
      title="Espectros atómicos y modelo de Bohr"
      level="Física y Química; 1.º Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; continuo y discontinuo">Espectros de rayas</PageHeading>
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
                    <rect x={18} y={14} width={444} height={134} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={186} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={125} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      Espectro continuo (luz blanca)
                    </text>
                    <PrismaEspectroSketch x={62} y={96} w={58} />
                    <rect x={108} y={64} width={328} height={54} rx={6} fill="#fffef7" stroke="#d9d0be" />
                    {Array.from({ length: 74 }, (_, i) => (
                      <rect key={i} x={XL(380 + i * 5)} y={66} width={4.6} height={50} fill={lineColor(380 + i * 5)} />
                    ))}
                    <text x={272} y={136} textAnchor="middle" fontSize={11} fill={C.muted}>
                      380 nm (violeta) → 750 nm (rojo)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={18} y={162} width={444} height={144} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                        <rect x={32} y={172} width={242} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                        <text x={153} y={187} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                          Hidrógeno excitado (serie de Balmer)
                        </text>
                        <ReglaLapizSketch x={62} y={244} w={52} />
                        <rect x={108} y={206} width={328} height={52} rx={6} fill="#1f2430" stroke={C.ink} strokeWidth={1.5} />
                        {H_LINES.map((l) => (
                          <g key={l}>
                            <rect x={XL(l) - 2} y={208} width={4.5} height={48} fill={lineColor(l)} />
                            <text x={XL(l)} y={l === 434 ? 290 : 275} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                              {l} nm
                            </text>
                          </g>
                        ))}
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
              <PageHeading eyebrow="Explicar; postulados de Bohr">Niveles de energía del hidrógeno</PageHeading>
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
                    <rect x={18} y={12} width={444} height={294} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={20} width={224} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={144} y={35} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      {hsub("Niveles del hidrógeno · Eₙ = −13,6 / n² eV")}
                    </text>
                    <LevelDiagram x0={62} x1={296}>
                      {beat >= 1 && (
                        <g>
                          <Arrow x1={120} y1={Y(levelEV(2))} x2={120} y2={Y(levelEV(1)) - 4} color={lineColor(122)} />
                          <rect x={76} y={214} width={88} height={20} rx={10} fill="#fffef7" stroke={lineColor(122)} />
                          <text x={120} y={228} textAnchor="middle" fontSize={10.5} fontWeight={600} fill="#5c4796">
                            Lyman · UV
                          </text>
                          <Arrow x1={216} y1={Y(levelEV(4))} x2={216} y2={Y(levelEV(2)) - 4} color={lineColor(486)} />
                          <rect x={162} y={136} width={108} height={20} rx={10} fill="#fffef7" stroke={lineColor(486)} />
                          <text x={216} y={150} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.derivative}>
                            Balmer · visible
                          </text>
                        </g>
                      )}
                    </LevelDiagram>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Emite la raya roja</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El electrón de un átomo de hidrógeno está en n = 3 y emite la raya roja de 656 nm. ¿A qué nivel baja? (h · c = 1240 eV · nm)
                </p>
                <p className="nb-caption">
                  Pulsa un nivel de destino. Sigue el salto del electrón y comprueba si el espectroscopio registra la raya roja.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: salto del electrón del hidrógeno">
                  <rect x={14} y={14} width={268} height={273} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <LevelDiagram x0={34} x1={164} activeLevel={nf} onSelectLevel={selectLevel}>
                    <circle cx={96} cy={Y(levelEV(START))} pointerEvents="none" r={6} fill={C.curve} stroke="#fffef7" strokeWidth={1.5} />
                    <text pointerEvents="none" x={42} y={Y(levelEV(START)) + 15} fontSize={10.5} fontWeight={600} fill={C.curve}>
                      e⁻ inicio
                    </text>
                    {nf !== START && (
                      <Arrow
                        x1={96}
                        y1={Y(levelEV(START))}
                        x2={96}
                        y2={emits ? yTo - 4 : yTo + 4}
                        color={emits ? (solved ? C.tangent : C.derivative) : C.muted}
                      />
                    )}
                  </LevelDiagram>

                  <rect x={292} y={14} width={174} height={262} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <rect x={312} y={24} width={134} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                  <text x={379} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                    Espectroscopio
                  </text>

                  {emits ? (
                    <g>
                      <Wave x0={316} x1={442} y={78} lambda={Math.max(12, Math.min(44, nm / 14))} amp={10} color={lineColor(nm)} />
                      <text x={379} y={104} textAnchor="middle" fontSize={11} fill={C.muted}>
                        fotón emitido
                      </text>
                    </g>
                  ) : (
                    <g>
                      <line x1={320} x2={438} y1={78} y2={78} stroke={C.muted} strokeDasharray="4 4" />
                      <text x={379} y={102} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {nf > START ? "absorbe fotón" : "sin transición"}
                      </text>
                    </g>
                  )}

                  <rect x={306} y={118} width={146} height={38} rx={6} fill="#1f2430" stroke={C.ink} strokeWidth={1.4} />
                  {H_LINES.map((l) => (
                    <line
                      key={l}
                      x1={312 + ((l - 380) / 370) * 134}
                      x2={312 + ((l - 380) / 370) * 134}
                      y1={148}
                      y2={155}
                      stroke="#ffffff55"
                      strokeWidth={1.2}
                    />
                  ))}
                  {emits && nm >= 380 && nm <= 750 && (
                    <rect x={312 + ((nm - 380) / 370) * 134 - 2.5} y={120} width={5} height={34} rx={1.5} fill={lineColor(nm)} />
                  )}
                  {emits && nm < 380 && (
                    <text x={379} y={141} textAnchor="middle" fontSize={11} fontWeight={600} fill="#c4b5fd">
                      UV · fuera del visible
                    </text>
                  )}

                  <rect x={306} y={170} width={146} height={42} rx={9} fill="#fffef7" stroke="#d9d0be" />
                  <text x={379} y={187} textAnchor="middle" fontSize={11} fill={C.muted}>
                    salto de energía
                  </text>
                  <text x={379} y={204} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={emits ? C.ink : C.muted}>
                    {emits ? `ΔE ${plainRelation(ev)} eV` : nf > START ? "sube de nivel" : "ΔE = 0 eV"}
                  </text>

                  <rect
                    x={306}
                    y={220}
                    width={146}
                    height={42}
                    rx={9}
                    fill={solved ? `${C.tangent}1c` : "#fffef7"}
                    stroke={solved ? C.tangent : "#d9d0be"}
                  />
                  <text x={379} y={237} textAnchor="middle" fontSize={11} fill={C.muted}>
                    longitud de onda
                  </text>
                  <text x={379} y={254} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={emits ? lineColor(nm) : C.muted}>
                    {emits ? `λ ${plainRelation(nm)} nm` : "—"}
                  </text>

                  <g ref={electron} pointerEvents="none">
                    <circle cx="96" cy={yTo} r="7" stroke="white" strokeWidth="2" fill={solved ? C.tangent : C.point} />
                  </g>
                  <text x="240" y="305" textAnchor="middle" fill={C.ink} fontSize="15">
                    n = 3 → n = {nf} · {emits ? "Emisión" : nf === START ? "Sin salto" : "Absorción"}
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
