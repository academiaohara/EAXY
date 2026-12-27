"use client";

import { type KeyboardEvent, useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { useTween } from "../tween";
import {
  Badge,
  CadBackdrop,
  ForceArrow,
  IsoBlock,
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 04 Estructuras · 4. Estabilidad y resistencia. */

/** Reto: un expositor de 60 cm y 2 kg, con el centro de gravedad a 40 cm, debe aguantar inclinado 20° sin volcar.
 *  La base mide como mucho 20 cm y se le puede poner lastre a 2 cm del suelo. Con base de 20 cm basta 1 kg. */
export const MASS = 2;
export const CG = 40;
export const TILT = 20;
const BALLAST_H = 2;
const TAN = Math.tan((TILT * Math.PI) / 180);

type State = { base: number; ballast: number; checked: boolean };
const INITIAL: State = { base: 10, ballast: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const base = typeof s.base === "number" && [10, 15, 20].includes(s.base) ? s.base : 10;
  const ballast = typeof s.ballast === "number" && Number.isInteger(s.ballast * 2) && s.ballast >= 0 && s.ballast <= 4 ? s.ballast : 0;
  return { base, ballast, checked: s.checked === true };
};

/** Altura del centro de gravedad con lastre, en cm. */
export const cgHeight = (ballast: number) => (MASS * CG + ballast * BALLAST_H) / (MASS + ballast);
/** Aguanta si, inclinado, la vertical del centro de gravedad cae dentro de la base. */
export const stands = (base: number, ballast: number) => cgHeight(ballast) * TAN <= base / 2;

export function checkStability(base: number, ballast: number) {
  if (!stands(base, ballast)) return { ok: false, message: `Vuelca: inclinado 20°, la vertical del centro de gravedad (a ${num(cgHeight(ballast), 1)} cm) cae fuera de la base.` };
  if (base === 20 && ballast === 1) return { ok: true, message: "Conseguido: con la base más ancha posible basta 1 kg de lastre. El centro de gravedad baja a unos 27 cm y su vertical cae justo dentro de la base." };
  return { ok: false, message: "No vuelca, pero se puede conseguir con menos lastre." };
}

/** Dibujo del reto: 2,8 px por cm, pivote en la esquina inferior derecha de la base. */
const K = 2.8;
const PIV = { x: 296, y: 222 };

export default function L27Estabilidad() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-27", INITIAL, validate);
  const [onEdge, setOnEdge] = useState(true);

  const result = state.checked ? checkStability(state.base, state.ballast) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Resistente, rígida y estable",
      beats: 3,
      tutor: {
        say: ["Una buena estructura cumple tres condiciones a la vez."],
        doubts: [{ id: "rigida", label: "¿Rígida no es lo mismo que resistente?", message: "No: una balda puede no romperse y aun así doblarse tanto que los libros resbalen. Resiste, pero no es rígida." }],
      },
    },
    {
      title: "El listón de canto",
      beats: 2,
      tutor: {
        say: ["El mismo listón se dobla mucho menos colocado de canto que plano."],
        doubts: [{ id: "cuanto", label: "¿Cuánto menos?", message: "La rigidez crece con el cuadrado del canto para un mismo listón: 5 cm frente a 2 cm dan (5 ÷ 2)² ≈ 6 veces." }],
      },
    },
    {
      title: "Que no vuelque",
      done: solved,
      tutor: {
        say: ["Ajusta la base y el lastre para que el expositor aguante inclinado 20° con el menor lastre posible."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Primero la base más ancha que se permite; después sube el lastre de medio en medio kilo." }],
      },
    },
  ];

  const resetAll = () => {
    setOnEdge(true);
    setState(INITIAL);
  };

  return (
    <Notebook lessonId="tec1-27" title="Estabilidad y resistencia" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L27Body
          svgId={svgId}
          page={page}
          beat={beat}
          state={state}
          setState={setState}
          result={result}
          solved={solved}
          onEdge={onEdge}
          setOnEdge={setOnEdge}
        />
      )}
    </Notebook>
  );
}

function L27Body({
  svgId,
  page,
  beat,
  state,
  setState,
  result,
  solved,
  onEdge,
  setOnEdge,
}: {
  svgId: string;
  page: number;
  beat: number;
  state: State;
  setState: (updater: State | ((prev: State) => State)) => void;
  result: { ok: boolean; message: string } | null;
  solved: boolean;
  onEdge: boolean;
  setOnEdge: (v: boolean | ((p: boolean) => boolean)) => void;
}) {
  const bendAnim = useTween(onEdge && beat >= 1 ? 8 : 50, `${page}-${beat}-${onEdge}`);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; tres condiciones">Resistente, rígida y estable</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Resistente: soporta todas las cargas sin romperse.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Rígida: se deforma muy poco bajo la carga.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Estable: no vuelca. Lo es mientras la vertical del centro de gravedad caiga dentro de la base.</p>
              <Note tone="blue">Base ancha y centro de gravedad bajo dan mayor estabilidad.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres condiciones de una estructura: resistencia, rigidez y estabilidad">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Condiciones estructurales" />

              {[
                { label: "1. Resistente", sub: "no se rompe", c: TPAL.blueprint, y: 54 },
                { label: "2. Rígida", sub: "se deforma poco", c: TPAL.warn, y: 128 },
                { label: "3. Estable", sub: "no vuelca", c: TPAL.ok, y: 202 },
              ].map((item, i) => (
                <g key={item.label} opacity={i <= beat ? 1 : 0.35} pointerEvents="none">
                  <rect x={28} y={item.y} width={180} height={58} rx={8} fill="#ffffff" stroke={item.c} strokeWidth={1.5} />
                  <text x={44} y={item.y + 26} fontSize={12.5} fontWeight={700} fill={item.c}>
                    {item.label}
                  </text>
                  <text x={44} y={item.y + 44} fontSize={10.5} fill={TPAL.muted}>
                    {item.sub}
                  </text>
                </g>
              ))}

              {/* Esquema de estabilidad */}
              {beat >= 2 && (
                <g pointerEvents="none">
                  <rect x={232} y={54} width={220} height={206} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.3} />
                  <line x1={256} x2={428} y1={228} y2={228} stroke={TPAL.stoneStroke} strokeWidth={2} />
                  <g transform="rotate(14 358 228)">
                    <rect x={306} y={216} width={52} height={12} fill={`url(#${svgId}-stone)`} stroke={TPAL.ink} />
                    <rect x={326} y={108} width={12} height={108} fill={`url(#${svgId}-wood)`} stroke={TPAL.woodStroke} />
                  </g>
                  <circle cx={346} cy={170} r={5.5} fill={TPAL.warn} />
                  <line x1={346} x2={346} y1={170} y2={228} stroke={TPAL.ok} strokeWidth={1.8} strokeDasharray="4 3" />
                  <Badge x={342} y={78} text="Vertical dentro de la base ✓" tone="ok" w={174} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const showEdge = beat >= 1 && onEdge;
    return (
      <>
        <PageHeading eyebrow="Explicar; rigidez de una viga">El listón de canto</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Un listón de 2 × 5 cm colocado plano (los 5 cm en horizontal) flecha mucho con un peso en el centro.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>El mismo listón de canto (los 5 cm en vertical) es unas seis veces más rígido: misma madera, distinta orientación.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ensayo interactivo de rigidez entre listón plano y listón de canto">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Orientación del perfil · gira el listón" />

              {/* Sección transversal */}
              <rect x={28} y={54} width={116} height={186} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <text x={86} y={76} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.muted}>
                SECCIÓN (2 × 5 cm)
              </text>
              <rect
                x={showEdge ? 74 : 56}
                y={showEdge ? 112 : 136}
                width={showEdge ? 24 : 60}
                height={showEdge ? 60 : 24}
                rx={2}
                fill={`url(#${svgId}-wood)`}
                stroke={TPAL.woodStroke}
                strokeWidth={1.8}
              />
              <Badge x={86} y={214} text={showEdge ? "De canto" : "Plano"} tone={showEdge ? "ok" : "warn"} w={86} />

              {/* Viga en ensayo */}
              <rect x={158} y={54} width={296} height={186} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <polygon points="180,152 188,140 196,152" fill={TPAL.stoneStroke} />
              <polygon points="416,152 424,140 432,152" fill={TPAL.stoneStroke} />
              <path
                d={`M188,136 Q306,${q(136 + bendAnim)} 424,136`}
                fill="none"
                stroke={showEdge ? TPAL.ok : TPAL.warn}
                strokeWidth={showEdge ? 14 : 7}
                strokeLinecap="round"
              />
              <ForceArrow x1={306} y1={76} x2={306} y2={q(124 + bendAnim * 0.45)} label="carga" color={TPAL.ink} width={2.2} />
              <Badge x={306} y={214} text={showEdge ? "6× más rígido (apenas flecta)" : "Flecta mucho"} tone={showEdge ? "ok" : "warn"} />

              {beat >= 1 && (
                <ToggleChip
                  x={28}
                  y={274}
                  w={204}
                  label={onEdge ? "Colocar plano (2 cm canto)" : "Colocar de canto (5 cm canto)"}
                  active={onEdge}
                  color={TPAL.ok}
                  onClick={() => setOnEdge((v) => !v)}
                />
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const h = cgHeight(state.ballast);
  const half = (state.base / 2) * K;
  const t = (TILT * Math.PI) / 180;
  const lx = -half;
  const ly = -h * K;
  const cg = {
    x: q(PIV.x + lx * Math.cos(t) - ly * Math.sin(t)),
    y: q(PIV.y + lx * Math.sin(t) + ly * Math.cos(t)),
  };
  const ok = stands(state.base, state.ballast);
  const baseLeftX = q(PIV.x - 2 * half * Math.cos(t));
  const changeBase = (next: number) => {
    const clamped = Math.max(10, Math.min(20, Math.round(next / 5) * 5));
    setState((st) => (st.base === clamped ? st : { ...st, base: clamped, checked: false }));
  };
  const changeBallast = (next: number) => {
    const clamped = Math.max(0, Math.min(4, Math.round(next * 2) / 2));
    setState((st) => (st.ballast === clamped ? st : { ...st, ballast: clamped, checked: false }));
  };
  const onBaseKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 5 : -5;
    changeBase(state.base + dir);
  };
  const onBallastKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 0.5 : -0.5;
    changeBallast(state.ballast + dir);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Que no vuelque</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Un expositor de 60 cm y 2 kg tiene su centro de gravedad a 40 cm. Debe aguantar inclinado 20° sin volcar, con una base de 20 cm como mucho. Usa el menor lastre posible.</p>
          <p className="nb-caption">Ajusta la base y el lastre en los mandos hasta que la plomada caiga dentro del apoyo.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((st) => ({ ...st, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Expositor inclinado 20 grados con centro de gravedad y plomada">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Estabilidad · plomada" />

            {/* Pastilla de estado arriba a la derecha (sin solapar el expositor) */}
            <g pointerEvents="none">
              <rect
                x={278}
                y={15}
                width={184}
                height={20}
                rx={5}
                fill={solved || ok ? (solved ? TPAL.okSoft : TPAL.blueprintSoft) : TPAL.warnSoft}
                stroke={solved || ok ? (solved ? TPAL.ok : TPAL.blueprint) : TPAL.warn}
                strokeWidth={1.2}
              />
              <text
                x={370}
                y={28.5}
                textAnchor="middle"
                fontSize={9.5}
                fontWeight={700}
                fill={solved || ok ? (solved ? TPAL.ok : TPAL.blueprintDark) : TPAL.warn}
              >
                {`CDG a ${num(h, 1)} cm · ${ok ? "Estable ✓" : "Vuelca ✕"}`}
              </text>
            </g>

            {/* Suelo */}
            <line x1={74} x2={440} y1={PIV.y} y2={PIV.y} stroke={TPAL.stoneStroke} strokeWidth={2} />

            {/* Zona de apoyo segura */}
            <line x1={baseLeftX} x2={PIV.x} y1={PIV.y} y2={PIV.y} stroke={ok ? TPAL.ok : TPAL.warn} strokeWidth={4} />

            {/* Expositor inclinado 20° */}
            <g transform={`rotate(${TILT} ${PIV.x} ${PIV.y})`} pointerEvents="none">
              <IsoBlock
                x={q(PIV.x - 2 * half)}
                y={q(PIV.y - 2.2 * K)}
                w={q(2 * half)}
                h={q(2.2 * K)}
                dx={4}
                dy={-3}
                frontFill={`url(#${svgId}-steel)`}
                topFill={TPAL.steelLight}
                sideFill={TPAL.steelDark}
                stroke={TPAL.ink}
              />
              {state.ballast > 0 && (
                <rect
                  x={q(PIV.x - half - state.ballast * 5.5)}
                  y={q(PIV.y - 2.2 * K - 10)}
                  width={q(state.ballast * 11)}
                  height={10}
                  rx={2}
                  fill={TPAL.ink}
                />
              )}
              <rect
                x={q(PIV.x - half - 2 * K)}
                y={q(PIV.y - 60 * K)}
                width={q(4 * K)}
                height={q(57.8 * K)}
                rx={2}
                fill={`url(#${svgId}-wood)`}
                stroke={TPAL.woodStroke}
                strokeWidth={1.3}
              />
            </g>

            {/* Plomada desde el centro de gravedad */}
            <line x1={cg.x} x2={cg.x} y1={cg.y} y2={PIV.y + 12} stroke={ok ? TPAL.ok : TPAL.warn} strokeWidth={2.1} strokeDasharray="5 3" />
            <circle cx={cg.x} cy={cg.y} r={6} fill={ok ? TPAL.ok : TPAL.warn} stroke="#ffffff" strokeWidth={1.5} />
            <circle cx={PIV.x} cy={PIV.y} r={4} fill={TPAL.ink} />
            <text x={PIV.x + 8} y={PIV.y + 15} fontSize={9.5} fontWeight={600} fill={TPAL.muted}>
              pivote
            </text>

            {/* Mando izquierdo: BASE (máx. 20 cm) */}
            <g>
              <rect x={20} y={258} width={206} height={42} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <text x={123} y={270} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.muted} pointerEvents="none">
                BASE (máx. 20 cm)
              </text>
              <g
                role="button"
                tabIndex={state.base > 10 ? 0 : -1}
                aria-label="Reducir base 5 cm"
                aria-disabled={state.base <= 10}
                data-notebook-interactive="true"
                style={{ cursor: state.base > 10 ? "pointer" : "default", opacity: state.base > 10 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.base > 10) changeBase(state.base - 5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.base > 10) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeBase(state.base - 5);
                  }
                }}
              >
                <rect x={30} y={274} width={54} height={22} rx={5} fill="#f8fafc" stroke={TPAL.accent} strokeWidth={1.2} />
                <text x={57} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  − 5
                </text>
              </g>
              <g
                role="button"
                tabIndex={0}
                aria-label={`base: ${state.base} cm`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onBaseKey}
              >
                <rect x={90} y={274} width={66} height={22} rx={5} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.3} />
                <text x={123} y={288.5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${state.base} cm`}
                </text>
              </g>
              <g
                role="button"
                tabIndex={state.base < 20 ? 0 : -1}
                aria-label="Aumentar base 5 cm"
                aria-disabled={state.base >= 20}
                data-notebook-interactive="true"
                style={{ cursor: state.base < 20 ? "pointer" : "default", opacity: state.base < 20 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.base < 20) changeBase(state.base + 5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.base < 20) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeBase(state.base + 5);
                  }
                }}
              >
                <rect x={162} y={274} width={54} height={22} rx={5} fill="#f8fafc" stroke={TPAL.accent} strokeWidth={1.2} />
                <text x={189} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  + 5
                </text>
              </g>
            </g>

            {/* Mando derecho: LASTRE EN LA BASE */}
            <g>
              <rect x={242} y={258} width={218} height={42} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <text x={351} y={270} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.muted} pointerEvents="none">
                LASTRE EN LA BASE
              </text>
              <g
                role="button"
                tabIndex={state.ballast > 0 ? 0 : -1}
                aria-label="Quitar 0,5 kg de lastre"
                aria-disabled={state.ballast <= 0}
                data-notebook-interactive="true"
                style={{ cursor: state.ballast > 0 ? "pointer" : "default", opacity: state.ballast > 0 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.ballast > 0) changeBallast(state.ballast - 0.5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.ballast > 0) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeBallast(state.ballast - 0.5);
                  }
                }}
              >
                <rect x={252} y={274} width={56} height={22} rx={5} fill="#f8fafc" stroke={TPAL.blueprint} strokeWidth={1.2} />
                <text x={280} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.blueprint} pointerEvents="none">
                  − 0,5
                </text>
              </g>
              <g
                role="button"
                tabIndex={0}
                aria-label={`lastre: ${num(state.ballast, 1)} kg`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onBallastKey}
              >
                <rect x={314} y={274} width={74} height={22} rx={5} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.3} />
                <text x={351} y={288.5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${num(state.ballast, 1)} kg`}
                </text>
              </g>
              <g
                role="button"
                tabIndex={state.ballast < 4 ? 0 : -1}
                aria-label="Añadir 0,5 kg de lastre"
                aria-disabled={state.ballast >= 4}
                data-notebook-interactive="true"
                style={{ cursor: state.ballast < 4 ? "pointer" : "default", opacity: state.ballast < 4 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.ballast < 4) changeBallast(state.ballast + 0.5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.ballast < 4) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeBallast(state.ballast + 0.5);
                  }
                }}
              >
                <rect x={394} y={274} width={56} height={22} rx={5} fill="#f8fafc" stroke={TPAL.blueprint} strokeWidth={1.2} />
                <text x={422} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.blueprint} pointerEvents="none">
                  + 0,5
                </text>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}
