"use client";

import type { ReactNode } from "react";
import { hsub } from "../../svg-sub";
import { IecInductor, IecResistor, PAL, TransformerSymbol } from "../../uni-me/tema1-primitivas";
import type { ExerciseFigure } from "../ExerciseSheet";

/**
 * Esquemas de los problemas de Transformadores sacados de los apuntes (clase, propuestos y extra). Cada rótulo es un
 * dato (negro) o lo que se pide (con «?», en rojo); al llegar al paso `at` cambia por el resultado (`then`, en verde).
 * Así el dibujo dice desde el principio qué se conoce, qué se busca y dónde está cada cosa.
 */
export type Slot = { t: string; then?: string; at?: number };

const LINE = 15;

export function SlotLines({
  x,
  y,
  slots = [],
  beat,
  anchor = "middle",
  up = false,
  size = 11.5,
}: {
  x: number;
  y: number;
  slots?: Slot[];
  beat: number;
  anchor?: "start" | "middle" | "end";
  /** Apila hacia arriba desde `y` (la última línea queda en `y`). */
  up?: boolean;
  size?: number;
}) {
  return (
    <g>
      {slots.map((slot, i) => {
        const done = slot.then !== undefined && slot.at !== undefined && beat >= slot.at;
        const text = done ? slot.then! : slot.t;
        const asked = !done && slot.t.includes("?");
        const yy = up ? y - (slots.length - 1 - i) * LINE : y + i * LINE;
        return (
          <text
            key={i}
            x={x}
            y={yy}
            textAnchor={anchor}
            fontSize={size}
            fontWeight={done || asked ? 700 : 600}
            fill={done ? PAL.nominal : asked ? PAL.alert : PAL.ink}
            data-slot={done ? "hecho" : asked ? "pedido" : "dato"}
          >
            {hsub(text)}
          </text>
        );
      })}
    </g>
  );
}

export function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

function Source({ cx, cy, label }: { cx: number; cy: number; label: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={16} fill="#ffffff" stroke={PAL.ink} strokeWidth={1.8} />
      <path d={`M${cx - 11},${cy} q5.5,-9 11,0 t11,0`} fill="none" stroke={PAL.ink} strokeWidth={1.6} />
      <text x={cx} y={cy - 24} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.ink}>
        {label}
      </text>
    </g>
  );
}

function Load({ cx, cy, label, motor = false }: { cx: number; cy: number; label: string; motor?: boolean }) {
  return (
    <g>
      {motor ? (
        <>
          <circle cx={cx} cy={cy} r={18} fill="#ffffff" stroke={PAL.secondary} strokeWidth={2} />
          <text x={cx} y={cy + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill={PAL.secondary}>
            M
          </text>
        </>
      ) : (
        <>
          <rect x={cx - 18} y={cy - 18} width={36} height={36} rx={5} fill={PAL.secondaryTint} stroke={PAL.secondary} strokeWidth={2} />
          <path d={`M${cx - 10},${cy + 8} L${cx + 10},${cy - 8}`} stroke={PAL.secondary} strokeWidth={1.6} />
        </>
      )}
      <text x={cx} y={cy - 26} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.ink}>
        {label}
      </text>
    </g>
  );
}

export const wire = { stroke: PAL.ink, strokeWidth: 1.9, fill: "none" } as const;

/** Red → transformador → carga, con los datos de cada tramo. */
export function unifilar(spec: {
  label: string;
  title?: Slot[];
  feedLabel?: string;
  feed?: Slot[];
  left?: Slot[];
  trafo?: Slot[];
  trafoBelow?: Slot[];
  right?: Slot[];
  loadLabel?: string;
  motor?: boolean;
  load?: Slot[];
}): ExerciseFigure {
  function Unifilar({ beat }: { beat: number }) {
    const y = 160;
    return (
      <Frame label={spec.label}>
        <SlotLines x={240} y={24} slots={spec.title} beat={beat} />
        <Source cx={44} cy={y} label={spec.feedLabel ?? "Red"} />
        <line x1={60} y1={y} x2={198} y2={y} {...wire} />
        <TransformerSymbol cx={222} cy={y} r={19} vertical={false} />
        <line x1={246} y1={y} x2={402} y2={y} {...wire} />
        <Load cx={420} cy={y} label={spec.loadLabel ?? "Carga"} motor={spec.motor} />
        <path d={`M352,${y - 7} l12,7 l-12,7`} fill="none" stroke={PAL.secondary} strokeWidth={1.8} />
        <SlotLines x={44} y={y + 36} slots={spec.feed} beat={beat} />
        <SlotLines x={128} y={y - 12} slots={spec.left} beat={beat} up />
        <SlotLines x={222} y={y - 34} slots={spec.trafo} beat={beat} up />
        <SlotLines x={222} y={y + 42} slots={spec.trafoBelow} beat={beat} />
        <SlotLines x={320} y={y - 12} slots={spec.right} beat={beat} up />
        <SlotLines x={420} y={y + 36} slots={spec.load} beat={beat} />
      </Frame>
    );
  }
  return Unifilar;
}

/** Dos transformadores en paralelo que alimentan una carga. */
/** Pone el nombre del transformador delante de su primera línea de datos («A; 1 MVA; …»). */
function named(name: string, slots: Slot[]): Slot[] {
  const [first, ...rest] = slots;
  return first ? [{ ...first, t: `${name}; ${first.t}`, then: first.then && `${name}; ${first.then}` }, ...rest] : slots;
}

export function paralelo(spec: { label: string; title?: Slot[]; a: Slot[]; b: Slot[]; aName?: string; bName?: string; load?: Slot[] }): ExerciseFigure {
  function Paralelo({ beat }: { beat: number }) {
    const top = 112;
    const bottom = 212;
    const mid = 162;
    return (
      <Frame label={spec.label}>
        <SlotLines x={240} y={24} slots={spec.title} beat={beat} />
        <Source cx={44} cy={mid} label="Red" />
        <g {...wire}>
          <line x1={60} y1={mid} x2={130} y2={mid} />
          <polyline points={`130,${top} 130,${bottom}`} />
          <line x1={130} y1={top} x2={196} y2={top} />
          <line x1={130} y1={bottom} x2={196} y2={bottom} />
          <line x1={248} y1={top} x2={330} y2={top} />
          <line x1={248} y1={bottom} x2={330} y2={bottom} />
          <polyline points={`330,${top} 330,${bottom}`} />
          <line x1={330} y1={mid} x2={402} y2={mid} />
        </g>
        <TransformerSymbol cx={222} cy={top} r={17} vertical={false} />
        <TransformerSymbol cx={222} cy={bottom} r={17} vertical={false} />
        <Load cx={420} cy={mid} label="Carga" />
        <SlotLines x={222} y={top - 26} slots={named(spec.aName ?? "A", spec.a)} beat={beat} up />
        <SlotLines x={222} y={bottom + 36} slots={named(spec.bName ?? "B", spec.b)} beat={beat} />
        <SlotLines x={420} y={mid + 36} slots={spec.load} beat={beat} />
      </Frame>
    );
  }
  return Paralelo;
}

/** Red → A → línea → B ∥ C → carga (problema A.5 de clase). */
export function redABC(spec: { label: string; red?: Slot[]; a: Slot[]; linea: Slot[]; b: Slot[]; c: Slot[]; load: Slot[]; title?: Slot[] }): ExerciseFigure {
  function RedABC({ beat }: { beat: number }) {
    const mid = 160;
    const top = 116;
    const bottom = 204;
    return (
      <Frame label={spec.label}>
        <SlotLines x={240} y={22} slots={spec.title} beat={beat} />
        <Source cx={34} cy={mid} label="Red" />
        <g {...wire}>
          <line x1={50} y1={mid} x2={92} y2={mid} />
          <line x1={140} y1={mid} x2={176} y2={mid} />
          <line x1={236} y1={mid} x2={278} y2={mid} />
          <polyline points={`278,${top} 278,${bottom}`} />
          <line x1={278} y1={top} x2={300} y2={top} />
          <line x1={278} y1={bottom} x2={300} y2={bottom} />
          <line x1={344} y1={top} x2={370} y2={top} />
          <line x1={344} y1={bottom} x2={370} y2={bottom} />
          <polyline points={`370,${top} 370,${bottom}`} />
          <line x1={370} y1={mid} x2={410} y2={mid} />
        </g>
        <TransformerSymbol cx={116} cy={mid} r={16} vertical={false} />
        <IecResistor cx={206} cy={mid} color={PAL.flux} length={52} thickness={14} />
        <TransformerSymbol cx={322} cy={top} r={14} vertical={false} />
        <TransformerSymbol cx={322} cy={bottom} r={14} vertical={false} />
        <text x={116} y={mid - 26} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.primary}>
          A
        </text>
        <Load cx={432} cy={mid} label="Carga" />
        <SlotLines x={34} y={mid + 34} slots={spec.red} beat={beat} />
        <SlotLines x={116} y={mid + 34} slots={spec.a} beat={beat} />
        <SlotLines x={206} y={mid - 16} slots={spec.linea} beat={beat} up />
        <SlotLines x={322} y={top - 24} slots={spec.b} beat={beat} up />
        <SlotLines x={322} y={bottom + 34} slots={spec.c} beat={beat} />
        <SlotLines x={432} y={mid + 34} slots={spec.load} beat={beat} size={11} />
      </Frame>
    );
  }
  return RedABC;
}

/** Circuito equivalente aproximado por fase: rama de vacío en la entrada y rama serie. */
export function equivalente(spec: {
  label: string;
  title?: Slot[];
  u1?: Slot[];
  rfe: Slot[];
  xmu: Slot[];
  rcc: Slot[];
  xcc: Slot[];
  u2?: Slot[];
}): ExerciseFigure {
  function Equivalente({ beat }: { beat: number }) {
    const top = 110;
    const bottom = 236;
    return (
      <Frame label={spec.label}>
        <SlotLines x={240} y={24} slots={spec.title} beat={beat} />
        <g {...wire}>
          <line x1={40} y1={top} x2={226} y2={top} />
          <line x1={274} y1={top} x2={312} y2={top} />
          <line x1={352} y1={top} x2={440} y2={top} />
          <line x1={40} y1={bottom} x2={440} y2={bottom} />
          <line x1={112} y1={top} x2={112} y2={150} />
          <line x1={112} y1={196} x2={112} y2={bottom} />
          <line x1={172} y1={top} x2={172} y2={152} />
          <line x1={172} y1={194} x2={172} y2={bottom} />
        </g>
        <circle cx={40} cy={top} r={4} fill="#ffffff" stroke={PAL.ink} strokeWidth={1.6} />
        <circle cx={40} cy={bottom} r={4} fill="#ffffff" stroke={PAL.ink} strokeWidth={1.6} />
        <circle cx={440} cy={top} r={4} fill="#ffffff" stroke={PAL.ink} strokeWidth={1.6} />
        <circle cx={440} cy={bottom} r={4} fill="#ffffff" stroke={PAL.ink} strokeWidth={1.6} />
        <IecResistor cx={112} cy={173} color={PAL.flux} vertical length={46} />
        <IecInductor cx={172} cy={173} color={PAL.flux} vertical length={42} />
        <IecResistor cx={250} cy={top} color={PAL.primary} length={48} />
        <IecInductor cx={332} cy={top} color={PAL.primary} length={40} />
        <SlotLines x={28} y={top - 18} slots={spec.u1} beat={beat} anchor="start" up />
        <SlotLines x={100} y={178} slots={spec.rfe} beat={beat} anchor="end" />
        <SlotLines x={186} y={178} slots={spec.xmu} beat={beat} anchor="start" />
        <SlotLines x={250} y={top - 18} slots={spec.rcc} beat={beat} up />
        <SlotLines x={332} y={top - 18} slots={spec.xcc} beat={beat} up />
        <SlotLines x={430} y={158} slots={spec.u2} beat={beat} anchor="end" />
        <text x={142} y={bottom + 26} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.flux}>
          rama de vacío
        </text>
        <text x={292} y={bottom + 26} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.primary}>
          rama serie (cortocircuito)
        </text>
      </Frame>
    );
  }
  return Equivalente;
}

/** Triángulo de tensiones de cortocircuito: ε_Rcc horizontal, ε_Xcc vertical y ε_cc de hipotenusa. */
export function trianguloCc(spec: { label: string; title?: Slot[]; er: Slot[]; ex: Slot[]; ecc: Slot[] }): ExerciseFigure {
  function TrianguloCc({ beat }: { beat: number }) {
    const ox = 150;
    const oy = 250;
    const ax = 230;
    const ay = 90;
    return (
      <Frame label={spec.label}>
        <SlotLines x={240} y={24} slots={spec.title} beat={beat} />
        <path d={`M${ox},${oy} L${ax},${oy} L${ax},${ay} Z`} fill={PAL.primaryTint} stroke="none" />
        <line x1={ox} y1={oy} x2={ax} y2={oy} stroke={PAL.primary} strokeWidth={3} />
        <line x1={ax} y1={oy} x2={ax} y2={ay} stroke={PAL.secondary} strokeWidth={3} />
        <line x1={ox} y1={oy} x2={ax} y2={ay} stroke={PAL.ink} strokeWidth={2.4} />
        <path d={`M${ax - 12},${oy} v-12 h12`} fill="none" stroke={PAL.muted} strokeWidth={1.2} />
        <SlotLines x={(ox + ax) / 2} y={oy + 22} slots={spec.er} beat={beat} />
        <SlotLines x={ax + 14} y={(oy + ay) / 2} slots={spec.ex} beat={beat} anchor="start" />
        <SlotLines x={(ox + ax) / 2 - 18} y={(oy + ay) / 2 - 6} slots={spec.ecc} beat={beat} anchor="end" />
      </Frame>
    );
  }
  return TrianguloCc;
}
