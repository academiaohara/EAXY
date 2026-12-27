"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { curvedArrow } from "../kit";
import {
  Badge,
  CadBackdrop,
  DimLine,
  q,
  TecDefs,
  TPAL,
  useLiveClock,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 02 Expresión y comunicación gráfica · 4. Escalas. */

/** Reto: una pared de 6 m (6000 mm) y 2,5 m de alto en un A4 apaisado (297 mm de largo). Escala 1:n con n de 5 en 5:
 *  el dibujo más grande que cabe es a 1:25 (240 mm); a 1:20 mediría 300 mm. */
export const WALL = 6000;
export const WALL_H = 2500;
export const SHEET = 297;
export const N_MIN = 5;
export const N_MAX = 100;

type State = { n: number; checked: boolean };
const INITIAL: State = { n: N_MAX, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.n === "number" && Number.isInteger(s.n) && s.n % 5 === 0 && s.n >= N_MIN && s.n <= N_MAX;
  return { n: ok ? (s.n as number) : N_MAX, checked: s.checked === true };
};

export const drawn = (n: number) => WALL / n;
export const fitsSheet = (n: number) => drawn(n) <= SHEET;

export function checkScale(n: number) {
  const d = drawn(n);
  if (!fitsSheet(n)) return { ok: false, message: `A 1:${n} la pared mide ${num(d, 1)} mm en el dibujo: no cabe en los 297 mm del A4.` };
  if (fitsSheet(n - 5)) return { ok: false, message: `A 1:${n} cabe (${num(d, 1)} mm), pero a 1:${n - 5} sería más grande y también cabría.` };
  return { ok: true, message: "Conseguido: a 1:25 la pared mide 6000 ÷ 25 = 240 mm y cabe en el A4. A 1:20 mediría 300 mm y se saldría." };
}

/** Hoja del reto: 1,22 px por mm del dibujo. */
const PX = 1.22;
const SX = 46;
const SY = 68;
const A4_W = q(SHEET * PX);
const A4_H = 160;

function quadPoint(x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, u: number): [number, number] {
  const m = 1 - u;
  return [q(m * m * x0 + 2 * m * u * cx + u * u * x1), q(m * m * y0 + 2 * m * u * cy + u * u * y1)];
}

export default function L11Escalas() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-11", INITIAL, validate);
  const result = state.checked ? checkScale(state.n) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Qué es la escala",
      beats: 3,
      tutor: {
        say: ["La escala compara una medida del dibujo con la misma medida en la realidad."],
        doubts: [{ id: "normalizadas", label: "¿Qué escalas se usan?", message: "Las normalizadas: de reducción 1:2, 1:5, 1:10, 1:20, 1:50, 1:100…; de ampliación 2:1, 5:1, 10:1." }],
      },
    },
    {
      title: "Dibujar y leer un plano",
      beats: 2,
      tutor: {
        say: ["Para dibujar se divide la medida real entre la escala; para leer un plano, se multiplica."],
        doubts: [{ id: "regla", label: "¿Mido el plano con la regla?", message: "No: se leen las cotas escritas. La escala solo ayuda si falta alguna medida." }],
      },
    },
    {
      title: "Encaja la pared en el A4",
      done: solved,
      tutor: {
        say: ["Elige la escala con la que una pared de 6 m se ve lo más grande posible sin salirse del A4."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El A4 apaisado mide 297 mm. Divide 6000 mm entre cada escala y mira cuál es la mayor que cabe." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-11" title="Escalas" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L11Body svgId={svgId} page={page} beat={beat} state={state} setState={setState} result={result} solved={solved} />}
    </Notebook>
  );
}

function L11Body({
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
        <PageHeading eyebrow="Explicar; dibujo entre realidad">Qué es la escala</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>A escala natural, 1:1, el dibujo mide exactamente lo mismo que el objeto real.</p>
              <Formula tex="E = \dfrac{\text{medida en el dibujo}}{\text{medida real}}" />
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>De reducción (1:2, 1:50…): el dibujo es más pequeño que la realidad. Para edificios, muebles o mapas.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>De ampliación (2:1, 5:1…): el dibujo es mayor que la realidad. Para piezas diminutas como tornillos o chips.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Chapa mecánica a escala natural 1:1, reducción 1:2 y ampliación 2:1">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Misma pieza (40 mm reales) en tres escalas" />

              {/* 1:1 Natural */}
              <g pointerEvents="none">
                <polygon points="44,126 112,126 124,138 124,176 44,176" fill={`url(#${svgId}-steel)`} stroke={TPAL.ink} strokeWidth={1.6} />
                <circle cx={72} cy={151} r={8} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.2} />
                <DimLine x1={44} y1={126} x2={124} y2={126} label="40" offset={-16} color={TPAL.ink} />
                <Badge x={84} y={206} text="1:1 natural" tone="neutral" />
              </g>

              {/* 1:2 Reducción */}
              {beat >= 1 && (
                <g pointerEvents="none">
                  <polygon points="164,138 198,138 204,144 204,163 164,163" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.5} />
                  <circle cx={178} cy={151} r={4} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.1} />
                  <DimLine x1={164} y1={138} x2={204} y2={138} label="40" offset={-16} color={TPAL.blueprint} />
                  <Badge x={184} y={206} text="1:2 reducción" tone="blue" />
                </g>
              )}

              {/* 2:1 Ampliación */}
              {beat >= 2 && (
                <g pointerEvents="none">
                  <polygon points="246,100 382,100 406,124 406,200 246,200" fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.8} />
                  <circle cx={302} cy={150} r={16} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.4} />
                  <DimLine x1={246} y1={100} x2={406} y2={100} label="40" offset={-18} color={TPAL.ok} />
                  <Badge x={326} y={230} text="2:1 ampliación" tone="ok" />
                </g>
              )}

              <Badge x={240} y={282} text="La cota escrita (40) es siempre la medida real" tone="blue" />
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const top = curvedArrow(152, 92, 240, 48, 328, 92, { size: 8.5, tipBack: 2 });
    const bot = curvedArrow(328, 134, 240, 178, 152, 134, { size: 8.5, tipBack: 2 });
    const u1 = (clock * 0.5) % 1;
    const u2 = (clock * 0.5 + 0.5) % 1;
    const d1 = quadPoint(152, 92, 240, 48, 328, 92, u1);
    const d2 = quadPoint(328, 134, 240, 178, 152, 134, u2);

    return (
      <>
        <PageHeading eyebrow="Explicar; dividir o multiplicar">Dibujar y leer un plano</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Para dibujar a escala 1:n se divide la medida real entre n: una fachada de 12 m (1200 cm) a 1:100 mide 12 cm.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Para leer un plano a 1:n se multiplica por n: un pasillo de 8 cm en un plano a 1:50 mide 8 · 50 = 400 cm (4 m).</p>
              <Note tone="blue">En obra se leen siempre las cotas escritas antes que medir con la regla.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Conversión entre medida real y medida del plano">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Cálculo bidireccional con escala 1:n" />

              <rect x={34} y={84} width={116} height={58} rx={9} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.6} />
              <text x={92} y={108} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.blueprint}>
                REALIDAD
              </text>
              <text x={92} y={128} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.ink}>
                medida real
              </text>

              <rect x={330} y={84} width={116} height={58} rx={9} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.6} />
              <text x={388} y={108} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ok}>
                PLANO
              </text>
              <text x={388} y={128} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.ink}>
                en el papel
              </text>

              <path d={top.arc} fill="none" stroke={TPAL.blueprint} strokeWidth={2.1} />
              <path d={top.head} fill={TPAL.blueprint} />
              <circle cx={d1[0]} cy={d1[1]} r={4} fill={TPAL.blueprint} stroke="#ffffff" strokeWidth={1.2} />
              <Badge x={240} y={54} text="Dibujar: ÷ n" tone="blue" />

              {beat >= 1 && (
                <g>
                  <path d={bot.arc} fill="none" stroke={TPAL.warn} strokeWidth={2.1} />
                  <path d={bot.head} fill={TPAL.warn} />
                  <circle cx={d2[0]} cy={d2[1]} r={4} fill={TPAL.warn} stroke="#ffffff" strokeWidth={1.2} />
                  <Badge x={240} y={172} text="Leer: · n" tone="warn" />
                </g>
              )}

              {/* Ejemplos prácticos */}
              <rect x={34} y={206} width={412} height={40} rx={7} fill="#ffffff" stroke={TPAL.panelBorder} />
              <text x={48} y={230} fontSize={11.5} fontWeight={600} fill={TPAL.blueprintDark}>
                Ejemplo dibujar (1:100): casa de 12 m = 1200 cm → 1200 ÷ 100 = 12 cm
              </text>

              {beat >= 1 && (
                <g pointerEvents="none">
                  <rect x={34} y={254} width={412} height={40} rx={7} fill="#ffffff" stroke={TPAL.warn} />
                  <text x={48} y={278} fontSize={11.5} fontWeight={600} fill={TPAL.warn}>
                    Ejemplo leer (1:50): pasillo de 8 cm → 8 · 50 = 400 cm = 4 m
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const d = drawn(state.n);
  const fits = fitsSheet(state.n);
  const wallPxW = q(d * PX);
  const wallPxH = q((WALL_H / state.n) * PX);
  const groundY = SY + A4_H - 28;
  const wallY = q(groundY - wallPxH);
  const hatchY = Math.max(SY, wallY);
  const hatchH = Math.max(0, Math.min(groundY, wallY + wallPxH) - hatchY);
  const pct = Math.min(999, Math.round((d / SHEET) * 100));
  const changeN = (next: number) => {
    const snapped = Math.round(next / 5) * 5;
    const clamped = Math.max(N_MIN, Math.min(N_MAX, snapped));
    setState((s) => (s.n === clamped ? s : { n: clamped, checked: false }));
  };
  const onNKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 5 : -5;
    changeN(state.n + dir);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Encaja la pared en el A4</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Una pared mide 6 m de largo. Elige la escala 1:n con la que se dibuja lo más grande posible sin salirse de un A4 apaisado (297 mm).</p>
          <p className="nb-caption">Ajusta la escala 1:n con − / + (o flechas). La lámina blanca representa el formato A4.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Lámina A4 apaisada con la fachada escalada de la pared">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Formato A4 apaisado (297 mm)" />

            {/* Escala (y aviso de desbordamiento) arriba a la derecha */}
            <g pointerEvents="none">
              <rect
                x={fits ? 368 : 318}
                y={15}
                width={fits ? 94 : 144}
                height={20}
                rx={5}
                fill={!fits ? TPAL.warnSoft : solved ? TPAL.okSoft : TPAL.blueprintSoft}
                stroke={!fits ? TPAL.warn : solved ? TPAL.ok : TPAL.blueprint}
                strokeWidth={1.2}
              />
              <text
                x={fits ? 415 : 390}
                y={28.5}
                textAnchor="middle"
                fontSize={9.5}
                fontWeight={700}
                fill={!fits ? TPAL.warn : solved ? TPAL.ok : TPAL.blueprintDark}
              >
                {fits ? `Escala 1:${state.n}` : `Escala 1:${state.n} · Se sale`}
              </text>
            </g>

            <defs>
              <clipPath id={`${svgId}-clip`}>
                <rect x={SX} y={SY} width={A4_W} height={A4_H} />
              </clipPath>
            </defs>

            {/* Hoja A4 con sombra y marco normalizado */}
            <rect x={SX} y={SY} width={A4_W} height={A4_H} rx={2} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.4} filter={`url(#${svgId}-shadow)`} />
            <rect x={SX + 6} y={SY + 6} width={A4_W - 12} height={A4_H - 12} fill="none" stroke={TPAL.panelBorder} strokeWidth={0.8} />
            {/* Cajetín */}
            <rect x={SX + A4_W - 88} y={SY + A4_H - 22} width={82} height={16} fill={TPAL.panel} stroke={TPAL.panelBorder} strokeWidth={0.8} />
            <text x={SX + A4_W - 47} y={SY + A4_H - 11} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.ink}>
              {`E 1:${state.n}`}
            </text>

            {/* Pared arquitectónica recortada dentro de la hoja */}
            <g clipPath={`url(#${svgId}-clip)`} pointerEvents="none">
              <rect
                x={SX + 8}
                y={wallY}
                width={wallPxW}
                height={wallPxH}
                fill={solved ? TPAL.okSoft : fits ? TPAL.blueprintSoft : TPAL.warnSoft}
                stroke={solved ? TPAL.ok : fits ? TPAL.blueprintDark : TPAL.warn}
                strokeWidth={1.6}
              />
              {/* Puerta y ventana proporcionales */}
              {wallPxW > 26 && wallPxH > 18 && (
                <g>
                  <rect
                    x={q(SX + 8 + wallPxW * 0.18)}
                    y={q(wallY + wallPxH * 0.22)}
                    width={q(wallPxW * 0.16)}
                    height={q(wallPxH * 0.78)}
                    fill="#ffffff"
                    stroke={fits ? TPAL.blueprint : TPAL.warn}
                    strokeWidth={1}
                  />
                  <rect
                    x={q(SX + 8 + wallPxW * 0.52)}
                    y={q(wallY + wallPxH * 0.24)}
                    width={q(wallPxW * 0.28)}
                    height={q(wallPxH * 0.42)}
                    fill="#ffffff"
                    stroke={fits ? TPAL.blueprint : TPAL.warn}
                    strokeWidth={1}
                  />
                </g>
              )}
            </g>

            {/* Línea de suelo de la lámina sobre el cajetín */}
            <line x1={SX + 6} y1={groundY} x2={SX + A4_W - 6} y2={groundY} stroke={TPAL.panelBorder} strokeWidth={1} />

            {/* Desbordamiento fuera del A4 (recortado estrictamente a la altura del A4 y dentro del marco CAD) */}
            {!fits && hatchH > 0 && (
              <g pointerEvents="none">
                <rect
                  x={SX + A4_W}
                  y={hatchY}
                  width={Math.min(54, q(SX + 8 + wallPxW - (SX + A4_W)))}
                  height={hatchH}
                  fill={`url(#${svgId}-warn-hatch)`}
                  stroke={TPAL.warn}
                  strokeWidth={1.3}
                />
              </g>
            )}

            <DimLine x1={SX} y1={SY} x2={SX + A4_W} y2={SY} label="A4 = 297 mm" offset={-14} color={TPAL.muted} />

            {/* Telemetría */}
            <Badge
              x={240}
              y={248}
              text={`Dibujo: ${num(d, 1)} mm (${pct} % del largo del A4)`}
              tone={!fits ? "warn" : solved ? "ok" : "neutral"}
            />

            {/* Barra inferior de escala 1:n */}
            <g>
              <g
                role="button"
                tabIndex={state.n > N_MIN ? 0 : -1}
                aria-label="Reducir denominador en 5"
                aria-disabled={state.n <= N_MIN}
                data-notebook-interactive="true"
                style={{ cursor: state.n > N_MIN ? "pointer" : "default", opacity: state.n > N_MIN ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.n > N_MIN) changeN(state.n - 5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.n > N_MIN) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeN(state.n - 5);
                  }
                }}
              >
                <rect x={114} y={268} width={68} height={28} rx={7} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                <text x={148} y={286} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  − 5
                </text>
              </g>
              <g
                role="button"
                tabIndex={0}
                aria-label={`denominador n: ${state.n}`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onNKey}
              >
                <rect x={190} y={268} width={100} height={28} rx={7} fill={!fits ? TPAL.warnSoft : solved ? TPAL.okSoft : TPAL.accentSoft} stroke={!fits ? TPAL.warn : solved ? TPAL.ok : TPAL.accent} strokeWidth={1.4} />
                <text x={240} y={286} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`1 : ${state.n}`}
                </text>
              </g>
              <g
                role="button"
                tabIndex={state.n < N_MAX ? 0 : -1}
                aria-label="Aumentar denominador en 5"
                aria-disabled={state.n >= N_MAX}
                data-notebook-interactive="true"
                style={{ cursor: state.n < N_MAX ? "pointer" : "default", opacity: state.n < N_MAX ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.n < N_MAX) changeN(state.n + 5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.n < N_MAX) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeN(state.n + 5);
                  }
                }}
              >
                <rect x={298} y={268} width={68} height={28} rx={7} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                <text x={332} y={286} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  + 5
                </text>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}
