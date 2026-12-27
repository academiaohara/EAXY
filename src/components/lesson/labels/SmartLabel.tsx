"use client";

import {
  isValidElement,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
  type SVGProps,
} from "react";

import { engineFor, type LabelEngine, type LabelHandle, type LabelInput } from "./engine";
import { ensureLabelHud } from "./hud";
import type { Vec } from "./geometry";
import type { LeaderMode } from "./placement";
import { isEditing, subscribeLabels } from "./store";

type Point = Vec | readonly [number, number];
const vec = (p: Point): Vec => ("x" in p ? p : { x: p[0], y: p[1] });

export type SmartLabelProps = {
  /** Punto del elemento que nombra (coordenadas del padre del rótulo). */
  at: Point;
  /**
   * Posición preferida del texto respecto a `at` (como `x`/`y` de un `<text>`):
   * es donde queda si no estorba a nada.
   */
  dx?: number;
  dy?: number;
  textAnchor?: "start" | "middle" | "end";
  color: string;
  fontSize?: number;
  /** Nombre estable para guardar la posición manual (por defecto, el propio texto). */
  name?: string;
  /** Otros puntos del mismo elemento junto a los que puede ir el rótulo (una curva, un segmento…). */
  along?: readonly Point[];
  /** Separación mínima con el ancla. */
  gap?: number;
  /** Los de mayor prioridad eligen sitio primero. */
  priority?: number;
  /** Línea de referencia: solo si el rótulo acaba lejos (`auto`), nunca o siempre. */
  leader?: LeaderMode;
  children: ReactNode;
} & Omit<SVGProps<SVGTextElement>, "x" | "y" | "dx" | "dy" | "textAnchor" | "fill" | "fontSize" | "children">;

function textOf(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

const editingSnapshot = () => isEditing();
const serverSnapshot = () => false;

/**
 * Rótulo que se coloca solo: busca alrededor de su ancla el sitio más libre,
 * sin cortar trazos ni tapar textos, puntos u otros rótulos, sin salirse del
 * dibujo y evitando las zonas sombreadas. Funciona dentro de cualquier `<svg>`
 * sin envoltorios. En lectura es solo texto (y, si hace falta, un trazo fino de
 * su color hasta el ancla); en el modo de edición (Ctrl + Alt + E) se arrastra.
 */
export function SmartLabel({
  at,
  dx = 10,
  dy = -10,
  textAnchor = "start",
  color,
  fontSize = 15,
  name,
  along,
  gap,
  priority,
  leader = "auto",
  children,
  ...textProps
}: SmartLabelProps) {
  const outer = useRef<SVGGElement>(null);
  const inner = useRef<SVGGElement>(null);
  const leaderRef = useRef<SVGPathElement>(null);
  const engine = useRef<LabelEngine | null>(null);
  const handle = useRef<LabelHandle | null>(null);
  const editing = useSyncExternalStore(subscribeLabels, editingSnapshot, serverSnapshot);
  const anchor = vec(at);

  const input = useRef<LabelInput>({ name: "", at: anchor });

  useLayoutEffect(() => {
    const svg = outer.current?.ownerSVGElement;
    if (!svg || !outer.current || !inner.current) return;
    const h: LabelHandle = {
      outer: outer.current,
      inner: inner.current,
      leader: leaderRef.current,
      input: () => input.current,
    };
    handle.current = h;
    engine.current = engineFor(svg);
    engine.current.add(h);
    ensureLabelHud();
    return () => {
      engine.current?.remove(h);
      engine.current = null;
      handle.current = null;
    };
  }, []);

  // Cualquier cambio de props (ancla, texto, prioridad…) pide recolocar.
  useLayoutEffect(() => {
    input.current = {
      name: name ?? (textOf(children) || "rótulo"),
      at: anchor,
      along: along?.map(vec),
      gap,
      priority,
      leader,
    };
    engine.current?.schedule();
  });

  return (
    <g
      ref={outer}
      data-smart-label=""
      transform={`translate(${anchor.x} ${anchor.y})`}
      pointerEvents={editing ? "all" : "none"}
      style={editing ? { cursor: "grab", touchAction: "none" } : undefined}
      onPointerDown={
        editing
          ? (e) => {
              if (!engine.current || !handle.current) return;
              if (!engine.current.startDrag(handle.current, e.clientX, e.clientY)) return;
              e.preventDefault();
              e.stopPropagation();
              e.currentTarget.setPointerCapture(e.pointerId);
            }
          : undefined
      }
      onPointerMove={
        editing
          ? (e) => {
              if (e.currentTarget.hasPointerCapture(e.pointerId)) engine.current?.moveDrag(e.clientX, e.clientY);
            }
          : undefined
      }
      onPointerUp={
        editing
          ? (e) => {
              if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
              engine.current?.endDrag();
            }
          : undefined
      }
      onDoubleClick={
        editing
          ? (e) => {
              e.stopPropagation();
              if (engine.current && handle.current) engine.current.release(handle.current);
            }
          : undefined
      }
    >
      <path
        ref={leaderRef}
        data-label-managed=""
        data-label-leader=""
        fill="none"
        stroke={color}
        strokeWidth={1.1}
        strokeLinecap="round"
        strokeOpacity={0.7}
      />
      <g ref={inner} data-label-managed="">
        <text x={dx} y={dy} textAnchor={textAnchor} fill={color} fontSize={fontSize} {...textProps}>
          {children}
        </text>
      </g>
      {editing && (
        <rect
          data-label-edit-box=""
          rx={3}
          fill="transparent"
          stroke={color}
          strokeOpacity={0.55}
          strokeDasharray="3 3"
          strokeWidth={1}
        />
      )}
    </g>
  );
}
