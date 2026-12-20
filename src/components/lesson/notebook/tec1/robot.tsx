"use client";

import type { KeyboardEvent } from "react";
import { Badge, TPAL, q } from "./dibujo-tec";

/** Robot en cuadrícula, bloques de programa y botones técnicos del tema 07 de Tecnología 1.º ESO. */

/** Direcciones en sentido horario: este, sur, oeste, norte. */
export type Dir = 0 | 1 | 2 | 3;
/** Instrucciones: avanzar, girar a la izquierda, girar a la derecha. */
export type Cmd = "A" | "L" | "R";
export type Pose = { x: number; y: number; dir: Dir };
export type World = { w: number; h: number; walls: readonly string[]; start: Pose; goal: { x: number; y: number } };

const STEP: Record<Dir, [number, number]> = { 0: [1, 0], 1: [0, 1], 2: [-1, 0], 3: [0, -1] };
export const CMD_NAME: Record<Cmd, string> = { A: "avanzar", L: "girar a la izquierda", R: "girar a la derecha" };
const CMD_SHORT: Record<Cmd, string> = { A: "↑", L: "↶", R: "↷" };

export const turn = (dir: Dir, c: "L" | "R"): Dir => ((dir + (c === "L" ? 3 : 1)) % 4) as Dir;
export const blocked = (world: World, x: number, y: number) => x < 0 || y < 0 || x >= world.w || y >= world.h || world.walls.includes(`${x},${y}`);
export const wallAhead = (world: World, p: Pose) => blocked(world, p.x + STEP[p.dir][0], p.y + STEP[p.dir][1]);

/** Un paso del programa. Si avanza contra un muro, choca y se queda donde estaba. */
export function step(world: World, p: Pose, c: Cmd): { pose: Pose; crashed: boolean } {
  if (c !== "A") return { pose: { ...p, dir: turn(p.dir, c) }, crashed: false };
  const x = p.x + STEP[p.dir][0];
  const y = p.y + STEP[p.dir][1];
  if (blocked(world, x, y)) return { pose: p, crashed: true };
  return { pose: { ...p, x, y }, crashed: false };
}

export type Run = { trace: Pose[]; crashed: boolean; end: Pose; atGoal: boolean };

/** Ejecuta una lista de instrucciones; se para al chocar. */
export function run(world: World, program: readonly Cmd[]): Run {
  const trace = program.reduce<{ trace: Pose[]; crashed: boolean }>(
    (acc, c) => {
      if (acc.crashed) return acc;
      const s = step(world, acc.trace[acc.trace.length - 1], c);
      return { trace: [...acc.trace, s.pose], crashed: s.crashed };
    },
    { trace: [world.start], crashed: false },
  );
  const end = trace.trace[trace.trace.length - 1];
  return { ...trace, end, atGoal: !trace.crashed && end.x === world.goal.x && end.y === world.goal.y };
}

/** Cuadrícula técnica con muros 2.5D, meta iluminada, traza animada y rover orientado. */
export function Board({
  world,
  gx,
  gy,
  s,
  result,
  color = TPAL.blueprint,
  pulse = 0,
}: {
  world: World;
  gx: number;
  gy: number;
  s: number;
  result: Run;
  color?: string;
  pulse?: number;
}) {
  const cx = (x: number) => q(gx + (x + 0.5) * s);
  const cy = (y: number) => q(gy + (y + 0.5) * s);
  const pts = result.trace.map((p) => `${cx(p.x)},${cy(p.y)}`).join(" ");
  const { end } = result;
  const endCx = cx(end.x);
  const endCy = cy(end.y);
  const angleDeg = end.dir * 90;
  const bodyColor = result.crashed ? TPAL.warn : result.atGoal ? TPAL.ok : color;

  return (
    <g>
      <rect x={q(gx - 2)} y={q(gy - 2)} width={q(world.w * s + 4)} height={q(world.h * s + 4)} rx={6} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      {Array.from({ length: world.w * world.h }, (_, k) => {
        const x = k % world.w;
        const y = Math.floor(k / world.w);
        const wall = world.walls.includes(`${x},${y}`);
        const rx = q(gx + x * s);
        const ry = q(gy + y * s);
        if (wall) {
          return (
            <g key={k}>
              <rect x={rx} y={ry} width={q(s)} height={q(s)} fill={TPAL.steelStroke} stroke={TPAL.ink} strokeWidth={1} />
              <rect x={q(rx + 2)} y={q(ry + 2)} width={q(Math.max(2, s - 4))} height={q(Math.max(2, s * 0.24))} fill={TPAL.steelMid} fillOpacity={0.35} />
            </g>
          );
        }
        return <rect key={k} x={rx} y={ry} width={q(s)} height={q(s)} fill="#f8fafc" stroke="#dbe5f2" strokeWidth={0.9} />;
      })}

      {/* Casilla de meta */}
      <rect
        x={q(gx + world.goal.x * s + 3)}
        y={q(gy + world.goal.y * s + 3)}
        width={q(Math.max(6, s - 6))}
        height={q(Math.max(6, s - 6))}
        rx={5}
        fill={TPAL.okSoft}
        stroke={TPAL.ok}
        strokeWidth={1.6}
      />
      <text x={cx(world.goal.x)} y={q(cy(world.goal.y) + 3.5)} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ok}>
        meta
      </text>

      {/* Salida y traza */}
      <circle cx={cx(world.start.x)} cy={cy(world.start.y)} r={3.5} fill={TPAL.muted} />
      {result.trace.length > 1 && (
        <>
          <polyline points={pts} fill="none" stroke={bodyColor} strokeWidth={2.6} strokeLinejoin="round" strokeLinecap="round" strokeOpacity={0.55} />
          {pulse > 0 && (
            <polyline
              points={pts}
              fill="none"
              stroke={bodyColor}
              strokeWidth={3}
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeDasharray="4 14"
              strokeDashoffset={q(-pulse * 32)}
            />
          )}
        </>
      )}

      {/* Rover visto desde arriba (orientado por defecto hacia el este = 0°) */}
      <g transform={`translate(${endCx}, ${endCy}) rotate(${angleDeg})`}>
        <rect x={q(-s * 0.28)} y={q(-s * 0.34)} width={q(s * 0.52)} height={q(s * 0.14)} rx={2} fill={TPAL.ink} />
        <rect x={q(-s * 0.28)} y={q(s * 0.2)} width={q(s * 0.52)} height={q(s * 0.14)} rx={2} fill={TPAL.ink} />
        <rect x={q(-s * 0.26)} y={q(-s * 0.24)} width={q(s * 0.5)} height={q(s * 0.48)} rx={5} fill={bodyColor} stroke={TPAL.ink} strokeWidth={1.3} />
        <polygon points={`${q(s * 0.34)},0 ${q(s * 0.1)},${q(-s * 0.15)} ${q(s * 0.1)},${q(s * 0.15)}`} fill="#ffffff" stroke={TPAL.ink} strokeWidth={0.9} />
        <circle cx={q(s * 0.26)} cy={0} r={2} fill={result.crashed ? "#fef08a" : "#ffffff"} />
      </g>

      {result.crashed && <Badge x={endCx} y={q(Math.max(18, endCy - s * 0.55))} text="¡choque!" tone="warn" w={68} />}
    </g>
  );
}

const onKey = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    e.stopPropagation();
    fn();
  }
};

/** Botón técnico dibujado en el SVG. */
export function SvgButton({
  x,
  y,
  w,
  h = 26,
  label,
  aria,
  onPress,
  color = TPAL.accent,
  disabled = false,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  label: string;
  aria: string;
  onPress: () => void;
  color?: string;
  disabled?: boolean;
}) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={aria}
      aria-disabled={disabled || undefined}
      data-notebook-interactive="true"
      onClick={
        disabled
          ? undefined
          : (e) => {
              e.stopPropagation();
              onPress();
            }
      }
      onKeyDown={disabled ? undefined : onKey(onPress)}
      style={{ cursor: disabled ? "default" : "pointer" }}
      opacity={disabled ? 0.4 : 1}
    >
      <rect x={q(x)} y={q(y)} width={q(w)} height={q(h)} rx={6} fill="#ffffff" stroke={color} strokeWidth={1.4} />
      <rect x={q(x)} y={q(y)} width={q(w)} height={q(h)} rx={6} fill={color} fillOpacity={0.11} pointerEvents="none" />
      <text x={q(x + w / 2)} y={q(y + h / 2 + 4)} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={color} pointerEvents="none">
        {label}
      </text>
    </g>
  );
}

/** Tira de bloques del programa estilo Scratch; si se da `onPick`, cada bloque se puede pulsar. */
export function Strip({
  program,
  x0,
  y0,
  perRow = 11,
  onPick,
  highlight,
}: {
  program: readonly Cmd[];
  x0: number;
  y0: number;
  perRow?: number;
  onPick?: (k: number) => void;
  highlight?: number;
}) {
  return (
    <g>
      {program.length === 0 && (
        <text x={q(x0)} y={q(y0 + 17)} fontSize={12} fill={TPAL.muted}>
          programa vacío
        </text>
      )}
      {program.map((c, k) => {
        const x = q(x0 + (k % perRow) * 38);
        const y = q(y0 + Math.floor(k / perRow) * 32);
        const color = k === highlight ? TPAL.warn : c === "A" ? TPAL.blueprint : TPAL.accent;
        const body = (
          <>
            <rect x={x} y={y} width={34} height={26} rx={5} fill="#ffffff" stroke={color} strokeWidth={1.4} />
            <rect x={x} y={y} width={34} height={26} rx={5} fill={color} fillOpacity={0.14} />
            <rect x={q(x + 7)} y={y} width={12} height={3} rx={1} fill={color} fillOpacity={0.45} />
            <text x={q(x + 17)} y={q(y + 18)} textAnchor="middle" fontSize={15} fontWeight={700} fill={color}>
              {CMD_SHORT[c]}
            </text>
          </>
        );
        return onPick ? (
          <g
            key={k}
            role="button"
            tabIndex={0}
            aria-label={`bloque ${k + 1}: ${CMD_NAME[c]}`}
            data-notebook-interactive="true"
            onClick={(e) => {
              e.stopPropagation();
              onPick(k);
            }}
            onKeyDown={onKey(() => onPick(k))}
            style={{ cursor: "pointer" }}
          >
            {body}
          </g>
        ) : (
          <g key={k} aria-label={`bloque ${k + 1}: ${CMD_NAME[c]}`}>
            {body}
          </g>
        );
      })}
    </g>
  );
}

/** Botonera para añadir bloques y borrar el último. */
export function Palette({
  x,
  y,
  onAdd,
  onUndo,
  full,
  empty,
}: {
  x: number;
  y: number;
  onAdd: (c: Cmd) => void;
  onUndo: () => void;
  full: boolean;
  empty: boolean;
}) {
  return (
    <g>
      <SvgButton x={x} y={y} w={150} label="↑ avanzar" aria="añadir avanzar" onPress={() => onAdd("A")} color={TPAL.blueprint} disabled={full} />
      <SvgButton x={x} y={y + 32} w={150} label="↶ girar a la izquierda" aria="añadir girar a la izquierda" onPress={() => onAdd("L")} color={TPAL.accent} disabled={full} />
      <SvgButton x={x} y={y + 64} w={150} label="↷ girar a la derecha" aria="añadir girar a la derecha" onPress={() => onAdd("R")} color={TPAL.accent} disabled={full} />
      <SvgButton x={x} y={y + 96} w={150} label="borrar el último" aria="borrar el último bloque" onPress={onUndo} color={TPAL.muted} disabled={empty} />
    </g>
  );
}

/** Valida una lista de instrucciones guardada. */
export const validProgram = (v: unknown, max: number): v is Cmd[] => Array.isArray(v) && v.length <= max && v.every((c) => c === "A" || c === "L" || c === "R");

/** Ejecuta «repetir n veces: si hay muro delante, girar; si no, avanzar». Nunca choca. */
export function runConditional(world: World, n: number, side: "L" | "R"): Run {
  const trace = Array.from({ length: n }).reduce<Pose[]>(
    (acc) => {
      const p = acc[acc.length - 1];
      return [...acc, wallAhead(world, p) ? { ...p, dir: turn(p.dir, side) } : step(world, p, "A").pose];
    },
    [world.start],
  );
  const end = trace[trace.length - 1];
  return { trace, crashed: false, end, atGoal: end.x === world.goal.x && end.y === world.goal.y };
}

/** Repite un cuerpo de instrucciones n veces. */
export const repeat = (body: readonly Cmd[], n: number): Cmd[] => Array.from({ length: n }).flatMap(() => [...body]);
