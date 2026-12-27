"use client";

import { CAL } from "../uni-calc/dibujo";
import { FlechaPx, T } from "./dibujo";
import { Linea } from "./escenas";

/**
 * Piezas del Tema 7 de Mecánica y Termodinámica (segundo principio y máquinas térmicas): una máquina entre dos focos con
 * sus flechas de calor y trabajo. El foco caliente va en rojo, el frío en azul y el trabajo en naranja.
 */
const FONDO = { c: "#fee2e2", f: "#e0f2fe" } as const;

export function Foco({ x, y, w = 190, h = 40, tipo, label }: { x: number; y: number; w?: number; h?: number; tipo: "c" | "f"; label: string }) {
  const color = tipo === "c" ? CAL.bad : CAL.f;
  return (
    <g>
      <rect x={x - w / 2} y={y} width={w} height={h} rx={4} fill={FONDO[tipo]} stroke={color} strokeWidth={2} />
      <T x={x} y={y + h / 2 + 6} size={18} bold color={color}>{label}</T>
    </g>
  );
}

/**
 * Máquina entre dos focos. `tipo` da el sentido de las flechas: motor (de caliente a frío, da trabajo) o inversa. Un rótulo
 * `null` quita su flecha, y un foco `null`, el foco.
 */
export function Maquina({ x = 220, tipo, cal, fri, c, f, w, ancho = 190, brazo = 80, nombre }: { x?: number; tipo: "motor" | "inversa"; cal: string | null; fri: string | null; c: string | null; f: string | null; w: string | null; ancho?: number; brazo?: number; nombre?: string }) {
  const abajo = tipo === "motor";
  return (
    <g>
      {cal !== null && <Foco x={x} y={26} w={ancho} tipo="c" label={cal} />}
      {fri !== null && <Foco x={x} y={254} w={ancho} tipo="f" label={fri} />}
      <circle cx={x} cy={160} r={36} fill="#f1f5f9" stroke={CAL.axis} strokeWidth={2.2} />
      <T x={x} y={166} size={17} bold color={CAL.axis}>{nombre ?? (abajo ? "motor" : "máq.")}</T>
      {c !== null && (
        <>
          <FlechaPx x1={x} y1={abajo ? 70 : 122} x2={x} y2={abajo ? 122 : 70} color={CAL.bad} width={6} />
          <T x={x + 16} y={102} size={18} bold color={CAL.bad} anchor="start">{c}</T>
        </>
      )}
      {f !== null && (
        <>
          <FlechaPx x1={x} y1={abajo ? 198 : 250} x2={x} y2={abajo ? 250 : 198} color={CAL.f} width={6} />
          <T x={x + 16} y={230} size={18} bold color={CAL.f} anchor="start">{f}</T>
        </>
      )}
      {w !== null && (
        <>
          <FlechaPx x1={abajo ? x + 38 : x + 38 + brazo} y1={160} x2={abajo ? x + 38 + brazo : x + 38} y2={160} color={CAL.g} width={6} />
          <T x={x + 44 + brazo} y={166} size={18} bold color={CAL.g} anchor="start">{w}</T>
        </>
      )}
    </g>
  );
}

/** Aspa de «esto no puede ser». */
export function Aspa({ x, y, r = 34 }: { x: number; y: number; r?: number }) {
  return (
    <>
      <Linea a={[x - r, y - r]} b={[x + r, y + r]} dashed={false} color={CAL.bad} width={6} />
      <Linea a={[x - r, y + r]} b={[x + r, y - r]} dashed={false} color={CAL.bad} width={6} />
    </>
  );
}
