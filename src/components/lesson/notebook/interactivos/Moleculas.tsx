"use client";

import type { KeyboardEvent, PointerEvent } from "react";
import { useRef, useState } from "react";
import { C } from "../kit";

/**
 * Constructor de moléculas en 2D (bolas y varillas) para el marco 480 × 320
 * de `.nb-graph`. Lo controla la hoja: recibe la molécula en `value` y avisa
 * de cada cambio con `onChange`.
 *
 * - Bandeja de abajo: pulsar un elemento pone un átomo nuevo en la mesa.
 * - Pulsar un átomo lo selecciona; pulsar después otro los une. Volver a unir
 *   la misma pareja sube el enlace a doble y a triple; una cuarta vez lo quita.
 * - Pulsar una varilla también cambia su orden (simple → doble → triple → nada).
 * - Arrastrar un átomo lo mueve; soltarlo sobre la bandeja lo quita.
 * - Teclado: Intro o espacio = pulsar; flechas = mover; Suprimir = quitar.
 * - Debajo de cada átomo, cuántos enlaces le faltan (o le sobran).
 * - Sin `interactive`, solo dibuja (para explicar por pasos).
 */

export type MolAtom = { id: string; el: string; x: number; y: number };
export type MolBond = { a: string; b: string; order: number };
export type Molecule = { atoms: MolAtom[]; bonds: MolBond[] };

export const EMPTY_MOLECULE: Molecule = { atoms: [], bonds: [] };

/** Enlaces covalentes que forma cada átomo para completar su capa. */
export const VALENCE: Record<string, number> = { H: 1, F: 1, Cl: 1, O: 2, S: 2, N: 3, C: 4 };

const COLOR: Record<string, string> = { H: "#8a97a8", O: "#d0482f", N: "#3d6fd1", C: "#3a3f4b", S: "#d6a21d", Cl: "#2f9a57", F: "#5fae86" };
const RADIUS = (el: string) => (el === "H" ? 15 : 21);

/** Zona de la mesa (donde viven los átomos) y bandeja de elementos. */
export const AREA = { x0: 30, x1: 450, y0: 22, y1: 215 };
const TRAY_Y = 262;
const MOVE_STEP = 12;

const pairIs = (bd: MolBond, a: string, b: string) => (bd.a === a && bd.b === b) || (bd.a === b && bd.b === a);
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/** Orden del enlace entre dos átomos (0 si no están unidos). */
export const bondOrder = (m: Molecule, a: string, b: string) => m.bonds.find((bd) => pairIs(bd, a, b))?.order ?? 0;

/** Enlaces (contando dobles y triples) que tiene un átomo. */
export const bondsOf = (m: Molecule, id: string) => m.bonds.reduce((s, bd) => s + (bd.a === id || bd.b === id ? bd.order : 0), 0);

/** Enlaces que le faltan a un átomo (negativo si le sobran). */
export function missing(m: Molecule, id: string) {
  const atom = m.atoms.find((a) => a.id === id);
  return atom ? (VALENCE[atom.el] ?? 0) - bondsOf(m, id) : 0;
}

/** Sitio libre para un átomo nuevo: el primero de una rejilla fija sin átomos cerca. */
function freeSpot(m: Molecule) {
  const spots = Array.from({ length: 24 }, (_, i) => ({ x: 90 + (i % 6) * 60, y: 60 + Math.floor(i / 6) * 48 }));
  return spots.find((p) => m.atoms.every((a) => Math.hypot(a.x - p.x, a.y - p.y) > 46)) ?? { x: 240, y: 130 };
}

/** Añade un átomo del elemento `el` en un sitio libre (o en `at`). */
export function addAtom(m: Molecule, el: string, at?: { x: number; y: number }): Molecule {
  const n = m.atoms.filter((a) => a.el === el).length;
  const used = new Set(m.atoms.map((a) => a.id));
  const id = Array.from({ length: n + 2 }, (_, i) => `${el}${n + 1 + i}`).find((c) => !used.has(c)) ?? `${el}${m.atoms.length + 1}`;
  return { ...m, atoms: [...m.atoms, { id, el, ...(at ?? freeSpot(m)) }] };
}

/** Une dos átomos o sube el orden del enlace; pasado el triple, lo quita. */
export function addBond(m: Molecule, a: string, b: string): Molecule {
  if (a === b) return m;
  const order = bondOrder(m, a, b);
  if (order === 0) return { ...m, bonds: [...m.bonds, { a, b, order: 1 }] };
  if (order >= 3) return { ...m, bonds: m.bonds.filter((bd) => !pairIs(bd, a, b)) };
  return { ...m, bonds: m.bonds.map((bd) => (pairIs(bd, a, b) ? { ...bd, order: order + 1 } : bd)) };
}

export const removeAtom = (m: Molecule, id: string): Molecule => ({
  atoms: m.atoms.filter((a) => a.id !== id),
  bonds: m.bonds.filter((bd) => bd.a !== id && bd.b !== id),
});

export const moveAtom = (m: Molecule, id: string, x: number, y: number): Molecule => ({
  ...m,
  atoms: m.atoms.map((a) => (a.id === id ? { ...a, x: clamp(x, AREA.x0, AREA.x1), y: clamp(y, AREA.y0, AREA.y1) } : a)),
});

const SUB: Record<string, string> = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
/** Orden habitual de los símbolos en las fórmulas sencillas (CO₂, CH₄, NH₃, H₂O, H₂S, SO₃, HCl…). */
const ORDER = ["C", "N", "H", "S", "Cl", "O", "F"];

/** Fórmula de lo que hay en la mesa: «CO₂», «H₂O», «NH₃»… */
export function formulaOf(m: Molecule) {
  const count = (el: string) => m.atoms.filter((a) => a.el === el).length;
  const els = [...new Set(m.atoms.map((a) => a.el))].sort((p, q) => (ORDER.indexOf(p) + 99) % 99 - ((ORDER.indexOf(q) + 99) % 99));
  return els.map((el) => `${el}${count(el) > 1 ? String(count(el)).split("").map((d) => SUB[d]).join("") : ""}`).join("");
}

/** ¿Están todos los átomos unidos en una sola pieza? */
export function isConnected(m: Molecule) {
  if (m.atoms.length === 0) return false;
  const seen = new Set([m.atoms[0].id]);
  const queue = [m.atoms[0].id];
  while (queue.length) {
    const id = queue.shift()!;
    for (const bd of m.bonds) {
      const other = bd.a === id ? bd.b : bd.b === id ? bd.a : null;
      if (other && !seen.has(other)) {
        seen.add(other);
        queue.push(other);
      }
    }
  }
  return seen.size === m.atoms.length;
}

/** Resumen para corregir: fórmula, átomos incompletos o pasados y si es una sola molécula. */
export function moleculeStatus(m: Molecule) {
  return {
    formula: formulaOf(m),
    lacking: m.atoms.filter((a) => missing(m, a.id) > 0),
    over: m.atoms.filter((a) => missing(m, a.id) < 0),
    connected: isConnected(m),
  };
}

/** Comprueba que un valor guardado es una molécula válida (para `useNotebookState`). */
export function validMolecule(raw: unknown): raw is Molecule {
  const m = raw as Molecule;
  if (!m || !Array.isArray(m.atoms) || !Array.isArray(m.bonds) || m.atoms.length > 16) return false;
  const ids = new Set(m.atoms.map((a) => a?.id));
  return (
    ids.size === m.atoms.length &&
    m.atoms.every((a) => typeof a.id === "string" && a.el in VALENCE && Number.isFinite(a.x) && Number.isFinite(a.y)) &&
    m.bonds.every((bd) => ids.has(bd.a) && ids.has(bd.b) && bd.a !== bd.b && [1, 2, 3].includes(bd.order))
  );
}

const ORDER_NAME = ["", "simple", "doble", "triple"];

/** Varilla de orden n entre dos átomos: n trazos paralelos. */
function Stick({ x1, y1, x2, y2, order, color }: { x1: number; y1: number; x2: number; y2: number; order: number; color: string }) {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const nx = -(y2 - y1) / len;
  const ny = (x2 - x1) / len;
  return (
    <g>
      {Array.from({ length: order }, (_, i) => {
        const o = (i - (order - 1) / 2) * 8;
        return (
          <g key={i}>
            <line x1={x1 + nx * o} y1={y1 + ny * o} x2={x2 + nx * o} y2={y2 + ny * o} stroke="#3b3b3b" strokeWidth={5} strokeLinecap="round" opacity={0.25} />
            <line x1={x1 + nx * o} y1={y1 + ny * o} x2={x2 + nx * o} y2={y2 + ny * o} stroke={color} strokeWidth={3.2} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
}

/** Bola con brillo y su símbolo. */
function Ball({ x, y, el, ring }: { x: number; y: number; el: string; ring?: string }) {
  const r = RADIUS(el);
  const color = COLOR[el] ?? C.muted;
  return (
    <g>
      {ring && <circle cx={x} cy={y} r={r + 6} fill="none" stroke={ring} strokeWidth={2.5} strokeDasharray="5 3" />}
      <circle cx={x + 2} cy={y + 3} r={r} fill="#000" opacity={0.12} />
      <circle cx={x} cy={y} r={r} fill={color} stroke="#00000044" />
      <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.32} fill="#fff" opacity={0.35} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={el === "H" ? 13 : 15} fontWeight={600} fill="#fff">
        {el}
      </text>
    </g>
  );
}

/** Pasa la posición del puntero a coordenadas del SVG (en jsdom no hay CTM: devuelve null). */
function toSvg(el: SVGGraphicsElement, clientX: number, clientY: number) {
  const svg = el.ownerSVGElement;
  const ctm = svg?.getScreenCTM?.();
  if (!svg || !ctm) return null;
  const p = svg.createSVGPoint();
  p.x = clientX;
  p.y = clientY;
  const l = p.matrixTransform(ctm.inverse());
  return { x: l.x, y: l.y };
}

export function MoleculeBuilder({
  value,
  onChange,
  palette = ["C", "O", "H", "N"],
  maxAtoms = 8,
  interactive = true,
  done = false,
}: {
  value: Molecule;
  onChange?: (m: Molecule) => void;
  palette?: string[];
  maxAtoms?: number;
  interactive?: boolean;
  done?: boolean;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const drag = useRef<{ id: string; sx: number; sy: number; moved: boolean } | null>(null);
  const m = value;
  const sel = selected && m.atoms.some((a) => a.id === selected) ? selected : null;
  const atom = (id: string) => m.atoms.find((a) => a.id === id)!;
  const change = (next: Molecule) => onChange?.(next);

  const press = (id: string) => {
    if (!sel) return setSelected(id);
    if (sel === id) return setSelected(null);
    change(addBond(m, sel, id));
    setSelected(null);
  };

  const keyAtom = (ev: KeyboardEvent, id: string) => {
    const a = atom(id);
    const moves: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      press(id);
    } else if (moves[ev.key]) {
      ev.preventDefault();
      const [dx, dy] = moves[ev.key];
      change(moveAtom(m, id, a.x + dx * MOVE_STEP, a.y + dy * MOVE_STEP));
    } else if (ev.key === "Delete" || ev.key === "Backspace") {
      ev.preventDefault();
      if (sel === id) setSelected(null);
      change(removeAtom(m, id));
    }
  };

  const down = (ev: PointerEvent<SVGGElement>, id: string) => {
    ev.currentTarget.setPointerCapture?.(ev.pointerId);
    drag.current = { id, sx: ev.clientX, sy: ev.clientY, moved: false };
  };
  const move = (ev: PointerEvent<SVGGElement>) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moved && Math.hypot(ev.clientX - d.sx, ev.clientY - d.sy) < 5) return;
    d.moved = true;
    const p = toSvg(ev.currentTarget, ev.clientX, ev.clientY);
    if (p) change(moveAtom(m, d.id, p.x, p.y));
  };
  const up = (ev: PointerEvent<SVGGElement>) => {
    const d = drag.current;
    if (!d?.moved) return;
    const p = toSvg(ev.currentTarget, ev.clientX, ev.clientY);
    if (p && p.y > TRAY_Y - 14) change(removeAtom(m, d.id));
  };
  const click = (id: string) => {
    const d = drag.current;
    drag.current = null;
    if (d?.moved) return;
    press(id);
  };

  const full = m.atoms.length >= maxAtoms;
  const hint = !interactive
    ? null
    : sel
      ? `Pulsa otro átomo para unirlo con este ${atom(sel).el}, o el mismo para soltarlo.`
      : m.atoms.length === 0
        ? "Pulsa un elemento de la bandeja para ponerlo en la mesa."
        : "Pulsa dos átomos seguidos para unirlos. Arrastra para moverlos.";

  return (
    <g>
      {/* Mesa */}
      <rect x={AREA.x0 - 22} y={AREA.y0 - 16} width={AREA.x1 - AREA.x0 + 44} height={AREA.y1 - AREA.y0 + 34} rx={12} fill={done ? `${C.tangent}10` : "#fbf8ef"} stroke={done ? C.tangent : "#d9cfb8"} />
      {/* Varillas */}
      {m.bonds.map((bd) => {
        const A = atom(bd.a);
        const B = atom(bd.b);
        const label = `Enlace ${ORDER_NAME[bd.order]} ${A.el}–${B.el}`;
        return (
          <g
            key={`${bd.a}-${bd.b}`}
            {...(interactive
              ? {
                  role: "button",
                  tabIndex: 0,
                  "aria-label": `${label}: pulsa para cambiarlo`,
                  style: { cursor: "pointer" },
                  onClick: () => change(addBond(m, bd.a, bd.b)),
                  onKeyDown: (ev: KeyboardEvent) => {
                    if (ev.key === "Enter" || ev.key === " ") {
                      ev.preventDefault();
                      change(addBond(m, bd.a, bd.b));
                    }
                  },
                }
              : { "aria-label": label })}
          >
            <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="transparent" strokeWidth={18} />
            <Stick x1={A.x} y1={A.y} x2={B.x} y2={B.y} order={bd.order} color={done ? C.tangent : "#6b5a45"} />
          </g>
        );
      })}
      {/* Átomos */}
      {m.atoms.map((a) => {
        const miss = missing(m, a.id);
        const badge = miss === 0 ? "✓" : miss > 0 ? (miss === 1 ? "falta 1" : `faltan ${miss}`) : -miss === 1 ? "sobra 1" : `sobran ${-miss}`;
        const badgeColor = miss === 0 ? C.tangent : miss > 0 ? C.secant : C.derivative;
        const r = RADIUS(a.el);
        return (
          <g
            key={a.id}
            {...(interactive
              ? {
                  role: "button",
                  tabIndex: 0,
                  "aria-label": `Átomo de ${a.el}, ${miss === 0 ? "completo" : miss > 0 ? `le ${miss === 1 ? "falta 1 enlace" : `faltan ${miss} enlaces`}` : `le ${-miss === 1 ? "sobra 1 enlace" : `sobran ${-miss} enlaces`}`}${sel === a.id ? ", seleccionado" : ""}`,
                  style: { cursor: "grab", touchAction: "none" },
                  onPointerDown: (ev: PointerEvent<SVGGElement>) => down(ev, a.id),
                  onPointerMove: move,
                  onPointerUp: up,
                  onClick: () => click(a.id),
                  onKeyDown: (ev: KeyboardEvent) => keyAtom(ev, a.id),
                }
              : {})}
          >
            <Ball x={a.x} y={a.y} el={a.el} ring={sel === a.id ? C.point : undefined} />
            {interactive && (
              <text x={a.x} y={a.y + r + 14} textAnchor="middle" fontSize={11} fill={badgeColor}>
                {badge}
              </text>
            )}
          </g>
        );
      })}
      {/* Bandeja */}
      {interactive && (
        <g>
          <text x={240} y={TRAY_Y - 6} textAnchor="middle" fontSize={11} fill={C.muted}>
            {hint}
          </text>
          <rect x={AREA.x0 - 22} y={TRAY_Y + 4} width={AREA.x1 - AREA.x0 + 44} height={50} rx={10} fill="#efe6d2" stroke="#d9cfb8" />
          {palette.map((el, i) => {
            const x = 240 + (i - (palette.length - 1) / 2) * 62;
            const add = () => {
              if (!full) change(addAtom(m, el));
            };
            return (
              <g
                key={el}
                role="button"
                tabIndex={0}
                aria-label={full ? `Bandeja: ${el} (la mesa está llena)` : `Poner un átomo de ${el} en la mesa`}
                style={{ cursor: full ? "not-allowed" : "pointer" }}
                opacity={full ? 0.4 : 1}
                onClick={add}
                onKeyDown={(ev: KeyboardEvent) => {
                  if (ev.key === "Enter" || ev.key === " ") {
                    ev.preventDefault();
                    add();
                  }
                }}
              >
                <Ball x={x} y={TRAY_Y + 29} el={el} />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
}

/**
 * Molécula sola, sin mesa ni bandeja, centrada en (x, y) y a escala `scale`.
 * Las coordenadas de `value` se toman relativas a su centro (0, 0).
 */
export function MoleculeDrawing({ value, x, y, scale = 1, color = "#6b5a45" }: { value: Molecule; x: number; y: number; scale?: number; color?: string }) {
  const at = (id: string) => value.atoms.find((a) => a.id === id)!;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {value.bonds.map((bd) => {
        const A = at(bd.a);
        const B = at(bd.b);
        return <Stick key={`${bd.a}-${bd.b}`} x1={A.x} y1={A.y} x2={B.x} y2={B.y} order={bd.order} color={color} />;
      })}
      {value.atoms.map((a) => (
        <Ball key={a.id} x={a.x} y={a.y} el={a.el} />
      ))}
    </g>
  );
}

/** Plantilla de molécula: [elemento, x, y] por átomo y [i, j, orden] por enlace. */
export function template(atoms: [string, number, number][], bonds: [number, number, number][]): Molecule {
  const list = atoms.map(([el, x, y], i) => ({ id: `${el}${i + 1}`, el, x, y }));
  return { atoms: list, bonds: bonds.map(([i, j, order]) => ({ a: list[i].id, b: list[j].id, order })) };
}
