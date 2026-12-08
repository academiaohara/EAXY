"use client";

import type { KeyboardEvent } from "react";
import { C } from "../kit";

/** Robot en cuadrícula y bloques de programa del tema 07 de Tecnología 1.º ESO. */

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

/** Cuadrícula con muros, meta, recorrido y robot. */
export function Board({ world, gx, gy, s, result, color = C.curve }: { world: World; gx: number; gy: number; s: number; result: Run; color?: string }) {
  const cx = (x: number) => gx + (x + 0.5) * s;
  const cy = (y: number) => gy + (y + 0.5) * s;
  const pts = result.trace.map((p) => `${cx(p.x)},${cy(p.y)}`).join(" ");
  const { end } = result;
  const a = (end.dir * Math.PI) / 2;
  const r = s * 0.3;
  const tri = [0, 2.4, -2.4].map((da) => `${(cx(end.x) + r * Math.cos(a + da)).toFixed(2)},${(cy(end.y) + r * Math.sin(a + da)).toFixed(2)}`).join(" ");
  return (
    <g>
      {Array.from({ length: world.w * world.h }, (_, k) => {
        const x = k % world.w;
        const y = Math.floor(k / world.w);
        const wall = world.walls.includes(`${x},${y}`);
        return <rect key={k} x={gx + x * s} y={gy + y * s} width={s} height={s} fill={wall ? `${C.ink}cc` : "#fffef7"} stroke={`${C.muted}66`} />;
      })}
      <rect x={gx + world.goal.x * s + 4} y={gy + world.goal.y * s + 4} width={s - 8} height={s - 8} rx={4} fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={1.5} />
      <text x={cx(world.goal.x)} y={cy(world.goal.y) + 4} textAnchor="middle" fontSize={11} fill={C.tangent}>
        meta
      </text>
      <circle cx={cx(world.start.x)} cy={cy(world.start.y)} r={3} fill={C.muted} />
      {result.trace.length > 1 && <polyline points={pts} fill="none" stroke={color} strokeWidth={2.5} strokeLinejoin="round" opacity={0.7} />}
      <polygon points={tri} fill={result.crashed ? C.derivative : result.atGoal ? C.tangent : color} stroke={C.ink} strokeWidth={1} />
      {result.crashed && (
        <text x={cx(end.x)} y={cy(end.y) - s * 0.42} textAnchor="middle" fontSize={11} fill={C.derivative}>
          ¡choque!
        </text>
      )}
    </g>
  );
}

const onKey = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};

/** Botón dibujado en el SVG. */
export function SvgButton({ x, y, w, h = 26, label, aria, onPress, color = C.point, disabled = false }: { x: number; y: number; w: number; h?: number; label: string; aria: string; onPress: () => void; color?: string; disabled?: boolean }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={aria}
      aria-disabled={disabled || undefined}
      onClick={disabled ? undefined : onPress}
      onKeyDown={disabled ? undefined : onKey(onPress)}
      style={{ cursor: disabled ? "default" : "pointer" }}
      opacity={disabled ? 0.4 : 1}
    >
      <rect x={x} y={y} width={w} height={h} rx={6} fill={`${color}18`} stroke={color} />
      <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fontSize={12} fill={color}>
        {label}
      </text>
    </g>
  );
}

/** Tira de bloques del programa; si se da `onPick`, cada bloque se puede pulsar. */
export function Strip({ program, x0, y0, perRow = 11, onPick, highlight }: { program: readonly Cmd[]; x0: number; y0: number; perRow?: number; onPick?: (k: number) => void; highlight?: number }) {
  return (
    <g>
      {program.length === 0 && (
        <text x={x0} y={y0 + 17} fontSize={12} fill={C.muted}>
          programa vacío
        </text>
      )}
      {program.map((c, k) => {
        const x = x0 + (k % perRow) * 38;
        const y = y0 + Math.floor(k / perRow) * 32;
        const color = k === highlight ? C.derivative : c === "A" ? C.curve : C.secant;
        const body = (
          <>
            <rect x={x} y={y} width={34} height={26} rx={5} fill={`${color}22`} stroke={color} />
            <text x={x + 17} y={y + 18} textAnchor="middle" fontSize={15} fill={color}>
              {CMD_SHORT[c]}
            </text>
          </>
        );
        return onPick ? (
          <g key={k} role="button" tabIndex={0} aria-label={`bloque ${k + 1}: ${CMD_NAME[c]}`} onClick={() => onPick(k)} onKeyDown={onKey(() => onPick(k))} style={{ cursor: "pointer" }}>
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
export function Palette({ x, y, onAdd, onUndo, full, empty }: { x: number; y: number; onAdd: (c: Cmd) => void; onUndo: () => void; full: boolean; empty: boolean }) {
  return (
    <g>
      <SvgButton x={x} y={y} w={150} label="↑ avanzar" aria="añadir avanzar" onPress={() => onAdd("A")} color={C.curve} disabled={full} />
      <SvgButton x={x} y={y + 32} w={150} label="↶ girar a la izquierda" aria="añadir girar a la izquierda" onPress={() => onAdd("L")} color={C.secant} disabled={full} />
      <SvgButton x={x} y={y + 64} w={150} label="↷ girar a la derecha" aria="añadir girar a la derecha" onPress={() => onAdd("R")} color={C.secant} disabled={full} />
      <SvgButton x={x} y={y + 96} w={150} label="borrar el último" aria="borrar el último bloque" onPress={onUndo} color={C.muted} disabled={empty} />
    </g>
  );
}

/** Valida una lista de instrucciones guardada. */
export const validProgram = (v: unknown, max: number): v is Cmd[] => Array.isArray(v) && v.length <= max && v.every((c) => c === "A" || c === "L" || c === "R");

/** Ejecuta «repetir n veces: si hay muro delante, girar; si no, avanzar». Nunca choca. */
export function runConditional(world: World, n: number, side: "L" | "R"): Run {
  const trace = Array.from({ length: n }).reduce<Pose[]>((acc) => {
    const p = acc[acc.length - 1];
    return [...acc, wallAhead(world, p) ? { ...p, dir: turn(p.dir, side) } : step(world, p, "A").pose];
  }, [world.start]);
  const end = trace[trace.length - 1];
  return { trace, crashed: false, end, atGoal: end.x === world.goal.x && end.y === world.goal.y };
}

/** Repite un cuerpo de instrucciones n veces. */
export const repeat = (body: readonly Cmd[], n: number): Cmd[] => Array.from({ length: n }).flatMap(() => [...body]);
