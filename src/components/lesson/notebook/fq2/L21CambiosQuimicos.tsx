"use client";

import type { KeyboardEvent, PointerEvent } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";

/** Física y Química 2.º ESO · 05 Cambios físicos y químicos · 1. Cambios físicos y cambios químicos. */

/** Reto: los átomos de dos moléculas de agua se reordenan en dos de hidrógeno y una de oxígeno. */
export const ZONES = [
  { id: "h2a", label: "H₂", x: 280, y: 90, need: "H" },
  { id: "h2b", label: "H₂", x: 400, y: 90, need: "H" },
  { id: "o2", label: "O₂", x: 340, y: 230, need: "O" },
] as const;
export const ATOMS: ("H" | "O")[] = ["H", "H", "H", "H", "O", "O"];
const START: [number, number][] = [
  [60, 90],
  [120, 90],
  [60, 230],
  [120, 230],
  [90, 120],
  [90, 260],
];
type State = { pos: [number, number][]; checked: boolean };
const INITIAL: State = { pos: START, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.pos) && s.pos.length === 6 && s.pos.every((p) => Array.isArray(p) && p.length === 2 && p.every((v) => typeof v === "number" && Number.isFinite(v)));
  return { pos: ok ? (s.pos as [number, number][]) : START, checked: s.checked === true };
};

/** Qué átomos hay dentro de cada zona (círculo de radio 46). */
export function zoneContents(pos: [number, number][]) {
  return ZONES.map((z) => ATOMS.filter((_, i) => Math.hypot(pos[i]![0] - z.x, pos[i]![1] - z.y) <= 46));
}

export function checkRearrange(pos: [number, number][]) {
  const inside = zoneContents(pos);
  const bad = ZONES.findIndex((z, k) => !(inside[k]!.length === 2 && inside[k]!.every((a) => a === z.need)));
  if (bad < 0) return { ok: true, message: "Conseguido: los mismos seis átomos, ordenados de otra forma. Han desaparecido las moléculas de agua y han aparecido sustancias nuevas: es un cambio químico." };
  const z = ZONES[bad]!;
  const got = inside[bad]!;
  return { ok: false, message: `La zona ${z.label} tiene ${got.length ? got.join(" y ") : "nada"}; una molécula de ${z.label} son dos átomos de ${z.need}.` };
}

/** Esfera atómica con sombreado 3D y símbolo centrado (sin `<defs>` para evitar colisiones de ID). */
function AtomSphere({ x, y, kind, r }: { x: number; y: number; kind: "H" | "O"; r: number }) {
  const fill = kind === "O" ? "#d0482f" : C.curve;
  const stroke = kind === "O" ? "#8f2918" : "#123a7a";
  const fontSize = Math.round(r * 0.92);
  return (
    <g pointerEvents="none">
      <circle cx={x + 1.5} cy={y + 2.2} r={r} fill="#000" opacity={0.14} />
      <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={1.3} />
      <circle cx={x - r * 0.34} cy={y - r * 0.34} r={r * 0.28} fill="#ffffff" opacity={0.4} />
      <text x={x} y={y + fontSize * 0.35} textAnchor="middle" fontSize={fontSize} fontWeight={700} fill="#fffef7">
        {kind}
      </text>
    </g>
  );
}

/** Átomo arrastrable directamente sobre la propia esfera (puntero o teclado), sin punto auxiliar debajo. */
function DraggableAtom({
  x,
  y,
  kind,
  label,
  step = 12,
  onMove, onDrop,
}: {
  x: number;
  y: number;
  kind: "H" | "O";
  label: string;
  step?: number;
  onMove: (x: number, y: number) => void;
  onDrop: () => void;
}) {
  const move = (event: PointerEvent<SVGGElement>) => {
    const svg = event.currentTarget.ownerSVGElement;
    const matrix = svg?.getScreenCTM?.();
    if (!svg || !matrix) return;
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const local = point.matrixTransform(matrix.inverse());
    onMove(local.x, local.y);
  };
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      className="nb-drag-point"
      data-notebook-interactive="true"
      style={{ cursor: "grab", touchAction: "none" }}
      onPointerDown={(event) => {
        event.preventDefault();
        event.stopPropagation();
        event.currentTarget.focus();
        event.currentTarget.setPointerCapture?.(event.pointerId);
        move(event);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
          event.preventDefault();
          move(event);
        }
      }}
      onPointerUp={(event) => {
        onDrop();
        if (event.currentTarget.hasPointerCapture?.(event.pointerId))
          event.currentTarget.releasePointerCapture?.(event.pointerId);
      }}
      onKeyDown={(event: KeyboardEvent<SVGGElement>) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          event.stopPropagation();
          onDrop();
          return;
        }
        if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
        event.preventDefault();
        event.stopPropagation();
        const amount = step * (event.shiftKey ? 4 : 1);
        onMove(
          x + (event.key === "ArrowRight" ? amount : event.key === "ArrowLeft" ? -amount : 0),
          y + (event.key === "ArrowDown" ? amount : event.key === "ArrowUp" ? -amount : 0),
        );
      }}
    >
      <circle cx={x} cy={y} r={24} fill="transparent" />
      <circle
        className="nb-point-ring"
        cx={x}
        cy={y}
        r={kind === "O" ? 21 : 16}
        fill="none"
        stroke={kind === "O" ? "#d0482f" : C.curve}
        strokeOpacity={0.28}
        strokeWidth={2}
      />
      <AtomSphere x={x} y={y} kind={kind} r={kind === "O" ? 17 : 12} />
    </g>
  );
}

export default function L21CambiosQuimicos() {
  const [state, setState] = useNotebookState("fq2-21", INITIAL, validate);
  const result = state.checked ? checkRearrange(state.pos) : null;

  const pages: NotebookPage[] = [
    {
      title: "Físico o químico",
      beats: 2,
      tutor: {
        say: ["En un cambio físico la sustancia sigue siendo la misma; en uno químico, aparecen sustancias nuevas."],
        doubts: [{ id: "disolver", label: "¿Disolver azúcar es químico?", message: "No: el azúcar sigue ahí, disuelto. Si evaporas el agua, lo recuperas. Es un cambio físico." }],
      },
    },
    {
      title: "Señales de un cambio químico",
      beats: 2,
      tutor: {
        say: ["Hay pistas que delatan un cambio químico."],
        doubts: [{ id: "seguro", label: "¿Una señal basta?", message: "Es una pista, no una prueba: hervir agua también desprende gas. Lo seguro es comprobar que hay sustancias nuevas." }],
      },
    },
    {
      title: "Reordena los átomos",
      done: result?.ok === true,
      tutor: {
        say: ["Con los átomos de dos moléculas de agua, forma dos moléculas de hidrógeno y una de oxígeno."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Hay cuatro H y dos O. Cada H₂ necesita dos H, y el O₂, los dos O." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-21" title="Cambios físicos y cambios químicos" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ¿la misma sustancia?">Físico o químico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Cambio físico:</strong> el hielo se funde. Las moléculas de agua se separan, pero siguen siendo H₂O.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Cambio químico:</strong> el agua se descompone con electricidad. Sus átomos se reordenan y aparecen hidrógeno y oxígeno, sustancias nuevas.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fusión del hielo y descomposición del agua">
                    {[0, 1].map((row) => {
                      const isChem = row === 1;
                      const topY = isChem ? 164 : 18;
                      const accent = isChem ? C.derivative : C.curve;
                      const cy = topY + 66;
                      const water = (x: number, yy: number) => (
                        <g>
                          <line x1={x} y1={yy} x2={x - 15} y2={yy + 13} stroke="#6b5a45" strokeWidth={3} strokeLinecap="round" />
                          <line x1={x} y1={yy} x2={x + 15} y2={yy + 13} stroke="#6b5a45" strokeWidth={3} strokeLinecap="round" />
                          <AtomSphere x={x} y={yy} kind="O" r={12} />
                          <AtomSphere x={x - 15} y={yy + 13} kind="H" r={7.5} />
                          <AtomSphere x={x + 15} y={yy + 13} kind="H" r={7.5} />
                        </g>
                      );
                      return (
                        <g key={row} opacity={beat >= row ? 1 : 0.2}>
                          <rect x={16} y={topY} width={448} height={130} rx={12} fill={`${accent}0b`} stroke={`${accent}55`} strokeWidth={1.3} />
                          <text x={32} y={topY + 23} fontSize={13} fontWeight={700} fill={accent}>
                            {isChem ? "Cambio químico · electrólisis" : "Cambio físico · fusión del hielo"}
                          </text>
                          {water(68, cy - 6)}
                          {water(120, cy - 6)}
                          <line x1={164} x2={224} y1={cy} y2={cy} stroke={accent} strokeWidth={1.7} />
                          <path d={arrowHeadPath(164, cy, 230, cy, 7.5)} fill={accent} />
                          <text x={196} y={cy - 10} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                            {isChem ? "electricidad" : "calor"}
                          </text>
                          {isChem ? (
                            <>
                              {/* 2 H₂ */}
                              {[268, 326].map((hx, i) => (
                                <g key={i}>
                                  <line x1={hx} y1={cy} x2={hx + 18} y2={cy} stroke="#6b5a45" strokeWidth={3} strokeLinecap="round" />
                                  <AtomSphere x={hx} y={cy} kind="H" r={7.5} />
                                  <AtomSphere x={hx + 18} y={cy} kind="H" r={7.5} />
                                </g>
                              ))}
                              <text x={310} y={cy + 4} textAnchor="middle" fontSize={13} fill={C.muted}>
                                +
                              </text>
                              {/* O₂ doble enlace */}
                              <line x1={396} y1={cy - 3} x2={424} y2={cy - 3} stroke="#6b5a45" strokeWidth={2.5} strokeLinecap="round" />
                              <line x1={396} y1={cy + 3} x2={424} y2={cy + 3} stroke="#6b5a45" strokeWidth={2.5} strokeLinecap="round" />
                              <AtomSphere x={396} y={cy} kind="O" r={12} />
                              <AtomSphere x={424} y={cy} kind="O" r={12} />
                              <text x={346} y={topY + 114} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                                {hsub("sustancias nuevas: 2 H₂ + O₂")}
                              </text>
                            </>
                          ) : (
                            <>
                              {water(290, cy - 16)}
                              {water(392, cy + 4)}
                              <text x={346} y={topY + 114} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                                {hsub("siguen siendo H₂O")}
                              </text>
                            </>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; pistas">Señales de un cambio químico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cuando ocurre un cambio químico suele notarse algo: un color nuevo, burbujas, luz, calor o un sólido que aparece.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un clavo que se oxida cambia de color: el hierro se ha convertido en óxido de hierro, otra sustancia.</p>
                    <Note tone="blue">Los cambios químicos casi nunca se deshacen de forma sencilla.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Señales de un cambio químico">
                    {/* 1. Cambia el color: clavo oxidado */}
                    <rect x={20} y={22} width={212} height={130} rx={12} fill={`${C.derivative}0d`} stroke={beat >= 1 ? C.derivative : `${C.secant}77`} strokeWidth={beat >= 1 ? 1.8 : 1.2} />
                    <path d="M58,64 h10 v18 h-10 z" fill="#94a3b8" stroke={C.ink} strokeWidth={1.3} />
                    <path d="M68,69 h48 l0,8 h-48 z" fill="#cbd5e1" stroke={C.ink} strokeWidth={1.2} />
                    <path d="M116,69 h66 l12,4 l-12,4 h-66 z" fill={C.derivative} stroke="#7c2d12" strokeWidth={1.2} />
                    <circle cx={136} cy={65} r={2} fill={C.derivative} opacity={0.7} />
                    <circle cx={158} cy={82} r={2.2} fill={C.secant} opacity={0.8} />
                    <text x={126} y={114} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                      Cambia el color
                    </text>
                    <text x={126} y={133} textAnchor="middle" fontSize={12} fill={C.muted}>
                      clavo oxidado
                    </text>

                    {/* 2. Se desprende un gas */}
                    <rect x={248} y={22} width={212} height={130} rx={12} fill={`${C.curve}0b`} stroke={`${C.curve}66`} strokeWidth={1.2} />
                    <rect x={332} y={56} width={44} height={44} fill={`${C.curve}26`} />
                    <path d="M332,38 v62 h44 v-62" fill="none" stroke={C.ink} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                    {[
                      [346, 86, 3.5],
                      [360, 74, 4],
                      [350, 58, 3.2],
                      [363, 44, 4.2],
                      [347, 32, 3],
                    ].map(([bx, by, br], i) => (
                      <circle key={i} cx={bx} cy={by} r={br} fill="#fffef7" stroke={C.curve} strokeWidth={1.3} />
                    ))}
                    <text x={354} y={121} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                      Se desprende un gas
                    </text>
                    <text x={354} y={138} textAnchor="middle" fontSize={12} fill={C.muted}>
                      burbujas en el líquido
                    </text>

                    {/* 3. Produce luz o calor */}
                    <rect x={20} y={166} width={212} height={130} rx={12} fill={`${C.secant}10`} stroke={`${C.secant}66`} strokeWidth={1.2} />
                    <path d="M126,242 c-22,-14 -18,-44 0,-64 c18,20 22,50 0,64 z" fill="#f9731655" stroke={C.derivative} strokeWidth={1.6} />
                    <path d="M126,240 c-10,-8 -8,-24 0,-36 c8,12 10,28 0,36 z" fill="#fde04788" stroke={C.secant} strokeWidth={1.2} />
                    {[
                      [94, 200, 82, 194],
                      [96, 220, 82, 222],
                      [158, 200, 170, 194],
                      [156, 220, 170, 222],
                    ].map(([x1, y1, x2, y2], i) => (
                      <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.secant} strokeWidth={1.6} strokeLinecap="round" />
                    ))}
                    <text x={126} y={266} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                      Produce luz o calor
                    </text>
                    <text x={126} y={283} textAnchor="middle" fontSize={12} fill={C.muted}>
                      llama o subida de T
                    </text>

                    {/* 4. Aparece un sólido */}
                    <rect x={248} y={166} width={212} height={130} rx={12} fill={`${C.tangent}0b`} stroke={`${C.tangent}66`} strokeWidth={1.2} />
                    <rect x={332} y={196} width={44} height={46} fill={`${C.curve}22`} />
                    <path d="M332,186 v56 h44 v-56" fill="none" stroke={C.ink} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M354,174 c3,4 4,8 0,10 c-4,-2 -3,-6 0,-10 z" fill={C.curve} />
                    <path d="M334,241 Q354,230 374,241 Z" fill={C.secant} opacity={0.85} />
                    <text x={354} y={266} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                      Aparece un sólido
                    </text>
                    <text x={354} y={283} textAnchor="middle" fontSize={12} fill={C.muted}>
                      precipitado en el fondo
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reordena los átomos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">A la izquierda, los átomos de dos moléculas de agua. Llévalos a las zonas para formar dos moléculas de H₂ y una de O₂.</p>
                <p className="nb-caption">Suelta dos átomos en cada círculo para unirlos. Con el teclado, muévelos con las flechas y pulsa Intro para encajarlos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: reordenar átomos de hidrógeno y oxígeno">
                  <text x={90} y={28} textAnchor="middle" fontSize={13} fill={C.muted}>
                    {hsub("2 H₂O (inicio)")}
                  </text>
                  <line x1={176} x2={206} y1={160} y2={160} stroke={C.muted} strokeWidth={1.6} />
                  <path d={arrowHeadPath(176, 160, 212, 160, 7.5)} fill={C.muted} />
                  {ZONES.map((z) => {
                    const insideIndices = ATOMS.reduce<number[]>((acc, _, idx) => {
                      const p = state.pos[idx]!;
                      if (Math.hypot(p[0] - z.x, p[1] - z.y) <= 46) acc.push(idx);
                      return acc;
                    }, []);
                    const ready = insideIndices.length === 2 && insideIndices.every((idx) => ATOMS[idx] === z.need);
                    const p0 = insideIndices[0] !== undefined ? state.pos[insideIndices[0]] : null;
                    const p1 = insideIndices[1] !== undefined ? state.pos[insideIndices[1]] : null;
                    return (
                      <g key={z.id}>
                        <circle
                          cx={z.x}
                          cy={z.y}
                          r={46}
                          fill={ready || solved ? `${C.tangent}18` : "#fffef7"}
                          stroke={ready || solved ? C.tangent : C.muted}
                          strokeWidth={ready || solved ? 1.8 : 1.3}
                          strokeDasharray="5 4"
                        />
                        {ready && p0 && p1 && (
                          <line x1={p0[0]} y1={p0[1]} x2={p1[0]} y2={p1[1]} stroke="#6b5a45" strokeWidth={4} strokeLinecap="round" pointerEvents="none" />
                        )}
                        <text x={z.x} y={z.y + 64} textAnchor="middle" fontSize={14} fontWeight={ready ? 700 : 400} fill={ready ? C.tangent : C.muted}>
                          {hsub(ready ? `${z.label} ✓` : z.label)}
                        </text>
                      </g>
                    );
                  })}
                  {[0, 1, 2, 3].map((i) => {
                    const o = i < 2 ? 4 : 5;
                    const [x, y] = state.pos[i];
                    const [ox, oy] = state.pos[o];
                    if (Math.hypot(x - START[i][0], y - START[i][1]) > 4 || Math.hypot(ox - START[o][0], oy - START[o][1]) > 4) return null;
                    return <line key={i} x1={x} y1={y} x2={ox} y2={oy} stroke={C.muted} strokeWidth={4} />;
                  })}
                  {state.pos.map(([x, y], i) => (
                    <DraggableAtom
                      key={i}
                      x={x}
                      y={y}
                      kind={ATOMS[i]!}
                      label={`Átomo ${ATOMS[i]} número ${i + 1}`}
                      step={12}
                      onDrop={() => setState((s) => {
                        const [px, py] = s.pos[i];
                        const zone = ZONES.find((z) => Math.hypot(px - z.x, py - z.y) <= 46);
                        if (!zone) return s;
                        const others = s.pos.map(([x, y], k) => k !== i && Math.hypot(x - zone.x, y - zone.y) <= 46 ? k : -1).filter((k) => k >= 0);
                        const pos = s.pos.slice();
                        if (others.length >= 2) pos[i] = START[i];
                        else {
                          const side = px < zone.x ? -1 : 1;
                          pos[i] = [zone.x + 19 * side, zone.y];
                          if (others.length) pos[others[0]] = [zone.x - 19 * side, zone.y];
                        }
                        return { pos, checked: false };
                      })}
                      onMove={(mx, my) => {
                        setState((s) => ({
                          pos: s.pos.map((p, k) => (k === i ? [Math.max(22, Math.min(458, mx)), Math.max(22, Math.min(294, my))] : p)) as [number, number][],
                          checked: false,
                        }));
                      }}
                    />
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
