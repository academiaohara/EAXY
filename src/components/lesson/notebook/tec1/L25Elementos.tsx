"use client";

import type { KeyboardEvent, PointerEvent } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import {
  Badge,
  CadBackdrop,
  DimLine,
  ForceArrow,
  IsoBlock,
  q,
  TecDefs,
  TPAL,
  useLiveClock,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 04 Estructuras · 2. Elementos estructurales: vigas, pilares, tirantes y arcos. */

/** Reto: una viga de 12 m apoyada en pilares en sus extremos. Hay dos pilares más que colocar, y ningún tramo de viga
 *  entre pilares puede pasar de 4 m. Solución: pilares en 4 y 8 m. */
export const LENGTH = 12;
export const MAX_SPAN = 4;

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: 2, b: 10, checked: false };
const pos = (v: unknown, d: number) => (typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= 11 ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: pos(s.a, 2), b: pos(s.b, 10), checked: s.checked === true };
};

/** Tramos de viga entre pilares, en metros, de izquierda a derecha. */
export const spans = (a: number, b: number) => {
  const p = [0, Math.min(a, b), Math.max(a, b), LENGTH];
  return [p[1]! - p[0]!, p[2]! - p[1]!, p[3]! - p[2]!];
};

export function checkPillars(a: number, b: number) {
  if (a === b) return { ok: false, message: "Los dos pilares están en el mismo sitio: uno de ellos no trabaja." };
  const s = spans(a, b);
  const worst = Math.max(...s);
  if (worst <= MAX_SPAN) return { ok: true, message: "Conseguido: tres tramos de 4 m. La viga reparte la carga a cuatro pilares y ninguno de sus tramos se dobla de más." };
  return { ok: false, message: `Hay un tramo de ${worst} m sin apoyo: la viga se dobla demasiado. Ningún tramo puede pasar de 4 m.` };
}

/** Dibujo del reto: 29 px por metro. */
const X0 = 66;
const PX = 29;
const BEAM = 124;
const GROUND = 228;

export default function L25Elementos() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-25", INITIAL, validate);
  const result = state.checked ? checkPillars(state.a, state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Piezas con una función",
      beats: 3,
      tutor: {
        say: ["Cada elemento de una estructura tiene una forma pensada para lo que hace."],
        doubts: [{ id: "perfil", label: "¿Por qué las vigas tienen forma de I?", message: "Al doblarse, la viga trabaja sobre todo arriba y abajo. La I pone allí el material y ahorra el del centro." }],
      },
    },
    {
      title: "El camino de las cargas",
      beats: 2,
      tutor: {
        say: ["Cada elemento recibe la carga y la pasa al siguiente, hasta el terreno."],
        doubts: [{ id: "zapata", label: "¿Para qué es la zapata?", message: "Reparte el peso del pilar en una superficie grande para que el terreno no se hunda." }],
      },
    },
    {
      title: "Coloca los pilares",
      done: solved,
      tutor: {
        say: ["Arrastra los dos pilares bajo la viga o usa los rieles para que ningún tramo pase de 4 m."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "12 m repartidos en tres tramos que no pasen de 4 m." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-25" title="Elementos estructurales: vigas, pilares, tirantes y arcos" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => (
        <L25Body
          svgId={svgId}
          page={page}
          beat={beat}
          state={state}
          setState={setState}
          result={result}
          solved={solved}
        />
      )}
    </Notebook>
  );
}

function L25Body({
  svgId,
  page,
  beat,
  state,
  setState,
  result,
  solved,
}: {
  svgId: string;
  page: number;
  beat: number;
  state: State;
  setState: (updater: State | ((prev: State) => State)) => void;
  result: { ok: boolean; message: string } | null;
  solved: boolean;
}) {
  const clock = useLiveClock(page === 1, 1);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; pilar, viga, tirante, arco">Piezas con una función</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Pilar: vertical, lleva las cargas hacia abajo a compresión. Viga: horizontal, trabaja a flexión repartiendo la carga a los pilares.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Tirante: cable o barra que trabaja a tracción para colgar o atirantar un voladizo.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Arco: pieza curva que transmite la carga hacia los laterales empujando a compresión.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pilar, viga, tirante y arco dibujados técnicamente">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Elementos estructurales básicos" />

              {/* Viga + Pilares */}
              <rect x={34} y={54} width={196} height={192} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <IsoBlock
                x={54}
                y={104}
                w={152}
                h={16}
                dx={6}
                dy={-4}
                frontFill={`url(#${svgId}-steel)`}
                topFill={TPAL.steelLight}
                sideFill={TPAL.steelDark}
                stroke={TPAL.ink}
              />
              <rect x={64} y={120} width={16} height={96} fill={`url(#${svgId}-stone)`} stroke={TPAL.stoneStroke} strokeWidth={1.2} />
              <rect x={180} y={120} width={16} height={96} fill={`url(#${svgId}-stone)`} stroke={TPAL.stoneStroke} strokeWidth={1.2} />
              <Badge x={132} y={80} text="Viga (flexión)" tone="blue" w={106} />
              <Badge x={132} y={230} text="Pilares (compresión)" tone="neutral" w={132} />

              {/* Tirante */}
              {beat >= 1 && (
                <g pointerEvents="none">
                  <rect x={246} y={54} width={206} height={92} rx={8} fill="#ffffff" stroke={TPAL.blueprint} />
                  <rect x={264} y={64} width={12} height={72} fill={`url(#${svgId}-steel-dark)`} stroke={TPAL.ink} />
                  <rect x={276} y={114} width={118} height={14} fill={`url(#${svgId}-wood)`} stroke={TPAL.woodStroke} />
                  <line x1={276} y1={72} x2={380} y2={114} stroke={TPAL.warn} strokeWidth={2.6} />
                  <Badge x={378} y={84} text="Tirante (tracción)" tone="warn" w={118} />
                </g>
              )}

              {/* Arco */}
              {beat >= 2 && (
                <g pointerEvents="none">
                  <rect x={246} y={156} width={206} height={90} rx={8} fill="#ffffff" stroke={TPAL.ok} />
                  <path d="M276,224 A72,56 0 0 1 422,224" fill="none" stroke={TPAL.ok} strokeWidth={9} strokeLinecap="round" />
                  <rect x={266} y={222} width={20} height={14} fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} />
                  <rect x={412} y={222} width={20} height={14} fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} />
                  <Badge x={349} y={208} text="Arco (compresión)" tone="ok" w={122} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const stepY = q(66 + ((clock * 64) % 192));
    return (
      <>
        <PageHeading eyebrow="Explicar; de arriba abajo">El camino de las cargas</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>La cubierta y los forjados cargan sobre las vigas; las vigas entregan la carga a los pilares.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Los pilares bajan las fuerzas hasta las zapatas de cimentación, que amplían la superficie sobre el terreno.</p>
              <Note tone="blue">Si un eslabón falla, la carga no llega al suelo.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Flujo vertical de cargas desde la cubierta hasta el terreno">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Transmisión vertical de cargas" />

              {["1. Cubierta", "2. Viga", "3. Pilar", "4. Cimiento (zapata)", "5. Terreno firme"].map((t, i) => {
                const enabled = i < 3 || beat >= 1;
                const y = 44 + i * 50;
                const col = i < 3 ? TPAL.blueprint : TPAL.ok;
                return (
                  <g key={t} opacity={enabled ? 1 : 0.35} pointerEvents="none">
                    <rect x={144} y={y} width={192} height={34} rx={7} fill="#ffffff" stroke={col} strokeWidth={1.4} />
                    <text x={240} y={y + 21} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={col}>
                      {t}
                    </text>
                    {i < 4 && (i < 2 || beat >= 1) && <ForceArrow x1={240} y1={y + 34} x2={240} y2={y + 50} color={TPAL.muted} width={1.8} />}
                  </g>
                );
              })}
              {beat >= 1 && <circle cx={354} cy={stepY} r={4.5} fill={TPAL.warn} />}
              {beat >= 1 && <Badge x={410} y={160} text="Flujo de carga" tone="warn" w={86} />}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const posts = [0, Math.min(state.a, state.b), Math.max(state.a, state.b), LENGTH];
  const s = spans(state.a, state.b);
  const sag = (l: number) => q(Math.min(34, (l * l * l) / 8.5));
  const beamPath =
    `M${X0},${BEAM} ` +
    s
      .map((l, i) => `Q${q(X0 + (posts[i]! + l / 2) * PX)},${q(BEAM + 2 * sag(l))} ${q(X0 + posts[i + 1]! * PX)},${BEAM}`)
      .join(" ");

  const movePillar = (which: "a" | "b", next: number) => {
    const m = Math.max(1, Math.min(11, Math.round(next)));
    setState((st) => (st[which] === m ? st : { ...st, [which]: m, checked: false }));
  };

  const dragPillar = (which: "a" | "b") => (e: PointerEvent<SVGGElement>) => {
    const svg = e.currentTarget.ownerSVGElement;
    const matrix = svg?.getScreenCTM?.();
    if (!svg || !matrix) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const local = pt.matrixTransform(matrix.inverse());
    movePillar(which, (local.x - X0) / PX);
  };

  const onPillarKey = (which: "a" | "b") => (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : -1;
    movePillar(which, state[which] + dir);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Coloca los pilares</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Una viga de 12 m se apoya en dos pilares en sus extremos. Coloca dos pilares más para que ningún tramo de viga sin apoyo pase de 4 m.</p>
          <p className="nb-caption">Arrastra los pilares A y B bajo la viga o muévelos con − / +.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((st) => ({ ...st, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Viga de 12 metros con pilares interiores arrastrables">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Reparto de vanos · máximo 4 m por tramo" />

            {/* Terreno y escala métrica */}
            <line x1={X0 - 18} x2={X0 + LENGTH * PX + 18} y1={GROUND} y2={GROUND} stroke={TPAL.stoneStroke} strokeWidth={2.5} />
            {Array.from({ length: LENGTH + 1 }, (_, m) => (
              <g key={m} pointerEvents="none">
                <line x1={X0 + m * PX} x2={X0 + m * PX} y1={GROUND} y2={GROUND + 5} stroke={TPAL.muted} />
                {m % 2 === 0 && (
                  <text x={X0 + m * PX} y={GROUND + 16} textAnchor="middle" fontSize={9} fill={TPAL.muted}>
                    {m}
                  </text>
                )}
              </g>
            ))}

            {/* Pilares fijos en extremos */}
            {[0, LENGTH].map((m) => (
              <g key={m} pointerEvents="none">
                <rect x={X0 + m * PX - 7} y={BEAM + 4} width={14} height={GROUND - BEAM - 4} fill={`url(#${svgId}-stone)`} stroke={TPAL.stoneStroke} strokeWidth={1.2} />
                <rect x={X0 + m * PX - 12} y={GROUND - 6} width={24} height={6} fill={TPAL.stoneDark} stroke={TPAL.stoneStroke} />
              </g>
            ))}

            {/* Pilares arrastrables A y B */}
            {(["a", "b"] as const).map((which) => {
              const m = state[which];
              const px = q(X0 + m * PX);
              const col = which === "a" ? TPAL.blueprint : TPAL.accent;
              return (
                <g
                  key={which}
                  role="button"
                  tabIndex={0}
                  aria-label={`pilar ${which.toUpperCase()}: ${m} m`}
                  data-notebook-interactive="true"
                  style={{ cursor: "ew-resize" }}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    e.currentTarget.focus();
                    e.currentTarget.setPointerCapture?.(e.pointerId);
                    dragPillar(which)(e);
                  }}
                  onPointerMove={(e) => {
                    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                      e.preventDefault();
                      dragPillar(which)(e);
                    }
                  }}
                  onPointerUp={(e) => {
                    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture?.(e.pointerId);
                  }}
                  onKeyDown={onPillarKey(which)}
                >
                  <rect x={px - 14} y={BEAM + 4} width={28} height={GROUND - BEAM - 4} fill="transparent" />
                  <rect x={px - 7} y={BEAM + 4} width={14} height={GROUND - BEAM - 4} fill={col} fillOpacity={0.25} stroke={col} strokeWidth={1.5} />
                  <rect x={px - 13} y={GROUND - 9} width={26} height={9} rx={2} fill={col} />
                  <text x={px} y={GROUND - 2} textAnchor="middle" fontSize={6.5} fontWeight={700} fill="#ffffff" pointerEvents="none">
                    ◄ ►
                  </text>
                  <text x={px} y={BEAM + 24} textAnchor="middle" fontSize={10} fontWeight={700} fill={col} pointerEvents="none">
                    {which.toUpperCase()}
                  </text>
                </g>
              );
            })}

            {/* Viga de acero flectada por tramos */}
            <path d={beamPath} fill="none" stroke={solved ? TPAL.ok : TPAL.warn} strokeWidth={8.5} strokeLinecap="round" pointerEvents="none" />

            {/* Cotas de tramos */}
            {s.map((l, i) =>
              l > 0 ? (
                <DimLine
                  key={i}
                  x1={X0 + posts[i]! * PX}
                  y1={BEAM}
                  x2={X0 + posts[i + 1]! * PX}
                  y2={BEAM}
                  label={`${l} m`}
                  offset={-22}
                  color={l > MAX_SPAN ? TPAL.warn : TPAL.ok}
                />
              ) : null,
            )}

            {/* Mandos inferiores para mover pilares A y B */}
            {(["a", "b"] as const).map((which, idx) => {
              const cardX = idx === 0 ? 24 : 254;
              const m = state[which];
              const col = which === "a" ? TPAL.blueprint : TPAL.accent;
              const soft = which === "a" ? TPAL.blueprintSoft : TPAL.accentSoft;
              const name = which.toUpperCase();
              return (
                <g key={`ctrl-${which}`}>
                  <rect x={cardX} y={262} width={202} height={38} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <text x={cardX + 101} y={273.5} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.muted} pointerEvents="none">
                    {`PILAR ${name}`}
                  </text>
                  <g
                    role="button"
                    tabIndex={m > 1 ? 0 : -1}
                    aria-label={`Mover pilar ${name} a la izquierda`}
                    aria-disabled={m <= 1}
                    data-notebook-interactive="true"
                    style={{ cursor: m > 1 ? "pointer" : "default", opacity: m > 1 ? 1 : 0.45 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (m > 1) movePillar(which, m - 1);
                    }}
                    onKeyDown={(e) => {
                      if ((e.key === "Enter" || e.key === " ") && m > 1) {
                        e.preventDefault();
                        e.stopPropagation();
                        movePillar(which, m - 1);
                      }
                    }}
                  >
                    <rect x={cardX + 10} y={277} width={58} height={19} rx={5} fill="#f8fafc" stroke={col} strokeWidth={1.2} />
                    <text x={cardX + 39} y={290} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={col} pointerEvents="none">
                      − 1 m
                    </text>
                  </g>
                  <g pointerEvents="none">
                    <rect x={cardX + 74} y={277} width={54} height={19} rx={5} fill={soft} stroke={col} strokeWidth={1.2} />
                    <text x={cardX + 101} y={290} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ink}>
                      {`${m} m`}
                    </text>
                  </g>
                  <g
                    role="button"
                    tabIndex={m < 11 ? 0 : -1}
                    aria-label={`Mover pilar ${name} a la derecha`}
                    aria-disabled={m >= 11}
                    data-notebook-interactive="true"
                    style={{ cursor: m < 11 ? "pointer" : "default", opacity: m < 11 ? 1 : 0.45 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (m < 11) movePillar(which, m + 1);
                    }}
                    onKeyDown={(e) => {
                      if ((e.key === "Enter" || e.key === " ") && m < 11) {
                        e.preventDefault();
                        e.stopPropagation();
                        movePillar(which, m + 1);
                      }
                    }}
                  >
                    <rect x={cardX + 134} y={277} width={58} height={19} rx={5} fill="#f8fafc" stroke={col} strokeWidth={1.2} />
                    <text x={cardX + 163} y={290} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={col} pointerEvents="none">
                      + 1 m
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </>
  );
}
