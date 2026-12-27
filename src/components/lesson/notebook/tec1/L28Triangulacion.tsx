"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { useTween } from "../tween";
import {
  Badge,
  CadBackdrop,
  ForceArrow,
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useLiveClock,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 04 Estructuras · 5. Triangulación. */

/** Reto: un marco hexagonal de barras articuladas. Hay que hacerlo rígido con el mínimo de diagonales (3), sin que
 *  dos barras se crucen sin nudo. Cualquier triangulación vale. */
export const NAMES = ["A", "B", "C", "D", "E", "F"];
export const DIAGONALS: [number, number][] = [0, 1, 2, 3].flatMap((i) =>
  [2, 3, 4, 5].filter((j) => j >= i + 2 && !(i === 0 && j === 5)).map((j): [number, number] => [i, j]),
);

type State = { on: boolean[]; checked: boolean };
const INITIAL: State = { on: DIAGONALS.map(() => false), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.on) && s.on.length === DIAGONALS.length && s.on.every((v) => typeof v === "boolean");
  return { on: ok ? (s.on as boolean[]) : INITIAL.on, checked: s.checked === true };
};

const label = ([i, j]: [number, number]) => `${NAMES[i]}${NAMES[j]}`;
/** Dos diagonales se cruzan si sus extremos se alternan alrededor del hexágono. */
export const cross = ([a, b]: [number, number], [c, d]: [number, number]) => {
  if (a === c || a === d || b === c || b === d) return false;
  const inside = (x: number) => x > a && x < b;
  return inside(c) !== inside(d);
};

export function checkTruss(on: boolean[]) {
  const chosen = DIAGONALS.filter((_, k) => on[k]);
  for (let p = 0; p < chosen.length; p += 1)
    for (let r = p + 1; r < chosen.length; r += 1)
      if (cross(chosen[p]!, chosen[r]!)) return { ok: false, message: `Las barras ${label(chosen[p]!)} y ${label(chosen[r]!)} se cruzan sin nudo. Elige diagonales que no se corten.` };
  if (chosen.length === 0) return { ok: false, message: "Sin diagonales, el hexágono se deforma como un acordeón al empujarlo de lado." };
  if (chosen.length < 3) return { ok: false, message: `Con ${chosen.length === 1 ? "una diagonal" : "dos diagonales"} aún queda una zona de más de tres lados, que se deforma.` };
  return { ok: true, message: "Conseguido: tres diagonales dividen el hexágono en cuatro triángulos. Ninguno puede cambiar de forma, así que el marco entero es rígido." };
}

/** Hexágono del reto. */
const CX = 240;
const CY = 148;
const R = 98;
const P = NAMES.map((_, i) => ({
  x: q(CX + R * Math.cos(((i * 60 - 120) * Math.PI) / 180)),
  y: q(CY + R * Math.sin(((i * 60 - 120) * Math.PI) / 180)),
}));

export default function L28Triangulacion() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-28", INITIAL, validate);
  const [pushed, setPushed] = useState(true);
  const [highlightTris, setHighlightTris] = useState(true);
  const [testPush, setTestPush] = useState(false);

  const result = state.checked ? checkTruss(state.on) : null;
  const solved = result?.ok === true;
  const toggle = (k: number) => {
    setTestPush(false);
    setState((s) => ({ on: s.on.map((v, j) => (j === k ? !v : v)), checked: false }));
  };

  const pages: NotebookPage[] = [
    {
      title: "El triángulo no se deforma",
      beats: 2,
      tutor: {
        say: ["Triangular es dividir una estructura en triángulos con barras diagonales."],
        doubts: [{ id: "porque", label: "¿Por qué el triángulo?", message: "Con tres lados fijos solo hay un triángulo posible: sus ángulos no pueden cambiar. Un cuadrilátero puede cambiar de ángulos sin cambiar de lados." }],
      },
    },
    {
      title: "Dónde se ve la triangulación",
      beats: 2,
      tutor: {
        say: ["Grúas, torres eléctricas, tejados y bicicletas usan triángulos para ser rígidas con poco material."],
        doubts: [{ id: "aspa", label: "¿Por qué a veces se ponen en aspa?", message: "Una diagonal trabaja a tracción o a compresión según por dónde empuje el viento. Con dos en cruz, siempre hay una tirando." }],
      },
    },
    {
      title: "Triangula el hexágono",
      done: solved,
      tutor: {
        say: ["Pulsa las diagonales para colocarlas o quitarlas hasta que el marco sea rígido con las mínimas barras."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba a sacar todas las diagonales desde un mismo vértice." }],
      },
    },
  ];

  const resetAll = () => {
    setPushed(true);
    setHighlightTris(true);
    setTestPush(false);
    setState(INITIAL);
  };

  return (
    <Notebook lessonId="tec1-28" title="Triangulación" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L28Body
          svgId={svgId}
          page={page}
          beat={beat}
          state={state}
          result={result}
          solved={solved}
          toggle={toggle}
          onCheck={() => setState((s) => ({ ...s, checked: true }))}
          pushed={pushed}
          setPushed={setPushed}
          highlightTris={highlightTris}
          setHighlightTris={setHighlightTris}
          testPush={testPush}
          setTestPush={setTestPush}
        />
      )}
    </Notebook>
  );
}

function L28Body({
  svgId,
  page,
  beat,
  state,
  result,
  solved,
  toggle,
  onCheck,
  pushed,
  setPushed,
  highlightTris,
  setHighlightTris,
  testPush,
  setTestPush,
}: {
  svgId: string;
  page: number;
  beat: number;
  state: State;
  result: { ok: boolean; message: string } | null;
  solved: boolean;
  toggle: (k: number) => void;
  onCheck: () => void;
  pushed: boolean;
  setPushed: (v: boolean | ((p: boolean) => boolean)) => void;
  highlightTris: boolean;
  setHighlightTris: (v: boolean | ((p: boolean) => boolean)) => void;
  testPush: boolean;
  setTestPush: (v: boolean | ((p: boolean) => boolean)) => void;
}) {
  const clock = useLiveClock(page === 1 && beat >= 1, 1);
  const shear = useTween(pushed ? 38 : 0, `${page}-${pushed}`);

  const chosen = DIAGONALS.filter((_, k) => state.on[k]);
  let hasCross = false;
  for (let p = 0; p < chosen.length; p += 1) {
    for (let r = p + 1; r < chosen.length; r += 1) {
      if (cross(chosen[p]!, chosen[r]!)) hasCross = true;
    }
  }
  const rigidEnough = !hasCross && chosen.length >= 3;
  const sway = useTween(testPush && !rigidEnough ? 14 : 0, `${page}-${testPush}-${rigidEnough}`);

  if (page === 0) {
    const xShift = q(shear);
    return (
      <>
        <PageHeading eyebrow="Explicar; el único polígono indeformable">El triángulo no se deforma</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Un cuadrado de barras articuladas, empujado lateralmente, se aplasta en paralelogramo: los lados miden igual, pero los ángulos cambian.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Al añadir una barra diagonal queda dividido en dos triángulos indeformables y la estructura se vuelve rígida.</p>
              <Note tone="blue">Rígido = estructura descompuesta por completo en triángulos.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación animada entre cuadrado articulado deformable y cuadrado triangulado rígido">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Rigidez geométrica · empuja las estructuras" />

              {/* Cuadrado sin diagonal */}
              <polygon points="62,226 162,226 162,126 62,126" fill="none" stroke={TPAL.panelBorder} strokeDasharray="4 3" />
              <polygon
                points={`62,226 162,226 ${162 + xShift},126 ${62 + xShift},126`}
                fill={TPAL.warnSoft}
                fillOpacity={0.65}
                stroke={TPAL.warn}
                strokeWidth={3}
                strokeLinejoin="round"
              />
              {pushed && <ForceArrow x1={26} y1={126} x2={q(58 + xShift)} y2={126} color={TPAL.ink} width={2.2} />}
              <Badge x={122} y={248} text={pushed ? "Se deforma ✕" : "Sin empuje"} tone={pushed ? "warn" : "neutral"} />

              {/* Cuadrado triangulado */}
              {beat >= 1 && (
                <g pointerEvents="none">
                  <polygon points="292,226 392,226 392,126 292,126" fill={TPAL.okSoft} fillOpacity={0.7} stroke={TPAL.ok} strokeWidth={3} strokeLinejoin="round" />
                  <line x1={292} x2={392} y1={226} y2={126} stroke={TPAL.ok} strokeWidth={3.2} />
                  {pushed && <ForceArrow x1={250} y1={126} x2={288} y2={126} color={TPAL.ink} width={2.2} />}
                  {[
                    [292, 226],
                    [392, 226],
                    [392, 126],
                    [292, 126],
                  ].map(([cx, cy], idx) => (
                    <circle key={idx} cx={cx} cy={cy} r={4} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.6} />
                  ))}
                  <Badge x={342} y={248} text="Rígido (2 triángulos) ✓" tone="ok" />
                </g>
              )}

              <ToggleChip
                x={24}
                y={276}
                w={184}
                label={pushed ? "Soltar empuje lateral" : "Empujar lateralmente"}
                active={pushed}
                color={TPAL.warn}
                ariaLabel="Empujar lateralmente ambos marcos articulados"
                onClick={() => setPushed((v) => !v)}
              />
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const wheelAngle = clock * 2;
    return (
      <>
        <PageHeading eyebrow="Explicar; cerchas, torres, bicicletas">Dónde se ve la triangulación</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Las cerchas de cubiertas, puentes metálicos y torres son redes de triángulos ligeras y muy rígidas.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>El cuadro de una bicicleta une dos triángulos de tubos huecos para soportar pedaladas y baches con poco peso.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cercha triangular y cuadro de bicicleta en movimiento">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Triangulación en ingeniería · resalta triángulos" />

              {/* Cercha */}
              <polygon
                points="64,142 240,54 416,142"
                fill={highlightTris ? TPAL.warnSoft : "none"}
                fillOpacity={0.5}
                stroke={TPAL.warn}
                strokeWidth={2.8}
                strokeLinejoin="round"
              />
              {[
                [122, 142, 122, 113],
                [180, 142, 180, 84],
                [240, 142, 240, 54],
                [300, 142, 300, 84],
                [358, 142, 358, 113],
                [122, 142, 180, 84],
                [180, 142, 240, 54],
                [358, 142, 300, 84],
                [300, 142, 240, 54],
              ].map(([x1, y1, x2, y2]) => (
                <line key={`${x1}-${x2}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={TPAL.warn} strokeWidth={2} />
              ))}
              <Badge x={416} y={64} text="Cercha de cubierta" tone="warn" anchor="end" />

              {/* Bicicleta */}
              {beat >= 1 && (
                <g pointerEvents="none">
                  {[156, 324].map((wx) => (
                    <g key={wx}>
                      <circle cx={wx} cy={232} r={28} fill="none" stroke={TPAL.steelStroke} strokeWidth={2.4} />
                      {Array.from({ length: 6 }, (_, s) => {
                        const a = wheelAngle + (s * Math.PI) / 3;
                        return (
                          <line
                            key={s}
                            x1={wx}
                            y1={232}
                            x2={q(wx + 27 * Math.cos(a))}
                            y2={q(232 + 27 * Math.sin(a))}
                            stroke={TPAL.muted}
                            strokeWidth={1}
                          />
                        );
                      })}
                    </g>
                  ))}
                  {highlightTris && (
                    <>
                      <polygon points="156,232 224,232 194,180" fill={TPAL.blueprintSoft} fillOpacity={0.7} />
                      <polygon points="224,232 292,180 194,180" fill={TPAL.okSoft} fillOpacity={0.7} />
                    </>
                  )}
                  <polyline points="156,232 224,232 194,180 156,232" fill="none" stroke={TPAL.blueprint} strokeWidth={3.2} strokeLinejoin="round" />
                  <polyline points="224,232 292,180 194,180" fill="none" stroke={TPAL.ok} strokeWidth={3.2} strokeLinejoin="round" />
                  <line x1={292} x2={324} y1={180} y2={232} stroke={TPAL.ink} strokeWidth={3} />
                  <Badge x={416} y={208} text="Cuadro = 2 triángulos" tone="blue" anchor="end" />
                </g>
              )}

              <ToggleChip
                x={24}
                y={274}
                w={176}
                label={highlightTris ? "Ocultar relleno de triángulos" : "Resaltar triángulos"}
                active={highlightTris}
                color={TPAL.ok}
                onClick={() => setHighlightTris((v) => !v)}
              />
            </svg>
          </div>
        </div>
      </>
    );
  }

  const pts = P.map((pt, idx) => ({
    x: idx === 0 || idx === 1 || idx === 5 ? q(pt.x + sway) : pt.x,
    y: pt.y,
  }));

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Triangula el hexágono</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Un marco de seis barras articuladas se deforma al empujarlo. Hazlo rígido con el menor número de diagonales, sin que dos barras se crucen sin nudo.</p>
          <p className="nb-caption">Pulsa directamente sobre las diagonales discontinuas para ponerlas o quitarlas.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={onCheck} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Marco hexagonal articulado con nueve diagonales pulsables">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Celosía hexagonal · pulsa las diagonales" />

            {DIAGONALS.map((d, k) => (
              <g
                key={label(d)}
                role="button"
                tabIndex={0}
                aria-label={`barra ${label(d)}: ${state.on[k] ? "puesta" : "quitada"}`}
                data-notebook-interactive="true"
                style={{ cursor: "pointer" }}
                onClick={(e) => {
                  e.stopPropagation();
                  toggle(k);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.stopPropagation();
                    toggle(k);
                  }
                }}
              >
                <line x1={pts[d[0]]!.x} y1={pts[d[0]]!.y} x2={pts[d[1]]!.x} y2={pts[d[1]]!.y} stroke="transparent" strokeWidth={13} />
                <line
                  x1={pts[d[0]]!.x}
                  y1={pts[d[0]]!.y}
                  x2={pts[d[1]]!.x}
                  y2={pts[d[1]]!.y}
                  stroke={state.on[k] ? (solved ? TPAL.ok : hasCross ? TPAL.warn : TPAL.blueprint) : TPAL.muted}
                  strokeWidth={state.on[k] ? 4 : 1.1}
                  strokeDasharray={state.on[k] ? undefined : "4 4"}
                  strokeOpacity={state.on[k] ? 1 : 0.65}
                />
              </g>
            ))}

            <polygon
              points={pts.map((p) => `${p.x},${p.y}`).join(" ")}
              fill="none"
              stroke={solved ? TPAL.ok : TPAL.ink}
              strokeWidth={4.2}
              strokeLinejoin="round"
              pointerEvents="none"
            />
            {pts.map((p, i) => (
              <g key={NAMES[i]} pointerEvents="none">
                <circle cx={p.x} cy={p.y} r={5.5} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2} />
                <text
                  x={q(CX + (R + 18) * Math.cos(((i * 60 - 120) * Math.PI) / 180) + (i === 0 || i === 1 || idx5(i) ? sway * 0.5 : 0))}
                  y={q(CY + (R + 18) * Math.sin(((i * 60 - 120) * Math.PI) / 180) + 4)}
                  textAnchor="middle"
                  fontSize={12.5}
                  fontWeight={700}
                  fill={TPAL.ink}
                >
                  {NAMES[i]}
                </text>
              </g>
            ))}

            <ToggleChip
              x={24}
              y={274}
              w={164}
              label={testPush ? "Soltar empuje" : "Probar empuje lateral"}
              active={testPush}
              color={rigidEnough ? TPAL.ok : TPAL.warn}
              onClick={() => setTestPush((v) => !v)}
            />
            <Badge
              x={456}
              y={286}
              text={`Diagonales: ${chosen.length} ${hasCross ? "· ¡se cruzan!" : ""}`}
              tone={hasCross ? "warn" : solved ? "ok" : "blue"}
              anchor="end"
            />
          </svg>
        </div>
      </div>
    </>
  );
}

function idx5(i: number) {
  return i === 5;
}
