"use client";

import type { ReactNode } from "react";
import type { TableWalk, WalkCell, WalkTable } from "../ejercicios/table-walk";
import { CAL, q } from "../uni-calc/dibujo";
import { Curva, Grafica, Punto, Recta, Rotulo, Segmento, type Ejes } from "../uni-calc/grafica";
import { T } from "../uni-myt/dibujo";
import { biseccion, newton, num, puntoFijo, regulaFalsi, secante, type FilaIntervalo, type Fn } from "./metodos";

/**
 * Gráfica con su tabla de iteraciones al lado (Métodos Numéricos). `hasta` = iteraciones hechas: cada una añade una
 * fila y su trazo. Los trazos sueltos (`TrazoBiseccion`, `TrazoTelarana`…) sirven dentro de cualquier `Grafica`.
 */

export type Vista = { xMin: number; xMax: number; yMin: number; yMax: number };
type Marca = { v: number; label: string };
export type ColumnaIter = { head: string; w: number };

/** Tabla de iteraciones: se ven las filas 0 a `hasta − 1` y la última va resaltada. */
export function TablaIter({ x, y, cols, filas, hasta = filas.length, rh = 28, size = 14, resaltar = true }: {
  x: number; y: number; cols: readonly ColumnaIter[]; filas: readonly (readonly string[])[]; hasta?: number; rh?: number; size?: number; resaltar?: boolean;
}) {
  const xs = cols.map((_, j) => x + cols.slice(0, j).reduce((s, c) => s + c.w, 0));
  return (
    <g>
      {cols.map((c, j) => (
        <g key={j}>
          <rect x={xs[j]} y={y} width={c.w} height={rh} fill={CAL.fTint} stroke="#cbd5e1" />
          <T x={xs[j]! + c.w / 2} y={y + rh / 2 + 5} size={size} bold>{c.head}</T>
          {filas.slice(0, hasta).map((f, i) => {
            const ultima = resaltar && i === hasta - 1;
            return (
              <g key={i}>
                <rect x={xs[j]} y={y + rh * (i + 1)} width={c.w} height={rh} fill={ultima ? CAL.pTint : "#fff"} stroke="#cbd5e1" />
                <T x={xs[j]! + c.w / 2} y={y + rh * (i + 1) + rh / 2 + 5} size={size} bold={ultima} color={ultima ? CAL.p : CAL.ink}>{f[j] ?? ""}</T>
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
}

/** Gráfica a la izquierda y tabla a la derecha. Sirve para cualquier método (también Euler o Jacobi). */
export function GraficaTabla({ label, vista, cols, filas, hasta, children, xLabel, yLabel, xMarcas, yMarcas = [], pie }: {
  label: string; vista: Vista; cols: readonly ColumnaIter[]; filas: readonly (readonly string[])[];
  /** Filas visibles de la tabla. */
  hasta: number;
  children: (e: Ejes) => ReactNode;
  xLabel?: string; yLabel?: string; xMarcas?: Marca[]; yMarcas?: Marca[];
  /** Una línea bajo la tabla. */
  pie?: string;
}) {
  const w = cols.reduce((s, c) => s + c.w, 0);
  const x = 474 - w;
  return (
    <Grafica
      label={label} vista={vista} area={{ left: 24, right: x - 20, top: 16, bottom: 288 }} xLabel={xLabel} yLabel={yLabel} xMarcas={xMarcas} yMarcas={yMarcas}
      overlay={() => (
        <g>
          <TablaIter x={x} y={24} cols={cols} filas={filas} hasta={hasta} />
          {pie && <T x={x + w / 2} y={24 + 28 * (filas.length + 1) + 24} size={15} bold color={CAL.ok}>{pie}</T>}
        </g>
      )}
    >
      {children}
    </Grafica>
  );
}

/** Rótulos a y b del intervalo actual, sobre el eje y al lado contrario de la curva. */
function Extremos({ e, act }: { e: Ejes; act: FilaIntervalo }) {
  return (
    <g>
      {([["a", act.a, act.fa], ["b", act.b, act.fb]] as const).map(([t, x, fx]) => (
        <Rotulo key={t} e={e} x={x} y={0} dx={x === 0 ? 11 : 0} dy={fx >= 0 ? 21 : -9} size={18} bold color={CAL.g}>{t}</Rotulo>
      ))}
    </g>
  );
}

/** Intervalo actual sobre el eje, su punto nuevo y, abajo, los intervalos anteriores cada vez más cortos. */
export function TrazoBiseccion({ e, f, filas, hasta }: { e: Ejes; f: Fn; filas: readonly FilaIntervalo[]; hasta: number }) {
  const act = filas[Math.max(0, hasta - 1)]!;
  return (
    <g>
      <rect x={q(e.X(act.a))} y={e.top} width={q(e.X(act.b) - e.X(act.a))} height={e.bottom - e.top} fill={CAL.g} opacity={0.12} />
      <Curva e={e} f={f} width={3} />
      {filas.slice(0, Math.max(1, hasta)).map((r, k) => {
        const y = e.bottom - 11 * (filas.length - k);
        const color = r === act ? CAL.p : CAL.g;
        return (
          <g key={r.n} stroke={color} strokeWidth={3}>
            <line x1={q(e.X(r.a))} y1={y} x2={q(e.X(r.b))} y2={y} />
            <line x1={q(e.X(r.a))} y1={y - 4} x2={q(e.X(r.a))} y2={y + 4} strokeWidth={2} />
            <line x1={q(e.X(r.b))} y1={y - 4} x2={q(e.X(r.b))} y2={y + 4} strokeWidth={2} />
          </g>
        );
      })}
      <Punto e={e} x={act.a} y={f(act.a)} color={CAL.g} />
      <Punto e={e} x={act.b} y={f(act.b)} color={CAL.g} />
      <Extremos e={e} act={act} />
      {hasta > 0 && (
        <>
          <Segmento e={e} a={[act.c, 0]} b={[act.c, act.fc]} color={CAL.p} dashed />
          <Punto e={e} x={act.c} y={act.fc} r={5.5} />
        </>
      )}
    </g>
  );
}

/** Telaraña de x = g(x): sube a la curva y pasa a la recta y = x. `hasta` = iteraciones dibujadas. */
export function TrazoTelarana({ e, g, x0, hasta, semilla = "x_0", conCurvas = true }: { e: Ejes; g: Fn; x0: number; hasta: number; semilla?: string; conCurvas?: boolean }) {
  const base = Math.max(e.vista.yMin, Math.min(e.vista.yMax, 0));
  const lejos = 3 * (e.vista.yMax - e.vista.yMin) + Math.abs(e.vista.yMax) + Math.abs(e.vista.yMin);
  const pts: [number, number][] = [[x0, base]];
  let x = x0;
  for (let k = 0; k < hasta; k += 1) {
    const y = g(x);
    if (!Number.isFinite(y) || Math.abs(y) > lejos) break;
    pts.push([x, y], [y, y]);
    x = y;
  }
  return (
    <g>
      {conCurvas && (
        <>
          <Recta e={e} x0={0} y0={0} m={1} />
          <Curva e={e} f={g} width={3} />
        </>
      )}
      <polyline points={pts.map(([a, b]) => `${q(e.X(a))},${q(e.Y(b))}`).join(" ")} fill="none" stroke={CAL.p} strokeWidth={2} strokeLinejoin="round" />
      <Punto e={e} x={x0} y={base} />
      <Rotulo e={e} x={x0} y={base} dx={12} dy={-7} size={16} bold color={CAL.p} anchor="start">{semilla}</Rotulo>
    </g>
  );
}

/** Tangentes de Newton: de cada punto de la curva al eje. */
export function TrazoNewton({ e, f, xs, hasta, conCurva = true }: { e: Ejes; f: Fn; xs: readonly number[]; hasta: number; conCurva?: boolean }) {
  return (
    <g>
      {conCurva && <Curva e={e} f={f} width={3} />}
      {xs.slice(0, hasta + 1).map((x, k) => {
        const sig = k < hasta ? xs[k + 1] : undefined;
        const ult = k >= hasta - 1;
        return (
          <g key={k} opacity={ult ? 1 : 0.55}>
            <Segmento e={e} a={[x, 0]} b={[x, f(x)]} color={CAL.muted} width={1.5} dashed />
            {sig !== undefined && <Segmento e={e} a={[x, f(x)]} b={[sig, 0]} color={CAL.g} width={2.6} />}
            <Punto e={e} x={x} y={f(x)} color={CAL.f} />
          </g>
        );
      })}
      <Eje e={e} f={f} xs={xs.slice(0, hasta + 1)} />
    </g>
  );
}

/** Secantes: por los dos últimos puntos, hasta el eje. `hasta` = iteraciones hechas; las semillas ya están. */
export function TrazoSecante({ e, f, xs, hasta, conCurva = true }: { e: Ejes; f: Fn; xs: readonly number[]; hasta: number; conCurva?: boolean }) {
  return (
    <g>
      {conCurva && <Curva e={e} f={f} width={3} />}
      {Array.from({ length: hasta }, (_, k) => {
        const [a, b, c] = [xs[k]!, xs[k + 1]!, xs[k + 2]];
        if (c === undefined) return null;
        const orden = [a, b, c].map((x): [number, number] => [x, x === c ? 0 : f(x)]).sort((p, s) => p[0] - s[0]);
        return <Segmento key={k} e={e} a={orden[0]!} b={orden[2]!} color={CAL.g} width={k === hasta - 1 ? 2.8 : 1.6} />;
      })}
      {xs.slice(0, hasta + 2).map((x, k) => (
        <g key={k}>
          <Segmento e={e} a={[x, 0]} b={[x, f(x)]} color={CAL.muted} width={1.4} dashed />
          <Punto e={e} x={x} y={f(x)} color={CAL.f} />
        </g>
      ))}
      <Eje e={e} f={f} xs={xs.slice(0, hasta + 2)} />
    </g>
  );
}

/** x_0, x_1… sobre el eje, al lado contrario de la curva; si pisa a otro, pasa al otro lado, y si tampoco cabe, se omite. */
function Eje({ e, f, xs }: { e: Ejes; f: Fn; xs: readonly number[] }) {
  const puestos: [number, boolean][] = [];
  return (
    <g>
      {xs.map((x, k) => {
        const px = e.X(x);
        const libre = (abajo: boolean) => puestos.every(([p, lado]) => lado !== abajo || Math.abs(p - px) > 24);
        const suyo = f(x) >= 0;
        const abajo = libre(suyo) ? suyo : !suyo;
        const cabe = libre(abajo);
        if (cabe) puestos.push([px, abajo]);
        return (
          <g key={k}>
            <Punto e={e} x={x} y={0} color={CAL.p} r={4} />
            {cabe && <Rotulo e={e} x={x} y={0} dx={x === 0 ? 13 : 0} dy={abajo ? 21 : -10} size={16} bold color={CAL.p}>{`x_${k}`}</Rotulo>}
          </g>
        );
      })}
    </g>
  );
}

/** Cuerda de a a b y su corte con el eje. */
export function TrazoRegulaFalsi({ e, f, filas, hasta }: { e: Ejes; f: Fn; filas: readonly FilaIntervalo[]; hasta: number }) {
  const act = filas[Math.max(0, hasta - 1)]!;
  return (
    <g>
      <rect x={q(e.X(act.a))} y={e.top} width={q(e.X(act.b) - e.X(act.a))} height={e.bottom - e.top} fill={CAL.g} opacity={0.12} />
      <Curva e={e} f={f} width={3} />
      {hasta > 0 && <Segmento e={e} a={[act.a, act.fa]} b={[act.b, act.fb]} color={CAL.g} width={2.6} />}
      <Punto e={e} x={act.a} y={act.fa} color={CAL.g} />
      <Punto e={e} x={act.b} y={act.fb} color={CAL.g} />
      <Extremos e={e} act={act} />
      {hasta > 0 && (
        <>
          <Segmento e={e} a={[act.c, 0]} b={[act.c, act.fc]} color={CAL.p} dashed />
          <Punto e={e} x={act.c} y={0} r={5.5} />
          <Punto e={e} x={act.c} y={act.fc} color={CAL.f} />
        </>
      )}
    </g>
  );
}

type Comun = { label: string; vista: Vista; hasta: number; dec?: number; pie?: string; xMarcas?: Marca[] };
const casiCero = (v: number, dec: number) => (v !== 0 && num(v, dec) === "0" ? "≈ 0" : num(v, dec));
const signo = (v: number) => (v > 0 ? "+" : v < 0 ? "\u2212" : "0");

/** `metodo="regula"` cambia el punto medio por el corte de la cuerda. */
export function IterarIntervalo({ f, a, b, pasos, metodo = "biseccion", dec = 4, ...o }: Comun & { f: Fn; a: number; b: number; pasos: number; metodo?: "biseccion" | "regula" }) {
  const filas = (metodo === "regula" ? regulaFalsi : biseccion)(f, a, b, pasos);
  const cols = [{ head: "n", w: 22 }, { head: "a", w: 52 }, { head: "b", w: 52 }, { head: "x_n", w: 58 }, { head: "f", w: 24 }];
  return (
    <GraficaTabla {...o} cols={cols} filas={filas.map((r) => [String(r.n), num(r.a, dec), num(r.b, dec), num(r.c, dec), signo(r.fc)])}>
      {(e) => metodo === "regula" ? <TrazoRegulaFalsi e={e} f={f} filas={filas} hasta={o.hasta} /> : <TrazoBiseccion e={e} f={f} filas={filas} hasta={o.hasta} />}
    </GraficaTabla>
  );
}

/** Telaraña; la columna «salto» es |x_n − x_{n−1}|. */
export function IterarPuntoFijo({ g, x0, pasos, dec = 4, ...o }: Comun & { g: Fn; x0: number; pasos: number }) {
  const filas = puntoFijo(g, x0, pasos);
  return (
    <GraficaTabla {...o} hasta={o.hasta + 1} cols={[{ head: "n", w: 24 }, { head: "x_n", w: 66 }, { head: "salto", w: 62 }]}
      filas={filas.map((r) => [String(r.n), num(r.x, dec), r.dif === null ? "—" : num(r.dif, dec)])}>
      {(e) => <TrazoTelarana e={e} g={g} x0={x0} hasta={o.hasta} />}
    </GraficaTabla>
  );
}

export function IterarNewton({ f, df, x0, pasos, dec = 4, ...o }: Comun & { f: Fn; df: Fn; x0: number; pasos: number }) {
  const filas = newton(f, df, x0, pasos);
  return (
    <GraficaTabla xMarcas={[]} {...o} hasta={o.hasta + 1} cols={[{ head: "n", w: 24 }, { head: "x_n", w: 68 }, { head: "f(x_n)", w: 72 }]}
      filas={filas.map((r) => [String(r.n), num(r.x, dec), casiCero(r.fx, dec)])}>
      {(e) => <TrazoNewton e={e} f={f} xs={filas.map((r) => r.x)} hasta={o.hasta} />}
    </GraficaTabla>
  );
}

export function IterarSecante({ f, x0, x1, pasos, dec = 4, ...o }: Comun & { f: Fn; x0: number; x1: number; pasos: number }) {
  const filas = secante(f, x0, x1, pasos);
  return (
    <GraficaTabla xMarcas={[]} {...o} hasta={o.hasta + 2} cols={[{ head: "n", w: 24 }, { head: "x_n", w: 68 }, { head: "f(x_n)", w: 72 }]}
      filas={filas.map((r) => [String(r.n), num(r.x, dec), casiCero(r.fx, dec)])}>
      {(e) => <TrazoSecante e={e} f={f} xs={filas.map((r) => r.x)} hasta={o.hasta} />}
    </GraficaTabla>
  );
}

/** Casilla de `walkTabla`: texto = dato visible desde el principio; null = vacía; objeto = se calcula. */
export type CasillaIter = string | null | { v: string; num: string; sym?: string; why?: string; de?: [fila: number, col: number][] };

/** La misma tabla de iteraciones, como `walk` de un ejercicio: se rellena casilla a casilla, por filas. */
export function walkTabla({ id, title, cols, filas }: { id: string; title: string; cols: string[]; filas: { label: string; celdas: CasillaIter[] }[] }): TableWalk {
  const given: WalkTable["given"] = {};
  const cells: WalkCell[] = [];
  filas.forEach((f, i) =>
    f.celdas.forEach((c, col) => {
      if (typeof c === "string") given[`${i}|${col}`] = c;
      else if (c)
        cells.push({
          table: id, row: String(i), col, value: c.v, label: `${cols[col]}; n = ${f.label}`, num: c.num, ...(c.sym ? { sym: c.sym } : {}), ...(c.why ? { why: c.why } : {}),
          ...(c.de ? { src: c.de.map(([r, k]) => ({ table: id, row: String(r), col: k })) } : {}),
        });
    }),
  );
  return { tables: [{ id, title, cols, rows: filas.map((f, i) => ({ key: String(i), label: f.label })), given }], cells };
}
