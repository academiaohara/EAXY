"use client";

import { CAL, T, tinte } from "./dibujo";
import { REPARTO, casilla } from "./tema7";

/** Piezas de dibujo del Tema 7 de Empresa: pirámide de niveles, barra del tiempo, árbol de mandos, dianas y enlaces. */

/** Color de cada función, en el orden de `FUNCIONES`. */
export const COLOR_FUNCION = [CAL.f, CAL.ok, CAL.g, CAL.p] as const;
const LETRAS = ["P", "O", "D", "C"] as const;

/** Pirámide de tres niveles, con la punta en (x, y). `hasta` dice cuántos se ven. */
export function Piramide({ x, y, w, h, hasta = 3 }: { x: number; y: number; w: number; h: number; hasta?: number }) {
  const cortes = [0, 0.42, 0.71, 1];
  const nombres = [["Alta", "dirección"], ["Mandos", "intermedios"], ["Primera línea"]] as const;
  const color = [CAL.p, CAL.f, CAL.ok];
  const at = (c: number, lado: number) => `${x + (lado * w * c) / 2},${y + h * c}`;
  return (
    <g>
      <polygon points={`${x + 3},${y + 5} ${x + w / 2 + 3},${y + h + 5} ${x - w / 2 + 3},${y + h + 5}`} fill="#dbe3ec" />
      {nombres.slice(0, hasta).map((lineas, k) => {
        const [a, b] = [cortes[k]!, cortes[k + 1]!];
        const base = y + h * (k === 0 ? b - 0.035 : (a + b) / 2 + 0.02 + (lineas.length - 1) * 0.032);
        return (
          <g key={k}>
            <polygon points={`${at(a, -1)} ${at(a, 1)} ${at(b, 1)} ${at(b, -1)}`} fill={tinte(color[k]!)} stroke={color[k]} strokeWidth={1.7} strokeLinejoin="round" />
            {lineas.map((l, i) => <T key={l} x={x} y={base - (lineas.length - 1 - i) * 17} size={k === 0 ? 15.5 : 18} bold color={color[k]}>{l}</T>)}
          </g>
        );
      })}
    </g>
  );
}

/** Barra del 100 % del tiempo de un nivel, partida en las cuatro funciones. */
export function BarraTiempo({ nivel, x, y, w, h = 34 }: { nivel: number; x: number; y: number; w: number; h?: number }) {
  const r = REPARTO[nivel]!;
  return (
    <g>
      {r.map((v, k) => {
        const x0 = x + (w * r.slice(0, k).reduce((s, u) => s + u, 0)) / 100;
        const ancho = (w * v) / 100;
        return (
          <g key={k}>
            <rect x={x0} y={y} width={ancho} height={h} fill={tinte(COLOR_FUNCION[k]!)} stroke={COLOR_FUNCION[k]} strokeWidth={1.5} />
            <T x={x0 + ancho / 2} y={y + h / 2 + 6} size={17} bold color={COLOR_FUNCION[k]}>{LETRAS[k]}</T>
          </g>
        );
      })}
    </g>
  );
}

/** Árbol en el que cada jefe manda a `ambito` personas; la última fila son los operarios. */
export function ArbolMando({ x, w, y, paso, ambito, filas }: { x: number; w: number; y: number; paso: number; ambito: number; filas: number }) {
  const cx = (f: number, k: number) => Math.round((x + (w * (k + 0.5)) / ambito ** f) * 100) / 100;
  return (
    <g>
      {Array.from({ length: filas }, (_, f) =>
        Array.from({ length: ambito ** f }, (_, k) =>
          f === 0 ? null : <path key={`l${f};${k}`} d={`M ${cx(f - 1, Math.floor(k / ambito))} ${y + (f - 1) * paso} L ${cx(f, k)} ${y + f * paso}`} stroke="#94a3b8" strokeWidth={1.3} />,
        ),
      )}
      {Array.from({ length: filas }, (_, f) =>
        Array.from({ length: ambito ** f }, (_, k) => {
          const op = f === filas - 1;
          return <circle key={`p${f};${k}`} cx={cx(f, k)} cy={y + f * paso} r={op ? 5 : 7} fill={op ? tinte(CAL.f) : CAL.p} stroke={op ? CAL.f : "#fff"} strokeWidth={1.3} />;
        }),
      )}
    </g>
  );
}

/** Anillos de una diana. */
export function Diana({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x + 2} cy={y + 4} r={r} fill="#dbe3ec" />
      <circle cx={x} cy={y} r={r} fill="#fff" stroke={CAL.axis} strokeWidth={1.6} />
      <circle cx={x} cy={y} r={r * 0.68} fill={CAL.fTint} stroke="#94a3b8" strokeWidth={1.2} />
      <circle cx={x} cy={y} r={r * 0.34} fill={CAL.badTint} stroke={CAL.bad} strokeWidth={1.4} />
    </g>
  );
}

/** Impactos en las casillas dadas de una diana. */
export function Impactos({ x, y, paso, tiros, r = 6.5 }: { x: number; y: number; paso: number; tiros: readonly number[]; r?: number }) {
  return (
    <g>
      {tiros.map((k) => <circle key={k} cx={x + casilla(k).x * paso} cy={y + casilla(k).y * paso} r={r} fill={CAL.p} stroke="#fff" strokeWidth={1.4} />)}
    </g>
  );
}

type Punto = { x: number; y: number };
/** Línea informal entre dos puestos (`y` es su borde de arriba; `h`, su alto): por debajo si están en la misma fila. */
export function Informal({ a, b, h = 34, color = CAL.bad }: { a: Punto; b: Punto; h?: number; color?: string }) {
  const lado = a.x + b.x > 480 ? 1 : -1;
  const d =
    a.y === b.y
      ? `M ${a.x} ${a.y + h} Q ${(a.x + b.x) / 2} ${a.y + h + 26 + Math.abs(a.x - b.x) * 0.28} ${b.x} ${b.y + h}`
      : `M ${a.x + lado * 30} ${a.y + h / 2} C ${a.x + lado * 150} ${a.y + h / 2} ${b.x + lado * 36} ${(a.y + b.y) / 2} ${b.x + lado * 20} ${b.y}`;
  return <path d={d} fill="none" stroke={color} strokeWidth={2.4} strokeDasharray="7 5" strokeLinecap="round" />;
}
