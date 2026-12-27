"use client";

import { type KeyboardEvent, useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import {
  Badge,
  CadBackdrop,
  IsoBlock,
  q,
  TecDefs,
  TPAL,
  useLiveClock,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 04 Estructuras · 6. Estructuras de edificios, puentes y torres. */

/** Reto: puente atirantado en arpa. Cada tirante sostiene 100 kN de tablero y aguanta como mucho 200 kN. La tensión es
 *  100 ÷ sen θ; cuanto más tumbado, más tensión. El ángulo mínimo, y la torre más baja, es 30°. */
export const LOAD = 100;
export const MAX_T = 200;
export const REACH = 60;

type State = { deg: number; checked: boolean };
const INITIAL: State = { deg: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { deg: typeof s.deg === "number" && Number.isInteger(s.deg) && s.deg % 5 === 0 && s.deg >= 10 && s.deg <= 80 ? s.deg : 10, checked: s.checked === true };
};

const rad = (deg: number) => (deg * Math.PI) / 180;
/** Tensión de cada tirante, en kN, redondeada a milésimas para no arrastrar error de coma flotante. */
export const tension = (deg: number) => Math.round((LOAD / Math.sin(rad(deg))) * 1000) / 1000;
/** Altura de la torre, en m, para que el tirante más lejano llegue a 60 m. */
export const towerHeight = (deg: number) => REACH * Math.tan(rad(deg));

export function checkStay(deg: number) {
  const t = tension(deg);
  if (deg === 30) return { ok: true, message: "Conseguido: a 30°, cada tirante soporta 100 ÷ 0,5 = 200 kN, justo su máximo, y la torre es la más baja posible, de unos 35 m." };
  if (t > MAX_T) return { ok: false, message: `A ${deg}°, cada tirante soporta ${plainRelation(t, 0)} kN y se rompe: cuanto más tumbado, más tiene que tirar.` };
  return { ok: false, message: `A ${deg}° aguanta, pero la torre mide unos ${num(towerHeight(deg), 0)} m. Busca el ángulo más bajo que no pase de 200 kN.` };
}

/** Dibujo del reto: 2,8 px por metro, torre en x = 232. */
const TX = 232;
const DECK = 204;
const PX = 2.8;
const DIST = [20, 40, 60];

const BRIDGES = [
  { id: "beam", name: "De vigas", info: "Tablero recto apoyado sobre pilares: trabaja a flexión y compresión." },
  { id: "arch", name: "De arco", info: "El arco comprime la piedra u hormigón llevando la carga a los estribos." },
  { id: "susp", name: "Colgante", info: "Dos cables principales curvos sostienen péndolas verticales a tracción." },
  { id: "stay", name: "Atirantado", info: "Tirantes rectos llevan el peso del tablero directamente a la torre." },
] as const;

export default function L29Puentes() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-29", INITIAL, validate);
  const [bridgeIdx, setBridgeIdx] = useState(0);

  const result = state.checked ? checkStay(state.deg) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Un edificio por dentro",
      beats: 2,
      tutor: {
        say: ["Un edificio es un esqueleto de pilares y vigas que lleva las cargas de cada planta hasta el terreno."],
        doubts: [{ id: "rascacielos", label: "¿Y contra el viento?", message: "Los rascacielos tienen un núcleo rígido de hormigón (escaleras y ascensores) y a veces triangulaciones en fachada." }],
      },
    },
    {
      title: "Cuatro maneras de cruzar un río",
      beats: 2,
      tutor: {
        say: ["Cada tipo de puente lleva la carga a los apoyos de una forma distinta."],
        doubts: [{ id: "cables", label: "¿Por qué los cables solo tiran?", message: "Un cable empujado se dobla: solo sirve a tracción. Por eso las torres, que empujan, son de hormigón o acero macizo." }],
      },
    },
    {
      title: "Inclina los tirantes",
      done: solved,
      tutor: {
        say: ["Cambia la inclinación de los tirantes y mira la tensión de cada uno y la altura de la torre."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La tensión es 100 ÷ sen θ. ¿Con qué ángulo vale sen θ = 0,5?" }],
      },
    },
  ];

  const resetAll = () => {
    setBridgeIdx(0);
    setState(INITIAL);
  };

  return (
    <Notebook lessonId="tec1-29" title="Estructuras de edificios, puentes y torres" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L29Body
          svgId={svgId}
          page={page}
          beat={beat}
          state={state}
          setState={setState}
          result={result}
          solved={solved}
          bridgeIdx={bridgeIdx}
          setBridgeIdx={setBridgeIdx}
        />
      )}
    </Notebook>
  );
}

function L29Body({
  svgId,
  page,
  beat,
  state,
  setState,
  result,
  solved,
  bridgeIdx,
  setBridgeIdx,
}: {
  svgId: string;
  page: number;
  beat: number;
  state: State;
  setState: (updater: State | ((prev: State) => State)) => void;
  result: { ok: boolean; message: string } | null;
  solved: boolean;
  bridgeIdx: number;
  setBridgeIdx: (v: number) => void;
}) {
  const clock = useLiveClock(page === 2, 1);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; del tejado al terreno">Un edificio por dentro</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Cimentación, pilares y vigas forman el esqueleto resistente. Los forjados son los suelos de cada planta.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>La cubierta protege de la lluvia y la nieve. Algunos muros solo separan; los muros de carga también sostienen.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esqueleto 2.5D de un edificio con cimentación, pilares, forjados y cubierta">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Estructura de edificio" />

              {/* Cimentación */}
              <IsoBlock x={92} y={248} w={252} h={22} dx={8} dy={-5} frontFill={`url(#${svgId}-stone)`} topFill={TPAL.stoneLight} sideFill={TPAL.stoneDark} stroke={TPAL.stoneStroke} />
              <Badge x={360} y={258} text="Cimentación" tone="neutral" anchor="start" />

              {/* Pilares */}
              {[106, 212, 318].map((x) => (
                <rect key={x} x={x} y={102} width={14} height={146} fill={`url(#${svgId}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.2} />
              ))}

              {/* Forjados */}
              {[102, 174].map((y) => (
                <IsoBlock key={y} x={92} y={y} w={252} h={11} dx={8} dy={-5} frontFill={TPAL.blueprintSoft} topFill="#dbeafe" sideFill="#93c5fd" stroke={TPAL.blueprint} />
              ))}
              <Badge x={360} y={178} text="Forjado + vigas" tone="blue" anchor="start" />
              <Badge x={360} y={136} text="Pilares" tone="neutral" anchor="start" />

              {/* Cubierta */}
              {beat >= 1 && (
                <g pointerEvents="none">
                  <polygon points="82,96 226,40 356,96" fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.8} strokeLinejoin="round" />
                  <Badge x={360} y={76} text="Cubierta" tone="warn" anchor="start" />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const clamped = Math.min(bridgeIdx, beat >= 1 ? 3 : 1);
    const active = BRIDGES[clamped]!;
    return (
      <>
        <PageHeading eyebrow="Explicar; viga, arco, colgante, atirantado">Cuatro maneras de cruzar un río</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>De vigas: el tablero trabaja a flexión sobre pilares. De arco: el arco empuja a compresión hacia los apoyos.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Colgante: dos cables parabólicos sujetan péndolas. Atirantado: tirantes rectos llevan la carga a la torre.</p>
              <Note tone="blue">Cables a tracción; torres y pilas a compresión.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro tipos de puentes: vigas, arco, colgante y atirantado">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Tipologías de puentes · pulsa uno" />

              {BRIDGES.map((b, i) => {
                const enabled = i < 2 || beat >= 1;
                const isSel = clamped === i;
                const x = 24 + (i % 2) * 222;
                const y = 44 + Math.floor(i / 2) * 98;
                return (
                  <g
                    key={b.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${b.name}: ${b.info}`}
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    opacity={enabled ? 1 : 0.35}
                    onClick={(e) => {
                      e.stopPropagation();
                      setBridgeIdx(i);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        setBridgeIdx(i);
                      }
                    }}
                  >
                    <rect x={x} y={y} width={210} height={88} rx={8} fill="#ffffff" stroke={isSel ? TPAL.blueprint : TPAL.panelBorder} strokeWidth={isSel ? 1.9 : 1} />
                    <text x={x + 12} y={y + 20} fontSize={11.5} fontWeight={700} fill={TPAL.blueprint}>
                      {b.name}
                    </text>

                    {b.id === "beam" && (
                      <g pointerEvents="none">
                        <rect x={x + 22} y={y + 40} width={166} height={7} fill={TPAL.warn} />
                        {[42, 105, 168].map((px) => (
                          <rect key={px} x={x + px - 4} y={y + 47} width={8} height={32} fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} />
                        ))}
                      </g>
                    )}
                    {b.id === "arch" && (
                      <g pointerEvents="none">
                        <rect x={x + 22} y={y + 38} width={166} height={7} fill={TPAL.blueprint} />
                        <path d={`M${x + 28},${y + 78} Q${x + 105},${y + 18} ${x + 182},${y + 78}`} fill="none" stroke={TPAL.blueprint} strokeWidth={5} />
                      </g>
                    )}
                    {b.id === "susp" && (
                      <g pointerEvents="none">
                        <rect x={x + 22} y={y + 62} width={166} height={6} fill={TPAL.ok} />
                        <rect x={x + 58} y={y + 26} width={7} height={52} fill={TPAL.stoneMid} />
                        <rect x={x + 145} y={y + 26} width={7} height={52} fill={TPAL.stoneMid} />
                        <path d={`M${x + 22},${y + 46} L${x + 61},${y + 26} Q${x + 105},${y + 64} ${x + 149},${y + 26} L${x + 188},${y + 46}`} fill="none" stroke={TPAL.ok} strokeWidth={1.8} />
                      </g>
                    )}
                    {b.id === "stay" && (
                      <g pointerEvents="none">
                        <rect x={x + 22} y={y + 62} width={166} height={6} fill={TPAL.accent} />
                        <rect x={x + 102} y={y + 24} width={7} height={54} fill={TPAL.stoneMid} />
                        {[42, 70, 140, 168].map((sx) => (
                          <line key={sx} x1={x + 105} x2={x + sx} y1={y + 28} y2={y + 62} stroke={TPAL.accent} strokeWidth={1.6} />
                        ))}
                      </g>
                    )}
                  </g>
                );
              })}

              <rect x={24} y={248} width={432} height={46} rx={7} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.2} />
              <text x={36} y={268} fontSize={11} fontWeight={700} fill={TPAL.blueprintDark}>
                {`Puente ${active.name}`}
              </text>
              <text x={36} y={284} fontSize={10} fill={TPAL.ink}>
                {active.info}
              </text>
            </svg>
          </div>
        </div>
      </>
    );
  }

  const t = tension(state.deg);
  const tan = Math.tan(rad(state.deg));
  const over = t > MAX_T;
  const waveShift = q((clock * 20) % 44);
  const th = towerHeight(state.deg);
  const gaugePct = Math.min(1, t / 320);
  const changeDeg = (next: number) => {
    const clamped = Math.max(10, Math.min(80, Math.round(next / 5) * 5));
    setState((s) => (s.deg === clamped ? s : { deg: clamped, checked: false }));
  };
  const onDegKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 5 : -5;
    changeDeg(state.deg + dir);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Inclina los tirantes</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">En este puente atirantado cada tirante sostiene 100 kN de tablero y aguanta como mucho 200 kN. Elige la inclinación con la que la torre sale lo más baja posible sin que ningún tirante pase de su máximo.</p>
          <p className="nb-caption">Cambia la inclinación de los tirantes con − / + (o flechas) y vigila la tensión.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Puente atirantado con inclinación regulable y galga de tensión">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Puente atirantado" />

            {/* Pastilla de estado arriba a la derecha (sin solapar el puente ni la galga) */}
            <g pointerEvents="none">
              <rect
                x={256}
                y={15}
                width={206}
                height={20}
                rx={5}
                fill={over ? TPAL.warnSoft : solved ? TPAL.okSoft : TPAL.blueprintSoft}
                stroke={over ? TPAL.warn : solved ? TPAL.ok : TPAL.blueprint}
                strokeWidth={1.2}
              />
              <text
                x={359}
                y={28.5}
                textAnchor="middle"
                fontSize={9.5}
                fontWeight={700}
                fill={over ? TPAL.warn : solved ? TPAL.ok : TPAL.blueprintDark}
              >
                {`Tensión ${plainRelation(t, 0)} kN · Torre ${plainRelation(th, 0)} m`}
              </text>
            </g>

            <defs>
              <clipPath id={`${svgId}-clip`}>
                <rect x={24} y={38} width={380} height={196} />
              </clipPath>
            </defs>

            {/* Río bajo el tablero */}
            <rect x={24} y={222} width={380} height={24} rx={4} fill={`url(#${svgId}-water)`} />
            <path
              d={`M${q(28 - waveShift)},233 Q${q(50 - waveShift)},228 ${q(72 - waveShift)},233 T${q(116 - waveShift)},233 T${q(160 - waveShift)},233 T${q(204 - waveShift)},233 T${q(248 - waveShift)},233 T${q(292 - waveShift)},233 T${q(336 - waveShift)},233 T${q(380 - waveShift)},233`}
              fill="none"
              stroke="#ffffff"
              strokeOpacity={0.55}
              strokeWidth={1.2}
            />

            {/* Tablero */}
            <rect x={36} y={DECK} width={356} height={9} rx={2} fill={`url(#${svgId}-steel-dark)`} stroke={TPAL.ink} strokeWidth={1} />

            {/* Torre y tirantes recortados al lienzo */}
            <g clipPath={`url(#${svgId}-clip)`} pointerEvents="none">
              <rect
                x={TX - 5.5}
                y={q(DECK - th * PX - 6)}
                width={11}
                height={q(th * PX + 46)}
                fill={`url(#${svgId}-stone)`}
                stroke={TPAL.stoneStroke}
                strokeWidth={1.2}
              />
              {DIST.flatMap((d) =>
                [-1, 1].map((side) => (
                  <line
                    key={`${d}-${side}`}
                    x1={q(TX + side * d * PX)}
                    y1={DECK}
                    x2={TX}
                    y2={q(DECK - d * tan * PX)}
                    stroke={solved ? TPAL.ok : over ? TPAL.warn : TPAL.blueprint}
                    strokeWidth={over ? 2.4 : 2}
                  />
                )),
              )}
            </g>

            {/* Galga de tensión en kN */}
            <rect x={414} y={50} width={44} height={166} rx={6} fill="#ffffff" stroke={TPAL.panelBorder} />
            <rect
              x={424}
              y={q(208 - gaugePct * 144)}
              width={24}
              height={q(gaugePct * 144)}
              rx={3}
              fill={over ? TPAL.warn : TPAL.ok}
            />
            <line x1={416} x2={456} y1={q(208 - (MAX_T / 320) * 144)} y2={q(208 - (MAX_T / 320) * 144)} stroke={TPAL.warn} strokeWidth={1.6} strokeDasharray="3 2" />
            <text x={436} y={232} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={over ? TPAL.warn : TPAL.ok}>
              {`${plainRelation(t, 0)} kN`}
            </text>

            {/* Barra inferior de inclinación de los tirantes */}
            <g>
              <g
                role="button"
                tabIndex={state.deg > 10 ? 0 : -1}
                aria-label="Bajar inclinación 5 grados"
                aria-disabled={state.deg <= 10}
                data-notebook-interactive="true"
                style={{ cursor: state.deg > 10 ? "pointer" : "default", opacity: state.deg > 10 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.deg > 10) changeDeg(state.deg - 5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.deg > 10) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeDeg(state.deg - 5);
                  }
                }}
              >
                <rect x={114} y={266} width={68} height={28} rx={7} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                <text x={148} y={284} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  − 5°
                </text>
              </g>
              <g
                role="button"
                tabIndex={0}
                aria-label={`inclinación: ${state.deg}°`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onDegKey}
              >
                <rect x={190} y={266} width={100} height={28} rx={7} fill={over ? TPAL.warnSoft : TPAL.okSoft} stroke={over ? TPAL.warn : TPAL.ok} strokeWidth={1.4} />
                <text x={240} y={284} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${state.deg}°`}
                </text>
              </g>
              <g
                role="button"
                tabIndex={state.deg < 80 ? 0 : -1}
                aria-label="Subir inclinación 5 grados"
                aria-disabled={state.deg >= 80}
                data-notebook-interactive="true"
                style={{ cursor: state.deg < 80 ? "pointer" : "default", opacity: state.deg < 80 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.deg < 80) changeDeg(state.deg + 5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.deg < 80) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeDeg(state.deg + 5);
                  }
                }}
              >
                <rect x={298} y={266} width={68} height={28} rx={7} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                <text x={332} y={284} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  + 5°
                </text>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}
