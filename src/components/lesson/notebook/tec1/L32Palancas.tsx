"use client";

import type { Dispatch, KeyboardEvent, PointerEvent, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Badge, CadBackdrop, DimLine, ForceArrow, IsoBlock, TPAL, TecDefs, ToggleChip, q, useLiveClock, useTecId } from "./dibujo-tec";

/** Tecnología 1.º ESO · 05 Mecanismos básicos · 2. Palancas. */

/** Reto: barra de 2,5 m con una piedra de 80 kg en un extremo; en el otro se hacen 20 kg. Hay que colocar el apoyo
 *  para que quede en equilibrio: 80 · d = 20 · (2,5 − d), d = 0,5 m. */
export const BAR = 2.5;
export const STONE = 80;
export const PUSH = 20;

type State = { x: number; checked: boolean };
const INITIAL: State = { x: 1.25, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.x === "number" && Number.isInteger(s.x * 4) && s.x >= 0.25 && s.x <= 2.25;
  return { x: ok ? (s.x as number) : 1.25, checked: s.checked === true };
};

/** Diferencia de momentos (kg · m): positiva si gana la piedra. */
export const torqueGap = (x: number) => STONE * x - PUSH * (BAR - x);

export function checkLever(x: number) {
  const gap = torqueGap(x);
  if (gap === 0) return { ok: true, message: "Conseguido: 80 · 0,5 = 20 · 2. Con el brazo de la fuerza cuatro veces más largo, basta la cuarta parte de fuerza." };
  if (gap > 0) return { ok: false, message: `Con el apoyo a ${num(x, 2)} m de la piedra, la piedra pesa más: 80 · ${num(x, 2)} es más que 20 · ${num(BAR - x, 2)}. Acerca el apoyo a la piedra.` };
  return { ok: false, message: `Con el apoyo a ${num(x, 2)} m, tus 20 kg pueden de sobra y la piedra sube. Busca el punto en que la barra quede quieta.` };
}

/** Dibujo del reto: 120 px por metro, barra a la altura y = 166. */
const X0 = 90;
const PX = 120;
const Y = 166;

const GENRES = [
  { name: "1.er género", order: ["F", "A", "R"] as const, example: "tijeras, balancín", fulcrumIdx: 1 },
  { name: "2.º género", order: ["A", "R", "F"] as const, example: "carretilla, cascanueces", fulcrumIdx: 0 },
  { name: "3.er género", order: ["A", "F", "R"] as const, example: "pinzas, caña de pescar", fulcrumIdx: 0 },
];

const clampQuarter = (raw: number) => {
  const snapped = 0.25 + Math.round((raw - 0.25) / 0.25) * 0.25;
  return Math.max(0.25, Math.min(2.25, Math.round(snapped * 100) / 100));
};

function L32Body({
  page,
  beat,
  state,
  setState,
}: {
  page: number;
  beat: number;
  state: State;
  setState: Dispatch<SetStateAction<State>>;
}) {
  const id = useTecId();
  const [showArc, setShowArc] = useState(false);
  const t = useLiveClock((page === 1 && showArc) || page === 2, 1.4);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; fuerza, resistencia, apoyo">Una barra que gira</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Fuerza F: la que hacemos. Resistencia R: el peso que hay que vencer. Apoyo A: el punto sobre el que gira.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Los brazos son las distancias del apoyo a cada fuerza: brazo de la fuerza y brazo de la resistencia.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Palanca con fuerza, apoyo, resistencia y brazos">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="PARTES DE UNA PALANCA" />

              {/* Base y fulcro A */}
              <line x1={48} y1={194} x2={432} y2={194} stroke={TPAL.steelStroke} strokeWidth={2.5} />
              <polygon points="164,158 144,194 184,194" fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.5} strokeLinejoin="round" />
              <circle cx={164} cy={156} r={5} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.6} />

              {/* Barra rígida */}
              <rect x={58} y={147} width={366} height={10} rx={3} fill={`url(#${id}-wood)`} stroke={TPAL.woodStroke} strokeWidth={1.4} />
              <circle cx={164} cy={152} r={3.5} fill={TPAL.ink} />

              {/* Resistencia R (bloque 2.5D) */}
              <IsoBlock
                x={62}
                y={109}
                w={42}
                h={38}
                dx={6}
                dy={-5}
                frontFill={`url(#${id}-stone)`}
                topFill={TPAL.stoneLight}
                sideFill={TPAL.stoneDark}
                stroke={TPAL.stoneStroke}
              />
              <Badge x={83} y={88} text="R" tone="neutral" w={32} />

              {/* Fuerza F */}
              <ForceArrow x1={402} y1={82} x2={402} y2={144} color={TPAL.warn} width={2.8} label="F" />
              <Badge x={164} y={214} text="A · apoyo" tone="neutral" w={84} />

              {beat >= 1 && (
                <g>
                  <DimLine x1={83} y1={194} x2={164} y2={194} offset={42} label="brazo de R" color={TPAL.blueprint} />
                  <DimLine x1={164} y1={194} x2={402} y2={194} offset={68} label="brazo de F" color={TPAL.warn} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const tiltRad = showArc ? Math.sin(t * 2) * 0.085 : 0;
    const tiltDeg = (tiltRad * 180) / Math.PI;
    const pivotX = 148;
    const pivotY = 160;
    const leftDy = -62 * Math.sin(tiltRad);
    const rightDy = 252 * Math.sin(tiltRad);

    return (
      <>
        <PageHeading eyebrow="Explicar; fuerza por brazo">La ley de la palanca</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <Formula tex="F \cdot d_F = R \cdot d_R" />
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Una caja de 60 kg a 0,5 m del apoyo se equilibra con 15 kg a 2 m: 60 · 0,5 = 15 · 2 = 30.</p>
              <Note tone="blue">Brazo largo, fuerza pequeña.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Palanca equilibrada con 60 kg a 0,5 m y 15 kg a 2 m">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="EQUILIBRIO DE MOMENTOS · F · dF = R · dR" />

              {beat >= 1 && (
                <ToggleChip
                  x={260}
                  y={16}
                  w={202}
                  h={22}
                  label={showArc ? "Detener recorrido" : "Simular recorrido"}
                  ariaLabel="Simular el recorrido de cada extremo de la palanca"
                  active={showArc}
                  color={TPAL.blueprint}
                  onClick={() => setShowArc((v) => !v)}
                />
              )}

              {/* Arcos de recorrido comparados cuando está activo */}
              {beat >= 1 && showArc && (
                <g pointerEvents="none">
                  <line x1={86} y1={142} x2={86} y2={176} stroke={TPAL.blueprint} strokeWidth={2} strokeDasharray="3 2" />
                  <line x1={400} y1={116} x2={400} y2={204} stroke={TPAL.warn} strokeWidth={2} strokeDasharray="3 2" />
                  <Badge x={86} y={196} text="poco tramo" tone="blue" w={82} />
                  <Badge x={392} y={222} text="4× más recorrido" tone="warn" w={120} />
                </g>
              )}

              {/* Base y apoyo */}
              <line x1={46} y1={198} x2={434} y2={198} stroke={TPAL.steelStroke} strokeWidth={2.4} />
              <polygon points="148,164 130,198 166,198" fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.5} />

              {/* Barra y cargas rotando */}
              <g transform={`rotate(${q(tiltDeg)} ${pivotX} ${pivotY})`}>
                <rect x={68} y={154} width={348} height={9} rx={3} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.4} />
                <IsoBlock
                  x={68}
                  y={114}
                  w={38}
                  h={39}
                  dx={5}
                  dy={-4}
                  frontFill={`url(#${id}-wood)`}
                  topFill={TPAL.woodLight}
                  sideFill={TPAL.woodDark}
                  stroke={TPAL.woodStroke}
                />
                <text x={87} y={138} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
                  60 kg
                </text>
                <ForceArrow x1={400} y1={94} x2={400} y2={150} color={TPAL.warn} width={2.6} label="15 kg" />
              </g>

              <circle cx={pivotX} cy={pivotY} r={4.5} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.6} />

              <Badge x={88} y={q(80 + leftDy * 0.4)} text="60 · 0,5 = 30" tone="blue" w={98} />
              <Badge x={378} y={q(76 + rightDy * 0.25)} text="15 · 2 = 30" tone="warn" w={96} />

              {beat >= 1 && (
                <g>
                  <DimLine x1={87} y1={226} x2={148} y2={226} offset={28} label="0,5 m" color={TPAL.blueprint} />
                  <DimLine x1={148} y1={226} x2={400} y2={226} offset={28} label="2 m" color={TPAL.warn} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 2) {
    const osc = Math.sin(t * 2) * 5;
    return (
      <>
        <PageHeading eyebrow="Explicar; qué queda en medio">Tres géneros</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Primer género: el apoyo en medio. Tijeras, alicates, balancín.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Segundo género: la resistencia en medio. Carretilla, cascanueces. Siempre ahorra fuerza.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Tercer género: la fuerza en medio. Pinzas, caña de pescar. Gasta fuerza, gana precisión.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Orden de fuerza, apoyo y resistencia en los tres géneros">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="CLASIFICACIÓN POR EL ELEMENTO CENTRAL" />
              {GENRES.map((g, i) => {
                if (beat < i) return null;
                const rowY = 82 + i * 82;
                const xs = [196, 294, 392];
                const pivotX = xs[g.fulcrumIdx];
                const pivotDeg = (i === 0 ? osc : i === 1 ? -osc * 0.7 : osc * 0.7) * 0.75;
                return (
                  <g key={g.name}>
                    <rect x={22} y={q(rowY - 34)} width={436} height={72} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                    <Badge x={88} y={q(rowY - 8)} text={g.name} tone={i === 0 ? "blue" : i === 1 ? "ok" : "warn"} w={104} />
                    <text x={88} y={q(rowY + 18)} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
                      {g.example}
                    </text>

                    <g transform={`rotate(${q(pivotDeg)} ${pivotX} ${rowY})`}>
                      <rect x={182} y={q(rowY - 3)} width={226} height={6} rx={3} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.1} />
                      {g.order.map((p, k) => {
                        const px = xs[k];
                        if (p === "A") {
                          return <circle key={p} cx={px} cy={rowY} r={4.5} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.5} />;
                        }
                        if (p === "R") {
                          return (
                            <g key={p}>
                              <rect x={px - 12} y={rowY - 22} width={24} height={19} rx={3} fill={`url(#${id}-wood)`} stroke={TPAL.woodStroke} strokeWidth={1} />
                              <text x={px} y={rowY - 9} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
                                R
                              </text>
                            </g>
                          );
                        }
                        return (
                          <g key={p}>
                            <ForceArrow x1={px} y1={rowY - 28} x2={px} y2={rowY - 5} color={TPAL.warn} width={2.2} />
                            <text x={px + 12} y={rowY - 14} fontSize={11} fontWeight={700} fill={TPAL.warn}>
                              F
                            </text>
                          </g>
                        );
                      })}
                    </g>
                    <polygon points={`${pivotX},${rowY + 3} ${pivotX - 10},${rowY + 21} ${pivotX + 10},${rowY + 21}`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.1} />
                    <text x={pivotX} y={rowY + 32} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.steelStroke}>
                      A
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkLever(state.x) : null;
  const solved = result?.ok === true;
  const gap = torqueGap(state.x);
  const tilt = -Math.max(-10, Math.min(10, gap / 4));
  const fx = X0 + state.x * PX;

  const dragFulcrum = (e: PointerEvent<SVGGElement>) => {
    const svg = e.currentTarget.ownerSVGElement;
    const matrix = svg?.getScreenCTM?.();
    if (!svg || !matrix) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const local = pt.matrixTransform(matrix.inverse());
    const xMeters = clampQuarter((local.x - X0) / PX);
    setState((s) => (s.x === xMeters ? s : { x: xMeters, checked: false }));
  };

  const onFulcrumKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 0.25 : -0.25;
    const next = clampQuarter(state.x + dir);
    setState((s) => (s.x === next ? s : { x: next, checked: false }));
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Equilibra la palanca</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Una barra de 2,5 m tiene una piedra de 80 kg en un extremo. En el otro haces 20 kg de fuerza. Coloca el punto de apoyo para que la barra quede en equilibrio.</p>
          <p className="nb-caption">Arrastra el triángulo de apoyo bajo la barra o pulsa una muesca del raíl.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: posición del apoyo bajo una barra con una piedra">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="BANCO DE EQUILIBRIO · PALANCA DE 2,5 m" />

            {/* Estado arriba a la derecha */}
            <g pointerEvents="none">
              <rect
                x={gap === 0 ? 356 : gap > 0 ? 348 : 374}
                y={15}
                width={gap === 0 ? 106 : gap > 0 ? 114 : 88}
                height={20}
                rx={5}
                fill={gap === 0 ? TPAL.okSoft : gap > 0 ? TPAL.blueprintSoft : TPAL.warnSoft}
                stroke={gap === 0 ? TPAL.ok : gap > 0 ? TPAL.blueprint : TPAL.warn}
                strokeWidth={1.2}
              />
              <text
                x={gap === 0 ? 409 : gap > 0 ? 405 : 418}
                y={28.5}
                textAnchor="middle"
                fontSize={9.5}
                fontWeight={700}
                fill={gap === 0 ? TPAL.ok : gap > 0 ? TPAL.blueprint : TPAL.warn}
              >
                {gap === 0 ? "✓ En equilibrio" : gap > 0 ? "↙ Vence la piedra" : "↘ Vences tú"}
              </text>
            </g>

            {/* Barra graduada y cargas rotando respecto al apoyo */}
            <g transform={`rotate(${q(tilt)} ${q(fx)} ${Y})`}>
              <rect x={X0} y={Y - 5} width={BAR * PX} height={9} rx={3} fill={solved ? TPAL.okSoft : `url(#${id}-steel)`} stroke={solved ? TPAL.ok : TPAL.steelStroke} strokeWidth={1.5} />
              {Array.from({ length: 11 }, (_, idx) => {
                const tx = X0 + idx * 0.25 * PX;
                return <line key={idx} x1={q(tx)} y1={Y - 4} x2={q(tx)} y2={Y + 3} stroke={TPAL.steelStroke} strokeWidth={idx % 2 === 0 ? 1.3 : 0.8} strokeOpacity={0.7} />;
              })}
              <IsoBlock
                x={X0 - 4}
                y={Y - 47}
                w={44}
                h={41}
                dx={6}
                dy={-5}
                frontFill={`url(#${id}-stone)`}
                topFill={TPAL.stoneLight}
                sideFill={TPAL.stoneDark}
                stroke={TPAL.stoneStroke}
              />
              <text x={X0 + 18} y={Y - 22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
                80 kg
              </text>
              <ForceArrow x1={X0 + BAR * PX} y1={Y - 64} x2={X0 + BAR * PX} y2={Y - 7} color={TPAL.warn} width={2.8} />
              <text x={X0 + BAR * PX - 10} y={Y - 36} textAnchor="end" fontSize={11} fontWeight={700} fill={TPAL.warn}>
                20 kg
              </text>
            </g>

            {/* Raíl base del suelo con muescas pulsables */}
            <line x1={48} x2={432} y1={Y + 35} y2={Y + 35} stroke={TPAL.steelStroke} strokeWidth={2.4} />
            {Array.from({ length: 9 }, (_, idx) => {
              const pos = 0.25 + idx * 0.25;
              const mx = X0 + pos * PX;
              const active = state.x === pos;
              return (
                <g
                  key={pos}
                  role="button"
                  tabIndex={0}
                  aria-label={`Colocar apoyo en ${num(pos, 2)} m`}
                  data-notebook-interactive="true"
                  style={{ cursor: "pointer" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setState((s) => (s.x === pos ? s : { x: pos, checked: false }));
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      setState((s) => (s.x === pos ? s : { x: pos, checked: false }));
                    }
                  }}
                >
                  <rect x={q(mx - 11)} y={Y + 25} width={22} height={20} fill="transparent" />
                  <circle cx={q(mx)} cy={Y + 35} r={active ? 4.5 : 3.2} fill={active ? TPAL.copperMid : "#ffffff"} stroke={active ? TPAL.copperDark : TPAL.steelStroke} strokeWidth={1.3} />
                </g>
              );
            })}

            {/* Triángulo de apoyo arrastrable directamente */}
            <g
              role="button"
              tabIndex={0}
              aria-label={`apoyo: ${num(state.x, 2)} m`}
              data-notebook-interactive="true"
              style={{ cursor: "ew-resize" }}
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                e.currentTarget.focus();
                e.currentTarget.setPointerCapture?.(e.pointerId);
                dragFulcrum(e);
              }}
              onPointerMove={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.preventDefault();
                  dragFulcrum(e);
                }
              }}
              onPointerUp={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.currentTarget.releasePointerCapture?.(e.pointerId);
                }
              }}
              onKeyDown={onFulcrumKey}
            >
              <rect x={q(fx - 26)} y={Y - 6} width={52} height={46} fill="transparent" />
              <polygon points={`${q(fx)},${Y + 3} ${q(fx - 17)},${Y + 35} ${q(fx + 17)},${Y + 35}`} fill={`url(#${id}-copper)`} stroke={TPAL.copperDark} strokeWidth={1.4} strokeLinejoin="round" />
              <text x={q(fx)} y={Y + 30} textAnchor="middle" fontSize={7.5} fontWeight={700} fill={TPAL.copperDark} pointerEvents="none">
                ◄ ►
              </text>
              <circle cx={q(fx)} cy={Y + 2} r={4} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.5} />
            </g>

            {/* Cotas de brazos en tiempo real */}
            <DimLine x1={X0} y1={Y + 36} x2={fx} y2={Y + 36} offset={22} label={`${num(state.x, 2)} m`} color={TPAL.blueprint} />
            <DimLine x1={fx} y1={Y + 36} x2={X0 + BAR * PX} y2={Y + 36} offset={22} label={`${num(BAR - state.x, 2)} m`} color={TPAL.warn} />

            {/* Comparación de momentos y nivel de burbuja en la banda inferior */}
            <Badge x={114} y={284} text={`piedra: 80 · ${num(state.x, 2)} = ${num(STONE * state.x, 1)}`} tone={gap === 0 ? "ok" : "blue"} w={166} />
            <rect x={210} y={275} width={60} height={18} rx={9} fill={gap === 0 ? TPAL.okSoft : "#ffffff"} stroke={gap === 0 ? TPAL.ok : TPAL.panelBorder} />
            <circle cx={q(240 + Math.max(-18, Math.min(18, -gap * 0.2)))} cy={284} r={5} fill={gap === 0 ? TPAL.ok : TPAL.warn} />
            <Badge x={366} y={284} text={`tú: 20 · ${num(BAR - state.x, 2)} = ${num(PUSH * (BAR - state.x), 1)}`} tone={gap === 0 ? "ok" : "warn"} w={166} />
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L32Palancas() {
  const [state, setState] = useNotebookState("tec1-32", INITIAL, validate);
  const solved = state.checked && checkLever(state.x).ok;

  const pages: NotebookPage[] = [
    {
      title: "Una barra que gira",
      beats: 2,
      tutor: {
        say: ["Una palanca es una barra rígida que gira sobre un punto de apoyo."],
        doubts: [{ id: "brazo", label: "¿Qué es el brazo?", message: "La distancia del punto de apoyo a la fuerza o a la resistencia." }],
      },
    },
    {
      title: "La ley de la palanca",
      beats: 2,
      tutor: {
        say: ["La palanca está en equilibrio cuando la fuerza por su brazo iguala a la resistencia por el suyo."],
        doubts: [{ id: "gratis", label: "¿Se gana fuerza gratis?", message: "No: con el brazo largo el extremo recorre más camino. Lo que se gana en fuerza se pierde en recorrido." }],
      },
    },
    {
      title: "Tres géneros",
      beats: 3,
      tutor: {
        say: ["El género depende de qué queda en medio: el apoyo, la resistencia o la fuerza."],
        doubts: [{ id: "tercero", label: "¿Para qué sirve el tercer género?", message: "Hace falta más fuerza que la carga, pero el extremo se mueve mucho y rápido: sirve para precisión o velocidad, como unas pinzas." }],
      },
    },
    {
      title: "Equilibra la palanca",
      done: solved,
      tutor: {
        say: ["Mueve el punto de apoyo bajo la barra hasta que tus 20 kg equilibren la piedra."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La piedra pesa 4 veces más que tu fuerza: su brazo debe ser 4 veces más corto." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-32" title="Palancas" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L32Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
