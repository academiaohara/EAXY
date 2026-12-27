"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, DimLine, ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { Link } from "../tec1/piezas";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press } from "./piezas";

/** Tecnología 3.º ESO · 02 Materiales y procesos · 6. Fabricación digital: CNC, láser e impresión 3D. */

/** Plancha de 140 × 100 mm con puntos cada 20 mm; el cabezal parte de X0 Y0, abajo a la izquierda. */
export const STEP = 20;
export const NX = 8;
export const NY = 6;
export const MAX_LINES = 14;
/** Velocidad de corte en mm/s. */
export const CUT_SPEED = 8;

/** Una línea del programa: G0 (desplazar con el láser apagado) o G1 (cortar) hasta el punto (x, y) de la cuadrícula. */
export type Move = { g: number; x: number; y: number };

type Pt = readonly [number, number];
const key = (a: Pt, b: Pt) => [a, b].map((p) => p.join(",")).sort().join(" ");

/** Tramos de 20 mm del contorno de un rectángulo de la cuadrícula. */
function outline(x0: number, y0: number, x1: number, y1: number) {
  const out: string[] = [];
  for (let x = x0; x < x1; x += 1) out.push(key([x, y0], [x + 1, y0]), key([x, y1], [x + 1, y1]));
  for (let y = y0; y < y1; y += 1) out.push(key([x0, y], [x0, y + 1]), key([x1, y], [x1, y + 1]));
  return out;
}
/** Contorno de 100 × 60 mm y ventana de 20 × 20 mm. */
export const OUTER = outline(1, 1, 6, 4);
export const INNER = outline(3, 2, 4, 3);

/** Parte un corte recto en tramos de 20 mm; un corte en diagonal no pertenece a la pieza. */
export function units(a: Pt, b: Pt): string[] | null {
  if (a[0] !== b[0] && a[1] !== b[1]) return null;
  const len = Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]);
  const ux = Math.sign(b[0] - a[0]);
  const uy = Math.sign(b[1] - a[1]);
  return Array.from({ length: len }, (_, k) => key([a[0] + ux * k, a[1] + uy * k], [a[0] + ux * (k + 1), a[1] + uy * (k + 1)]));
}

/** Simula el programa: primer fallo que se ve en la plancha y longitud cortada. */
export function runProgram(moves: Move[]) {
  let at: Pt = [0, 0];
  const cut = new Set<string>();
  let length = 0;
  let fault: { kind: "fuera" | "doble" | "suelta"; line: number } | null = null;
  moves.forEach((m, line) => {
    const to: Pt = [m.x, m.y];
    if (m.g === 1) {
      length += Math.hypot(to[0] - at[0], to[1] - at[1]) * STEP;
      const loose = OUTER.every((u) => cut.has(u));
      const us = units(at, to);
      if (!us || us.some((u) => !OUTER.includes(u) && !INNER.includes(u))) fault ??= { kind: "fuera", line };
      else if (us.some((u) => cut.has(u))) fault ??= { kind: "doble", line };
      else if (loose) fault ??= { kind: "suelta", line };
      us?.forEach((u) => cut.add(u));
    }
    at = to;
  });
  const missing = (list: string[]) => list.filter((u) => !cut.has(u)).length;
  return { fault: fault as { kind: "fuera" | "doble" | "suelta"; line: number } | null, outer: missing(OUTER), inner: missing(INNER), length: Math.round(length) };
}

export function checkProgram(moves: Move[]) {
  const r = runProgram(moves);
  if (!moves.some((m) => m.g === 1)) return { ok: false, message: "El láser no se ha encendido: ninguna línea usa G1, así que la plancha sigue entera." };
  if (r.fault) {
    const line = r.fault.line + 1;
    if (r.fault.kind === "fuera") return { ok: false, message: `La línea ${line} corta por donde no hay contorno. Para ir de un sitio a otro sin cortar se usa G0.` };
    if (r.fault.kind === "doble") return { ok: false, message: `La línea ${line} vuelve a cortar un tramo ya cortado: quema el borde y pierde tiempo.` };
    return { ok: false, message: `En la línea ${line} la pieza ya estaba suelta: al cerrar el contorno se cae y la ventana sale torcida. Corta primero el interior.` };
  }
  if (r.inner > 0) return { ok: false, message: r.inner === INNER.length ? "La ventana interior sigue sin cortar." : `A la ventana interior le faltan ${r.inner * STEP} mm por cortar.` };
  if (r.outer > 0) return { ok: false, message: `La pieza no se suelta de la plancha: al contorno le faltan ${r.outer * STEP} mm por cortar.` };
  return { ok: true, message: `Pieza terminada: ${r.length} mm de corte a ${CUT_SPEED} mm/s son ${r.length / CUT_SPEED} s. La ventana se cortó con la pieza todavía sujeta.` };
}

type State = { moves: Move[]; g: number; checked: boolean };
const INITIAL: State = { moves: [], g: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const moves = Array.isArray(s.moves) ? s.moves.slice(0, MAX_LINES).map((m) => ({ g: index(m?.g, 2, 0), x: index(m?.x, NX, 0), y: index(m?.y, NY, 0) })) : [];
  return { moves, g: index(s.g, 2, 0), checked: s.checked === true };
};

const code = (m: Move) => `G${m.g} X${m.x * STEP} Y${m.y * STEP}`;
const LASER = "#dc2626";

function FlowScene({ beat }: { beat: number }) {
  const steps = [
    { name: "CAD", sub: "se dibuja" },
    { name: "CAM", sub: "se programa" },
    { name: "Máquina", sub: "se fabrica" },
    { name: "Acabado", sub: "se revisa" },
  ];
  return (
    <Lienzo label="Del dibujo a la pieza: CAD, CAM, máquina y acabado">
      {(id) => (
        <>
          {steps.map((s, k) => (
            <g key={s.name} opacity={beat >= k ? 1 : 0.12}>
              <rect x={16 + k * 116} y={92} width={100} height={104} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
              <T x={66 + k * 116} y={76} size={15} bold color={TPAL.blueprintDark}>
                {s.name}
              </T>
              <T x={66 + k * 116} y={220} size={12.5} color={TPAL.muted}>
                {s.sub}
              </T>
              {k < 3 && <Link x1={117 + k * 116} y1={144} x2={131 + k * 116} y2={144} />}
            </g>
          ))}
          <path d="M34,164 V124 H66 V140 H98 V164 Z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.8} />
          <circle cx={48} cy={150} r={6} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.6} />
          {beat >= 1 &&
            ["G0 X0 Y0", "G1 X40 Y0", "G1 X40 Y20"].map((t, k) => (
              <T key={t} x={142} y={126 + k * 22} size={12} anchor="start" color={TPAL.accent}>
                {t}
              </T>
            ))}
          {beat >= 2 && (
            <g>
              <rect x={258} y={168} width={80} height={10} fill={TPAL.woodMid} stroke={TPAL.woodStroke} />
              <path d="M286,102 H310 V130 L298,144 L286,130 Z" fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
              <line x1={298} x2={298} y1={144} y2={178} stroke={LASER} strokeWidth={2.4} />
            </g>
          )}
          {beat >= 3 && (
            <g>
              <path d="M382,164 V124 H414 V140 H446 V164 Z" fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.8} />
              <circle cx={396} cy={150} r={6} fill="#ffffff" stroke={TPAL.woodStroke} strokeWidth={1.6} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ThreeScene({ beat }: { beat: number }) {
  const rows = [
    { name: "Láser", how: "corta planchas", good: "piezas planas", file: "dibujo 2D; DXF o SVG" },
    { name: "Fresadora CNC", how: "quita de un bloque", good: "metal; precisión", file: "modelo 3D y CAM" },
    { name: "Impresora 3D", how: "añade capas", good: "huecos internos", file: "modelo 3D; STL" },
  ];
  return (
    <Lienzo label="Láser, fresadora CNC e impresora 3D: cómo trabajan y para qué sirven">
      {(id) => (
        <>
          {rows.map((r, k) => (
            <g key={r.name} opacity={beat >= k ? 1 : 0.1}>
              <T x={84 + k * 156} y={42} size={15} bold color={TPAL.blueprintDark}>
                {r.name}
              </T>
              <T x={84 + k * 156} y={222} size={13} bold color={k === 2 ? TPAL.ok : TPAL.warn}>
                {r.how}
              </T>
              <T x={84 + k * 156} y={246} size={12.5}>
                {r.good}
              </T>
              <T x={84 + k * 156} y={270} size={12} color={TPAL.muted}>
                {r.file}
              </T>
            </g>
          ))}
          <path d="M72,60 H96 V88 L84,102 L72,88 Z" fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          <line x1={84} x2={84} y1={102} y2={166} stroke={LASER} strokeWidth={2.4} />
          <rect x={24} y={156} width={59} height={12} fill={TPAL.woodMid} stroke={TPAL.woodStroke} />
          <rect x={86} y={156} width={58} height={12} fill={TPAL.woodMid} stroke={TPAL.woodStroke} />
          {beat >= 1 && (
            <g>
              <rect x={229} y={60} width={22} height={34} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
              <path d="M231,94 h18 v52 h-18 Z M249,102 l-18,8 M249,116 l-18,8 M249,130 l-18,8" fill={TPAL.copperLight} stroke={TPAL.copperDark} />
              <path d="M184,124 H210 V147 H270 V124 H296 V186 H184 Z" fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.3} />
            </g>
          )}
          {beat >= 2 && (
            <g>
              <path d="M384,60 H408 V84 L399,98 H393 L384,84 Z" fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
                const inset = k * 2;
                return (
                  <g key={k} fill="#86efac" stroke={TPAL.ok} strokeWidth={0.9}>
                    <rect x={352 + inset} y={q(180 - k * 10.5)} width={k < 2 || k === 7 ? 88 - inset * 2 : 16} height={10.5} rx={4} />
                    {k >= 2 && k < 7 && <rect x={424 - inset} y={q(180 - k * 10.5)} width={16} height={10.5} rx={4} />}
                  </g>
                );
              })}
              <rect x={340} y={191} width={112} height={6} fill={TPAL.steelDark} stroke={TPAL.steelStroke} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Cuadrícula de coordenadas pequeña para la hoja del código G: 40 px cada 20 mm. */
function CodeScene({ beat }: { beat: number }) {
  const X = (mm: number) => 48 + mm * 2.2;
  const Y = (mm: number) => 258 - mm * 2.2;
  const lines = ["G0 X20 Y20", "G1 X80 Y20", "G1 X80 Y60"];
  const pts = [[20, 20], [80, 20], [80, 60]] as const;
  return (
    <Lienzo label="Tres líneas de código G y el recorrido del cabezal">
      {() => (
        <>
          {[0, 20, 40, 60, 80, 100].map((v) => (
            <g key={v}>
              <line x1={X(v)} x2={X(v)} y1={Y(0)} y2={Y(80)} stroke={TPAL.blueprintGrid} />
              <T x={X(v)} y={Y(0) + 18} size={11} color={TPAL.muted}>
                {String(v)}
              </T>
            </g>
          ))}
          {[0, 20, 40, 60, 80].map((v) => (
            <g key={v}>
              <line x1={X(0)} x2={X(100)} y1={Y(v)} y2={Y(v)} stroke={TPAL.blueprintGrid} />
              {v > 0 && (
                <T x={X(0) - 8} y={Y(v) + 4} size={11} anchor="end" color={TPAL.muted}>
                  {String(v)}
                </T>
              )}
            </g>
          ))}
          <ForceArrow x1={X(0)} y1={Y(0)} x2={X(108)} y2={Y(0)} color={TPAL.ink} width={1.6} />
          <ForceArrow x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(92)} color={TPAL.ink} width={1.6} />
          <T x={X(108) + 8} y={Y(0) + 4} size={13} bold anchor="start">
            X
          </T>
          <T x={X(0)} y={Y(92) - 8} size={13} bold>
            Y
          </T>
          <ForceArrow x1={X(0)} y1={Y(0)} x2={X(20)} y2={Y(20)} color={TPAL.muted} width={2} dashed />
          {beat >= 1 && <ForceArrow x1={X(20)} y1={Y(20)} x2={X(80)} y2={Y(20)} color={LASER} width={3.4} />}
          {beat >= 2 && <ForceArrow x1={X(80)} y1={Y(20)} x2={X(80)} y2={Y(60)} color={LASER} width={3.4} />}
          {pts.map(([x, y], k) => (beat >= k ? <circle key={k} cx={X(x)} cy={Y(y)} r={4} fill={TPAL.ink} /> : null))}
          <Caption x={330} y={70} text="Programa" />
          {lines.map((l, k) => (
            <g key={l} opacity={beat >= k ? 1 : 0.15}>
              <rect x={330} y={80 + k * 44} width={130} height={34} rx={6} fill="#ffffff" stroke={k ? LASER : TPAL.muted} strokeWidth={1.4} />
              <T x={342} y={102 + k * 44} size={15} bold anchor="start" color={k ? LASER : TPAL.ink}>
                {l}
              </T>
            </g>
          ))}
          <T x={330} y={236} size={12} anchor="start" color={TPAL.muted}>
            G0; láser apagado
          </T>
          <T x={330} y={256} size={12} anchor="start" color={LASER}>
            G1; láser encendido
          </T>
        </>
      )}
    </Lienzo>
  );
}

function OrderScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Longitud de corte de una placa y orden correcto: primero el interior">
      {() => (
        <>
          <rect x={30} y={76} width={190} height={114} fill={TPAL.woodLight} stroke={LASER} strokeWidth={2.6} />
          <DimLine x1={30} y1={190} x2={220} y2={190} label="100 mm" offset={24} />
          <DimLine x1={220} y1={76} x2={220} y2={190} label="60 mm" offset={-26} />
          <T x={125} y={138} size={13} bold color={TPAL.woodStroke}>
            320 mm; 40 s
          </T>
          {beat >= 1 && (
            <g>
              <rect x={296} y={56} width={164} height={122} fill={TPAL.woodMid} stroke={TPAL.woodStroke} />
              <rect x={314} y={72} width={128} height={90} fill="#ffffff" stroke={LASER} strokeWidth={1.6} />
              <g transform="rotate(9 378 128) translate(4 10)">
                <rect x={316} y={76} width={122} height={84} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.4} />
              </g>
              <rect x={362} y={106} width={30} height={26} fill="none" stroke={LASER} strokeWidth={2} strokeDasharray="4 3" />
              <Badge x={378} y={206} text="la ventana sale torcida" tone="warn" />
            </g>
          )}
          {beat >= 2 && <Badge x={240} y={270} text="primero la ventana; después el contorno" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

const GX = (x: number) => 26 + x * 39;
const GY = (y: number) => 232 - y * 39;

function LaserScene({ state, onChange }: { state: State; onChange: (s: Omit<State, "checked">) => void }) {
  const { moves, g } = state;
  const tested = state.checked;
  const run = runProgram(moves);
  const last = moves.length ? moves[moves.length - 1] : { g: 0, x: 0, y: 0 };
  const full = moves.length >= MAX_LINES;
  const faultLine = tested && run.fault ? run.fault.line : -1;
  const done = tested && checkProgram(moves).ok;
  const add = (x: number, y: number) => {
    if (x === last.x && y === last.y) return;
    onChange({ g, moves: [...moves, { g, x, y }] });
  };
  return (
    <Lienzo label={`Plancha de 140 × 100 mm con un programa de ${moves.length} líneas`}>
      {() => (
        <>
          <rect x={GX(0)} y={GY(5)} width={GX(7) - GX(0)} height={GY(0) - GY(5)} fill={TPAL.woodLight} fillOpacity={done ? 0.35 : 0.7} stroke={TPAL.woodStroke} strokeWidth={1.2} />
          <path d={`M${GX(1)},${GY(1)} H${GX(6)} V${GY(4)} H${GX(1)} Z M${GX(3)},${GY(2)} V${GY(3)} H${GX(4)} V${GY(2)} Z`} fill={TPAL.woodMid} fillOpacity={done ? 1 : 0.45} stroke={TPAL.blueprint} strokeWidth={1.6} strokeDasharray="5 4" />
          <g pointerEvents="none">
            {moves.map((m, k) => {
              const a = k ? moves[k - 1] : { x: 0, y: 0 };
              const bad = k === faultLine;
              return m.g === 0 ? (
                <ForceArrow key={k} x1={GX(a.x)} y1={GY(a.y)} x2={GX(m.x)} y2={GY(m.y)} color={TPAL.muted} width={1.5} dashed />
              ) : (
                <line key={k} x1={GX(a.x)} y1={GY(a.y)} x2={GX(m.x)} y2={GY(m.y)} stroke={bad ? TPAL.accent : LASER} strokeWidth={bad ? 6 : 3.4} strokeLinecap="round" />
              );
            })}
          </g>
          {Array.from({ length: NX * NY }, (_, i) => {
            const x = i % NX;
            const y = Math.floor(i / NX);
            const here = x === last.x && y === last.y;
            return (
              <Press key={i} label={`punto X${x * STEP} Y${y * STEP}${here ? "; cabezal" : ""}`} disabled={full && !here} onPress={() => add(x, y)}>
                <circle cx={GX(x)} cy={GY(y)} r={17} fill="transparent" />
                <circle cx={GX(x)} cy={GY(y)} r={here ? 7 : 3} fill={here ? (g ? LASER : "#ffffff") : TPAL.ink} fillOpacity={here ? 1 : 0.45} stroke={here ? TPAL.ink : "none"} strokeWidth={1.6} />
              </Press>
            );
          })}
          {[0, 2, 4, 6].map((x) => (
            <T key={x} x={GX(x)} y={GY(0) + 20} size={11} color={TPAL.muted}>
              {`X${x * STEP}`}
            </T>
          ))}
          {[1, 3, 5].map((y) => (
            <T key={y} x={GX(0) - 6} y={GY(y) + 4} size={11} anchor="end" color={TPAL.muted}>
              {String(y * STEP)}
            </T>
          ))}
          <Chip x={26} y={268} w={132} h={30} text="G0; mover sin cortar" label="G0: mover con el láser apagado" active={g === 0} onPress={() => onChange({ moves, g: 0 })} />
          <Chip x={167} y={268} w={132} h={30} text="G1; cortar" label="G1: cortar con el láser encendido" active={g === 1} onPress={() => onChange({ moves, g: 1 })} />

          <Caption x={330} y={30} text={`Programa; ${moves.length} de ${MAX_LINES}`} />
          <rect x={330} y={37} width={134} height={222} rx={6} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
          {moves.map((m, k) => (
            <T key={k} x={340} y={52 + k * 15.4} size={12} bold={m.g === 1} anchor="start" color={k === faultLine ? TPAL.accent : m.g ? LASER : TPAL.muted}>
              {`${k + 1}; ${code(m)}`}
            </T>
          ))}
          <Press label="borrar la última línea" disabled={moves.length === 0} onPress={() => onChange({ g, moves: moves.slice(0, -1) })}>
            <rect x={330} y={268} width={134} height={30} rx={6} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.3} />
            <T x={397} y={287} size={12} bold color={TPAL.accent}>
              borrar la última
            </T>
          </Press>
        </>
      )}
    </Lienzo>
  );
}

export default function L11FabricacionDigital() {
  const [state, setState] = useNotebookState("tec3-11", INITIAL, validate);
  const result = state.checked ? checkProgram(state.moves) : null;

  const pages: NotebookPage[] = [
    {
      title: "Del dibujo a la pieza",
      beats: 4,
      tutor: {
        say: ["CAD es el dibujo; CAM es el programa que sigue la máquina."],
        doubts: [{ id: "cnc", label: "¿Qué significa CNC?", message: "Control numérico por computador: la máquina se mueve siguiendo coordenadas en lugar de que alguien gire las manivelas." }],
      },
    },
    { title: "Quitar material o añadirlo", beats: 3, tutor: { say: ["El láser y la fresadora quitan material; la impresora 3D lo añade."] } },
    {
      title: "Órdenes con coordenadas",
      beats: 3,
      tutor: { say: ["Cada línea dice adónde va el cabezal, no cuánto se mueve."] },
    },
    { title: "El tiempo y el orden del corte", beats: 3, tutor: { say: ["Una pieza suelta se mueve, así que lo interior se corta antes."] } },
    {
      title: "Programa el corte láser",
      done: result?.ok === true,
      tutor: {
        say: ["Elige G0 o G1 y pulsa el punto de destino. Cada pulsación escribe una línea del programa."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Empieza con G0 hasta una esquina de la ventana. Cambia a G1 y recorre sus cuatro lados. Después repite lo mismo con el contorno: puedes ir de esquina a esquina en una sola línea." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec3-11" title="Fabricación digital: CNC, láser e impresión 3D" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; flujo digital"
              title="Del dibujo a la pieza"
              beat={beat}
              steps={[
                <p key="a">En el <strong>CAD</strong> se dibuja la pieza con sus medidas.</p>,
                <p key="b">El <strong>CAM</strong> convierte el dibujo en un programa de coordenadas: el código G.</p>,
                <p key="c">La máquina de <strong>control numérico</strong> (CNC) sigue el programa y repite la pieza igual cada vez.</p>,
                <p key="d">Al final se lija, se limpia y se mide.</p>,
              ]}
            >
              <FlowScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; elegir la máquina"
              title="Quitar material o añadirlo"
              beat={beat}
              steps={[
                <p key="a">El <strong>láser</strong> funde o vaporiza una línea. Corta cartón, madera fina y metacrilato, y también graba.</p>,
                <p key="b">La <strong>fresadora CNC</strong> arranca material de un bloque. Es precisa, pero genera virutas y no llega a los huecos cerrados.</p>,
                <p key="c">La <strong>impresora 3D</strong> construye por capas. Permite formas complejas con poco desperdicio, a cambio de más tiempo.</p>,
              ]}
            >
              <ThreeScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; código G"
              title="Órdenes con coordenadas"
              beat={beat}
              steps={[
                <p key="a"><strong>G0</strong> lleva el cabezal a un punto con el láser apagado.</p>,
                <p key="b"><strong>G1</strong> va en línea recta cortando.</p>,
                <p key="c">X y Y son la posición de destino en milímetros, medida desde el origen de la plancha.</p>,
              ]}
            >
              <CodeScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; planificar"
              title="El tiempo y el orden del corte"
              beat={beat}
              steps={[
                <div key="a">
                  <p>El tiempo depende de la longitud cortada. A 8 mm/s, esta placa tarda:</p>
                  <Formula tex={String.raw`\dfrac{2\,(100 + 60)}{8} = \dfrac{320}{8} = 40\ \text{s}`} />
                </div>,
                <p key="b">Al cerrar el contorno, la pieza se suelta y puede moverse. Lo que se corte después saldrá desplazado.</p>,
                <Note key="c" tone="blue">Primero los agujeros y las ventanas; el contorno exterior, al final.</Note>,
              ]}
            >
              <OrderScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="programar"
            title="Programa el corte láser"
            lead="Corta el marco del dibujo: 100 × 60 mm por fuera, con una ventana de 20 × 20 mm."
            hint={`Elige G0 o G1 y pulsa el punto de destino. Tienes ${MAX_LINES} líneas; el cabezal empieza en X0 Y0.`}
            action="Cortar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <LaserScene state={state} onChange={(s) => setState({ ...s, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
