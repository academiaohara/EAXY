"use client";

import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import { decimalNumber } from "../format";
import { C } from "../kit";
import styles from "./LaboratorioDensidad.module.css";

const ids = ["A", "B", "C"] as const;
type Sample = (typeof ids)[number];
type Place = "tray" | "scale" | "cylinder";
type Point = { x: number; y: number };

// Piezas macizas. A y C tienen la misma masa, B y C desplazan el mismo volumen.
const pieces = {
  A: { mass: 135, volume: 30, x: 49, name: "tuerca" },
  B: { mass: 395, volume: 50, x: 126, name: "engranaje" },
  C: { mass: 135, volume: 50, x: 203, name: "cilindro" },
};
const WATER = 100;
const density = (id: Sample) => pieces[id].mass / pieces[id].volume;

export type LabState = {
  scale: Sample | null;
  cylinder: Sample | null;
  weighed: Sample[];
  immersed: Sample[];
  checked: boolean;
};

export const EMPTY_LAB: LabState = { scale: null, cylinder: null, weighed: [], immersed: [], checked: false };

function locationOf(state: LabState, id: Sample): Place {
  if (state.scale === id) return "scale";
  if (state.cylinder === id) return "cylinder";
  return "tray";
}

export function readLab(raw: unknown): LabState {
  const saved = (raw ?? {}) as Partial<LabState>;
  const known = (list: unknown) => ids.filter((id) => Array.isArray(list) && list.includes(id));
  const weighed = known(saved.weighed);
  const immersed = known(saved.immersed);
  const scale = saved.scale && weighed.includes(saved.scale) ? saved.scale : null;
  const cylinder = saved.cylinder && saved.cylinder !== scale && immersed.includes(saved.cylinder) ? saved.cylinder : null;
  return { scale, cylinder, weighed, immersed, checked: saved.checked === true };
}

export function moveSample(state: LabState, id: Sample, to: Place): LabState {
  // Cada instrumento admite una pieza. La anterior vuelve a su hueco en la bandeja.
  const occupant = (place: "scale" | "cylinder") => {
    if (place === to) return id;
    return state[place] === id ? null : state[place];
  };
  const scale = occupant("scale");
  const cylinder = occupant("cylinder");
  if (state.scale === scale && state.cylinder === cylinder) return state;
  return {
    scale,
    cylinder,
    weighed: ids.filter((key) => key === scale || state.weighed.includes(key)),
    immersed: ids.filter((key) => key === cylinder || state.immersed.includes(key)),
    checked: false,
  };
}

export function checkLab(state: LabState) {
  const id = state.scale;
  if (!id) return { ok: false, message: "Deja en la balanza la pieza que crees que es de aluminio." };
  if (!state.immersed.includes(id)) {
    return { ok: false, message: `Ya tienes la masa de ${id}. Sumérgela en la probeta para medir su volumen.` };
  }
  const d = density(id);
  if (d !== 2.7) {
    return { ok: false, message: `La pieza ${id} tiene una densidad de ${decimalNumber(d).plain} g/cm³. Es más densa que el aluminio.` };
  }
  const comparison = state.weighed.includes("A") && state.immersed.includes("A")
    ? "A y C tienen la misma masa, pero C ocupa más volumen. Por eso es menos densa."
    : "Cada cm³ tiene una masa de 2,7 g.";
  return { ok: true, message: `La pieza ${id} es de aluminio. ${comparison}` };
}

export function LabReadings({ value }: { value: LabState }) {
  const wet = value.cylinder;
  const onScale = value.scale;
  const measured = [wet, onScale].find((id) => id && value.weighed.includes(id) && value.immersed.includes(id));
  return (
    <div aria-live="polite">
      <table className={styles.log} aria-label="Medidas de las piezas">
        <thead>
          <tr><th>Pieza</th><th>Masa<br />(g)</th><th>Volumen<br />(cm³)</th><th>Densidad<br />(g/cm³)</th></tr>
        </thead>
        <tbody>
          {ids.map((id) => {
            const mass = value.weighed.includes(id);
            const volume = value.immersed.includes(id);
            return (
              <tr key={id} data-active={id === onScale || id === wet}>
                <th scope="row">{id}</th>
                <td>{mass ? pieces[id].mass : "—"}</td>
                <td>{volume ? pieces[id].volume : "—"}</td>
                <td>{mass && volume ? decimalNumber(density(id)).plain : "—"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className={styles.notes}>
        {wet && (
          <div>V<sub>{wet}</sub> = ({WATER + pieces[wet].volume} − {WATER}) mL = {pieces[wet].volume} cm³</div>
        )}
        {measured && (
          <div>d<sub>{measured}</sub> = {pieces[measured].mass} / {pieces[measured].volume} = {decimalNumber(density(measured)).plain} g/cm³</div>
        )}
        {!wet && !measured && (
          <div>El agua parte de {WATER} mL. Cada mL que sube equivale a 1 cm³ de la pieza.</div>
        )}
      </div>
    </div>
  );
}

// Vista oblicua del engranaje. Las dos caras tienen el mismo perfil dentado.
const gear = Array.from({ length: 12 }, (_, tooth) =>
  [25, 31, 31, 25].map((r, i) => {
    const angle = ((tooth + [0, 0.13, 0.55, 0.68][i]) * Math.PI) / 6;
    return `${Math.cos(angle) * r},${Math.sin(angle) * r * 0.58}`;
  }).join(" "),
).join(" ");

function MetalPiece({ id, metal }: { id: Sample; metal: string }) {
  const fill = `url(#${metal})`;
  return (
    <g pointerEvents="none" stroke="#233955" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round">
      {id === "A" && (
        <>
          <path d="M-25 -9 L-5 -19 20 -15 25 -6 25 10 5 21 -20 16 -25 8Z" fill={fill} />
          <path d="M5 5 25 -6 V10 L5 21Z" fill="#758aa4" />
          <path d="M-25 -9 -20 0 V16 L-25 8Z" fill="#92a5ba" />
          <path d="M-25 -9 -5 -20 20 -15 25 -6 5 5 -20 0Z" fill="#e1eaf2" />
          <ellipse cy={-7.5} rx={13.5} ry={7.3} fill="#4a607d" />
          <path d="M-12 -5 Q-1 -13 12 -5 M-9 -3 Q-1 -9 9 -3" fill="none" stroke="#a9becd" strokeWidth={1.2} />
          <path d="M-16 -2 4 2 M-16 4 -16 12 M-12 5 -12 9" stroke="#fff" strokeWidth={2} />
          <path d="M9 8 21 1 M9 12 21 5 M9 16 16 12" strokeWidth={0.75} opacity={0.6} />
        </>
      )}
      {id === "B" && (
        <>
          <polygon points={gear} transform="translate(0 6)" fill="#7085a2" />
          <polygon points={gear} transform="translate(0 1)" fill="#8fa3b6" />
          <polygon points={gear} transform="translate(0 -5)" fill={fill} />
          <ellipse cy={-5} rx={19} ry={11} fill="#91a6b9" />
          <path d="M-18 -5 Q0 -21 18 -5" fill="none" stroke="#425872" />
          <path d="M-12 -12 V-4 C-11 4 11 4 12 -4 V-12" fill={fill} />
          <ellipse cy={-12} rx={12} ry={7} fill="#e9f1f8" />
          <ellipse cy={-12} rx={6} ry={3.6} fill="#344b64" />
          <path d="M-15 0 Q-6 7 9 4" fill="none" stroke="#f8ffff" strokeWidth={1.5} />
        </>
      )}
      {id === "C" && (
        <>
          <path d="M-23 -14 V14 C-23 27 23 27 23 14 V-14Z" fill={fill} />
          <ellipse cy={-14} rx={23} ry={9} fill="#e1ebf3" />
          <ellipse cy={-14} rx={18.5} ry={6} fill="none" stroke="#9cabbc" strokeWidth={0.9} />
          <path d="M-15 -15 Q-10 -19 3 -18 M-13 -4 V17 M-9 -3 V9" fill="none" stroke="white" strokeWidth={2.2} />
          <path d="M-22 11 C-22 24 22 24 22 11 M17 -3 V12 M20 -5 V11" fill="none" strokeWidth={0.8} opacity={0.65} />
        </>
      )}
    </g>
  );
}

function Tray({ value }: { value: LabState }) {
  return (
    <g pointerEvents="none" stroke="#573d33" strokeLinejoin="round" strokeWidth={1.6}>
      <ellipse cx={126} cy={112} rx={114} ry={5} fill="#634427" stroke="none" opacity={0.12} />
      <path d="M10 80 22 55 Q23 52 28 52 H224 Q230 52 231 55 L242 80 V106 Q242 111 236 111 H16 Q10 111 10 106Z" fill="#ecb370" />
      <path d="M10 80 22 55 Q23 52 28 52 H224 Q230 52 231 55 L242 80Z" fill="#ffda98" />
      <path d="M15 83 H237" stroke="#fff1c8" strokeWidth={2} />
      <path d="M12 104 Q38 101 60 105 T125 104 T190 105 L240 103 M21 91 L32 90 M65 90 Q80 92 96 89 M159 95 Q170 92 184 94 M215 97 L232 96" stroke="#c07e43" fill="none" strokeWidth={1} />
      {ids.map((id) => {
        const { x } = pieces[id];
        const away = value.scale === id || value.cylinder === id;
        return (
          <g key={id} transform={`translate(${x} 0)`}>
            <ellipse cy={68} rx={31} ry={9} fill="#c88951" stroke="#aa683a" strokeWidth={1} />
            <ellipse cy={70} rx={29} ry={7} fill="#ae7045" stroke="none" opacity={away ? 0.28 : 0.65} />
            <path d="M-16 84 L17 83 16 106 -17 107Z" fill="#fff5ce" stroke="#a77746" strokeWidth={0.9} />
            <text y={102} textAnchor="middle" fill={C.ink} fontSize={16} fontWeight={700} stroke="none">{id}</text>
          </g>
        );
      })}
    </g>
  );
}

function Balance({ id, metal }: { id: Sample | null; metal: string }) {
  return (
    <g pointerEvents="none" stroke="#233955" strokeWidth={1.7} strokeLinejoin="round">
      <path d="M36 263 V275 H63 V263 M189 263 V275 H216 V263" fill="#33496a" />
      <path d="M22 232 39 207 Q41 204 45 204 H207 Q212 204 214 207 L230 232Z" fill="#b9d1da" />
      <rect x={22} y={225} width={208} height={44} rx={10} fill="#526c8d" />
      <rect x={22} y={222} width={208} height={42} rx={9} fill="#e2ecf2" />
      <rect x={30} y={229} width={192} height={28} rx={5} fill="#344c62" />
      <rect x={70} y={231} width={112} height={24} rx={3} fill="#b4f0d7" stroke="#162b40" strokeWidth={1.2} />
      <g stroke="none" textAnchor="middle" fontWeight={600}>
        <text x={126} y={250} fill="#113e46" fontSize={18} style={{ fontFamily: "monospace", fontSizeAdjust: "none", letterSpacing: 1 }}>
          {id ? pieces[id].mass : 0} g
        </text>
        {id && <text x={50} y={249} fill="white" fontSize={15}>{id}</text>}
        <circle cx={202} cy={243} r={4} fill={id ? "#88f5bd" : "#b3c9d4"} />
      </g>
      <rect x={96} y={196} width={60} height={16} rx={3} fill="#91a2b9" />
      <path d="M34 188 V196 C34 216 218 216 218 196 V188Z" fill={`url(#${metal})`} />
      <ellipse cx={126} cy={188} rx={92} ry={14} fill="#e9f1fb" />
      <ellipse cx={126} cy={188} rx={80} ry={10.5} fill={`url(#${metal})`} stroke="#8ba1b7" strokeWidth={1} />
      <path d="M46 190 Q59 197 98 197 M156 198 Q195 197 205 191" fill="none" stroke="white" strokeWidth={2.2} />
      {id && <ellipse cx={126} cy={188} rx={31} ry={6} fill={C.ink} opacity={0.15} stroke="none" />}
    </g>
  );
}

const levelY = (ml: number) => 255 - ml;
function Cylinder({ id, glass, water, reduced }: { id: Sample | null; glass: string; water: string; reduced: boolean }) {
  const displacement = id ? pieces[id].volume : 0;
  const level = WATER + displacement;
  const y = levelY(level);
  const base = levelY(WATER);
  return (
    <g pointerEvents="none" stroke="#244662" strokeWidth={1.7} strokeLinejoin="round" strokeLinecap="round">
      <path d="M288 262 305 254 H391 L408 262 V271 L386 277 H310 L288 271Z" fill="#96b9d4" />
      <path d="M288 262 305 254 H391 L408 262 386 269 H310Z" fill="#dbeaf3" />
      <path d="M303 32 V253 C303 267 393 267 393 253 V32" fill={`url(#${glass})`} />
      <path d="M298 31 C298 20 396 20 398 31 Q398 34 393 36 C386 42 310 42 303 36 L288 28Z" fill="#e6f4fb" />
      <ellipse cx={348} cy={31} rx={43} ry={5.5} fill="#bad5e6" strokeWidth={1} />
      <path d="M307 32 Q342 25 387 32" fill="none" stroke="white" strokeWidth={1.5} />
      <clipPath id={water}>
        <path d="M305 40 V252 C305 264 391 264 391 252 V40Z" />
      </clipPath>
      <g clipPath={`url(#${water})`}>
        <g style={{ transform: `translateY(${y}px)`, transition: reduced ? undefined : `transform 250ms ease ${id ? 180 : 0}ms` }}>
          <path d="M305 0 H391 V200 H305Z" fill="#75d9f9" fillOpacity={0.64} stroke="none" />
          <path d="M305 0 H319 V200 H305Z" fill="#399cdf" fillOpacity={0.22} stroke="none" />
          <ellipse cx={348} rx={43} ry={5.5} fill="#baf4ff" stroke="#137cb6" strokeWidth={1.5} />
          <path d="M318 -1 Q328 -4 343 -3 M363 2 L372 1" stroke="white" strokeWidth={2} />
        </g>
      </g>
      <path d="M313 47 V135 M313 146 V244" stroke="white" strokeWidth={4} opacity={0.85} />
      <path d="M319 50 V96 M317 174 V239" stroke="white" strokeWidth={1.4} />
      <g fontSize={14} fill={C.ink}>
        <text x={407} y={34} stroke="none" fontWeight={700}>mL</text>
        {Array.from({ length: 20 }, (_, i) => (i + 1) * 10).map((ml) => {
          const major = ml % 50 === 0;
          return (
            <g key={ml} transform={`translate(393 ${levelY(ml)})`}>
              <path d={major ? "M-17 0 H5" : "M-9 0 H0"} strokeWidth={major ? 1.65 : 1} />
              {(major || ml === level) && (
                <text x={11} y={5} stroke="none" fill={ml === level ? C.curve : C.ink} fontWeight={ml === level ? 700 : 500}>
                  {ml === level ? `${ml} mL` : ml}
                </text>
              )}
            </g>
          );
        })}
      </g>
      <g stroke={C.curve} fill={C.curve} fontSize={16} fontWeight={600} textAnchor="end">
        {id && (
          <g key={id} className={reduced ? undefined : styles.rise}>
            <path d={`M290 ${base} H393`} strokeDasharray="4 4" strokeWidth={1.2} />
            <path d={`M303 ${y} H286 V${base} H303`} fill="none" />
            <path d={`M281 ${y + 6} l5 -6 5 6`} fill="none" />
            <text x={278} y={(base + y) / 2 + 5} stroke="none">+{displacement} mL</text>
          </g>
        )}
      </g>
      {id && <text x={348} y={70} textAnchor="middle" stroke="none" fill={C.curve} fontWeight={700} fontSize={17}>{id}</text>}
    </g>
  );
}

function pointerPosition(event: PointerEvent<SVGGElement>) {
  const svg = event.currentTarget.ownerSVGElement;
  const matrix = svg?.getScreenCTM?.();
  if (!svg || !matrix) return null;
  const point = svg.createSVGPoint();
  point.x = event.clientX;
  point.y = event.clientY;
  return point.matrixTransform(matrix.inverse());
}

function activate(event: KeyboardEvent, action: () => void) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    if (!event.repeat) action();
  }
}

const targets = {
  scale: { name: "Balanza", x: 16, y: 138, width: 220, height: 145 },
  cylinder: { name: "Probeta", x: 278, y: 14, width: 139, height: 271 },
  tray: { name: "Bandeja", x: 5, y: 17, width: 242, height: 99 },
} as const;

const destinations = ["scale", "cylinder", "tray"] as const;

function targetAt({ x, y }: Point) {
  const margin = 10;
  return destinations.find((place) => {
    const box = targets[place];
    return x >= box.x - margin && x <= box.x + box.width + margin &&
      y >= box.y - margin && y <= box.y + box.height + margin;
  });
}

export function DensityLab({ value, onChange }: { value: LabState; onChange: (value: LabState) => void }) {
  const uid = useId();
  const metal = uid + "-metal";
  const glass = uid + "-glass";
  const reduced = useReducedMotion();
  const [selected, select] = useState<Sample | null>(null);
  const [drag, setDrag] = useState<{ id: Sample; point: Point } | null>(null);
  const start = useRef<{ pointer: number; x: number; y: number; moved: boolean } | null>(null);
  const active = drag?.id ?? selected;
  const over = drag && targetAt(drag.point);
  const scale = value.scale === drag?.id ? null : value.scale;
  const cylinder = value.cylinder === drag?.id ? null : value.cylinder;

  function place(id: Sample, destination: Place) {
    onChange(moveSample(value, id, destination));
    select(null);
  }

  function cancel() {
    start.current = null;
    select(null);
    setDrag(null);
  }

  function down(event: PointerEvent<SVGGElement>) {
    if (event.button !== 0 || !event.isPrimary) return;
    start.current = { pointer: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  }

  function move(event: PointerEvent<SVGGElement>, id: Sample) {
    const origin = start.current;
    if (!origin || origin.pointer !== event.pointerId || !event.buttons) return;
    if (!origin.moved && Math.hypot(event.clientX - origin.x, event.clientY - origin.y) < 4) return;
    const point = pointerPosition(event);
    if (!point) return;
    origin.moved = true;
    setDrag({ id, point });
  }

  function release(event: PointerEvent<SVGGElement>, id: Sample) {
    const origin = start.current;
    if (!origin || event.pointerId !== origin.pointer || !origin.moved) return;
    const point = pointerPosition(event);
    const destination = point && targetAt(point);
    if (destination) place(id, destination);
    else select(null);
    setDrag(null);
  }

  return (
    <g
      data-notebook-interactive="true"
      className={styles.lab}
      onKeyDown={(event) => {
        if (event.key === "Escape") cancel();
      }}
    >
      <defs>
        <linearGradient id={metal}>
          <stop stopColor="#8499b4" />
          <stop offset=".23" stopColor="#e9f2f8" />
          <stop offset=".46" stopColor="#cfdeeb" />
          <stop offset=".82" stopColor="#91a6be" />
          <stop offset="1" stopColor="#b5c8da" />
        </linearGradient>
        <linearGradient id={glass}>
          <stop stopColor="#abd4e9" stopOpacity=".72" />
          <stop offset=".24" stopColor="#effbff" stopOpacity=".44" />
          <stop offset=".65" stopColor="#d7f0ff" stopOpacity=".34" />
          <stop offset="1" stopColor="#7cb9d7" stopOpacity=".65" />
        </linearGradient>
      </defs>
      <g pointerEvents="none">
        <path d="M12 276 Q157 275 254 276 T454 276" fill="none" stroke="#516480" strokeWidth={1.3} strokeLinecap="round" />
        <ellipse cx={126} cy={276} rx={108} ry={5} fill="#304578" opacity={0.1} />
        <ellipse cx={348} cy={276} rx={72} ry={5} fill="#304578" opacity={0.1} />
        <g textAnchor="middle" fill={C.ink} fontWeight={600} fontSize={18}>
          <text x={126} y={304}>Balanza</text>
          <text x={348} y={304}>Probeta</text>
        </g>
      </g>
      <Tray value={value} />
      <Balance id={scale} metal={metal} />
      <Cylinder id={cylinder} glass={glass} water={uid + "-water"} reduced={reduced} />
      {!scale && !active && !value.weighed.length && (
        <g pointerEvents="none" fill={C.point}>
          <text x={112} y={151} fontSize={17} textAnchor="middle" transform="rotate(-5 112 151)">Arrastra aquí</text>
          <path d="M165 144 Q192 147 181 174 L176 164 M181 174 L191 169" fill="none" stroke={C.point} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {ids.map((id) => {
        const position = locationOf(value, id);
        const onScale = position === "scale";
        const inWater = position === "cylinder";
        const x = onScale ? 126 : inWater ? 348 : pieces[id].x;
        const y = onScale ? 166 : inWater ? 231 : 47;
        const toggle = () => select(selected === id ? null : id);
        return (
          <g
            key={id}
            role="button"
            tabIndex={0}
            aria-label={`Pieza ${id}, ${pieces[id].name}, en la ${targets[position].name.toLowerCase()}`}
            aria-pressed={selected === id}
            className={styles.sample}
            transform={`translate(${x} ${y})`}
            opacity={drag?.id === id ? 0 : 1}
            onPointerDown={down}
            onPointerMove={(event) => move(event, id)}
            onPointerUp={(event) => release(event, id)}
            onPointerCancel={cancel}
            onClick={(event) => {
              if (!start.current?.moved || event.detail === 0) toggle();
              start.current = null;
            }}
            onKeyDown={(event) => activate(event, toggle)}
          >
            <rect className={styles.halo} x={-35} y={-29} width={70} height={57} rx={16} />
            <g key={position} className={reduced ? undefined : inWater ? styles.sink : styles.settle}>
              <MetalPiece id={id} metal={metal} />
              {inWater && (
                <g pointerEvents="none">
                  <ellipse rx={32} ry={24} fill="#50c5fc" opacity={0.2} />
                  <g className={reduced ? undefined : styles.bubbles} fill="#ebfdff" stroke="#409dcc" strokeWidth={0.8}>
                    <circle cx={-19} cy={-26} r={3.5} />
                    <circle cx={23} cy={-35} r={2.2} />
                    <circle cx={-10} cy={-39} r={1.7} />
                  </g>
                </g>
              )}
            </g>
          </g>
        );
      })}
      {destinations.map((destination) => {
        const box = targets[destination];
        const available = active && locationOf(value, active) !== destination;
        const send = () => {
          if (available) place(active, destination);
        };
        const hint = destination === "tray" ? "" : destination === "scale"
          ? `, ${scale ? pieces[scale].mass : 0} g`
          : `, ${WATER + (cylinder ? pieces[cylinder].volume : 0)} mL`;
        return (
          <g
            key={destination}
            role="button"
            tabIndex={available ? 0 : -1}
            aria-disabled={!available}
            aria-label={box.name + hint + (available ? `. Colocar pieza ${active}` : "")}
            className={styles.drop}
            data-target={available ? (over === destination ? "over" : "ready") : undefined}
            pointerEvents={available && !drag ? "all" : "none"}
            onClick={send}
            onKeyDown={(event) => activate(event, send)}
          >
            <rect x={box.x} y={box.y} width={box.width} height={box.height} rx={15} />
          </g>
        );
      })}
      {drag && (
        <g pointerEvents="none" transform={`translate(${drag.point.x} ${drag.point.y}) rotate(-8)`}>
          <ellipse cy={29} rx={29} ry={5} fill={C.ink} opacity={0.15} />
          <MetalPiece id={drag.id} metal={metal} />
        </g>
      )}
    </g>
  );
}
