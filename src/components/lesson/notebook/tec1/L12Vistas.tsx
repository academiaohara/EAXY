"use client";

import { type KeyboardEvent, useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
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

/** Tecnología 1.º ESO · 02 Expresión y comunicación gráfica · 5. Vistas de un objeto: alzado, planta y perfil. */

/** Reto: pieza de cubos sobre una base de 2 × 2 casillas, todas ocupadas. Alzado (columnas izquierda y derecha): 2 y 3 cubos.
 *  Perfil (filas delantera y trasera): 1 y 3. Única pieza: delante 1 y 1, detrás 2 y 3. */
export const CELLS = ["delante izquierda", "delante derecha", "detrás izquierda", "detrás derecha"] as const;
export const TARGET_FRONT = [2, 3];
export const TARGET_SIDE = [1, 3];

type State = { h: number[]; checked: boolean };
const INITIAL: State = { h: [0, 0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.h) && s.h.length === 4 && s.h.every((v) => Number.isInteger(v) && v >= 0 && v <= 3);
  return { h: ok ? (s.h as number[]) : INITIAL.h, checked: s.checked === true };
};

/** Alzado: altura de cada columna (izquierda, derecha). Perfil: altura de cada fila (delante, detrás). */
export const frontView = (h: number[]) => [Math.max(h[0], h[2]), Math.max(h[1], h[3])];
export const sideView = (h: number[]) => [Math.max(h[0], h[1]), Math.max(h[2], h[3])];
const same = (a: number[], b: number[]) => a.every((v, i) => v === b[i]);

export function checkViews(h: number[]) {
  const plan = h.every((v) => v > 0);
  const front = same(frontView(h), TARGET_FRONT);
  const side = same(sideView(h), TARGET_SIDE);
  if (plan && front && side) return { ok: true, message: "Conseguido: delante 1 y 1, detrás 2 y 3. Ninguna vista sola basta: el alzado no dice qué columnas están detrás y el perfil no dice cuáles a la izquierda." };
  const bad = [!plan && "la planta (las cuatro casillas tienen cubos)", !front && "el alzado", !side && "el perfil"].filter(Boolean);
  return { ok: false, message: `No coincide ${bad.join(", ni ")}.` };
}

/** Cubos de 18 px en las vistas ortogonales. */
const U = 18;
const GROUND = 118;

function View({ x0, y0 = GROUND, heights, dashed, color }: { x0: number; y0?: number; heights: number[]; dashed?: boolean; color: string }) {
  return (
    <g pointerEvents="none">
      {heights.map((v, i) =>
        Array.from({ length: v }, (_, k) => (
          <rect
            key={`${i}-${k}`}
            x={x0 + i * U}
            y={y0 - (k + 1) * U}
            width={U}
            height={U}
            fill={dashed ? "none" : color}
            fillOpacity={dashed ? 0 : 0.28}
            stroke={color}
            strokeWidth={dashed ? 1.5 : 1.1}
            strokeDasharray={dashed ? "4 3" : undefined}
          />
        )),
      )}
    </g>
  );
}

/** Proyección isométrica sombreada para cubos 3D. */
function isoPt(ox: number, oy: number, s: number, x: number, y: number, z: number): string {
  return `${q(ox + (x - y) * s * 0.866)},${q(oy + (x + y) * s * 0.5 - z * s)}`;
}

function ShadedCube({
  ox,
  oy,
  s,
  x,
  y,
  z,
  topFill,
  rightFill,
  leftFill,
  stroke = TPAL.ink,
}: {
  ox: number;
  oy: number;
  s: number;
  x: number;
  y: number;
  z: number;
  topFill: string;
  rightFill: string;
  leftFill: string;
  stroke?: string;
}) {
  const P = (cx: number, cy: number, cz: number) => isoPt(ox, oy, s, cx, cy, cz);
  return (
    <g stroke={stroke} strokeWidth={0.9} strokeLinejoin="round" pointerEvents="none">
      <polygon points={[P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)].join(" ")} fill={topFill} />
      <polygon points={[P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)].join(" ")} fill={rightFill} />
      <polygon points={[P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)].join(" ")} fill={leftFill} />
    </g>
  );
}

export default function L12Vistas() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-12", INITIAL, validate);
  const [focusView, setFocusView] = useState<"all" | "front" | "top" | "side">("all");

  const result = state.checked ? checkViews(state.h) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Alzado, planta y perfil",
      beats: 3,
      tutor: {
        say: ["Cada vista es lo que se ve mirando la pieza desde un lado, sin perspectiva. Muestra dos de sus tres medidas."],
        doubts: [{ id: "cuantas", label: "¿Siempre hacen falta tres vistas?", message: "No: solo las necesarias. Una pieza sencilla, como una arandela, queda definida con dos." }],
      },
    },
    {
      title: "Cómo se colocan las vistas",
      beats: 2,
      tutor: {
        say: ["Las vistas se dibujan alineadas para poder pasar medidas de una a otra con una línea."],
        doubts: [{ id: "ocultas", label: "¿Cómo se dibuja lo que no se ve?", message: "Las aristas ocultas van con trazo discontinuo; las visibles, con trazo continuo grueso." }],
      },
    },
    {
      title: "Construye la pieza",
      done: solved,
      tutor: {
        say: ["Pulsa las casillas de la maqueta 3D o mueve los rieles para que alzado y perfil coincidan con los discontinuos."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El perfil dice que la fila de delante solo tiene 1 cubo de alto: las dos casillas de delante llevan 1." }],
      },
    },
  ];

  const resetAll = () => {
    setFocusView("all");
    setState(INITIAL);
  };

  return (
    <Notebook lessonId="tec1-12" title="Vistas de un objeto: alzado, planta y perfil" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L12Body
          svgId={svgId}
          page={page}
          beat={beat}
          state={state}
          setState={setState}
          result={result}
          solved={solved}
          focusView={focusView}
          setFocusView={setFocusView}
        />
      )}
    </Notebook>
  );
}

function L12Body({
  svgId,
  page,
  beat,
  state,
  setState,
  result,
  solved,
  focusView,
  setFocusView,
}: {
  svgId: string;
  page: number;
  beat: number;
  state: State;
  setState: (updater: State | ((prev: State) => State)) => void;
  result: { ok: boolean; message: string } | null;
  solved: boolean;
  focusView: "all" | "front" | "top" | "side";
  setFocusView: (v: "all" | "front" | "top" | "side") => void;
}) {
  const clock = useLiveClock(page === 1 && beat >= 1, 1);

  if (page === 0) {
    const sampleCubes = [
      { x: 0, y: 0, z: 0 },
      { x: 1, y: 0, z: 0 },
      { x: 0, y: 1, z: 0 },
      { x: 1, y: 1, z: 0 },
      { x: 0, y: 0, z: 1 },
    ];
    const topC = focusView === "top" ? TPAL.warn : focusView === "all" ? TPAL.woodLight : "#e2e8f0";
    const rightC = focusView === "side" ? TPAL.ok : focusView === "all" ? TPAL.woodMid : "#cbd5e1";
    const leftC = focusView === "front" ? TPAL.blueprintSoft : focusView === "all" ? TPAL.woodDark : "#cbd5e1";

    return (
      <>
        <PageHeading eyebrow="Explicar; mirar de frente, desde arriba y de lado">Alzado, planta y perfil</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Alzado: vista de frente. Muestra anchura y altura.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Planta: vista desde arriba. Muestra anchura y profundidad.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Perfil: vista lateral. Muestra altura y profundidad.</p>
              <Note tone="blue">Se elige como alzado la cara que más detalles describe.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Maqueta 3D sombreada y sus vistas ortogonales">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Proyección ortogonal · filtra por vista" />

              {/* Maqueta 3D */}
              {sampleCubes.map((c) => (
                <ShadedCube
                  key={`${c.x}-${c.y}-${c.z}`}
                  ox={352}
                  oy={134}
                  s={30}
                  x={c.x}
                  y={c.y}
                  z={c.z}
                  topFill={topC}
                  rightFill={rightC}
                  leftFill={leftC}
                />
              ))}
              <ForceArrow x1={296} y1={194} x2={326} y2={174} label="alzado" color={TPAL.blueprint} width={2} />
              {beat >= 1 && <ForceArrow x1={352} y1={42} x2={352} y2={76} label="planta" color={TPAL.warn} width={2} />}
              {beat >= 2 && <ForceArrow x1={424} y1={188} x2={394} y2={168} label="perfil" color={TPAL.ok} width={2} />}

              {/* Vistas ortogonales */}
              <View x0={52} y0={118} heights={[2, 1]} color={TPAL.blueprint} />
              <text x={70} y={136} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.blueprint}>
                Alzado
              </text>

              {beat >= 1 && (
                <g pointerEvents="none">
                  <rect x={52} y={160} width={2 * U} height={2 * U} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.3} />
                  <line x1={52 + U} x2={52 + U} y1={160} y2={160 + 2 * U} stroke={TPAL.warn} />
                  <line x1={52} x2={52 + 2 * U} y1={160 + U} y2={160 + U} stroke={TPAL.warn} />
                  <text x={70} y={214} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.warn}>
                    Planta
                  </text>
                </g>
              )}

              {beat >= 2 && (
                <g pointerEvents="none">
                  <View x0={142} y0={118} heights={[1, 2]} color={TPAL.ok} />
                  <text x={160} y={136} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ok}>
                    Perfil
                  </text>
                </g>
              )}

              {/* Selector de caras en el 3D */}
              <ToggleChip x={24} y={274} w={84} label="Todas" active={focusView === "all"} color={TPAL.ink} onClick={() => setFocusView("all")} />
              <ToggleChip x={116} y={274} w={106} label="Ver Alzado" active={focusView === "front"} color={TPAL.blueprint} onClick={() => setFocusView("front")} />
              {beat >= 1 && <ToggleChip x={230} y={274} w={106} label="Ver Planta" active={focusView === "top"} color={TPAL.warn} onClick={() => setFocusView("top")} />}
              {beat >= 2 && <ToggleChip x={344} y={274} w={106} label="Ver Perfil" active={focusView === "side"} color={TPAL.ok} onClick={() => setFocusView("side")} />}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const prog = (clock * 0.45) % 1;
    // Punto proyector trasladando el fondo (238 -> 334) por el arco de 90°
    let px = 216;
    let py = 228;
    if (prog < 0.3) {
      px = q(216 + (prog / 0.3) * 46);
      py = 228;
    } else if (prog < 0.7) {
      const ang = ((prog - 0.3) / 0.4) * (Math.PI / 2);
      px = q(262 + 72 * Math.sin(ang));
      py = q(156 + 72 * Math.cos(ang));
    } else {
      px = 334;
      py = q(156 - ((prog - 0.7) / 0.3) * 18);
    }

    return (
      <>
        <PageHeading eyebrow="Explicar; vistas alineadas">Cómo se colocan las vistas</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Sistema europeo: la planta va exactamente debajo del alzado y el perfil izquierdo se coloca a la derecha.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Alzado y planta comparten el ancho; alzado y perfil comparten el alto; planta y perfil trasladan el fondo con arcos a 90°.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sistema europeo de alineación de alzado, planta y perfil">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Sistema europeo · correspondencia de medidas" />

              {/* Alzado */}
              <rect x={96} y={62} width={120} height={76} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.8} />
              <text x={156} y={104} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TPAL.blueprintDark}>
                Alzado
              </text>

              {/* Planta */}
              <rect x={96} y={168} width={120} height={60} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.8} />
              <text x={156} y={202} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TPAL.warn}>
                Planta
              </text>

              {/* Perfil */}
              <rect x={274} y={62} width={60} height={76} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.8} />
              <text x={304} y={104} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ok}>
                Perfil
              </text>

              {/* Líneas de alineación */}
              <line x1={96} x2={96} y1={138} y2={168} stroke={TPAL.blueprint} strokeWidth={1} strokeDasharray="3 3" />
              <line x1={216} x2={216} y1={138} y2={168} stroke={TPAL.blueprint} strokeWidth={1} strokeDasharray="3 3" />
              <line x1={216} x2={274} y1={62} y2={62} stroke={TPAL.ok} strokeWidth={1} strokeDasharray="3 3" />
              <line x1={216} x2={274} y1={138} y2={138} stroke={TPAL.ok} strokeWidth={1} strokeDasharray="3 3" />

              {beat >= 1 && (
                <g pointerEvents="none">
                  {/* Ejes de giro y arcos 90° */}
                  <line x1={262} x2={262} y1={48} y2={244} stroke={TPAL.muted} strokeWidth={1} strokeDasharray="4 3" />
                  <line x1={74} x2={364} y1={156} y2={156} stroke={TPAL.muted} strokeWidth={1} strokeDasharray="4 3" />
                  <path d="M216,168 L262,168 A12,12 0 0 0 274,156 L274,138" fill="none" stroke={TPAL.accent} strokeWidth={1.4} />
                  <path d="M216,228 L262,228 A72,72 0 0 0 334,156 L334,138" fill="none" stroke={TPAL.accent} strokeWidth={1.4} />
                  <circle cx={px} cy={py} r={4.5} fill={TPAL.accent} stroke="#ffffff" strokeWidth={1.3} />
                  <Badge x={240} y={280} text="El fondo pasa de la planta al perfil girando 90°" tone="accent" />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const cubes = [
    { i: 2, x: 0, y: 0 },
    { i: 3, x: 1, y: 0 },
    { i: 0, x: 0, y: 1 },
    { i: 1, x: 1, y: 1 },
  ].flatMap((c) => Array.from({ length: state.h[c.i]! }, (_, z) => ({ ...c, z })));

  const setH = (i: number, v: number) =>
    setState((s) => (s.h[i] === v ? s : { h: s.h.map((w, j) => (j === i ? v : w)), checked: false }));

  const cycleCell = (i: number) => setH(i, (state.h[i]! + 1) % 4);

  const fv = frontView(state.h);
  const sv = sideView(state.h);
  const frontOk = same(fv, TARGET_FRONT);
  const sideOk = same(sv, TARGET_SIDE);
  const planOk = state.h.every((v) => v > 0);

  const ox = 342;
  const oy = 152;
  const sc = 24;
  const P = (x: number, y: number, z: number) => isoPt(ox, oy, sc, x, y, z);

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye la pieza</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Una pieza de cubos ocupa las cuatro casillas de una base de 2 × 2. Levanta cubos en cada casilla para que el alzado y el perfil coincidan con los dibujados en discontinuo.</p>
          <p className="nb-caption">Pulsa las casillas sobre la maqueta 3D o ajusta cada altura con − / +.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Maqueta 3D interactiva y comprobador en vivo de alzado, planta y perfil">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Vistas en vivo + maqueta 3D pulsable" />

            {/* Alzado y Perfil en vivo */}
            <View x0={42} y0={114} heights={fv} color={frontOk ? TPAL.ok : TPAL.blueprint} />
            <View x0={42} y0={114} heights={TARGET_FRONT} dashed color={TPAL.ink} />
            <text x={60} y={132} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={frontOk ? TPAL.ok : TPAL.blueprint}>
              {`Alzado ${frontOk ? "✓" : ""}`}
            </text>

            <View x0={132} y0={114} heights={sv} color={sideOk ? TPAL.ok : TPAL.accent} />
            <View x0={132} y0={114} heights={TARGET_SIDE} dashed color={TPAL.ink} />
            <text x={150} y={132} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={sideOk ? TPAL.ok : TPAL.accent}>
              {`Perfil ${sideOk ? "✓" : ""}`}
            </text>

            {/* Planta */}
            {[2, 3, 0, 1].map((idx, k) => (
              <rect
                key={idx}
                x={42 + (k % 2) * U}
                y={148 + Math.floor(k / 2) * U}
                width={U}
                height={U}
                fill={state.h[idx]! > 0 ? TPAL.okSoft : "#ffffff"}
                stroke={state.h[idx]! > 0 ? TPAL.ok : TPAL.warn}
                strokeWidth={1.2}
                pointerEvents="none"
              />
            ))}
            <text x={60} y={198} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={planOk ? TPAL.ok : TPAL.warn}>
              {`Planta ${planOk ? "✓" : ""}`}
            </text>

            {/* Rejilla base 2×2 pulsable directamente en 3D */}
            {[
              { i: 2, x: 0, y: 0 },
              { i: 3, x: 1, y: 0 },
              { i: 0, x: 0, y: 1 },
              { i: 1, x: 1, y: 1 },
            ].map((cell) => (
              <g
                key={cell.i}
                role="button"
                tabIndex={0}
                aria-label={`Apilar cubo en ${CELLS[cell.i]}`}
                data-notebook-interactive="true"
                style={{ cursor: "pointer" }}
                onClick={(e) => {
                  e.stopPropagation();
                  cycleCell(cell.i);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.stopPropagation();
                    cycleCell(cell.i);
                  }
                }}
              >
                <polygon
                  points={[P(cell.x, cell.y, 0), P(cell.x + 1, cell.y, 0), P(cell.x + 1, cell.y + 1, 0), P(cell.x, cell.y + 1, 0)].join(" ")}
                  fill="#ffffff"
                  stroke={TPAL.muted}
                  strokeDasharray="3 2"
                />
              </g>
            ))}

            {/* Cubos 3D sombreados */}
            {cubes.map((c) => (
              <ShadedCube
                key={`${c.i}-${c.z}`}
                ox={ox}
                oy={oy}
                s={sc}
                x={c.x}
                y={c.y}
                z={c.z}
                topFill={solved ? TPAL.okSoft : TPAL.woodLight}
                rightFill={solved ? "#86efac" : TPAL.woodMid}
                leftFill={solved ? "#bbf7d0" : TPAL.woodDark}
              />
            ))}

            {/* Cuadrícula 2×2 de mandos de altura en la banda inferior */}
            {[
              { i: 2, x: 22, y: 216 },
              { i: 3, x: 246, y: 216 },
              { i: 0, x: 22, y: 262 },
              { i: 1, x: 246, y: 262 },
            ].map(({ i, x, y }) => {
              const name = CELLS[i]!;
              const val = state.h[i]!;
              const col = i < 2 ? TPAL.accent : TPAL.blueprint;
              const soft = i < 2 ? TPAL.accentSoft : TPAL.blueprintSoft;
              const onCellKey = (e: KeyboardEvent<SVGGElement>) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
                e.preventDefault();
                e.stopPropagation();
                const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : -1;
                setH(i, Math.max(0, Math.min(3, val + dir)));
              };
              return (
                <g key={name}>
                  <rect x={x} y={y} width={212} height={38} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <text x={x + 12} y={y + 22.5} fontSize={10} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                    {name}
                  </text>
                  <g
                    role="button"
                    tabIndex={val > 0 ? 0 : -1}
                    aria-label={`Quitar cubo en ${name}`}
                    aria-disabled={val <= 0}
                    data-notebook-interactive="true"
                    style={{ cursor: val > 0 ? "pointer" : "default", opacity: val > 0 ? 1 : 0.45 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (val > 0) setH(i, val - 1);
                    }}
                    onKeyDown={(e) => {
                      if ((e.key === "Enter" || e.key === " ") && val > 0) {
                        e.preventDefault();
                        e.stopPropagation();
                        setH(i, val - 1);
                      }
                    }}
                  >
                    <rect x={x + 118} y={y + 8} width={26} height={22} rx={5} fill="#f8fafc" stroke={col} strokeWidth={1.2} />
                    <text x={x + 131} y={y + 22.5} textAnchor="middle" fontSize={11} fontWeight={700} fill={col} pointerEvents="none">
                      −
                    </text>
                  </g>
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label={`${name}: ${val}`}
                    data-notebook-interactive="true"
                    style={{ cursor: "ew-resize" }}
                    onKeyDown={onCellKey}
                  >
                    <rect x={x + 148} y={y + 8} width={28} height={22} rx={5} fill={soft} stroke={col} strokeWidth={1.3} />
                    <text x={x + 162} y={y + 22.5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                      {val}
                    </text>
                  </g>
                  <g
                    role="button"
                    tabIndex={val < 3 ? 0 : -1}
                    aria-label={`Añadir cubo en ${name}`}
                    aria-disabled={val >= 3}
                    data-notebook-interactive="true"
                    style={{ cursor: val < 3 ? "pointer" : "default", opacity: val < 3 ? 1 : 0.45 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (val < 3) setH(i, val + 1);
                    }}
                    onKeyDown={(e) => {
                      if ((e.key === "Enter" || e.key === " ") && val < 3) {
                        e.preventDefault();
                        e.stopPropagation();
                        setH(i, val + 1);
                      }
                    }}
                  >
                    <rect x={x + 180} y={y + 8} width={26} height={22} rx={5} fill="#f8fafc" stroke={col} strokeWidth={1.2} />
                    <text x={x + 193} y={y + 22.5} textAnchor="middle" fontSize={11} fontWeight={700} fill={col} pointerEvents="none">
                      +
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
