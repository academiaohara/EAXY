"use client";

import { CAL, q as red } from "../uni-calc/dibujo";
import { T, Tabla, pulsable } from "./dibujo";

/**
 * Bases de datos dibujadas (illi university, Fundamentos de Informática; Tema 4): la ficha de una tabla con sus campos
 * y sus claves, la línea de una relación con su 1 y su n, las piezas del diagrama entidad-relación y la
 * rejilla de una consulta.
 *
 * Los campos se escriben en corto: «*IdCliente» es clave principal (PK) y «#IdCliente», clave ajena (FK).
 */

export type Ficha = { text: string; label: string; onPress: () => void; fk?: boolean };
export type CampoBD = string | Ficha;
export type TablaBD = { n: string; x: number; y: number; w: number; campos: readonly CampoBD[]; color?: string };

const leeCampo = (c: string) => (c.startsWith("*") ? { t: c.slice(1), k: "PK" } : c.startsWith("#") ? { t: c.slice(1), k: "FK" } : { t: c, k: "" });
const COLOR_CLAVE: Record<string, string> = { PK: CAL.g, FK: CAL.p };

/** Alto de la ficha de una tabla. */
export const altoTabla = (campos: number, rh = 26) => rh + 4 + campos * rh + 4;

/** Ficha de una tabla: cabecera con el nombre y un renglón por campo, con PK o FK delante. */
export function Entidad({ n, x, y, w, campos, color = CAL.f, rh = 26, size = 17, marca = [] }: TablaBD & {
  rh?: number;
  size?: number;
  /** Campos resaltados, contando desde 0. */
  marca?: readonly number[];
}) {
  const h = altoTabla(campos.length, rh);
  const cab = rh + 4;
  const tab = size * 1.45;
  // Un nombre largo se escribe algo más pequeño para que no se salga de la ficha.
  const cabe = (t: string, bold: boolean) => Math.min(size, (w - 13 - tab) / (t.length * (bold ? 0.63 : 0.56)));
  return (
    <g>
      <rect x={x + 3} y={y + 4} width={w} height={h} rx={7} fill="#dbe3ec" />
      <rect x={x} y={y} width={w} height={h} rx={7} fill="#fff" stroke={color} strokeWidth={1.6} />
      <path d={`M ${x} ${y + cab} V ${y + 7} Q ${x} ${y} ${x + 7} ${y} H ${x + w - 7} Q ${x + w} ${y} ${x + w} ${y + 7} V ${y + cab} Z`} fill={color} />
      <T x={x + w / 2} y={y + cab / 2 + size * 0.34} size={size + 1} bold color="#fff">{n}</T>
      {campos.map((c, k) => {
        const cy = y + cab + rh * k + 2;
        const base = cy + rh / 2 + size * 0.32;
        if (typeof c !== "string") {
          return (
            <g key={k} {...pulsable(`${c.label}: ${c.text}`, c.onPress)}>
              <rect x={x + 5} y={cy + 2} width={w - 10} height={rh - 4} rx={5} fill={CAL.pTint} stroke={CAL.p} strokeWidth={1.4} strokeDasharray={c.text === "—" ? "5 4" : undefined} />
              <T x={x + w / 2} y={base} size={size} bold color={CAL.p}>{c.text}</T>
            </g>
          );
        }
        const { t, k: clave } = leeCampo(c);
        return (
          <g key={k}>
            {marca.includes(k) && <rect x={x + 3} y={cy} width={w - 6} height={rh} rx={4} fill={clave === "FK" ? CAL.pTint : clave === "PK" ? CAL.gTint : CAL.okTint} />}
            {clave && <T x={x + 7} y={base} size={size * 0.74} bold anchor="start" color={COLOR_CLAVE[clave]}>{clave}</T>}
            <T x={x + 7 + tab} y={base} size={red(cabe(t, clave !== ""))} anchor="start" bold={clave !== ""} color={clave ? COLOR_CLAVE[clave] : undefined}>{t}</T>
          </g>
        );
      })}
    </g>
  );
}

/** Extremo de una relación: un círculo con su 1 o su n sobre la línea. */
function Extremo({ x, y, v, r, color, onPress, label }: { x: number; y: number; v: string; r: number; color: string; onPress?: () => void; label?: string }) {
  return (
    <g {...pulsable(`${label}: ${v}`, onPress)}>
      <circle cx={x} cy={y} r={r} fill={onPress ? CAL.pTint : "#fff"} stroke={onPress ? CAL.p : color} strokeWidth={1.5} />
      <T x={x} y={y + r * 0.45} size={r * 1.5} bold color={onPress ? CAL.p : color}>{v}</T>
    </g>
  );
}

/** Línea de una relación, con lo que va en cada extremo. En horizontal hace un codo si no están a la misma altura. */
export function Enlace({ p1, p2, v1, v2, vertical = false, color = CAL.axis, r = 11, codo, on1, on2, label1, label2 }: {
  p1: readonly [number, number];
  p2: readonly [number, number];
  /** Lo que se lee en cada extremo: «1», «n»… Sin valor, solo la línea. */
  v1?: string;
  v2?: string;
  vertical?: boolean;
  color?: string;
  r?: number;
  /** x del codo (por defecto, a mitad de camino). */
  codo?: number;
  on1?: () => void;
  on2?: () => void;
  label1?: string;
  label2?: string;
}) {
  const [x1, y1] = p1;
  const [x2, y2] = p2;
  const m = codo ?? (x1 + x2) / 2;
  const s = vertical ? Math.sign(y2 - y1) : Math.sign(x2 - x1);
  const d = r + 3;
  const e1 = vertical ? { x: x1, y: y1 + s * d } : { x: x1 + s * d, y: y1 };
  const e2 = vertical ? { x: x2, y: y2 - s * d } : { x: x2 - s * d, y: y2 };
  return (
    <g>
      <path d={vertical ? `M ${red(x1)} ${red(y1)} L ${red(x2)} ${red(y2)}` : `M ${red(x1)} ${red(y1)} H ${red(m)} V ${red(y2)} H ${red(x2)}`} fill="none" stroke={color} strokeWidth={1.8} strokeLinejoin="round" />
      {v1 !== undefined && <Extremo {...e1} v={v1} r={r} color={color} onPress={on1} label={label1} />}
      {v2 !== undefined && <Extremo {...e2} v={v2} r={r} color={color} onPress={on2} label={label2} />}
    </g>
  );
}

/** Relación entre dos tablas de un esquema: `t1` y `t2` son sus posiciones en la lista. */
export type RelacionBD = {
  t1: number;
  t2: number;
  v1?: string;
  v2?: string;
  /** Desplazamiento en vertical del punto de salida, desde la cabecera de cada tabla. */
  dy1?: number;
  dy2?: number;
  /** x de una relación vertical. */
  x?: number;
};

/** Esquema relacional: las tablas y las líneas que las unen, sin que haya que calcular los puntos a mano. */
export function Esquema({ tablas, relaciones, rh = 26, size = 17, r = 11 }: { tablas: readonly TablaBD[]; relaciones: readonly RelacionBD[]; rh?: number; size?: number; r?: number }) {
  return (
    <g>
      {tablas.map((t) => <Entidad key={t.n} {...t} rh={rh} size={size} />)}
      {relaciones.map((k, i) => {
        const a = tablas[k.t1]!;
        const b = tablas[k.t2]!;
        const solapan = a.x < b.x + b.w && b.x < a.x + a.w;
        if (solapan) {
          const x = k.x ?? (Math.max(a.x, b.x) + Math.min(a.x + a.w, b.x + b.w)) / 2;
          const sube = b.y < a.y;
          return <Enlace key={i} vertical r={r} v1={k.v1} v2={k.v2} p1={[x, sube ? a.y : a.y + altoTabla(a.campos.length, rh)]} p2={[x, sube ? b.y + altoTabla(b.campos.length, rh) : b.y]} />;
        }
        const der = b.x > a.x;
        const cab = (rh + 4) / 2;
        return <Enlace key={i} r={r} v1={k.v1} v2={k.v2} p1={[der ? a.x + a.w : a.x, a.y + cab + (k.dy1 ?? 0)]} p2={[der ? b.x : b.x + b.w, b.y + cab + (k.dy2 ?? 0)]} />;
      })}
    </g>
  );
}

/** Entidad del diagrama E-R: un rectángulo con el nombre, centrado en (x, y). */
export function Caja({ x, y, n, w = 124, h = 44 }: { x: number; y: number; n: string; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x - w / 2 + 3} y={y - h / 2 + 4} width={w} height={h} rx={5} fill="#dbe3ec" />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={5} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.8} />
      <T x={x} y={y + 6} size={19} bold color={CAL.f}>{n}</T>
    </g>
  );
}

/** Relación del diagrama E-R: un rombo con el verbo. Con `onPress` se pulsa; `lleno` marca que necesita tabla propia. */
export function Rombo({ x, y, n, a = 58, h = 30, lleno = false, onPress, label }: { x: number; y: number; n: string; a?: number; h?: number; lleno?: boolean; onPress?: () => void; label?: string }) {
  return (
    <g {...pulsable(label ?? n, onPress)}>
      <path d={`M ${x - a} ${y} L ${x} ${y - h} L ${x + a} ${y} L ${x} ${y + h} Z`} fill={lleno ? CAL.ok : onPress ? CAL.pTint : CAL.okTint} stroke={onPress && !lleno ? CAL.p : CAL.ok} strokeWidth={1.8} strokeLinejoin="round" />
      <T x={x} y={y + 6} size={17} bold color={lleno ? "#fff" : onPress ? CAL.p : CAL.ok}>{n}</T>
    </g>
  );
}

/** Atributo del diagrama E-R: un óvalo, subrayado si es la clave. */
export function Ovalo({ x, y, n, rx = 44, clave = false }: { x: number; y: number; n: string; rx?: number; clave?: boolean }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={16} fill="#fff" stroke={clave ? CAL.g : "#64748b"} strokeWidth={1.5} />
      <T x={x} y={y + 5} size={15.5} bold={clave} color={clave ? CAL.g : CAL.ink}>{n}</T>
      {clave && <line x1={x - rx * 0.62} x2={x + rx * 0.62} y1={y + 9} y2={y + 9} stroke={CAL.g} strokeWidth={1.4} />}
    </g>
  );
}

/** Rejilla de diseño de una consulta: los campos arriba y, en cada fila, su rótulo («Criterios», «o», «Total») y sus casillas. */
export function Rejilla({ x, y, campos, filas, w, rh = 31, color = CAL.p, onCell }: {
  x: number;
  y: number;
  campos: readonly string[];
  /** Cada fila empieza por su rótulo. */
  filas: readonly (readonly string[])[];
  /** Ancho de todas las columnas o de cada una. */
  w: number | readonly number[];
  rh?: number;
  color?: string;
  /** Casilla que se pulsa: fila y campo, contando desde 0. */
  onCell?: (i: number, j: number) => { label: string; onPress: () => void };
}) {
  const ancho = (j: number) => (typeof w === "number" ? w : w[j]!);
  const tinte = color === CAL.ok ? CAL.okTint : CAL.pTint;
  return (
    <Tabla
      x={x}
      y={y}
      rh={rh}
      size={17}
      headSize={16}
      cols={[{ w: 78, head: "Campo" }, ...campos.map((head, j) => ({ w: ancho(j), head }))]}
      filas={filas}
      tono={(i, j) => (j === 0 ? { fill: CAL.card, color: CAL.muted } : onCell || filas[i]![j] ? { fill: tinte, color } : undefined)}
      onCell={onCell && ((i, j) => (j === 0 ? undefined : onCell(i, j - 1)))}
    />
  );
}
